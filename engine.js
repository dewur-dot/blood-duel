(()=>{var bu=0,Nc=1,Su=2;var Ai=1,wu=2,ur=3,Wn=0,Jt=1,_t=2,hi=0,hs=1,fa=2,Oc=3,Bc=4,Eu=5;var Vi=100,Tu=101,Au=102,Cu=103,Ru=104,Iu=200,Pu=201,Du=202,Lu=203,no=204,io=205,Uu=206,Fu=207,Nu=208,Ou=209,Bu=210,zu=211,ku=212,Hu=213,Vu=214,so=0,ro=1,ao=2,us=3,oo=4,lo=5,co=6,ho=7,zc=0,Gu=1,Wu=2,Zn=0,kc=1,Hc=2,Vc=3,ms=4,Gc=5,Wc=6,Xc=7,bc="attached",Xu="detached",qc=300,$i=301,gs=302,Ho=303,Vo=304,da=306,ri=1e3,si=1001,uo=1002,sn=1003,qu=1004;var pa=1005;var cn=1006,Go=1007;var Ji=1008;var bn=1009,Yc=1010,Zc=1011,fr=1012,Wo=1013,$n=1014,In=1015,ui=1016,Xo=1017,qo=1018,dr=1020,$c=35902,Jc=35899,Kc=1021,jc=1022,Pn=1023,ai=1026,Ki=1027,Yo=1028,Zo=1029,xs=1030,$o=1031;var Jo=1033,ma=33776,ga=33777,xa=33778,_a=33779,Ko=35840,jo=35841,Qo=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37488,rl=37489,al=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,El=36283,Tl=36284,Al=36285,Cl=36286;var Nr=2300,fo=2301,eo=2302,Sc=2303,wc=2400,Ec=2401,Tc=2402;var Yu=3200;var Qc=0,Zu=1,Jn="",Ht="srgb",fs="srgb-linear",Or="linear",bt="srgb";var ls=7680;var Ac=519,$u=512,Ju=513,Ku=514,Rl=515,ju=516,Qu=517,Il=518,ef=519,Cc=35044;var eh="300 es",Gn=2e3,Zs=2001;function Cd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=$s("canvas");return i.style.display="block",i}var Hh={},Js=null;function th(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=nf(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=nf(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Br(...i){let e=i.join(" ");e in Hh||(Hh[e]=!0,Ke(...i))}function sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[so]:ro,[ao]:co,[oo]:ho,[us]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:us},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Dr=Math.PI/180,Ks=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function Id(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function Ld(i,e=1){return e-Math.abs(nh(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Od(i,e){return i+Math.random()*(e-i)}function Bd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(Vh=i);let e=Vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(i){return i*Dr}function Hd(i){return i*Ks}function Vd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:Dr,RAD2DEG:Ks,generateUUID:ji,clamp:ct,euclideanModulo:nh,mapLinear:Id,inverseLerp:Pd,lerp:Lr,damp:Dd,pingpong:Ld,smoothstep:Ud,smootherstep:Fd,randInt:Nd,randFloat:Od,randFloatSpread:Bd,seededRandom:zd,degToRad:kd,radToDeg:Hd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:_n,denormalize:qs},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*v;p<0&&(u=-u,d=-d,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new P,Gh=new Vt,lt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],b=s[4],x=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*p+o*b+l*w,r[6]=a*m+o*x+l*C,r[1]=c*v+h*_+f*E,r[4]=c*p+h*b+f*w,r[7]=c*m+h*x+f*C,r[2]=u*v+d*_+g*E,r[5]=u*p+d*b+g*w,r[8]=u*m+d*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new lt,Wh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var gt=qd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=$s("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kl(s[a].image)):r.push(Kl(s[a]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Zd=0,jl=new P,pn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=cn,a=Ji,o=Pn,l=bn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ji(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=qc;pn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(d+1)/2,E=(m+1)/2,w=(h+u)/4,C=(f+v)/4,y=(g+p)/4;return b>x&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=C/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new pn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var et=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Jd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Fi.crossVectors(n,wn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Fi.crossVectors(n,wn)),Fi.normalize(),Aa.crossVectors(wn,Fi),s[0]=Fi.x,s[4]=Aa.x,s[8]=wn.x,s[1]=Fi.y,s[5]=Aa.y,s[9]=wn.y,s[2]=Fi.z,s[6]=Aa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],b=n[7],x=n[11],E=n[15],w=s[0],C=s[4],y=s[8],S=s[12],F=s[1],R=s[5],B=s[9],z=s[13],V=s[2],L=s[6],U=s[10],D=s[14],H=s[3],G=s[7],J=s[11],ne=s[15];return r[0]=a*w+o*F+l*V+c*H,r[4]=a*C+o*R+l*L+c*G,r[8]=a*y+o*B+l*U+c*J,r[12]=a*S+o*z+l*D+c*ne,r[1]=h*w+f*F+u*V+d*H,r[5]=h*C+f*R+u*L+d*G,r[9]=h*y+f*B+u*U+d*J,r[13]=h*S+f*z+u*D+d*ne,r[2]=g*w+v*F+p*V+m*H,r[6]=g*C+v*R+p*L+m*G,r[10]=g*y+v*B+p*U+m*J,r[14]=g*S+v*z+p*D+m*ne,r[3]=_*w+b*F+x*V+E*H,r[7]=_*C+b*R+x*L+E*G,r[11]=_*y+b*B+x*U+E*J,r[15]=_*S+b*z+x*D+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=l*d-c*u,b=o*d-c*f,x=o*u-l*f,E=a*d-c*h,w=a*u-l*h,C=a*f-o*h;return t*(v*_-p*b+m*x)-n*(g*_-p*E+m*w)+s*(g*b-v*E+m*C)-r*(g*x-v*w+p*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*o-n*a,b=t*l-s*a,x=t*c-r*a,E=n*l-s*o,w=n*c-r*o,C=s*c-r*l,y=h*v-f*g,S=h*p-u*g,F=h*m-d*g,R=f*p-u*v,B=f*m-d*v,z=u*m-d*p,V=_*z-b*B+x*R+E*F-w*S+C*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/V;return e[0]=(o*z-l*B+c*R)*L,e[1]=(s*B-n*z-r*R)*L,e[2]=(v*C-p*w+m*E)*L,e[3]=(u*w-f*C-d*E)*L,e[4]=(l*F-a*z-c*S)*L,e[5]=(t*z-s*F+r*S)*L,e[6]=(p*x-g*C-m*b)*L,e[7]=(h*C-u*x+d*b)*L,e[8]=(a*B-o*F+c*y)*L,e[9]=(n*F-t*B-r*y)*L,e[10]=(g*w-v*x+m*_)*L,e[11]=(f*x-h*w-d*_)*L,e[12]=(o*S-a*R-l*y)*L,e[13]=(t*R-n*S+s*y)*L,e[14]=(v*b-g*E-p*_)*L,e[15]=(h*E-f*b+u*_)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,p=a*f,m=o*f,_=l*c,b=l*h,x=l*f,E=n.x,w=n.y,C=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+x)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+m))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(g+b)*C,s[9]=(p-_)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Zs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Gn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Zs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new P,kn=new et,$d=new P(0,0,0),Jd=new P(1,1,1),Fi=new P,Aa=new P,wn=new P,qh=new et,Yh=new Vt,Ut=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ut.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,Zh=new P,Us=new Vt,gi=new et,Ca=new P,Er=new P,jd=new P,Qd=new Vt,$h=new P(1,0,0),Jh=new P(0,1,0),Kh=new P(0,0,1),jh={type:"added"},ep={type:"removed"},Fs={type:"childadded",child:null},Ql={type:"childremoved",child:null},rn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Ut,n=new Vt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new lt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Er,Ca,this.up):gi.lookAt(Ca,Er,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(gi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new P(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=nh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ec(a,r,e+1/3),this.g=ec(a,r,e),this.b=ec(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return gt.workingToColorSpace(dn.copy(this),e),Math.round(ct(dn.r*255,0,255))*65536+Math.round(ct(dn.g*255,0,255))*256+Math.round(ct(dn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ht){gt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Ra);let n=Lr(Ni.h,Ra.h,t),s=Lr(Ni.s,Ra.s,t),r=Lr(Ni.l,Ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ae;Ae.NAMES=af;var Hr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ut,this.environmentIntensity=1,this.environmentRotation=new Ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new P,xi=new P,tc=new P,_i=new P,Ns=new P,Os=new P,Qh=new P,nc=new P,ic=new P,sc=new P,rc=new It,ac=new It,oc=new It,Hi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),xi.subVectors(n,t),tc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(xi),l=Hn.dot(tc),c=xi.dot(xi),h=xi.dot(tc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),xi.subVectors(e,t),Hn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Hn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Os.subVectors(r,n),nc.subVectors(e,n);let l=Ns.dot(nc),c=Os.dot(nc);if(l<=0&&c<=0)return t.copy(n);ic.subVectors(e,s);let h=Ns.dot(ic),f=Os.dot(ic);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ns,a);sc.subVectors(e,r);let d=Ns.dot(sc),g=Os.dot(sc);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Os,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Qh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Qh,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(Ns,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Pa.subVectors(this.max,Tr),Bs.subVectors(e.a,Tr),zs.subVectors(e.b,Tr),ks.subVectors(e.c,Tr),Oi.subVectors(zs,Bs),Bi.subVectors(ks,zs),ss.subVectors(Bs,ks);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return!lc(t,Bs,zs,ks,Pa)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Bs,zs,ks,Pa))?!1:(Da.crossVectors(Oi,Bi),t=[Da.x,Da.y,Da.z],lc(t,Bs,zs,ks,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,Ia=new Xn,Bs=new P,zs=new P,ks=new P,Oi=new P,Bi=new P,ss=new P,Tr=new P,Pa=new P,Da=new P,rs=new P;function lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wt=new P,La=new ye,np=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}};var Vr=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=new Xn,Ar=new P,cc=new P,qn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(cc)),this.expandByPoint(Ar.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sp=0,Nn=new et,hc=new rn,Hs=new P,En=new Xn,Cr=new Xn,nn=new P,Pt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?Gr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(En.min,Cr.min),En.expandByPoint(nn),nn.addVectors(En.max,Cr.max),En.expandByPoint(nn)):(En.expandByPoint(Cr.min),En.expandByPoint(Cr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),nn.add(Hs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new P,l[y]=new P;let c=new P,h=new P,f=new P,u=new ye,d=new ye,g=new ye,v=new P,p=new P;function m(y,S,F){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,F),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,F),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[y].add(v),o[S].add(v),o[F].add(v),l[y].add(p),l[S].add(p),l[F].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let y=0,S=_.length;y<S;++y){let F=_[y],R=F.start,B=F.count;for(let z=R,V=R+B;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new P,x=new P,E=new P,w=new P;function C(y){E.fromBufferAttribute(s,y),w.copy(E);let S=o[y];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);let R=x.dot(l[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,R)}for(let y=0,S=_.length;y<S;++y){let F=_[y],R=F.start,B=F.count;for(let z=R,V=R+B;z<V;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new St(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rp=0,oi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=hs,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new P,uc=new P,Ua=new P,zi=new P,fc=new P,Fa=new P,dc=new P,er=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=zi.dot(this.direction),l=-zi.dot(Ua),c=zi.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(Ua,u),d}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){fc.subVectors(t,e),Fa.subVectors(n,e),dc.crossVectors(fc,Fa);let a=this.direction.dot(dc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(Fa.crossVectors(zi,Fa));if(l<0)return null;let c=o*this.direction.dot(fc.cross(zi));if(c<0||l+c>a)return null;let h=-o*zi.dot(dc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new et,as=new er,Na=new qn,tu=new P,Oa=new P,Ba=new P,za=new P,pc=new P,ka=new P,nu=new P,Ha=new P,xt=class extends rn{constructor(e=new Pt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(pc.fromBufferAttribute(f,e),a?ka.addScaledVector(pc,h):ka.addScaledVector(pc.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Na.containsPoint(as.origin)===!1&&(as.intersectSphere(Na,tu)===null||as.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),as.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,E=b;x<E;x+=3){let w=o.getX(x),C=o.getX(x+1),y=o.getX(x+2);s=Va(this,m,e,n,c,h,f,w,C,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=o.getX(p),b=o.getX(p+1),x=o.getX(p+2);s=Va(this,a,e,n,c,h,f,_,b,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,E=b;x<E;x+=3){let w=x,C=x+1,y=x+2;s=Va(this,m,e,n,c,h,f,w,C,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,b=p+1,x=p+2;s=Va(this,a,e,n,c,h,f,_,b,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ap(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wn,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Oa),i.getVertexPosition(l,Ba),i.getVertexPosition(c,za);let h=ap(i,e,t,n,Oa,Ba,za,nu);if(h){let f=new P;Hi.getBarycoord(nu,Oa,Ba,za,f),s&&(h.uv=Hi.getInterpolatedAttribute(s,o,l,c,f,new ye)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,o,l,c,f,new ye)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Hi.getNormal(Oa,Ba,za,u.normal),h.face=u,h.barycoord=f}return h}var iu=new P,su=new It,ru=new It,op=new P,au=new et,Ga=new P,mc=new qn,ou=new et,gc=new er,Wr=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bc,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),e.ray.intersectsSphere(mc)!==!1&&(ou.copy(s).invert(),gc.copy(e.ray).applyMatrix4(ou),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;su.fromBufferAttribute(s.attributes.skinIndex,e),ru.fromBufferAttribute(s.attributes.skinWeight,e),iu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ru.getComponent(r);if(a!==0){let o=su.getComponent(r);au.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(op.copy(iu).applyMatrix4(au),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},tr=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},nr=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lu=new et,lp=new et,Xr=class i{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:lp;lu.multiplyMatrices(o,t[r]),lu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nr(t,e,e,Pn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new tr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qr=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new et,cu=new et,Wa=[],hu=new Xn,cp=new et,Rr=new xt,Ir=new qn,Gi=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),hu.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ir.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),cu.multiplyMatrices(n,Vs),Rr.matrixWorld=cu,Rr.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,Yo,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new P,hp=new P,up=new lt,ii=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||up.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new qn,fp=new ye(.5,.5),Xa=new P,ir=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],b=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-g,E-_).normalize(),s[1].setComponents(c+a,d+h,m+g,E+_).normalize(),s[2].setComponents(c+o,d+f,m+v,E+b).normalize(),s[3].setComponents(c-o,d-f,m-v,E-b).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,d-u,m-p,E-x).normalize();else if(s[4].setComponents(c-l,d-u,m-p,E-x).normalize(),t===Gn)s[5].setComponents(c+l,d+u,m+p,E+x).normalize();else if(t===Zs)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=fp.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xo=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new et,Rc=new er,qa=new qn,Ya=new P,Yr=class extends rn{constructor(e=new Pt,t=new xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;uu.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let p=c.getX(g);Ya.fromBufferAttribute(f,p),fu(Ya,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Ya.fromBufferAttribute(f,g),fu(Ya,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(i,e,t,n,s,r,a){let o=Rc.distanceSqToPoint(i);if(o<t){let l=new P;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends pn{constructor(e=[],t=$i,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends pn{constructor(e,t,n=$n,s,r,a,o=sn,l=sn,c,h=ai,f=1){if(h!==ai&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_o=class extends Wi{constructor(e,t=$n,n=$i,s,r,a=sn,o=sn,l,c=ai){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function g(v,p,m,_,b,x,E,w,C,y,S){let F=x/C,R=E/y,B=x/2,z=E/2,V=w/2,L=C+1,U=y+1,D=0,H=0,G=new P;for(let J=0;J<U;J++){let ne=J*R-z;for(let K=0;K<L;K++){let _e=K*F-B;G[v]=_e*_,G[p]=ne*b,G[m]=V,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),f.push(K/C),f.push(1-J/y),D+=1}}for(let J=0;J<y;J++)for(let ne=0;ne<C;ne++){let K=u+ne+L*J,_e=u+ne+L*(J+1),$e=u+(ne+1)+L*(J+1),ce=u+(ne+1)+L*J;l.push(K,_e,ce),l.push(_e,$e,ce),H+=6}o.addGroup(d,H,S),d+=H,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Jr=class i extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,g=n*2+r,v=s+1,p=new P,m=new P;for(let _=0;_<=g;_++){let b=0,x=0,E=0,w=0;if(_<=n){let S=_/n,F=S*Math.PI/2;x=-h-e*Math.cos(F),E=e*Math.sin(F),w=-e*Math.cos(F),b=S*f}else if(_<=n+r){let S=(_-n)/r;x=-h+S*t,E=e,w=0,b=f+S*u}else{let S=(_-n-r)/n,F=S*Math.PI/2;x=h+e*Math.sin(F),E=e*Math.cos(F),w=e*Math.sin(F),b=f+u+S*f}let C=Math.max(0,Math.min(1,b/d)),y=0;_===0?y=.5/s:_===g&&(y=-.5/s);for(let S=0;S<=s;S++){let F=S/s,R=F*Math.PI*2,B=Math.sin(R),z=Math.cos(R);m.x=-E*z,m.y=x,m.z=E*B,o.push(m.x,m.y,m.z),p.set(-E*z,w,E*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(F+y,C)}if(_>0){let S=(_-1)*v;for(let F=0;F<s;F++){let R=S+F,B=S+F+1,z=_*v+F,V=_*v+F+1;a.push(R,B,z),a.push(B,V,z)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Rt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],p=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function _(){let x=new P,E=new P,w=0,C=(t-e)/n;for(let y=0;y<=r;y++){let S=[],F=y/r,R=F*(t-e)+e;for(let B=0;B<=s;B++){let z=B/s,V=z*l+o,L=Math.sin(V),U=Math.cos(V);E.x=R*L,E.y=-F*n+p,E.z=R*U,f.push(E.x,E.y,E.z),x.set(L,C,U).normalize(),u.push(x.x,x.y,x.z),d.push(z,1-F),S.push(g++)}v.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let F=v[S][y],R=v[S+1][y],B=v[S+1][y+1],z=v[S][y+1];(e>0||S!==0)&&(h.push(F,R,z),w+=3),(t>0||S!==r-1)&&(h.push(R,B,z),w+=3)}c.addGroup(m,w,0),m+=w}function b(x){let E=g,w=new ye,C=new P,y=0,S=x===!0?e:t,F=x===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*F,0),u.push(0,F,0),d.push(.5,.5),g++;let R=g;for(let B=0;B<=s;B++){let V=B/s*l+o,L=Math.cos(V),U=Math.sin(V);C.x=S*U,C.y=p*F,C.z=S*L,f.push(C.x,C.y,C.z),u.push(0,F,0),w.x=L*.5+.5,w.y=U*.5*F+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){let z=E+B,V=R+B;x===!0?h.push(V,V+1,z):h.push(V+1,V,z),y+=3}c.addGroup(m,y,x===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class i extends Rt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new P,x=new P,E=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],b),d(t[w+1],x),d(t[w+2],E),l(b,x,E,_)}function l(_,b,x,E){let w=E+1,C=[];for(let y=0;y<=w;y++){C[y]=[];let S=_.clone().lerp(x,y/w),F=b.clone().lerp(x,y/w),R=w-y;for(let B=0;B<=R;B++)B===0&&y===w?C[y][B]=S:C[y][B]=S.clone().lerp(F,B/R)}for(let y=0;y<w;y++)for(let S=0;S<2*(w-y)-1;S++){let F=Math.floor(S/2);S%2===0?(u(C[y][F+1]),u(C[y+1][F]),u(C[y][F])):(u(C[y][F+1]),u(C[y+1][F+1]),u(C[y+1][F]))}}function c(_){let b=new P;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(x,1-E)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){let b=a[_+0],x=a[_+2],E=a[_+4],w=Math.max(b,x,E),C=Math.min(b,x,E);w>.9&&C<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){let _=new P,b=new P,x=new P,E=new P,w=new ye,C=new ye,y=new ye;for(let S=0,F=0;S<r.length;S+=9,F+=6){_.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[F+0],a[F+1]),C.set(a[F+2],a[F+3]),y.set(a[F+4],a[F+5]),E.copy(_).add(b).add(x).divideScalar(3);let R=p(E);v(w,F+0,_,R),v(C,F+2,b,R),v(y,F+4,x,R)}}function v(_,b,x,E){E<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Kr=class i extends vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends sr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Za=new P,_c=new ih,vc=new ih,yc=new ih,Ei=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Za.subVectors(s[0],s[1]).add(s[0]),c=Za);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),_c.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,p),vc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,p),yc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),vc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),yc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(_c.calc(l),vc.calc(l),yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function dp(i,e){let t=1-i;return t*t*e}function pp(i,e){return 2*(1-i)*i*e}function mp(i,e){return i*i*e}function Ur(i,e,t,n){return dp(i,e)+pp(i,t)+mp(i,n)}function gp(i,e){let t=1-i;return t*t*t*e}function xp(i,e){let t=1-i;return 3*t*t*i*e}function _p(i,e){return 3*(1-i)*i*i*e}function vp(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return gp(i,e)+xp(i,t)+_p(i,n)+vp(i,s)}var jr=class extends Cn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Cn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends Cn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Cn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Cn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Cn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(du(o,l.x,c.x,h.x,f.x),du(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},So=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:Ei,CubicBezierCurve:jr,CubicBezierCurve3:Mo,EllipseCurve:sr,LineCurve:Qr,LineCurve3:bo,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ta,SplineCurve:na}),wo=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new So[s.type]().fromJSON(s))}return this}},ia=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ea(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jr(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new sr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},li=class extends ia{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}};function yp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=of(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ep(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return sa(r,a,t,o,l,c,0),a}function of(i,e,t,n,s){let r;if(s===Np(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=pu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pu(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(aa(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ip(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bp(i,n,s,r):Mp(i)){e.push(l.i,i.i,c.i),aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Sp(ds(i),e),sa(i,e,t,n,s,r,2)):a===2&&wp(i,e,t,n,s,r):sa(ds(i),e,t,n,s,r,1);break}}}function Mp(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Pr(s,o,r,l,a,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),v=Math.max(o,l,c),p=Math.max(h,f,u),m=Ic(d,g,e,t,n),_=Ic(v,p,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Pr(o,h,l,f,c,u,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Pr(o,h,l,f,c,u,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Pr(o,h,l,f,c,u,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Pr(o,h,l,f,c,u,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rr(n,s)&&cf(n,t,t.next,s)&&ra(n,s)&&ra(s,n)&&(e.push(n.i,t.i,s.i),aa(t),aa(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function wp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lp(a,o)){let l=hf(a,o);a=ds(a,a.next),l=ds(l,l.next),sa(a,e,t,n,s,r,0),sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ep(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dp(c))}s.sort(Tp);for(let r=0;r<s.length;r++)t=Ap(s[r],t);return t}function Tp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ap(i,e){let t=Cp(i,e);if(!t)return e;let n=hf(t,i);return ds(n,n.next),ds(t,t.next)}function Cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ra(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Rp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Rp(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Ip(i,e,t,n){let s=i;do s.z===0&&(s.z=Ic(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pp(s)}function Pp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ic(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&lf(i,e,t,n,s,r,a,o)}function Lp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Up(i,e)&&(ra(i,e)&&ra(e,i)&&Fp(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||rr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function cf(i,e,t,n){let s=Ja(Ft(i,e,t)),r=Ja(Ft(i,e,n)),a=Ja(Ft(t,n,i)),o=Ja(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&$a(i,t,e)||r===0&&$a(i,n,e)||a===0&&$a(t,i,n)||o===0&&$a(t,e,n))}function $a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function Up(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ra(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Fp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=Pc(i.i,i.x,i.y),n=Pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pu(i,e,t,n){let s=Pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Np(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dc=class{static triangulate(e,t,n=2){return yp(e,t,n)}},cs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mu(e),gu(n,e);let a=e.length;t.forEach(mu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gu(n,t[l]);let o=Dc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ti=class i extends Pt{constructor(e=new li([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Op,b,x=!1,E,w,C,y;if(m){b=m.getSpacedPoints(h),x=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,Q),w=new P,C=new P,y=new P}u||(p=0,d=0,g=0,v=0);let S=o.extractPoints(c),F=S.shape,R=S.holes;if(!cs.isClockWise(F)){F=F.reverse();for(let Q=0,ae=R.length;Q<ae;Q++){let se=R[Q];cs.isClockWise(se)&&(R[Q]=se.reverse())}}function z(Q){let se=10000000000000001e-36,Me=Q[0];for(let I=1;I<=Q.length;I++){let He=I%Q.length,be=Q[He],Ze=be.x-Me.x,ge=be.y-Me.y,A=Ze*Ze+ge*ge,M=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Me.x),Math.abs(Me.y)),O=se*M*M;if(A<=O){Q.splice(He,1),I--;continue}Me=be}}z(F),R.forEach(z);let V=R.length,L=F;for(let Q=0;Q<V;Q++){let ae=R[Q];F=F.concat(ae)}function U(Q,ae,se){return ae||Qe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ae,se)}let D=F.length;function H(Q,ae,se){let Me,I,He,be=Q.x-ae.x,Ze=Q.y-ae.y,ge=se.x-Q.x,A=se.y-Q.y,M=be*be+Ze*Ze,O=be*A-Ze*ge;if(Math.abs(O)>Number.EPSILON){let Z=Math.sqrt(M),te=Math.sqrt(ge*ge+A*A),$=ae.x-Ze/Z,Le=ae.y+be/Z,ve=se.x-A/te,Xe=se.y+ge/te,Ge=((ve-$)*A-(Xe-Le)*ge)/(be*A-Ze*ge);Me=$+be*Ge-Q.x,I=Le+Ze*Ge-Q.y;let le=Me*Me+I*I;if(le<=2)return new ye(Me,I);He=Math.sqrt(le/2)}else{let Z=!1;be>Number.EPSILON?ge>Number.EPSILON&&(Z=!0):be<-Number.EPSILON?ge<-Number.EPSILON&&(Z=!0):Math.sign(Ze)===Math.sign(A)&&(Z=!0),Z?(Me=-Ze,I=be,He=Math.sqrt(M)):(Me=be,I=Ze,He=Math.sqrt(M/2))}return new ye(Me/He,I/He)}let G=[];for(let Q=0,ae=L.length,se=ae-1,Me=Q+1;Q<ae;Q++,se++,Me++)se===ae&&(se=0),Me===ae&&(Me=0),G[Q]=H(L[Q],L[se],L[Me]);let J=[],ne,K=G.concat();for(let Q=0,ae=V;Q<ae;Q++){let se=R[Q];ne=[];for(let Me=0,I=se.length,He=I-1,be=Me+1;Me<I;Me++,He++,be++)He===I&&(He=0),be===I&&(be=0),ne[Me]=H(se[Me],se[He],se[be]);J.push(ne),K=K.concat(ne)}let _e;if(p===0)_e=cs.triangulateShape(L,R);else{let Q=[],ae=[];for(let se=0;se<p;se++){let Me=se/p,I=d*Math.cos(Me*Math.PI/2),He=g*Math.sin(Me*Math.PI/2)+v;for(let be=0,Ze=L.length;be<Ze;be++){let ge=U(L[be],G[be],He);we(ge.x,ge.y,-I),Me===0&&Q.push(ge)}for(let be=0,Ze=V;be<Ze;be++){let ge=R[be];ne=J[be];let A=[];for(let M=0,O=ge.length;M<O;M++){let Z=U(ge[M],ne[M],He);we(Z.x,Z.y,-I),Me===0&&A.push(Z)}Me===0&&ae.push(A)}}_e=cs.triangulateShape(Q,ae)}let $e=_e.length,ce=g+v;for(let Q=0;Q<D;Q++){let ae=u?U(F[Q],K[Q],ce):F[Q];x?(C.copy(E.normals[0]).multiplyScalar(ae.x),w.copy(E.binormals[0]).multiplyScalar(ae.y),y.copy(b[0]).add(C).add(w),we(y.x,y.y,y.z)):we(ae.x,ae.y,0)}for(let Q=1;Q<=h;Q++)for(let ae=0;ae<D;ae++){let se=u?U(F[ae],K[ae],ce):F[ae];x?(C.copy(E.normals[Q]).multiplyScalar(se.x),w.copy(E.binormals[Q]).multiplyScalar(se.y),y.copy(b[Q]).add(C).add(w),we(y.x,y.y,y.z)):we(se.x,se.y,f/h*Q)}for(let Q=p-1;Q>=0;Q--){let ae=Q/p,se=d*Math.cos(ae*Math.PI/2),Me=g*Math.sin(ae*Math.PI/2)+v;for(let I=0,He=L.length;I<He;I++){let be=U(L[I],G[I],Me);we(be.x,be.y,f+se)}for(let I=0,He=R.length;I<He;I++){let be=R[I];ne=J[I];for(let Ze=0,ge=be.length;Ze<ge;Ze++){let A=U(be[Ze],ne[Ze],Me);x?we(A.x,A.y+b[h-1].y,b[h-1].x+se):we(A.x,A.y,f+se)}}}q(),re();function q(){let Q=s.length/3;if(u){let ae=0,se=D*ae;for(let Me=0;Me<$e;Me++){let I=_e[Me];Ee(I[2]+se,I[1]+se,I[0]+se)}ae=h+p*2,se=D*ae;for(let Me=0;Me<$e;Me++){let I=_e[Me];Ee(I[0]+se,I[1]+se,I[2]+se)}}else{for(let ae=0;ae<$e;ae++){let se=_e[ae];Ee(se[2],se[1],se[0])}for(let ae=0;ae<$e;ae++){let se=_e[ae];Ee(se[0]+D*h,se[1]+D*h,se[2]+D*h)}}n.addGroup(Q,s.length/3-Q,0)}function re(){let Q=s.length/3,ae=0;ie(L,ae),ae+=L.length;for(let se=0,Me=R.length;se<Me;se++){let I=R[se];ie(I,ae),ae+=I.length}n.addGroup(Q,s.length/3-Q,1)}function ie(Q,ae){let se=Q.length;for(;--se>=0;){let Me=se,I=se-1;I<0&&(I=Q.length-1);for(let He=0,be=h+p*2;He<be;He++){let Ze=D*He,ge=D*(He+1),A=ae+Me+Ze,M=ae+I+Ze,O=ae+I+ge,Z=ae+Me+ge;Ie(A,M,O,Z)}}}function we(Q,ae,se){l.push(Q),l.push(ae),l.push(se)}function Ee(Q,ae,se){Be(Q),Be(ae),Be(se);let Me=s.length/3,I=_.generateTopUV(n,s,Me-3,Me-2,Me-1);Pe(I[0]),Pe(I[1]),Pe(I[2])}function Ie(Q,ae,se,Me){Be(Q),Be(ae),Be(Me),Be(ae),Be(se),Be(Me);let I=s.length/3,He=_.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);Pe(He[0]),Pe(He[1]),Pe(He[3]),Pe(He[1]),Pe(He[2]),Pe(He[3])}function Be(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Pe(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new So[s.type]().fromJSON(s)),new i(n,e.options)}},Op={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-f),new ye(u,1-g),new ye(v,1-m)]:[new ye(o,1-l),new ye(h,1-f),new ye(d,1-g),new ye(p,1-m)]}};function Bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ar=class i extends Pt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new P,u=new ye,d=new P,g=new P,v=new P,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=t;_++){let b=n+_*h*s,x=Math.sin(b),E=Math.cos(b);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*x,f.y=e[w].y,f.z=e[w].x*E,a.push(f.x,f.y,f.z),u.x=_/t,u.y=w/(e.length-1),o.push(u.x,u.y);let C=l[3*w+0]*x,y=l[3*w+1],S=l[3*w+0]*E;c.push(C,y,S)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let x=b+_*e.length,E=x,w=x+e.length,C=x+e.length+1,y=x+1;r.push(E,w,y),r.push(C,y,w)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*u-a;for(let b=0;b<c;b++){let x=b*f-r;g.push(x,-_,0),v.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,x=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;d.push(b,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pt=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,u=new P,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],b=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t;f.x=-e*Math.cos(s+w*r)*Math.sin(a+b*o),f.y=e*Math.cos(a+b*o),f.z=e*Math.sin(s+w*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(w+x,1-b),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=h[m][_+1],x=h[m][_],E=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&d.push(b,x,w),(m!==n-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,g=new P;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,b=(s+1)*(v-1)+p,x=(s+1)*v+p;l.push(m,_,x),l.push(_,b,x)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xi=class i extends Pt{constructor(e=new ta(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ye,h=new P,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),_(),m()}function p(b){h=e.getPointAt(b/t,h);let x=a.normals[b],E=a.binormals[b];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,y=Math.sin(C),S=-Math.cos(C);l.x=S*x.x+y*E.x,l.y=S*x.y+y*E.y,l.z=S*x.z+y*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){let E=(s+1)*(b-1)+(x-1),w=(s+1)*b+(x-1),C=(s+1)*b+x,y=(s+1)*(b-1)+x;g.push(E,w,y),g.push(w,C,y)}}function _(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)c.x=b/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new So[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var oa=class extends oi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ae(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var uf={clone:_s,merge:mn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Eo=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},or=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var To=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*n-t;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[c+E]+b*a[l+E]+x*a[f+E];return r}},Ro=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Io=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(n-t)/(s-t),p=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*v;return r}let d=o*2,g=e-1;for(let v=0;v!==o;++v){let p=a[c+v],m=a[l+v],_=g*d+v*2,b=u[_],x=u[_+1],E=e*d+v*2,w=f[E],C=f[E+1],y=(n-t)/(s-t),S,F,R,B,z;for(let V=0;V<8;V++){S=y*y,F=S*y,R=1-y,B=R*R,z=B*R;let U=z*t+3*B*y*b+3*R*S*w+F*s-n;if(Math.abs(U)<1e-10)break;let D=3*B*(b-t)+6*R*y*(w-b)+3*S*(s-w);if(Math.abs(D)<1e-10)break;y=y-U/D,y=Math.max(0,Math.min(1,y))}r[v]=z*p+3*B*y*x+3*R*S*C+F*m}return r}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case Sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Rd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=fo;var Yi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Nr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="color";var Lo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="number";var Uo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Nr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="vector";var to={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var No=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new No,lr=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,Oo=class extends lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=to.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Gs.get(a);f===void 0&&(f=[],Gs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=$s("img");function l(){h(),t&&t(this);let f=Gs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),to.remove(`image:${e}`);let u=Gs.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),to.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ca=class extends lr{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new Oo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cr=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ps=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mc=new et,_u=new P,vu=new P,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Zs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new P,Qa=new Vt,ni=new P,ha=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ja,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new P,yu=new ye,Mu=new ye,Yt=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Mu),t.subVectors(Mu,yu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lc=class extends Bo{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hr=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends Bo{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=-90,Xs=1,zo=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new Yt(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new Yt(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rh="\\[\\]\\.:\\/",Vp=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",Gp="[^"+rh.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",ah),Xp=/(WCOD+)?/.source.replace("WCOD",Gp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),$p=["material","materials","bones","map"],Fc=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Fc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);function oh(i,e,t,n){let s=Jp(n);switch(t){case Kc:return i*e;case Yo:return i*e/s.components*s.byteLength;case Zo:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:case el:return Math.max(i,16)*Math.max(e,8)/4;case Ko:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jp(i){switch(i){case bn:case Yc:return{byteLength:1,components:1};case fr:case Zc:case ui:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case $n:case Wo:case In:return{byteLength:4,components:1};case $c:case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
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
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Qp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:_m,color_pars_fragment:vm,color_pars_vertex:ym,color_vertex:Mm,common:bm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Im,envmap_fragment:Pm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Lm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Xm,envmap_vertex:Fm,fog_vertex:Nm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Hm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:$m,lights_physical_fragment:Jm,lights_physical_pars_fragment:Km,lights_fragment_begin:jm,lights_fragment_maps:Qm,lights_fragment_end:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:y0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:C0,project_vertex:R0,dithering_fragment:I0,dithering_pars_fragment:P0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:N0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:Z0,uv_pars_vertex:$0,uv_vertex:J0,worldpos_vertex:K0,background_vert:j0,background_frag:Q0,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:ag,distance_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Ig,sprite_frag:Pg},Te={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},di={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};di.physical={uniforms:mn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Pl={r:0,b:0,g:0},vs=new Ut,Dg=new et;function Lg(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let x=_.backgroundBlurriness>0;b=e.get(b,x)}return b}function g(_){let b=!1,x=d(_);x===null?p(a,o):x&&x.isColor&&(p(x,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){let x=d(b);x&&(x.isCubeTexture||x.mapping===da)?(c===void 0&&(c=new xt(new Nt(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:_s(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(vs)),c.material.toneMapped=gt.getTransfer(x.colorSpace)!==bt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xt(new Zt(2,2),new an({name:"BackgroundMaterial",uniforms:_s(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=gt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(Pl,sh(i)),t.buffers.color.setClear(Pl.r,Pl.g,Pl.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Ug(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,B,z,V,L){let U=!1,D=f(R,V,z,B);r!==D&&(r=D,c(r.object)),U=d(R,V,z,L),U&&g(R,V,z,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(R,B,z,V),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,B,z,V){let L=V.wireframe===!0,U=n[B.id];U===void 0&&(U={},n[B.id]=U);let D=R.isInstancedMesh===!0?R.id:0,H=U[D];H===void 0&&(H={},U[D]=H);let G=H[z.id];G===void 0&&(G={},H[z.id]=G);let J=G[L];return J===void 0&&(J=u(l()),G[L]=J),J}function u(R){let B=[],z=[],V=[];for(let L=0;L<t;L++)B[L]=0,z[L]=0,V[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:V,object:R,attributes:{},index:null}}function d(R,B,z,V){let L=r.attributes,U=B.attributes,D=0,H=z.getAttributes();for(let G in H)if(H[G].location>=0){let ne=L[G],K=U[G];if(K===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),ne===void 0||ne.attribute!==K||K&&ne.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==V}function g(R,B,z,V){let L={},U=B.attributes,D=0,H=z.getAttributes();for(let G in H)if(H[G].location>=0){let ne=U[G];ne===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let K={};K.attribute=ne,ne&&ne.data&&(K.data=ne.data),L[G]=K,D++}r.attributes=L,r.attributesNum=D,r.index=V}function v(){let R=r.newAttributes;for(let B=0,z=R.length;B<z;B++)R[B]=0}function p(R){m(R,0)}function m(R,B){let z=r.newAttributes,V=r.enabledAttributes,L=r.attributeDivisors;z[R]=1,V[R]===0&&(i.enableVertexAttribArray(R),V[R]=1),L[R]!==B&&(i.vertexAttribDivisor(R,B),L[R]=B)}function _(){let R=r.newAttributes,B=r.enabledAttributes;for(let z=0,V=B.length;z<V;z++)B[z]!==R[z]&&(i.disableVertexAttribArray(z),B[z]=0)}function b(R,B,z,V,L,U,D){D===!0?i.vertexAttribIPointer(R,B,z,L,U):i.vertexAttribPointer(R,B,z,V,L,U)}function x(R,B,z,V){v();let L=V.attributes,U=z.getAttributes(),D=B.defaultAttributeValues;for(let H in U){let G=U[H];if(G.location>=0){let J=L[H];if(J===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let ne=J.normalized,K=J.itemSize,_e=e.get(J);if(_e===void 0)continue;let $e=_e.buffer,ce=_e.type,q=_e.bytesPerElement,re=ce===i.INT||ce===i.UNSIGNED_INT||J.gpuType===Wo;if(J.isInterleavedBufferAttribute){let ie=J.data,we=ie.stride,Ee=J.offset;if(ie.isInstancedInterleavedBuffer){for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie,ie.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)p(G.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ie=0;Ie<G.locationSize;Ie++)b(G.location+Ie,K/G.locationSize,ce,ne,we*q,(Ee+K/G.locationSize*Ie)*q,re)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie,J.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<G.locationSize;ie++)p(G.location+ie);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let ie=0;ie<G.locationSize;ie++)b(G.location+ie,K/G.locationSize,ce,ne,K*q,K/G.locationSize*ie*q,re)}}else if(D!==void 0){let ne=D[H];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(G.location,ne);break;case 3:i.vertexAttrib3fv(G.location,ne);break;case 4:i.vertexAttrib4fv(G.location,ne);break;default:i.vertexAttrib1fv(G.location,ne)}}}}_()}function E(){S();for(let R in n){let B=n[R];for(let z in B){let V=B[z];for(let L in V){let U=V[L];for(let D in U)h(U[D].object),delete U[D];delete V[L]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let B=n[R.id];for(let z in B){let V=B[z];for(let L in V){let U=V[L];for(let D in U)h(U[D].object),delete U[D];delete V[L]}}delete n[R.id]}function C(R){for(let B in n){let z=n[B];for(let V in z){let L=z[V];if(L[R.id]===void 0)continue;let U=L[R.id];for(let D in U)h(U[D].object),delete U[D];delete L[R.id]}}}function y(R){for(let B in n){let z=n[B],V=R.isInstancedMesh===!0?R.id:0,L=z[V];if(L!==void 0){for(let U in L){let D=L[U];for(let H in D)h(D[H].object),delete D[H];delete L[U]}delete z[V],Object.keys(z).length===0&&delete n[B]}}}function S(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:F,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Fg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ng(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let y=C===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==In&&!y)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,maxSamples:E,samples:w}}function Og(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,b=_*4,x=m.clippingState||null;l.value=x,x=h(g,u,b,d);for(let E=0;E!==b;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,x=d;b!==v;++b,x+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Qi=4,df=[.125,.215,.35,.446,.526,.582],Ms=20,Bg=256,va=new hr,pf=new Ae,lh=null,ch=0,hh=0,uh=!1,zg=new P,gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zg}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ui,format:Pn,colorSpace:fs,depthBuffer:!1},s=mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=kg(r)),this._blurMaterial=Vg(r,e,t),this._ggxMaterial=Hg(r,e,t)}return s}_compileMaterial(e){let t=new xt(new Pt,e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,n,s,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(pf),f.toneMapping=Zn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new Nt,new An({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,m=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,m=!0):(p.color.copy(pf),m=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;pr(s,x*E,b>2?E:0,E,E),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$i||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,va)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:g}=this,v=this._sizeLods[n],p=3*v*(n>g-Qi?n-g+Qi:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,pr(r,p,m,3*v,2*v),s.setRenderTarget(r),s.render(o,va),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,pr(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(o,va)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Ms;p>Ms&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ms}`);let m=[],_=0;for(let C=0;C<Ms;++C){let y=C/v,S=Math.exp(-y*y/2);m.push(S),C===0?_+=S:C<p&&(_+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let x=this._sizeLods[s],E=3*x*(s>b-Qi?s-b+Qi:0),w=4*(this._cubeSize-x);pr(t,E,w,3*x,2*x),l.setRenderTarget(t),l.render(f,va)}};function kg(i){let e=[],t=[],n=[],s=i,r=i-Qi+1+df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Qi?l=df[a-i+Qi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),b=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,y=w>2?0:-1,S=[C,y,0,C+2/3,y,0,C+2/3,y+1,0,C,y,0,C+2/3,y+1,0,C,y+1,0];_.set(S,v*g*w),b.set(u,p*g*w);let F=[w,w,w,w,w,w];x.set(F,m*g*w)}let E=new Pt;E.setAttribute("position",new St(_,v)),E.setAttribute("uv",new St(b,p)),E.setAttribute("faceIndex",new St(x,m)),n.push(new xt(E,null)),s>Qi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function mf(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hg(i,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Vg(i,e,t){let n=new Float32Array(Ms),s=new P(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function gf(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function xf(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}var Ll=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:hi});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=cn),new zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Gg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ho||d===Vo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Ll(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,g=d===Ho||d===Vo,v=d===$i||d===gs;if(g||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new gr(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new gr(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Ho?u.mapping=$i:d===Vo&&(u.mapping=gs),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Br("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(g===void 0)return;if(d!==null){let _=d.array;v=d.version;for(let b=0,x=_.length;b<x;b+=3){let E=_[b+0],w=_[b+1],C=_[b+2];u.push(E,w,w,C,C,E)}}else{let _=g.array;v=g.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let E=b+0,w=b+1,C=b+2;u.push(E,w,w,C,C,E)}}let p=new(g.count>=65535?Gr:Vr)(u,1);p.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function qg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function f(u,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*v[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Yg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*f),C=new zr(w,x,E,f);C.type=In,C.needsUpdate=!0;let y=b*4;for(let F=0;F<f;F++){let R=p[F],B=m[F],z=_[F],V=x*E*4*F;for(let L=0;L<R.count;L++){let U=L*y;d===!0&&(s.fromBufferAttribute(R,L),w[V+U+0]=s.x,w[V+U+1]=s.y,w[V+U+2]=s.z,w[V+U+3]=0),g===!0&&(s.fromBufferAttribute(B,L),w[V+U+4]=s.x,w[V+U+5]=s.y,w[V+U+6]=s.z,w[V+U+7]=0),v===!0&&(s.fromBufferAttribute(z,L),w[V+U+8]=s.x,w[V+U+9]=s.y,w[V+U+10]=s.z,w[V+U+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ye(x,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Jg={[kc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[ms]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function Kg(i,e,t,n,s){let r=new Tn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Tn(e,t,{type:ui,depthBuffer:!1,stencilBuffer:!1}),o=new Pt;o.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ot([0,2,0,0,2,0],2));let l=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new xt(o,l),h=new hr(-1,1,1,-1,0,1),f=null,u=null,d=!1,g,v=null,p=[],m=!1;this.setSize=function(_,b){r.setSize(_,b),a.setSize(_,b);for(let x=0;x<p.length;x++){let E=p[x];E.setSize&&E.setSize(_,b)}},this.setEffects=function(_){p=_,m=p.length>0&&p[0].isRenderPass===!0;let b=r.width,x=r.height;for(let E=0;E<p.length;E++){let w=p[E];w.setSize&&w.setSize(b,x)}},this.begin=function(_,b){if(d||_.toneMapping===Zn&&p.length===0)return!1;if(v=b,b!==null){let x=b.width,E=b.height;(r.width!==x||r.height!==E)&&this.setSize(x,E)}return m===!1&&_.setRenderTarget(r),g=_.toneMapping,_.toneMapping=Zn,!0},this.hasRenderPass=function(){return m},this.end=function(_,b){_.toneMapping=g,d=!0;let x=r,E=a;for(let w=0;w<p.length;w++){let C=p[w];if(C.enabled!==!1&&(C.render(_,E,x,b),C.needsSwap!==!1)){let y=x;x=E,E=y}}if(f!==_.outputColorSpace||u!==_.toneMapping){f=_.outputColorSpace,u=_.toneMapping,l.defines={},gt.getTransfer(f)===bt&&(l.defines.SRGB_TRANSFER="");let w=Jg[u];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(v),_.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Nf=new pn,ph=new Wi(1,1),Of=new zr,Bf=new go,zf=new Zr,_f=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),jt(t,n)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),jt(t,n)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),jt(t,n)}}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=t.isReversedDepthBuffer()?Il:Rl,r=ph):r=Nf,t.setTexture2D(e||r,s)}function px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zf,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function xx(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function _x(i,e){i.uniform1fv(this.addr,e)}function vx(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function yx(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function bx(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sx(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ex(i,e){i.uniform1iv(this.addr,e)}function Tx(i,e){i.uniform2iv(this.addr,e)}function Ax(i,e){i.uniform3iv(this.addr,e)}function Cx(i,e){i.uniform4iv(this.addr,e)}function Rx(i,e){i.uniform1uiv(this.addr,e)}function Ix(i,e){i.uniform2uiv(this.addr,e)}function Px(i,e){i.uniform3uiv(this.addr,e)}function Dx(i,e){i.uniform4uiv(this.addr,e)}function Lx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ph:a=Nf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ux(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function Fx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zf,r[a])}function Nx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function Ox(i){switch(i){case 5126:return _x;case 35664:return vx;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Cx;case 5125:return Rx;case 36294:return Ix;case 36295:return Px;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Nx}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xx(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ox(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function Bx(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),a=fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new mh(o,i,e):new gh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new xh(o),Sf(t,f)),t=f}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Bx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zx=37297,kx=0;function Hx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ef=new lt;function Vx(i){gt._getMatrix(Ef,gt.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hx(i.getShaderSource(e),o)}else return r}function Gx(i,e){let t=Vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Wx={[kc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[ms]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Gc]:"Custom"};function Xx(i,e){let t=Wx[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new P;function qx(){gt.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ma(i){return i!==""}function Af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(Jx,jx)}var Kx=new Map;function jx(i,e){let t=ut[e];if(t===void 0){let n=Kx.get(e);if(n!==void 0)t=ut[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(Qx,e_)}function e_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var t_={[Ai]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function n_(i){return t_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[$i]:"ENVMAP_TYPE_CUBE",[gs]:"ENVMAP_TYPE_CUBE",[da]:"ENVMAP_TYPE_CUBE_UV"};function s_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":i_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var r_={[gs]:"ENVMAP_MODE_REFRACTION"};function a_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o_={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function l_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o_[i.combine]||"ENVMAP_BLENDING_NONE"}function c_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n_(t),c=s_(t),h=a_(t),f=l_(t),u=c_(t),d=Yx(t),g=Zx(r),v=s.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(p=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Gx("linearToOutputTexel",t.outputColorSpace),qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=_h(a),a=Af(a,t),a=Cf(a,t),o=_h(o),o=Af(o,t),o=Cf(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+p+a,x=_+m+o,E=wf(s,s.VERTEX_SHADER,b),w=wf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(w)||"",L=B.trim(),U=z.trim(),D=V.trim(),H=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,w);else{let J=Tf(s,E,"vertex"),ne=Tf(s,w,"fragment");Qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+J+`
`+ne)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(U===""||D==="")&&(G=!1);G&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:D,prefix:m}})}s.deleteShader(E),s.deleteShader(w),y=new mr(s,v),S=$x(s,v)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,zx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var u_=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function f_(i,e,t,n,s,r){let a=new kr,o=new vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,S,F,R,B){let z=R.fog,V=B.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||L,U),H=D&&D.mapping===da?D.image.height:null,G=d[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Ke("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=J!==void 0?J.length:0,K=0;V.morphAttributes.position!==void 0&&(K=1),V.morphAttributes.normal!==void 0&&(K=2),V.morphAttributes.color!==void 0&&(K=3);let _e,$e,ce,q;if(G){let yt=di[G];_e=yt.vertexShader,$e=yt.fragmentShader}else _e=y.vertexShader,$e=y.fragmentShader,o.update(y),ce=o.getVertexShaderID(y),q=o.getFragmentShaderID(y);let re=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,Ee=B.isBatchedMesh===!0,Ie=!!y.map,Be=!!y.matcap,Pe=!!D,Q=!!y.aoMap,ae=!!y.lightMap,se=!!y.bumpMap,Me=!!y.normalMap,I=!!y.displacementMap,He=!!y.emissiveMap,be=!!y.metalnessMap,Ze=!!y.roughnessMap,ge=y.anisotropy>0,A=y.clearcoat>0,M=y.dispersion>0,O=y.iridescence>0,Z=y.sheen>0,te=y.transmission>0,$=ge&&!!y.anisotropyMap,Le=A&&!!y.clearcoatMap,ve=A&&!!y.clearcoatNormalMap,Xe=A&&!!y.clearcoatRoughnessMap,Ge=O&&!!y.iridescenceMap,le=O&&!!y.iridescenceThicknessMap,pe=Z&&!!y.sheenColorMap,ze=Z&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,De=!!y.specularColorMap,nt=!!y.specularIntensityMap,N=te&&!!y.transmissionMap,xe=te&&!!y.thicknessMap,me=!!y.gradientMap,Fe=!!y.alphaMap,fe=y.alphaTest>0,j=!!y.alphaHash,ke=!!y.extensions,tt=Zn;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(tt=i.toneMapping);let wt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:_e,fragmentShader:$e,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:fs,alphaToCoverage:!!y.alphaToCoverage,map:Ie,matcap:Be,envMap:Pe,envMapMode:Pe&&D.mapping,envMapCubeUVHeight:H,aoMap:Q,lightMap:ae,bumpMap:se,normalMap:Me,displacementMap:I,emissiveMap:He,normalMapObjectSpace:Me&&y.normalMapType===Zu,normalMapTangentSpace:Me&&y.normalMapType===Qc,metalnessMap:be,roughnessMap:Ze,anisotropy:ge,anisotropyMap:$,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:ve,clearcoatRoughnessMap:Xe,dispersion:M,iridescence:O,iridescenceMap:Ge,iridescenceThicknessMap:le,sheen:Z,sheenColorMap:pe,sheenRoughnessMap:ze,specularMap:Ne,specularColorMap:De,specularIntensityMap:nt,transmission:te,transmissionMap:N,thicknessMap:xe,gradientMap:me,opaque:y.transparent===!1&&y.blending===hs&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:fe,alphaHash:j,combine:y.combine,mapUv:Ie&&g(y.map.channel),aoMapUv:Q&&g(y.aoMap.channel),lightMapUv:ae&&g(y.lightMap.channel),bumpMapUv:se&&g(y.bumpMap.channel),normalMapUv:Me&&g(y.normalMap.channel),displacementMapUv:I&&g(y.displacementMap.channel),emissiveMapUv:He&&g(y.emissiveMap.channel),metalnessMapUv:be&&g(y.metalnessMap.channel),roughnessMapUv:Ze&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:Le&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(y.sheenRoughnessMap.channel),specularMapUv:Ne&&g(y.specularMap.channel),specularColorMapUv:De&&g(y.specularColorMap.channel),specularIntensityMapUv:nt&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:Fe&&g(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Me||ge),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(Ie||Fe),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:K,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ie&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:He&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_t,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&y.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)S.push(F),S.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(m(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let S=d[y.type],F;if(S){let R=di[S];F=uf.clone(R.uniforms)}else F=y.uniforms;return F}function x(y,S){let F=h.get(S);return F!==void 0?++F.usedTimes:(F=new h_(i,S,y,s),c.push(F),h.set(S,F)),F}function E(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:b,acquireProgram:x,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function d_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,v,p,m){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=m),e++,_}function l(u,d,g,v,p,m){let _=o(u,d,g,v,p,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(u,d,g,v,p,m){let _=o(u,d,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||p_),n.length>1&&n.sort(d||Pf),s.length>1&&s.sort(d||Pf)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function m_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Df,i.set(n,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ae};break;case"SpotLight":t={position:new P,direction:new P,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var __=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y_(i){let e=new g_,t=x_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new et,a=new et;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,b=0,x=0,E=0,w=0,C=0;c.sort(v_);for(let S=0,F=c.length;S<F;S++){let R=c[S],B=R.color,z=R.intensity,V=R.distance,L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===xs?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*z,f+=B.g*z,u+=B.b*z;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],z);C++}else if(R.isDirectionalLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,H=t.get(R);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=U,d++}else if(R.isSpotLight){let U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(B).multiplyScalar(z),U.distance=V,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;let D=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,D.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=D.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=L,x++}v++}else if(R.isRectAreaLight){let U=e.get(R);U.color.copy(B).multiplyScalar(z),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=U,p++}else if(R.isPointLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let D=R.shadow,H=t.get(R);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=U,g++}else if(R.isHemisphereLight){let U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(z),U.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let y=n.hash;(y.directionalLength!==d||y.pointLength!==g||y.spotLength!==v||y.rectAreaLength!==p||y.hemiLength!==m||y.numDirectionalShadows!==_||y.numPointShadows!==b||y.numSpotShadows!==x||y.numSpotMaps!==E||y.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,y.directionalLength=d,y.pointLength=g,y.spotLength=v,y.rectAreaLength=p,y.hemiLength=m,y.numDirectionalShadows=_,y.numPointShadows=b,y.numSpotShadows=x,y.numSpotMaps=E,y.numLightProbes=C,n.version=__++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let b=c[m];if(b.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(b.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let e=new y_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(i),e.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,w_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],E_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Uf=new et,ya=new P,dh=new P;function T_(i,e,t){let n=new ir,s=new ye,r=new ye,a=new It,o=new To,l=new Ao,c={},h=t.maxTextureSize,f={[Wn]:Jt,[Jt]:Wn,[_t]:_t},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ai;let m=this.type;this.render=function(w,C,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===wu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ai);let S=i.getRenderTarget(),F=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=m!==this.type;z&&C.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(L=>L.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,L=w.length;V<L;V++){let U=w[V],D=U.shadow;if(D===void 0){Ke("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();s.multiply(H),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,D.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ur){if(U.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Tn(s.x,s.y,{format:xs,type:ui,minFilter:cn,magFilter:cn,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Wi(s.x,s.y,In),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=ai,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn}else U.isPointLight?(D.map=new Ll(s.x),D.map.depthTexture=new _o(s.x,$n)):(D.map=new Tn(s.x,s.y),D.map.depthTexture=new Wi(s.x,s.y,$n)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=ai,this.type===Ai?(D.map.depthTexture.compareFunction=G?Il:Rl,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn);D.camera.updateProjectionMatrix()}let J=D.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<J;ne++){if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(D.map),i.clear());let K=D.getViewport(ne);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}if(U.isPointLight){let K=D.camera,_e=D.matrix,$e=U.distance||K.far;$e!==K.far&&(K.far=$e,K.updateProjectionMatrix()),ya.setFromMatrixPosition(U.matrixWorld),K.position.copy(ya),dh.copy(K.position),dh.add(w_[ne]),K.up.copy(E_[ne]),K.lookAt(dh),K.updateMatrixWorld(),_e.makeTranslation(-ya.x,-ya.y,-ya.z),Uf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Uf,K.coordinateSystem,K.reversedDepth)}else D.updateMatrices(U);n=D.getFrustum(),x(C,y,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===ur&&_(D,y),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,F,R)};function _(w,C){let y=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Tn(s.x,s.y,{format:xs,type:ui})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,y,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,y,d,v,null)}function b(w,C,y,S){let F=null,R=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)F=R;else if(F=y.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=F.uuid,z=C.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let L=V[z];L===void 0&&(L=F.clone(),V[z]=L,C.addEventListener("dispose",E)),F=L}if(F.visible=C.visible,F.wireframe=C.wireframe,S===ur?F.side=C.shadowSide!==null?C.shadowSide:C.side:F.side=C.shadowSide!==null?C.shadowSide:f[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,y.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let B=i.properties.get(F);B.light=y}return F}function x(w,C,y,S,F){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ur)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let z=e.update(w),V=w.material;if(Array.isArray(V)){let L=z.groups;for(let U=0,D=L.length;U<D;U++){let H=L[U],G=V[H.materialIndex];if(G&&G.visible){let J=b(w,G,S,F);w.onBeforeShadow(i,w,C,y,z,J,H),i.renderBufferDirect(y,null,z,J,w,H),w.onAfterShadow(i,w,C,y,z,J,H)}}}else if(V.visible){let L=b(w,V,S,F);w.onBeforeShadow(i,w,C,y,z,L,null),i.renderBufferDirect(y,null,z,L,w,null),w.onAfterShadow(i,w,C,y,z,L,null)}}let B=w.children;for(let z=0,V=B.length;z<V;z++)x(B[z],C,y,S,F)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let S=c[y],F=w.target.uuid;F in S&&(S[F].dispose(),delete S[F])}}}function A_(i,e){function t(){let N=!1,xe=new It,me=null,Fe=new It(0,0,0,0);return{setMask:function(fe){me!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),me=fe)},setLocked:function(fe){N=fe},setClear:function(fe,j,ke,tt,wt){wt===!0&&(fe*=tt,j*=tt,ke*=tt),xe.set(fe,j,ke,tt),Fe.equals(xe)===!1&&(i.clearColor(fe,j,ke,tt),Fe.copy(xe))},reset:function(){N=!1,me=null,Fe.set(-1,0,0,0)}}}function n(){let N=!1,xe=!1,me=null,Fe=null,fe=null;return{setReversed:function(j){if(xe!==j){let ke=e.get("EXT_clip_control");j?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),xe=j;let tt=fe;fe=null,this.setClear(tt)}},getReversed:function(){return xe},setTest:function(j){j?re(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(j){me!==j&&!N&&(i.depthMask(j),me=j)},setFunc:function(j){if(xe&&(j=rf[j]),Fe!==j){switch(j){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=j}},setLocked:function(j){N=j},setClear:function(j){fe!==j&&(fe=j,xe&&(j=1-j),i.clearDepth(j))},reset:function(){N=!1,me=null,Fe=null,fe=null,xe=!1}}}function s(){let N=!1,xe=null,me=null,Fe=null,fe=null,j=null,ke=null,tt=null,wt=null;return{setTest:function(yt){N||(yt?re(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(yt){xe!==yt&&!N&&(i.stencilMask(yt),xe=yt)},setFunc:function(yt,Qn,Un){(me!==yt||Fe!==Qn||fe!==Un)&&(i.stencilFunc(yt,Qn,Un),me=yt,Fe=Qn,fe=Un)},setOp:function(yt,Qn,Un){(j!==yt||ke!==Qn||tt!==Un)&&(i.stencilOp(yt,Qn,Un),j=yt,ke=Qn,tt=Un)},setLocked:function(yt){N=yt},setClear:function(yt){wt!==yt&&(i.clearStencil(yt),wt=yt)},reset:function(){N=!1,xe=null,me=null,Fe=null,fe=null,j=null,ke=null,tt=null,wt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,b=null,x=null,E=null,w=null,C=new Ae(0,0,0),y=0,S=!1,F=null,R=null,B=null,z=null,V=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,D=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=D>=1):H.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=D>=2);let G=null,J={},ne=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),_e=new It().fromArray(ne),$e=new It().fromArray(K);function ce(N,xe,me,Fe){let fe=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<me;ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(xe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return j}let q={};q[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(us),se(!1),Me(Nc),re(i.CULL_FACE),Q(hi);function re(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ie(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function we(N,xe){return f[N]!==xe?(i.bindFramebuffer(N,xe),f[N]=xe,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ee(N,xe){let me=d,Fe=!1;if(N){me=u.get(xe),me===void 0&&(me=[],u.set(xe,me));let fe=N.textures;if(me.length!==fe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ke=fe.length;j<ke;j++)me[j]=i.COLOR_ATTACHMENT0+j;me.length=fe.length,Fe=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(me)}function Ie(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Be={[Vi]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};Be[Cu]=i.MIN,Be[Ru]=i.MAX;let Pe={[Iu]:i.ZERO,[Pu]:i.ONE,[Du]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(N,xe,me,Fe,fe,j,ke,tt,wt,yt){if(N===hi){v===!0&&(ie(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),N!==Eu){if(N!==p||yt!==S){if((m!==Vi||x!==Vi)&&(i.blendEquation(i.FUNC_ADD),m=Vi,x=Vi),yt)switch(N){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}_=null,b=null,E=null,w=null,C.set(0,0,0),y=0,p=N,S=yt}return}fe=fe||xe,j=j||me,ke=ke||Fe,(xe!==m||fe!==x)&&(i.blendEquationSeparate(Be[xe],Be[fe]),m=xe,x=fe),(me!==_||Fe!==b||j!==E||ke!==w)&&(i.blendFuncSeparate(Pe[me],Pe[Fe],Pe[j],Pe[ke]),_=me,b=Fe,E=j,w=ke),(tt.equals(C)===!1||wt!==y)&&(i.blendColor(tt.r,tt.g,tt.b,wt),C.copy(tt),y=wt),p=N,S=!1}function ae(N,xe){N.side===_t?ie(i.CULL_FACE):re(i.CULL_FACE);let me=N.side===Jt;xe&&(me=!me),se(me),N.blending===hs&&N.transparent===!1?Q(hi):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Fe=N.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),He(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function Me(N){N!==bu?(re(i.CULL_FACE),N!==R&&(N===Nc?i.cullFace(i.BACK):N===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),R=N}function I(N){N!==B&&(U&&i.lineWidth(N),B=N)}function He(N,xe,me){N?(re(i.POLYGON_OFFSET_FILL),(z!==xe||V!==me)&&(z=xe,V=me,a.getReversed()&&(xe=-xe),i.polygonOffset(xe,me))):ie(i.POLYGON_OFFSET_FILL)}function be(N){N?re(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Ze(N){N===void 0&&(N=i.TEXTURE0+L-1),G!==N&&(i.activeTexture(N),G=N)}function ge(N,xe,me){me===void 0&&(G===null?me=i.TEXTURE0+L-1:me=G);let Fe=J[me];Fe===void 0&&(Fe={type:void 0,texture:void 0},J[me]=Fe),(Fe.type!==N||Fe.texture!==xe)&&(G!==me&&(i.activeTexture(me),G=me),i.bindTexture(N,xe||q[N]),Fe.type=N,Fe.texture=xe)}function A(){let N=J[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function te(){try{i.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ve(){try{i.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Xe(){try{i.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Ge(){try{i.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function le(){try{i.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function pe(N){_e.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),_e.copy(N))}function ze(N){$e.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$e.copy(N))}function Ne(N,xe){let me=c.get(xe);me===void 0&&(me=new WeakMap,c.set(xe,me));let Fe=me.get(N);Fe===void 0&&(Fe=i.getUniformBlockIndex(xe,N.name),me.set(N,Fe))}function De(N,xe){let Fe=c.get(xe).get(N);l.get(xe)!==Fe&&(i.uniformBlockBinding(xe,Fe,N.__bindingPointIndex),l.set(xe,Fe))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,J={},f={},u=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,b=null,x=null,E=null,w=null,C=new Ae(0,0,0),y=0,S=!1,F=null,R=null,B=null,z=null,V=null,_e.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:ie,bindFramebuffer:we,drawBuffers:Ee,useProgram:Ie,setBlending:Q,setMaterial:ae,setFlipSided:se,setCullFace:Me,setLineWidth:I,setPolygonOffset:He,setScissorTest:be,activeTexture:Ze,bindTexture:ge,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Ge,texImage3D:le,updateUBOMapping:Ne,uniformBlockBinding:De,texStorage2D:ve,texStorage3D:Xe,texSubImage2D:Z,texSubImage3D:te,compressedTexSubImage2D:$,compressedTexSubImage3D:Le,scissor:pe,viewport:ze,reset:nt}}function C_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):$s("canvas")}function v(A,M,O){let Z=1,te=ge(A);if((te.width>O||te.height>O)&&(Z=O/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let $=Math.floor(Z*te.width),Le=Math.floor(Z*te.height);f===void 0&&(f=g($,Le));let ve=M?g($,Le):f;return ve.width=$,ve.height=Le,ve.getContext("2d").drawImage(A,0,0,$,Le),Ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+$+"x"+Le+")."),ve}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,M,O,Z,te=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=M;if(M===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),M===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){let Le=te?Or:gt.getTransfer(Z);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Le===bt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(A,M){let O;return A?M===null||M===$n||M===dr?O=i.DEPTH24_STENCIL8:M===In?O=i.DEPTH32F_STENCIL8:M===fr&&(O=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$n||M===dr?O=i.DEPTH_COMPONENT24:M===In?O=i.DEPTH_COMPONENT32F:M===fr&&(O=i.DEPTH_COMPONENT16),O}function E(A,M){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){let M=A.target;M.removeEventListener("dispose",w),y(M),M.isVideoTexture&&h.delete(M)}function C(A){let M=A.target;M.removeEventListener("dispose",C),F(M)}function y(A){let M=n.get(A);if(M.__webglInit===void 0)return;let O=A.source,Z=u.get(O);if(Z){let te=Z[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(A),Object.keys(Z).length===0&&u.delete(O)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let O=A.source,Z=u.get(O);delete Z[M.__cacheKey],a.memory.textures--}function F(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let te=0;te<M.__webglFramebuffer[Z].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[Z][te]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=A.textures;for(let Z=0,te=O.length;Z<te;Z++){let $=n.get(O[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(A)}let R=0;function B(){R=0}function z(){let A=R;return A>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function V(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function L(A,M){let O=n.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,A,M);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function U(A,M){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){q(O,A,M);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function D(A,M){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){q(O,A,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function H(A,M){let O=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){re(O,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let G={[ri]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},J={[sn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},ne={[$u]:i.NEVER,[ef]:i.ALWAYS,[Ju]:i.LESS,[Rl]:i.LEQUAL,[Ku]:i.EQUAL,[Il]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function K(A,M){if(M.type===In&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Go||M.magFilter===pa||M.magFilter===Ji||M.minFilter===cn||M.minFilter===Go||M.minFilter===pa||M.minFilter===Ji)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,G[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,G[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,G[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===sn||M.minFilter!==pa&&M.minFilter!==Ji||M.type===In&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(A,M){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w));let Z=M.source,te=u.get(Z);te===void 0&&(te={},u.set(Z,te));let $=V(M);if($!==A.__cacheKey){te[$]===void 0&&(te[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),te[$].usedTimes++;let Le=te[A.__cacheKey];Le!==void 0&&(te[A.__cacheKey].usedTimes--,Le.usedTimes===0&&S(M)),A.__cacheKey=$,A.__webglTexture=te[$].texture}return O}function $e(A,M,O){return Math.floor(Math.floor(A/O)/M)}function ce(A,M,O,Z){let $=A.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,Z,M.data);else{$.sort((le,pe)=>le.start-pe.start);let Le=0;for(let le=1;le<$.length;le++){let pe=$[Le],ze=$[le],Ne=pe.start+pe.count,De=$e(ze.start,M.width,4),nt=$e(pe.start,M.width,4);ze.start<=Ne+1&&De===nt&&$e(ze.start+ze.count-1,M.width,4)===De?pe.count=Math.max(pe.count,ze.start+ze.count-pe.start):(++Le,$[Le]=ze)}$.length=Le+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),Xe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let le=0,pe=$.length;le<pe;le++){let ze=$[le],Ne=Math.floor(ze.start/4),De=Math.ceil(ze.count/4),nt=Ne%M.width,N=Math.floor(Ne/M.width),xe=De,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,nt,N,xe,me,O,Z,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ge)}}function q(A,M,O){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let te=_e(A,M),$=M.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+O);let Le=n.get($);if($.version!==Le.__version||te===!0){t.activeTexture(i.TEXTURE0+O);let ve=gt.getPrimaries(gt.workingColorSpace),Xe=M.colorSpace===Jn?null:gt.getPrimaries(M.colorSpace),Ge=M.colorSpace===Jn||ve===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let le=v(M.image,!1,s.maxTextureSize);le=Ze(M,le);let pe=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),Ne=b(M.internalFormat,pe,ze,M.colorSpace,M.isVideoTexture);K(Z,M);let De,nt=M.mipmaps,N=M.isVideoTexture!==!0,xe=Le.__version===void 0||te===!0,me=$.dataReady,Fe=E(M,le);if(M.isDepthTexture)Ne=x(M.format===Ki,M.type),xe&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ne,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ne,le.width,le.height,0,pe,ze,null));else if(M.isDataTexture)if(nt.length>0){N&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ne,nt[0].width,nt[0].height);for(let fe=0,j=nt.length;fe<j;fe++)De=nt[fe],N?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,De.width,De.height,pe,ze,De.data):t.texImage2D(i.TEXTURE_2D,fe,Ne,De.width,De.height,0,pe,ze,De.data);M.generateMipmaps=!1}else N?(xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ne,le.width,le.height),me&&ce(M,le,pe,ze)):t.texImage2D(i.TEXTURE_2D,0,Ne,le.width,le.height,0,pe,ze,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ne,nt[0].width,nt[0].height,le.depth);for(let fe=0,j=nt.length;fe<j;fe++)if(De=nt[fe],M.format!==Pn)if(pe!==null)if(N){if(me)if(M.layerUpdates.size>0){let ke=oh(De.width,De.height,M.format,M.type);for(let tt of M.layerUpdates){let wt=De.data.subarray(tt*ke/De.data.BYTES_PER_ELEMENT,(tt+1)*ke/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,tt,De.width,De.height,1,pe,wt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,De.width,De.height,le.depth,pe,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ne,De.width,De.height,le.depth,0,De.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,De.width,De.height,le.depth,pe,ze,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ne,De.width,De.height,le.depth,0,pe,ze,De.data)}else{N&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ne,nt[0].width,nt[0].height);for(let fe=0,j=nt.length;fe<j;fe++)De=nt[fe],M.format!==Pn?pe!==null?N?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,De.width,De.height,pe,De.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ne,De.width,De.height,0,De.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,De.width,De.height,pe,ze,De.data):t.texImage2D(i.TEXTURE_2D,fe,Ne,De.width,De.height,0,pe,ze,De.data)}else if(M.isDataArrayTexture)if(N){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ne,le.width,le.height,le.depth),me)if(M.layerUpdates.size>0){let fe=oh(le.width,le.height,M.format,M.type);for(let j of M.layerUpdates){let ke=le.data.subarray(j*fe/le.data.BYTES_PER_ELEMENT,(j+1)*fe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,le.width,le.height,1,pe,ze,ke)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,pe,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,le.width,le.height,le.depth,0,pe,ze,le.data);else if(M.isData3DTexture)N?(xe&&t.texStorage3D(i.TEXTURE_3D,Fe,Ne,le.width,le.height,le.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,pe,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,le.width,le.height,le.depth,0,pe,ze,le.data);else if(M.isFramebufferTexture){if(xe)if(N)t.texStorage2D(i.TEXTURE_2D,Fe,Ne,le.width,le.height);else{let fe=le.width,j=le.height;for(let ke=0;ke<Fe;ke++)t.texImage2D(i.TEXTURE_2D,ke,Ne,fe,j,0,pe,ze,null),fe>>=1,j>>=1}}else if(nt.length>0){if(N&&xe){let fe=ge(nt[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ne,fe.width,fe.height)}for(let fe=0,j=nt.length;fe<j;fe++)De=nt[fe],N?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,pe,ze,De):t.texImage2D(i.TEXTURE_2D,fe,Ne,pe,ze,De);M.generateMipmaps=!1}else if(N){if(xe){let fe=ge(le);t.texStorage2D(i.TEXTURE_2D,Fe,Ne,fe.width,fe.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,Ne,pe,ze,le);p(M)&&m(Z),Le.__version=$.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function re(A,M,O){if(M.image.length!==6)return;let Z=_e(A,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let $=n.get(te);if(te.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);let Le=gt.getPrimaries(gt.workingColorSpace),ve=M.colorSpace===Jn?null:gt.getPrimaries(M.colorSpace),Xe=M.colorSpace===Jn||Le===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Ge=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!Ge&&!le?pe[j]=v(M.image[j],!0,s.maxCubemapSize):pe[j]=le?M.image[j].image:M.image[j],pe[j]=Ze(M,pe[j]);let ze=pe[0],Ne=r.convert(M.format,M.colorSpace),De=r.convert(M.type),nt=b(M.internalFormat,Ne,De,M.colorSpace),N=M.isVideoTexture!==!0,xe=$.__version===void 0||Z===!0,me=te.dataReady,Fe=E(M,ze);K(i.TEXTURE_CUBE_MAP,M);let fe;if(Ge){N&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,nt,ze.width,ze.height);for(let j=0;j<6;j++){fe=pe[j].mipmaps;for(let ke=0;ke<fe.length;ke++){let tt=fe[ke];M.format!==Pn?Ne!==null?N?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke,0,0,tt.width,tt.height,Ne,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke,nt,tt.width,tt.height,0,tt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke,0,0,tt.width,tt.height,Ne,De,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke,nt,tt.width,tt.height,0,Ne,De,tt.data)}}}else{if(fe=M.mipmaps,N&&xe){fe.length>0&&Fe++;let j=ge(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,nt,j.width,j.height)}for(let j=0;j<6;j++)if(le){N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,Ne,De,pe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,pe[j].width,pe[j].height,0,Ne,De,pe[j].data);for(let ke=0;ke<fe.length;ke++){let wt=fe[ke].image[j].image;N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke+1,0,0,wt.width,wt.height,Ne,De,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke+1,nt,wt.width,wt.height,0,Ne,De,wt.data)}}else{N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ne,De,pe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,Ne,De,pe[j]);for(let ke=0;ke<fe.length;ke++){let tt=fe[ke];N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke+1,0,0,Ne,De,tt.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke+1,nt,Ne,De,tt.image[j])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),$.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ie(A,M,O,Z,te,$){let Le=r.convert(O.format,O.colorSpace),ve=r.convert(O.type),Xe=b(O.internalFormat,Le,ve,O.colorSpace),Ge=n.get(M),le=n.get(O);if(le.__renderTarget=M,!Ge.__hasExternalTextures){let pe=Math.max(1,M.width>>$),ze=Math.max(1,M.height>>$);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,$,Xe,pe,ze,M.depth,0,Le,ve,null):t.texImage2D(te,$,Xe,pe,ze,0,Le,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,te,le.__webglTexture,0,I(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,te,le.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(A,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Z=M.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,$=x(M.stencilBuffer,te),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;He(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),$,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,A)}else{let Z=M.textures;for(let te=0;te<Z.length;te++){let $=Z[te],Le=r.convert($.format,$.colorSpace),ve=r.convert($.type),Xe=b($.internalFormat,Le,ve,$.colorSpace);He(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),Xe,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),Xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(A,M,O){let Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(M.depthTexture);if(te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(te.__webglInit===void 0&&(te.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),te.__webglTexture===void 0){te.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),K(i.TEXTURE_CUBE_MAP,M.depthTexture);let Ge=r.convert(M.depthTexture.format),le=r.convert(M.depthTexture.type),pe;M.depthTexture.format===ai?pe=i.DEPTH_COMPONENT24:M.depthTexture.format===Ki&&(pe=i.DEPTH24_STENCIL8);for(let ze=0;ze<6;ze++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,pe,M.width,M.height,0,Ge,le,null)}}else L(M.depthTexture,0);let $=te.__webglTexture,Le=I(M),ve=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Xe=M.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ai)He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,ve,$,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,ve,$,0);else if(M.depthTexture.format===Ki)He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,ve,$,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,ve,$,0);else throw new Error("Unknown depthTexture format")}function Ie(A){let M=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Z}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let Z=0;Z<6;Z++)Ee(M.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?Ee(M.__webglFramebuffer[0],A,0):Ee(M.__webglFramebuffer,A,0)}else if(O){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),we(M.__webglDepthbuffer[Z],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,$)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(A,M,O){let Z=n.get(A);M!==void 0&&ie(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ie(A)}function Pe(A){let M=A.texture,O=n.get(A),Z=n.get(M);A.addEventListener("dispose",C);let te=A.textures,$=A.isWebGLCubeRenderTarget===!0,Le=te.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ve]=[];for(let Xe=0;Xe<M.mipmaps.length;Xe++)O.__webglFramebuffer[ve][Xe]=i.createFramebuffer()}else O.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)O.__webglFramebuffer[ve]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ve=0,Xe=te.length;ve<Xe;ve++){let Ge=n.get(te[ve]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&He(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ve=0;ve<te.length;ve++){let Xe=te[ve];O.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ve]);let Ge=r.convert(Xe.format,Xe.colorSpace),le=r.convert(Xe.type),pe=b(Xe.internalFormat,Ge,le,Xe.colorSpace,A.isXRRenderTarget===!0),ze=I(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,O.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),we(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),K(i.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let Xe=0;Xe<M.mipmaps.length;Xe++)ie(O.__webglFramebuffer[ve][Xe],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe);else ie(O.__webglFramebuffer[ve],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ve=0,Xe=te.length;ve<Xe;ve++){let Ge=te[ve],le=n.get(Ge),pe=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,le.__webglTexture),K(pe,Ge),ie(O.__webglFramebuffer,A,Ge,i.COLOR_ATTACHMENT0+ve,pe,0),p(Ge)&&m(pe)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Z.__webglTexture),K(ve,M),M.mipmaps&&M.mipmaps.length>0)for(let Xe=0;Xe<M.mipmaps.length;Xe++)ie(O.__webglFramebuffer[Xe],A,M,i.COLOR_ATTACHMENT0,ve,Xe);else ie(O.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,ve,0);p(M)&&m(ve),t.unbindTexture()}A.depthBuffer&&Ie(A)}function Q(A){let M=A.textures;for(let O=0,Z=M.length;O<Z;O++){let te=M[O];if(p(te)){let $=_(A),Le=n.get(te).__webglTexture;t.bindTexture($,Le),m($),t.unbindTexture()}}}let ae=[],se=[];function Me(A){if(A.samples>0){if(He(A)===!1){let M=A.textures,O=A.width,Z=A.height,te=i.COLOR_BUFFER_BIT,$=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(A),ve=M.length>1;if(ve)for(let Ge=0;Ge<M.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Xe=A.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<M.length;Ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let le=n.get(M[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,te,i.NEAREST),l===!0&&(ae.length=0,se.length=0,ae.push(i.COLOR_ATTACHMENT0+Ge),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ae.push($),se.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ge=0;Ge<M.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let le=n.get(M[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function I(A){return Math.min(s.maxSamples,A.samples)}function He(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ze(A,M){let O=A.colorSpace,Z=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==fs&&O!==Jn&&(gt.getTransfer(O)===bt?(Z!==Pn||te!==bn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",O)),M}function ge(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=D,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function R_(i,e){function t(n,s=Jn){let r,a=gt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Pn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===al)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===Al||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding!="undefined",p=new Mh,m={},_=t.getContextAttributes(),b=null,x=null,E=[],w=[],C=new ye,y=null,S=new Yt;S.viewport=new It;let F=new Yt;F.viewport=new It;let R=[S,F],B=new ko,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=E[q];return re===void 0&&(re=new Qs,E[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=E[q];return re===void 0&&(re=new Qs,E[q]=re),re.getGripSpace()},this.getHand=function(q){let re=E[q];return re===void 0&&(re=new Qs,E[q]=re),re.getHandSpace()};function L(q){let re=w.indexOf(q.inputSource);if(re===-1)return;let ie=E[re];ie!==void 0&&(ie.update(q.inputSource,q.frame,c||a),ie.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",D);for(let q=0;q<E.length;q++){let re=w[q];re!==null&&(w[q]=null,E[q].disconnect(re))}z=null,V=null,p.reset();for(let q in m)delete m[q];e.setRenderTarget(b),d=null,u=null,f=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,we=null,Ee=null;_.depth&&(Ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Ki:ai,we=_.stencil?dr:$n);let Ie={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Tn(u.textureWidth,u.textureHeight,{format:Pn,type:bn,depthTexture:new Wi(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(q){for(let re=0;re<q.removed.length;re++){let ie=q.removed[re],we=w.indexOf(ie);we>=0&&(w[we]=null,E[we].disconnect(ie))}for(let re=0;re<q.added.length;re++){let ie=q.added[re],we=w.indexOf(ie);if(we===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=w.length){w.push(ie),we=Ie;break}else if(w[Ie]===null){w[Ie]=ie,we=Ie;break}if(we===-1)break}let Ee=E[we];Ee&&Ee.connect(ie)}}let H=new P,G=new P;function J(q,re,ie){H.setFromMatrixPosition(re.matrixWorld),G.setFromMatrixPosition(ie.matrixWorld);let we=H.distanceTo(G),Ee=re.projectionMatrix.elements,Ie=ie.projectionMatrix.elements,Be=Ee[14]/(Ee[10]-1),Pe=Ee[14]/(Ee[10]+1),Q=(Ee[9]+1)/Ee[5],ae=(Ee[9]-1)/Ee[5],se=(Ee[8]-1)/Ee[0],Me=(Ie[8]+1)/Ie[0],I=Be*se,He=Be*Me,be=we/(-se+Me),Ze=be*-se;if(re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ze),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ge=Be+be,A=Pe+be,M=I-Ze,O=He+(we-Ze),Z=Q*Pe/A*ge,te=ae*Pe/A*ge;q.projectionMatrix.makePerspective(M,O,Z,te,ge,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ne(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let re=q.near,ie=q.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),B.near=F.near=S.near=re,B.far=F.far=S.far=ie,(z!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,V=B.far),B.layers.mask=q.layers.mask|6,S.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let we=q.parent,Ee=B.cameras;ne(B,we);for(let Ie=0;Ie<Ee.length;Ie++)ne(Ee[Ie],we);Ee.length===2?J(B,S,F):B.projectionMatrix.copy(S.projectionMatrix),K(q,B,we)};function K(q,re,ie){ie===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(ie.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(q){return m[q]};let _e=null;function $e(q,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let we=!1;ie.length!==B.cameras.length&&(B.cameras.length=0,we=!0);for(let Pe=0;Pe<ie.length;Pe++){let Q=ie[Pe],ae=null;if(d!==null)ae=d.getViewport(Q);else{let Me=f.getViewSubImage(u,Q);ae=Me.viewport,Pe===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let se=R[Pe];se===void 0&&(se=new Yt,se.layers.enable(Pe),se.viewport=new It,R[Pe]=se),se.matrix.fromArray(Q.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Q.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ae.x,ae.y,ae.width,ae.height),Pe===0&&(B.matrix.copy(se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),we===!0&&B.cameras.push(se)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Pe=f.getDepthInformation(ie[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Pe=0;Pe<ie.length;Pe++){let Q=ie[Pe].camera;if(Q){let ae=m[Q];ae||(ae=new $r,m[Q]=ae);let se=f.getCameraImage(Q);ae.sourceTexture=se}}}}for(let ie=0;ie<E.length;ie++){let we=w[ie],Ee=E[ie];we!==null&&Ee!==void 0&&Ee.update(we,re,c||a)}_e&&_e(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ce=new Ff;ce.setAnimationLoop($e),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}},ys=new Ut,D_=new et;function L_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,sh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,b,x){m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,x=_.envMapRotation;b&&(p.envMap.value=b,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),p.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(ys)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let x=b.program;n.uniformBlockBinding(_,x)}function c(_,b){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function h(_){let b=f();_.__bindingPointIndex=b;let x=i.createBuffer(),E=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=s[_.id],x=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,C=x.length;w<C;w++){let y=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,F=y.length;S<F;S++){let R=y[S];if(d(R,w,S,E)===!0){let B=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],V=0;for(let L=0;L<z.length;L++){let U=z[L],D=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,B+V,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,V),V+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,b,x,E){let w=_.value,C=b+"_"+x;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let y=E[C];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return E[C]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function g(_){let b=_.uniforms,x=0,E=16;for(let C=0,y=b.length;C<y;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let F=0,R=S.length;F<R;F++){let B=S[F],z=Array.isArray(B.value)?B.value:[B.value];for(let V=0,L=z.length;V<L;V++){let U=z[V],D=v(U),H=x%E,G=H%D.boundary,J=H+G;x+=G,J!==0&&E-J<D.storage&&(x+=E-J),B.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=D.storage}}}let w=x%E;return w>0&&(x+=E-w),_.__size=x,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",_),b}function p(_){let b=_.target;b.removeEventListener("dispose",p);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function N_(){return fi===null&&(fi=new nr(F_,16,16,xs,ui),fi.name="DFG_LUT",fi.minFilter=cn,fi.magFilter=cn,fi.wrapS=si,fi.wrapT=si,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var xr=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,p=new Set([Jo,$o,Zo]),m=new Set([bn,$n,fr,dr,Xo,qo]),_=new Uint32Array(4),b=new Int32Array(4),x=null,E=null,w=[],C=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,F=!1;this._outputColorSpace=Ht;let R=0,B=0,z=null,V=-1,L=null,U=new It,D=new It,H=null,G=new Ae(0),J=0,ne=t.width,K=t.height,_e=1,$e=null,ce=null,q=new It(0,0,ne,K),re=new It(0,0,ne,K),ie=!1,we=new ir,Ee=!1,Ie=!1,Be=new et,Pe=new P,Q=new It,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Me(){return z===null?_e:1}let I=n;function He(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",wt,!1),I===null){let k="webgl2";if(I=He(k,T),I===null)throw He(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Qe("WebGLRenderer: "+T.message),T}let be,Ze,ge,A,M,O,Z,te,$,Le,ve,Xe,Ge,le,pe,ze,Ne,De,nt,N,xe,me,Fe;function fe(){be=new Wg(I),be.init(),xe=new R_(I,be),Ze=new Ng(I,be,e,xe),ge=new A_(I,be),Ze.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),A=new Yg(I),M=new d_,O=new C_(I,be,ge,M,Ze,xe,A),Z=new Gg(S),te=new jp(I),me=new Ug(I,te),$=new Xg(I,te,A,me),Le=new $g(I,$,te,me,A),De=new Zg(I,Ze,O),pe=new Og(M),ve=new f_(S,Z,be,Ze,me,pe),Xe=new L_(S,M),Ge=new m_,le=new M_(be),Ne=new Lg(S,Z,ge,Le,g,l),ze=new T_(S,Le,Ze),Fe=new U_(I,A,Ze,ge),nt=new Fg(I,be,A),N=new qg(I,be,A),A.programs=ve.programs,S.capabilities=Ze,S.extensions=be,S.properties=M,S.renderLists=Ge,S.shadowMap=ze,S.state=ge,S.info=A}fe(),v!==bn&&(y=new Kg(v,t.width,t.height,s,r));let j=new bh(S,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(ne,K,!1))},this.getSize=function(T){return T.set(ne,K)},this.setSize=function(T,k,Y=!0){if(j.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,K=k,t.width=Math.floor(T*_e),t.height=Math.floor(k*_e),Y===!0&&(t.style.width=T+"px",t.style.height=k+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ne*_e,K*_e).floor()},this.setDrawingBufferSize=function(T,k,Y){ne=T,K=k,_e=Y,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(v===bn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,k,Y,X){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,k,Y,X),ge.viewport(U.copy(q).multiplyScalar(_e).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,k,Y,X){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,k,Y,X),ge.scissor(D.copy(re).multiplyScalar(_e).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){ge.setScissorTest(ie=T)},this.setOpaqueSort=function(T){$e=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let X=0;if(T){let W=!1;if(z!==null){let Ce=z.texture.format;W=p.has(Ce)}if(W){let Ce=z.texture.type,Oe=m.has(Ce),Re=Ne.getClearColor(),Ve=Ne.getClearAlpha(),qe=Re.r,at=Re.g,ft=Re.b;Oe?(_[0]=qe,_[1]=at,_[2]=ft,_[3]=Ve,I.clearBufferuiv(I.COLOR,0,_)):(b[0]=qe,b[1]=at,b[2]=ft,b[3]=Ve,I.clearBufferiv(I.COLOR,0,b))}else X|=I.COLOR_BUFFER_BIT}k&&(X|=I.DEPTH_BUFFER_BIT),Y&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",wt,!1),Ne.dispose(),Ge.dispose(),le.dispose(),M.dispose(),Z.dispose(),Le.dispose(),me.dispose(),Fe.dispose(),ve.dispose(),j.dispose(),j.removeEventListener("sessionstart",oe),j.removeEventListener("sessionend",de),Ue.stop()};function ke(T){T.preventDefault(),th("WebGLRenderer: Context Lost."),F=!0}function tt(){th("WebGLRenderer: Context Restored."),F=!1;let T=A.autoReset,k=ze.enabled,Y=ze.autoUpdate,X=ze.needsUpdate,W=ze.type;fe(),A.autoReset=T,ze.enabled=k,ze.autoUpdate=Y,ze.needsUpdate=X,ze.type=W}function wt(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function yt(T){let k=T.target;k.removeEventListener("dispose",yt),Qn(k)}function Qn(T){Un(T),M.remove(T)}function Un(T){let k=M.get(T).programs;k!==void 0&&(k.forEach(function(Y){ve.releaseProgram(Y)}),T.isShaderMaterial&&ve.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,X,W,Ce){k===null&&(k=ae);let Oe=W.isMesh&&W.matrixWorld.determinant()<0,Re=Fn(T,k,Y,X,W);ge.setMaterial(X,Oe);let Ve=Y.index,qe=1;if(X.wireframe===!0){if(Ve=$.getWireframeAttribute(Y),Ve===void 0)return;qe=2}let at=Y.drawRange,ft=Y.attributes.position,Ye=at.start*qe,Et=(at.start+at.count)*qe;Ce!==null&&(Ye=Math.max(Ye,Ce.start*qe),Et=Math.min(Et,(Ce.start+Ce.count)*qe)),Ve!==null?(Ye=Math.max(Ye,0),Et=Math.min(Et,Ve.count)):ft!=null&&(Ye=Math.max(Ye,0),Et=Math.min(Et,ft.count));let kt=Et-Ye;if(kt<0||kt===1/0)return;me.setup(W,X,Re,Y,Ve);let Ot,Tt=nt;if(Ve!==null&&(Ot=te.get(Ve),Tt=N,Tt.setIndex(Ot)),W.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*Me()),Tt.setMode(I.LINES)):Tt.setMode(I.TRIANGLES);else if(W.isLine){let un=X.linewidth;un===void 0&&(un=1),ge.setLineWidth(un*Me()),W.isLineSegments?Tt.setMode(I.LINES):W.isLineLoop?Tt.setMode(I.LINE_LOOP):Tt.setMode(I.LINE_STRIP)}else W.isPoints?Tt.setMode(I.POINTS):W.isSprite&&Tt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Br("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Tt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let un=W._multiDrawStarts,We=W._multiDrawCounts,Sn=W._multiDrawCount,vt=Ve?te.get(Ve).bytesPerElement:1,zn=M.get(X).currentProgram.getUniforms();for(let ti=0;ti<Sn;ti++)zn.setValue(I,"_gl_DrawID",ti),Tt.render(un[ti]/vt,We[ti])}else if(W.isInstancedMesh)Tt.renderInstances(Ye,kt,W.count);else if(Y.isInstancedBufferGeometry){let un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,We=Math.min(Y.instanceCount,un);Tt.renderInstances(Ye,kt,We)}else Tt.render(Ye,kt)};function Sr(T,k,Y){T.transparent===!0&&T.side===_t&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,mt(T,k,Y),T.side=Wn,T.needsUpdate=!0,mt(T,k,Y),T.side=_t):mt(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),E=le.get(Y),E.init(k),C.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();let X=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ce=W.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let Re=Ce[Oe];Sr(Re,Y,W),X.add(Re)}else Sr(Ce,Y,W),X.add(Ce)}),E=C.pop(),X},this.compileAsync=function(T,k,Y=null){let X=this.compile(T,k,Y);return new Promise(W=>{function Ce(){if(X.forEach(function(Oe){M.get(Oe).currentProgram.isReady()&&X.delete(Oe)}),X.size===0){W(T);return}setTimeout(Ce,10)}be.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ee=null;function he(T){ee&&ee(T)}function oe(){Ue.stop()}function de(){Ue.start()}let Ue=new Ff;Ue.setAnimationLoop(he),typeof self!="undefined"&&Ue.setContext(self),this.setAnimationLoop=function(T){ee=T,j.setAnimationLoop(T),T===null?Ue.stop():Ue.start()},j.addEventListener("sessionstart",oe),j.addEventListener("sessionend",de),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;let Y=j.enabled===!0&&j.isPresenting===!0,X=y!==null&&(z===null||Y)&&y.begin(S,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,k,z),E=le.get(T,C.length),E.init(k),C.push(E),Be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),we.setFromProjectionMatrix(Be,Gn,k.reversedDepth),Ie=this.localClippingEnabled,Ee=pe.init(this.clippingPlanes,Ie),x=Ge.get(T,w.length),x.init(),w.push(x),j.enabled===!0&&j.isPresenting===!0){let Oe=S.xr.getDepthSensingMesh();Oe!==null&&Je(Oe,k,-1/0,S.sortObjects)}Je(T,k,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort($e,ce),se=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,se&&Ne.addToRenderList(x,T),this.info.render.frame++,Ee===!0&&pe.beginShadows();let W=E.state.shadowsArray;if(ze.render(W,T,k),Ee===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&y.hasRenderPass())===!1){let Oe=x.opaque,Re=x.transmissive;if(E.setupLights(),k.isArrayCamera){let Ve=k.cameras;if(Re.length>0)for(let qe=0,at=Ve.length;qe<at;qe++){let ft=Ve[qe];je(Oe,Re,T,ft)}se&&Ne.render(T);for(let qe=0,at=Ve.length;qe<at;qe++){let ft=Ve[qe];st(x,T,ft,ft.viewport)}}else Re.length>0&&je(Oe,Re,T,k),se&&Ne.render(T),st(x,T,k)}z!==null&&B===0&&(O.updateMultisampleRenderTarget(z),O.updateRenderTargetMipmap(z)),X&&y.end(S),T.isScene===!0&&T.onAfterRender(S,T,k),me.resetDefaultState(),V=-1,L=null,C.pop(),C.length>0?(E=C[C.length-1],Ee===!0&&pe.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function Je(T,k,Y,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||we.intersectsSprite(T)){X&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Be);let Oe=Le.update(T),Re=T.material;Re.visible&&x.push(T,Oe,Re,Y,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||we.intersectsObject(T))){let Oe=Le.update(T),Re=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Q.copy(Oe.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(Be)),Array.isArray(Re)){let Ve=Oe.groups;for(let qe=0,at=Ve.length;qe<at;qe++){let ft=Ve[qe],Ye=Re[ft.materialIndex];Ye&&Ye.visible&&x.push(T,Oe,Ye,Y,Q.z,ft)}}else Re.visible&&x.push(T,Oe,Re,Y,Q.z,null)}}let Ce=T.children;for(let Oe=0,Re=Ce.length;Oe<Re;Oe++)Je(Ce[Oe],k,Y,X)}function st(T,k,Y,X){let{opaque:W,transmissive:Ce,transparent:Oe}=T;E.setupLightsView(Y),Ee===!0&&pe.setGlobalState(S.clippingPlanes,Y),X&&ge.viewport(U.copy(X)),W.length>0&&dt(W,k,Y),Ce.length>0&&dt(Ce,k,Y),Oe.length>0&&dt(Oe,k,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function je(T,k,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Ye=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Tn(1,1,{generateMipmaps:!0,type:Ye?ui:bn,minFilter:Ji,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ce=E.state.transmissionRenderTarget[X.id],Oe=X.viewport||U;Ce.setSize(Oe.z*S.transmissionResolutionScale,Oe.w*S.transmissionResolutionScale);let Re=S.getRenderTarget(),Ve=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(Ce),S.getClearColor(G),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),se&&Ne.render(Y);let at=S.toneMapping;S.toneMapping=Zn;let ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Ee===!0&&pe.setGlobalState(S.clippingPlanes,X),dt(T,Y,X),O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Et=0,kt=k.length;Et<kt;Et++){let Ot=k[Et],{object:Tt,geometry:un,material:We,group:Sn}=Ot;if(We.side===_t&&Tt.layers.test(X.layers)){let vt=We.side;We.side=Jt,We.needsUpdate=!0,rt(Tt,Y,X,un,We,Sn),We.side=vt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce))}S.setRenderTarget(Re,Ve,qe),S.setClearColor(G,J),ft!==void 0&&(X.viewport=ft),S.toneMapping=at}function dt(T,k,Y){let X=k.isScene===!0?k.overrideMaterial:null;for(let W=0,Ce=T.length;W<Ce;W++){let Oe=T[W],{object:Re,geometry:Ve,group:qe}=Oe,at=Oe.material;at.allowOverride===!0&&X!==null&&(at=X),Re.layers.test(Y.layers)&&rt(Re,k,Y,Ve,at,qe)}}function rt(T,k,Y,X,W,Ce){T.onBeforeRender(S,k,Y,X,W,Ce),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(S,k,Y,X,T,Ce),W.transparent===!0&&W.side===_t&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,S.renderBufferDirect(Y,k,X,W,T,Ce),W.side=Wn,W.needsUpdate=!0,S.renderBufferDirect(Y,k,X,W,T,Ce),W.side=_t):S.renderBufferDirect(Y,k,X,W,T,Ce),T.onAfterRender(S,k,Y,X,W,Ce)}function mt(T,k,Y){k.isScene!==!0&&(k=ae);let X=M.get(T),W=E.state.lights,Ce=E.state.shadowsArray,Oe=W.state.version,Re=ve.getParameters(T,W.state,Ce,k,Y),Ve=ve.getProgramCacheKey(Re),qe=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=Z.get(T.envMap||X.environment,at),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",yt),qe=new Map,X.programs=qe);let ft=qe.get(Ve);if(ft!==void 0){if(X.currentProgram===ft&&X.lightsStateVersion===Oe)return Mn(T,Re),ft}else Re.uniforms=ve.getUniforms(T),T.onBeforeCompile(Re,S),ft=ve.acquireProgram(Re,Ve),qe.set(Ve,ft),X.uniforms=Re.uniforms;let Ye=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ye.clippingPlanes=pe.uniform),Mn(T,Re),X.needsLights=wr(T),X.lightsStateVersion=Oe,X.needsLights&&(Ye.ambientLightColor.value=W.state.ambient,Ye.lightProbe.value=W.state.probe,Ye.directionalLights.value=W.state.directional,Ye.directionalLightShadows.value=W.state.directionalShadow,Ye.spotLights.value=W.state.spot,Ye.spotLightShadows.value=W.state.spotShadow,Ye.rectAreaLights.value=W.state.rectArea,Ye.ltc_1.value=W.state.rectAreaLTC1,Ye.ltc_2.value=W.state.rectAreaLTC2,Ye.pointLights.value=W.state.point,Ye.pointLightShadows.value=W.state.pointShadow,Ye.hemisphereLights.value=W.state.hemi,Ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ye.spotLightMatrix.value=W.state.spotLightMatrix,Ye.spotLightMap.value=W.state.spotLightMap,Ye.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=ft,X.uniformsList=null,ft}function zt(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=mr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Mn(T,k){let Y=M.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Fn(T,k,Y,X,W){k.isScene!==!0&&(k=ae),O.resetTextureUnits();let Ce=k.fog,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Re=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fs,Ve=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=Z.get(X.envMap||Oe,Ve),at=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ye=!!Y.morphAttributes.position,Et=!!Y.morphAttributes.normal,kt=!!Y.morphAttributes.color,Ot=Zn;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ot=S.toneMapping);let Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,un=Tt!==void 0?Tt.length:0,We=M.get(X),Sn=E.state.lights;if(Ee===!0&&(Ie===!0||T!==L)){let tn=T===L&&X.id===V;pe.setState(X,T,tn)}let vt=!1;X.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Sn.state.version||We.outputColorSpace!==Re||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==qe||X.fog===!0&&We.fog!==Ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==at||We.vertexTangents!==ft||We.morphTargets!==Ye||We.morphNormals!==Et||We.morphColors!==kt||We.toneMapping!==Ot||We.morphTargetsCount!==un)&&(vt=!0):(vt=!0,We.__version=X.version);let zn=We.currentProgram;vt===!0&&(zn=mt(X,k,W));let ti=!1,is=!1,Is=!1,Ct=zn.getUniforms(),ln=We.uniforms;if(ge.useProgram(zn.program)&&(ti=!0,is=!0,Is=!0),X.id!==V&&(V=X.id,is=!0),ti||L!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(I,"projectionMatrix",T.projectionMatrix),Ct.setValue(I,"viewMatrix",T.matrixWorldInverse);let Ui=Ct.map.cameraPosition;Ui!==void 0&&Ui.setValue(I,Pe.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,is=!0,Is=!0)}if(We.needsLights&&(Sn.state.directionalShadowMap.length>0&&Ct.setValue(I,"directionalShadowMap",Sn.state.directionalShadowMap,O),Sn.state.spotShadowMap.length>0&&Ct.setValue(I,"spotShadowMap",Sn.state.spotShadowMap,O),Sn.state.pointShadowMap.length>0&&Ct.setValue(I,"pointShadowMap",Sn.state.pointShadowMap,O)),W.isSkinnedMesh){Ct.setOptional(I,W,"bindMatrix"),Ct.setOptional(I,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ct.setValue(I,"boneTexture",tn.boneTexture,O))}W.isBatchedMesh&&(Ct.setOptional(I,W,"batchingTexture"),Ct.setValue(I,"batchingTexture",W._matricesTexture,O),Ct.setOptional(I,W,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",W._indirectTexture,O),Ct.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",W._colorsTexture,O));let Li=Y.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&De.update(W,Y,zn),(is||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,Ct.setValue(I,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=N_()),is&&(Ct.setValue(I,"toneMappingExposure",S.toneMappingExposure),We.needsLights&&ei(ln,Is),Ce&&X.fog===!0&&Xe.refreshFogUniforms(ln,Ce),Xe.refreshMaterialUniforms(ln,X,_e,K,E.state.transmissionRenderTarget[T.id]),mr.upload(I,zt(We),ln,O)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mr.upload(I,zt(We),ln,O),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ct.setValue(I,"center",W.center),Ct.setValue(I,"modelViewMatrix",W.modelViewMatrix),Ct.setValue(I,"normalMatrix",W.normalMatrix),Ct.setValue(I,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let tn=X.uniformsGroups;for(let Ui=0,Ps=tn.length;Ui<Ps;Ui++){let kh=tn[Ui];Fe.update(kh,zn),Fe.bind(kh,zn)}}return zn}function ei(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function wr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,k,Y){let X=M.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),M.get(T.texture).__webglTexture=k,M.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=M.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let Ed=I.createFramebuffer();this.setRenderTarget=function(T,k=0,Y=0){z=T,R=k,B=Y;let X=null,W=!1,Ce=!1;if(T){let Re=M.get(T);if(Re.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(I.FRAMEBUFFER,Re.__webglFramebuffer),U.copy(T.viewport),D.copy(T.scissor),H=T.scissorTest,ge.viewport(U),ge.scissor(D),ge.setScissorTest(H),V=-1;return}else if(Re.__webglFramebuffer===void 0)O.setupRenderTarget(T);else if(Re.__hasExternalTextures)O.rebindTextures(T,M.get(T.texture).__webglTexture,M.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let at=T.depthTexture;if(Re.__boundDepthTexture!==at){if(at!==null&&M.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);let qe=M.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?X=qe[k][Y]:X=qe[k],W=!0):T.samples>0&&O.useMultisampledRTT(T)===!1?X=M.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[Y]:X=qe,U.copy(T.viewport),D.copy(T.scissor),H=T.scissorTest}else U.copy(q).multiplyScalar(_e).floor(),D.copy(re).multiplyScalar(_e).floor(),H=ie;if(Y!==0&&(X=Ed),ge.bindFramebuffer(I.FRAMEBUFFER,X)&&ge.drawBuffers(T,X),ge.viewport(U),ge.scissor(D),ge.setScissorTest(H),W){let Re=M.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Y)}else if(Ce){let Re=k;for(let Ve=0;Ve<T.textures.length;Ve++){let qe=M.get(T.textures[Ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ve,qe.__webglTexture,Y,Re)}}else if(T!==null&&Y!==0){let Re=M.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,Y)}V=-1},this.readRenderTargetPixels=function(T,k,Y,X,W,Ce,Oe,Re=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=M.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){ge.bindFramebuffer(I.FRAMEBUFFER,Ve);try{let qe=T.textures[Re],at=qe.format,ft=qe.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),!Ze.textureFormatReadable(at)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(ft)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&Y>=0&&Y<=T.height-W&&I.readPixels(k,Y,X,W,xe.convert(at),xe.convert(ft),Ce)}finally{let qe=z!==null?M.get(z).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,X,W,Ce,Oe,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=M.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(k>=0&&k<=T.width-X&&Y>=0&&Y<=T.height-W){ge.bindFramebuffer(I.FRAMEBUFFER,Ve);let qe=T.textures[Re],at=qe.format,ft=qe.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),!Ze.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(k,Y,X,W,xe.convert(at),xe.convert(ft),0);let Et=z!==null?M.get(z).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,Et);let kt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sf(I,kt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(Ye),I.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let X=Math.pow(2,-Y),W=Math.floor(T.image.width*X),Ce=Math.floor(T.image.height*X),Oe=k!==null?k.x:0,Re=k!==null?k.y:0;O.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Oe,Re,W,Ce),ge.unbindTexture()};let Td=I.createFramebuffer(),Ad=I.createFramebuffer();this.copyTextureToTexture=function(T,k,Y=null,X=null,W=0,Ce=0){let Oe,Re,Ve,qe,at,ft,Ye,Et,kt,Ot=T.isCompressedTexture?T.mipmaps[Ce]:T.image;if(Y!==null)Oe=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,Ve=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,at=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let ln=Math.pow(2,-W);Oe=Math.floor(Ot.width*ln),Re=Math.floor(Ot.height*ln),T.isDataArrayTexture?Ve=Ot.depth:T.isData3DTexture?Ve=Math.floor(Ot.depth*ln):Ve=1,qe=0,at=0,ft=0}X!==null?(Ye=X.x,Et=X.y,kt=X.z):(Ye=0,Et=0,kt=0);let Tt=xe.convert(k.format),un=xe.convert(k.type),We;k.isData3DTexture?(O.setTexture3D(k,0),We=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(O.setTexture2DArray(k,0),We=I.TEXTURE_2D_ARRAY):(O.setTexture2D(k,0),We=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=I.getParameter(I.UNPACK_ROW_LENGTH),vt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),zn=I.getParameter(I.UNPACK_SKIP_PIXELS),ti=I.getParameter(I.UNPACK_SKIP_ROWS),is=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ot.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ot.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,at),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ft);let Is=T.isDataArrayTexture||T.isData3DTexture,Ct=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ln=M.get(T),Li=M.get(k),tn=M.get(ln.__renderTarget),Ui=M.get(Li.__renderTarget);ge.bindFramebuffer(I.READ_FRAMEBUFFER,tn.__webglFramebuffer),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Ps=0;Ps<Ve;Ps++)Is&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(T).__webglTexture,W,ft+Ps),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(k).__webglTexture,Ce,kt+Ps)),I.blitFramebuffer(qe,at,Oe,Re,Ye,Et,Oe,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||M.has(T)){let ln=M.get(T),Li=M.get(k);ge.bindFramebuffer(I.READ_FRAMEBUFFER,Td),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ad);for(let tn=0;tn<Ve;tn++)Is?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,W,ft+tn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,W),Ct?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Li.__webglTexture,Ce,kt+tn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Li.__webglTexture,Ce),W!==0?I.blitFramebuffer(qe,at,Oe,Re,Ye,Et,Oe,Re,I.COLOR_BUFFER_BIT,I.NEAREST):Ct?I.copyTexSubImage3D(We,Ce,Ye,Et,kt+tn,qe,at,Oe,Re):I.copyTexSubImage2D(We,Ce,Ye,Et,qe,at,Oe,Re);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(We,Ce,Ye,Et,kt,Oe,Re,Ve,Tt,un,Ot.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(We,Ce,Ye,Et,kt,Oe,Re,Ve,Tt,Ot.data):I.texSubImage3D(We,Ce,Ye,Et,kt,Oe,Re,Ve,Tt,un,Ot):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,Ye,Et,Oe,Re,Tt,un,Ot.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,Ye,Et,Ot.width,Ot.height,Tt,Ot.data):I.texSubImage2D(I.TEXTURE_2D,Ce,Ye,Et,Oe,Re,Tt,un,Ot);I.pixelStorei(I.UNPACK_ROW_LENGTH,Sn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ti),I.pixelStorei(I.UNPACK_SKIP_IMAGES,is),Ce===0&&k.generateMipmaps&&I.generateMipmap(We),ge.unbindTexture()},this.initRenderTarget=function(T){M.get(T).__webglFramebuffer===void 0&&O.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?O.setTextureCube(T,0):T.isData3DTexture?O.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?O.setTexture2DArray(T,0):O.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){R=0,B=0,z=null,ge.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Dn=Uint8Array,vr=Uint16Array,O_=Int32Array,kf=new Dn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hf=new Dn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),B_=new Dn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Vf=function(i,e){for(var t=new vr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new O_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Gf=Vf(kf,2),Wf=Gf.b,z_=Gf.r;Wf[28]=258,z_[258]=28;var Xf=Vf(Hf,0),k_=Xf.b,yM=Xf.r,Eh=new vr(32768);for(Mt=0;Mt<32768;++Mt)Ri=(Mt&43690)>>1|(Mt&21845)<<1,Ri=(Ri&52428)>>2|(Ri&13107)<<2,Ri=(Ri&61680)>>4|(Ri&3855)<<4,Eh[Mt]=((Ri&65280)>>8|(Ri&255)<<8)>>1;var Ri,Mt,ba=(function(i,e,t){for(var n=i.length,s=0,r=new vr(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new vr(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new vr(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Eh[f]>>l]=c}else for(o=new vr(n),s=0;s<n;++s)i[s]&&(o[s]=Eh[a[i[s]-1]++]>>15-i[s]);return o}),Sa=new Dn(288);for(Mt=0;Mt<144;++Mt)Sa[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Sa[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Sa[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Sa[Mt]=8;var Mt,qf=new Dn(32);for(Mt=0;Mt<32;++Mt)qf[Mt]=5;var Mt;var H_=ba(Sa,9,1);var V_=ba(qf,5,1),Sh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Kn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},wh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},G_=function(i){return(i+7)/8|0},W_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Dn(i.subarray(e,t))};var X_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(i,e,t){var n=new Error(e||X_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,jn),!t)throw n;return n},q_=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,g=e.d,v=e.m,p=e.n;if(!s||h&&!d)return o?new Dn(0):t.subarray(0,e.b||0);o&&(t=new Dn(s*3));var m=function(Ie){var Be=t.length;if(Ie>Be){var Pe=new Dn(Math.max(Be*2,Ie));Pe.set(t),t=Pe}};do{if(!d){h=Kn(i,f,1);var _=Kn(i,f+1,3);if(f+=3,_)if(_==1)d=H_,g=V_,v=9,p=5;else if(_==2){var w=Kn(i,f,31)+257,C=Kn(i,f+10,15)+4,y=w+Kn(i,f+5,31)+1;f+=14;for(var S=new Dn(y),F=new Dn(19),R=0;R<C;++R)F[B_[R]]=Kn(i,f+R*3,7);f+=C*3;for(var B=Sh(F),z=(1<<B)-1,V=ba(F,B,1),R=0;R<y;){var L=V[Kn(i,f,z)];f+=L&15;var b=L>>4;if(b<16)S[R++]=b;else{var U=0,D=0;for(b==16?(D=3+Kn(i,f,3),f+=2,U=S[R-1]):b==17?(D=3+Kn(i,f,7),f+=3):b==18&&(D=11+Kn(i,f,127),f+=7);D--;)S[R++]=U}}var H=S.subarray(0,w),G=S.subarray(w);v=Sh(H),p=Sh(G),d=ba(H,v,1),g=ba(G,p,1)}else jn(1);else{var b=G_(f)+4,x=i[b-4]|i[b-3]<<8,E=b+x;if(E>s){l&&jn(0);break}c&&m(u+x),t.set(i.subarray(b,Math.min(E,b+t.length-u)),u),e.b=u+=x,e.p=f=E*8,e.f=h;continue}if(f>a){l&&jn(0);break}}c&&m(u+131072);for(var J=(1<<v)-1,ne=(1<<p)-1,K=f;;K=f){var U=d[wh(i,f)&J],_e=U>>4;if(f+=U&15,f>a){l&&jn(0);break}if(U||jn(2),_e<256)t[u++]=_e;else if(_e==256){K=f,d=null;break}else{var $e=_e-254;if(_e>264){var R=_e-257,ce=kf[R];$e=Kn(i,f,(1<<ce)-1)+Wf[R],f+=ce}var q=g[wh(i,f)&ne],re=q>>4;q||jn(3),f+=q&15;var G=k_[re];if(re>3){var ce=Hf[re];G+=wh(i,f)&(1<<ce)-1,f+=ce}if(f>a){l&&jn(0);break}c&&m(u+131072);var ie=u+$e;if(u<G){var we=r-G,Ee=Math.min(G,ie);for(we+u<0&&jn(3);u<Ee;++u)t[u]=n[we+u]}for(;u<ie;++u)t[u]=t[u-G]}}e.l=d,e.p=K,e.b=u,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=p)}while(!h&&(c||u<t.length));return u!=t.length&&o?W_(t,0,u):t.subarray(0,u)};var Y_=new Dn(0);var Z_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&jn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},$_=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Yf(i,e){var t=Z_(i),n=i.length-t-8,s=$_(i);return(n<0||s>n*1032)&&jn(6,"invalid gzip data"),q_(i.subarray(t,-8),{i:2},e&&e.out||new Dn(s),e&&e.dictionary)}var J_=typeof TextDecoder!="undefined"&&new TextDecoder,K_=0;try{J_.decode(Y_,{stream:!0}),K_=1}catch{}var j_={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array},vn=(i,[e,t,n])=>new j_[n](i,e,t),Th="./human/",Ah="",ed=(i,e)=>{Th=i,Ah=e?"?v="+e:""};async function td(i,e=3){for(let t=1;;t++)try{let n=await fetch(Th+i+Ah);if(n.ok)return n;throw new Error(n.status+" "+i)}catch(n){if(t>=e)throw n;await new Promise(s=>setTimeout(s,400*t))}}var pi=i=>td(i).then(e=>e.json());async function Ii(i){let e=new Uint8Array(await(await td(i+".gz")).arrayBuffer()),t=e[0]===31&&e[1]===139?Yf(e):e;return t.buffer.byteLength===t.byteLength?t.buffer:t.slice().buffer}function nd(i,e){for(let[t,n,,s]of Object.values(e)){if(s!=="planes"&&s!=="xyz")continue;let r=new Uint8Array(i,t,n*2),a=r.slice();if(s==="planes")for(let o=0;o<n;o++)r[o*2]=a[o],r[o*2+1]=a[n+o];else{let o=n/3;for(let l=0;l<3;l++)for(let c=0;c<o;c++){let h=l*o+c,f=(c*3+l)*2;r[f]=a[h],r[f+1]=a[n+h]}}}return i}function Zf(i,e,t){let n=vn(i,e[t+":g"]),s=new Uint32Array(n.length);for(let r=0,a=-1;r<n.length;r++)s[r]=a+=n[r];return{idx:s,d:vn(i,e[t+":d"])}}var Se={ready:null,ok:!1};function es(){return Se.ready||(Se.ready=(async()=>{let[i,e,t,n,s,r,a,o,l,c,h,f,u]=await Promise.all([pi("base.json"),Ii("base.bin"),pi("macros.json"),Ii("macros.bin"),pi("modifiers.json"),Ii("modifiers.bin"),pi("extra.json"),Ii("extra.bin"),pi("faces.json"),Ii("faces.bin"),pi("rig.json"),Ii("skin.bin"),pi("tex.json")]);[[e,i],[n,t],[r,s],[o,a],[c,l],[f,h]].forEach(([p,m])=>nd(p,m.layout));let d={},g=(p,m)=>Object.keys(m.layout).forEach(_=>{_.endsWith(":g")&&(d[_.slice(0,-2)]=Zf(p,m.layout,_.slice(0,-2)))});g(n,t),g(r,s),g(o,a);let v={};return Object.keys(l.layout).forEach(p=>{p.endsWith(":g")&&(v[p.slice(0,-2)]=Zf(c,l.layout,p.slice(0,-2)))}),Object.assign(Se,{N:i.vertexCount,quant:t.quant,T:d,FT:v,rig:h,tex:u,rest:vn(e,i.layout.positions),src:vn(e,i.layout.source),uv:vn(e,i.layout.uv),idx:vn(e,i.layout.indices),joints:vn(f,h.layout.joints),weights:vn(f,h.layout.weights),bones:h.bones,bi:Object.fromEntries(h.bones.map((p,m)=>[p.name,m])),ok:!0}),Se})(),Se.ready.catch(()=>{Se.ready=null})),Se.ready}var On=(i,e,t)=>Math.max(e,Math.min(t,i)),$f=i=>((i||5.5)-5.5)/4.5,Jf={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}},id=i=>i==="af"?"african":i==="ea"||i==="sea"||i==="pi"?"asian":"caucasian";function Kf(i){return i<.5?[["min",1-i*2],["average",i*2]]:[["average",2-i*2],["max",i*2-1]]}function sd(i){let e=i.g,t=e.p,n=e.sex==="f",s=[],r=n?"female":"male",a=e.bulk||0,o=Jf[e.eth]||Jf.eu;for(let b in o)s.push([`${b}-${r}-young`,o[b]]);let l=t.muscle||5,c=n?On(.28+.055*l,.2,.84):On(.1+.095*l,.12,1)-(t.build>8&&l<8?.18:0),h=n?0:On((l-7)*.07,0,.21)+On(a*.075,0,.5),f=On(.5+$f(t.build)*(n?.34:.5),.05,1);for(let[b,x]of Kf(c))for(let[E,w]of Kf(f))x*w>.005&&s.push([`universal-${r}-young-${b}muscle-${E}weight`,x*w]);let u=f>.8?(f-.8)*2.6:f<.3?-(.3-f)*2.2:0;u&&!a&&s.push([`universal-${r}-young-averagemuscle-${u>0?"max":"min"}weight`,Math.abs(u)],[`universal-${r}-young-averagemuscle-averageweight`,-Math.abs(u)]);let d=1-On((f-.72)/.28,0,1);s.push([`macrodetails/proportions/${r}-young-${c>.75?"max":"average"}muscle-averageweight-idealproportions`,((n?.5:.55)*d+.06)*On(c*1.5,.2,1)]),n||(s.push(["torso/torso-vshape-incr",.25*d*On(c,.3,1)+a*.05],["torso/torso-muscle-pectoral-incr",.18*c+a*.1],["torso/torso-muscle-dorsi-incr",a*.16]),f<.62&&s.push(["stomach/stomach-tone-incr",On(c-.45,0,.55)])),f>.85&&c<.85&&s.push(["stomach/stomach-pregnant-incr",(f-.85)*3.2],["neck/neck-double-incr",(f-.85)*3]),h>.01&&s.push([`universal-${r}-young-maxmuscle-averageweight`,h],[`universal-${r}-young-averagemuscle-averageweight`,-h]);let g=(b,x,E,w=1)=>{let C=$f(t[b])*w,y=C<0?x:E;y&&Math.abs(C)>.02&&[].concat(y).forEach(S=>s.push([S,Math.abs(C)]))},v=b=>[b.replace("/","/l-"),b.replace("/","/r-")],p=.62;g("faceW","head/head-scale-horiz-decr","head/head-scale-horiz-incr",p),g("faceLen","head/head-scale-vert-decr","head/head-scale-vert-incr",p*.8),g("jaw",["chin/chin-width-decr","chin/chin-triangle"],["chin/chin-width-incr","head/head-square"],.55),g("eyeSize",v("eyes/eye-scale-decr"),v("eyes/eye-scale-incr"),p*.9),g("eyeSpace",v("eyes/eye-trans-in"),v("eyes/eye-trans-out"),p*.7),g("eyeTilt",v("eyes/eye-corner1-down"),v("eyes/eye-corner1-up"),p),g("eyeHeight",v("eyes/eye-trans-up"),v("eyes/eye-trans-down"),p*.5),g("noseSize","nose/nose-volume-decr","nose/nose-volume-incr",.8),g("noseSize","nose/nose-scale-depth-decr","nose/nose-scale-depth-incr",.4),g("noseWidth","nose/nose-scale-horiz-decr","nose/nose-scale-horiz-incr",.65),g("noseHeight","nose/nose-scale-vert-incr","nose/nose-scale-vert-decr",.5),g("mouthW","mouth/mouth-scale-horiz-decr","mouth/mouth-scale-horiz-incr",.7),g("lip",["mouth/mouth-upperlip-volume-decr","mouth/mouth-lowerlip-volume-decr"],["mouth/mouth-upperlip-volume-incr","mouth/mouth-lowerlip-volume-incr"],.6),g("mouthHeight","mouth/mouth-trans-up","mouth/mouth-trans-down",.5),g("smile","mouth/mouth-angles-down","mouth/mouth-angles-up",.6),g("earSize",v("ears/ear-scale-decr"),v("ears/ear-scale-incr"),.8),g("browTilt","eyebrows/eyebrows-angle-down","eyebrows/eyebrows-angle-up",.8),n||s.push(["eyebrows/eyebrows-angle-up",.25],["cheek/l-cheek-bones-incr",.35],["cheek/r-cheek-bones-incr",.35]);let m=e.age||30;m>42&&s.push(["head/head-age-incr",On((m-42)/40,0,1)],["mouth/mouth-laugh-lines-in",On((m-42)/40,0,.8)],...v("eyes/eye-bag-incr").map(b=>[b,On((m-42)/45,0,.8)])),f<.35?s.push(["head/head-fat-decr",.5]):f>.8&&s.push(["head/head-fat-incr",(f-.8)*4]);let _={angry:[["browDownLeft",.9],["browDownRight",.9],["mouthPressLeft",.4],["mouthPressRight",.4]],stern:[["browDownLeft",.55],["browDownRight",.55]],snarl:[["browDownLeft",1],["browDownRight",1],["ey_eh_uh_04",.55],["cheekSquintLeft",.7],["cheekSquintRight",.7]],smirk:[["mouthSmileLeft",.6],["browDownRight",.3]],grin:[["mouthSmileLeft",.7],["mouthSmileRight",.7],["cheekSquintLeft",.5],["cheekSquintRight",.5]],sad:[["browInnerUp",.6],["mouthFrownLeft",.7],["mouthFrownRight",.7]],calm:[]}[e.expr]||[["browDownLeft",.4],["browDownRight",.4]];return{S:s,ex:_,mu:c,we:f,F:n}}function rd(i){let e=i.p,t=(n,s,r)=>s*Math.pow(r/s,(n-1)/9);return{leg:t(e.legLen,.84,1.19),arm:e.armLen>=10?1.3:t(e.armLen,.86,1.16),head:t(e.headSize,.88,1.2),sh:t(e.shoulder,.88,1.16),neck:t(e.neck,.78,1.24)}}function ad(i,e){let t=new Float32Array(Se.rest);for(let[n,s]of i){let r=Se.T[n];if(!r||!s)continue;let a=s*Se.quant,o=r.d;for(let l=0;l<r.idx.length;l++){let c=r.idx[l]*3;t[c]+=o[l*3]*a,t[c+1]+=o[l*3+1]*a,t[c+2]+=o[l*3+2]*a}}for(let[n,s]of e){let r=Se.FT[n];if(!r)continue;let a=s*Se.quant;for(let o=0;o<r.idx.length;o++){let l=r.idx[o]*3;for(let c=0;c<3;c++)t[l+c]+=r.d[o*3+c]*a}}return t}var jf=(i,e)=>{let t=[0,0,0];return e.forEach(n=>{for(let s=0;s<3;s++)t[s]+=i[n*3+s]/e.length}),t},Qf=(i,e)=>e.cube?jf(i,Se.rig.cubes[e.cube]):jf(i,e.mean);function od(i,e){let t=Se.bones,n=t.length,s=t.map(f=>Qf(i,f.head)),r=t.map(f=>Qf(i,f.tail)),a=[],o=[];t.forEach((f,u)=>{let d=f.name,g=[0,1,2].map(E=>r[u][E]-s[u][E]),v=Math.hypot(...g)||1,p=1,m=1,_=1;/^(thigh|calf)/.test(d)?p=e.leg:/^(upperarm|lowerarm)/.test(d)?p=e.arm:d==="neck_01"?p=e.neck:/^(head|eye_)/.test(d)?m=e.head:/^clavicle/.test(d)?p=e.sh:d==="spine_03"?_=1+(e.sh-1)*.6:d==="spine_02"&&(_=1+(e.sh-1)*.3);let b=g.map(E=>E/v),x=[];for(let E=0;E<3;E++)for(let w=0;w<3;w++)x.push((E===w?m:0)+(p-1)*b[E]*b[w]);if(x[0]*=_,o.push(x),f.parent<0)a.push(s[u].slice());else{let E=o[f.parent],w=[0,1,2].map(C=>s[u][C]-s[f.parent][C]);a.push([0,1,2].map(C=>a[f.parent][C]+E[C*3]*w[0]+E[C*3+1]*w[1]+E[C*3+2]*w[2]))}});let l=Se.joints,c=Se.weights,h=new Float32Array(i.length);for(let f=0;f<Se.N;f++){let u=i[f*3],d=i[f*3+1],g=i[f*3+2],v=0,p=0,m=0,_=0;for(let b=0;b<4;b++){let x=c[f*4+b];if(!x)continue;let E=l[f*4+b],w=s[E],C=o[E],y=a[E],S=u-w[0],F=d-w[1],R=g-w[2];_+=x,v+=x*(y[0]+C[0]*S+C[1]*F+C[2]*R),p+=x*(y[1]+C[3]*S+C[4]*F+C[5]*R),m+=x*(y[2]+C[6]*S+C[7]*F+C[8]*R)}_<.5?(h[f*3]=u,h[f*3+1]=d,h[f*3+2]=g):(h[f*3]=v/_,h[f*3+1]=p/_,h[f*3+2]=m/_)}return{P:h,heads:a}}var Q_=new ca,Nl=new Map;function Pi(i,e=!0){let t=i+e;if(Nl.has(t))return Nl.get(t);let n={t:null,p:null};return n.p=new Promise((s,r)=>{n.t=Q_.load(Th+"tex/"+i+Ah,a=>s(a),void 0,()=>r(new Error("tex "+i)))}),n.t.colorSpace=e?Ht:Jn,n.t.flipY=!0,n.t.anisotropy=4,Nl.set(t,n),n.p.catch(()=>Nl.delete(t)),n}var Ol=new Map;function ld(i){if(!Ol.has(i)){let e=(async()=>{let[t,n]=await Promise.all([pi(`items/${i}.json`),Ii(`items/${i}.bin`)]),s=t.layout;return nd(n,s),{id:i,info:t,source:vn(n,s.source),uv:vn(n,s.uv),idx:vn(n,s.indices),refs:vn(n,s.refs),w:vn(n,s.weights),off:vn(n,s.offsets),hides:vn(n,s.delete)}})();Ol.set(i,e),e.catch(()=>Ol.delete(i))}return Ol.get(i)}function Bl(i,e){let t=i.info.scale,n=(h,f)=>t[h]?Math.abs(e[t[h][0]*3+f]-e[t[h][1]*3+f])/t[h][2]:1,s=[n("x",0),n("y",1),n("z",2)],r=i.info.vertexCount,a=new Float32Array(r*3),o=i.refs,l=i.w,c=i.off;for(let h=0;h<r;h++)for(let f=0;f<3;f++)a[h*3+f]=l[h*3]*e[o[h*3]*3+f]+l[h*3+1]*e[o[h*3+1]*3+f]+l[h*3+2]*e[o[h*3+2]*3+f]+c[h*3+f]*s[f];return a}function cd(i){if(i.skin)return i.skin;let e=i.info.vertexCount,t=new Uint16Array(e*4),n=new Float32Array(e*4);for(let s=0;s<e;s++){let r=new Map;for(let l=0;l<3;l++){let c=i.refs[s*3+l],h=Math.max(0,i.w[s*3+l]);for(let f=0;f<4;f++){let u=Se.weights[c*4+f]*h;u>0&&r.set(Se.joints[c*4+f],(r.get(Se.joints[c*4+f])||0)+u)}}let a=[...r].sort((l,c)=>c[1]-l[1]).slice(0,4),o=a.reduce((l,c)=>l+c[1],0)||1;a.forEach(([l,c],h)=>{t[s*4+h]=l,n[s*4+h]=c/o})}return i.skin={J:t,W:n}}function zl(i,e,t,n,s,r,a){let o=n.length,l=new Float32Array(o*3),c=new Uint16Array(o*4),h=new Float32Array(o*4),f=a?new Float32Array(o*3):null;for(let p=0;p<o;p++){let m=n[p];for(let _=0;_<3;_++)l[p*3+_]=i[m*3+_],f&&(f[p*3+_]=a[m*3+_]);for(let _=0;_<4;_++)c[p*4+_]=e[m*4+_],h[p*4+_]=t[m*4+_]}let u=new Pt;u.setAttribute("position",new St(l,3)),u.setAttribute("uv",new St(s,2)),u.setAttribute("skinIndex",new St(c,4)),u.setAttribute("skinWeight",new St(h,4)),f&&u.setAttribute("aRest",new St(f,3));let d=i.length/3,g=new Float32Array(d*3);for(let p=0;p<r.length;p+=3){let m=n[r[p]]*3,_=n[r[p+1]]*3,b=n[r[p+2]]*3,x=i[_]-i[m],E=i[_+1]-i[m+1],w=i[_+2]-i[m+2],C=i[b]-i[m],y=i[b+1]-i[m+1],S=i[b+2]-i[m+2],F=E*S-w*y,R=w*C-x*S,B=x*y-E*C;for(let z of[m,_,b])g[z]+=F,g[z+1]+=R,g[z+2]+=B}let v=new Float32Array(o*3);for(let p=0;p<o;p++){let m=n[p]*3,_=Math.hypot(g[m],g[m+1],g[m+2])||1;v[p*3]=g[m]/_,v[p*3+1]=g[m+1]/_,v[p*3+2]=g[m+2]/_}return u.setAttribute("normal",new St(v,3)),u.setIndex(new St(r,1)),u}var on=(i=0,e=0,t=0)=>new P(i,e,t),kl=()=>new Vt,Qt={ready:null};function Mr(){return Qt.ready||(Qt.ready=(async()=>{let[i,e]=await Promise.all([pi("moves.json"),Ii("moves.bin")]);Qt.bones=i.bones,Qt.par=i.parents,Qt.fps=i.fps,Qt.clips={};for(let t in i.clips){let n=i.clips[t];Qt.clips[t]=Object.assign({},n,{q:new Int16Array(e,n.q[0],n.q[1]),r:new Int16Array(e,n.r[0],n.r[1]),dur:(n.n-1)/i.fps})}return Qt})())}var ts=22,Xt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),yn=kl(),Ss=kl(),hd=kl(),ud=on(),bs=on(),ev=on(),tv=new et;function fd(i,e,t){let n,s=i.n-1;n=e*Qt.fps,i.loop?n=(n%s+s)%s:i.pp?(n=(n%(2*s)+2*s)%(2*s),n>s&&(n=2*s-n)):n=Math.max(0,Math.min(s,n));let r=Math.floor(n),a=n-r,o=Math.min(s,r+1);for(let l=0;l<ts;l++){let c=(r*ts+l)*4,h=(o*ts+l)*4;yn.set(i.q[c],i.q[c+1],i.q[c+2],i.q[c+3]).normalize(),Ss.set(i.q[h],i.q[h+1],i.q[h+2],i.q[h+3]).normalize(),t.q[l].slerpQuaternions(yn,Ss,a)}for(let l=0;l<4;l++)t.r[l]=(i.r[r*4+l]*(1-a)+i.r[o*4+l]*a)/4e3;return t}var wa=()=>({q:Array.from({length:ts},kl),r:[0,1.1,0,0]}),Ch={};function nv(i){let e=wa();return Qt.bones.forEach((t,n)=>{let s=i[t];s?e.q[n].setFromEuler(new Ut(s[0]*Math.PI/180,(s[1]||0)*Math.PI/180,(s[2]||0)*Math.PI/180,"YXZ")):e.q[n].identity()}),e.r=i.root||[0,1.1,0,0],e}var yr=class{constructor(e){this.f=e,this.cur=wa(),this.from=wa(),this.out=wa(),this.clip=null,this.t=0,this.speed=1,this.fade=0,this.ft=1,this.base=on(),this.yaw=0,this.scale=1,this.spr={},["spine","neck","pelvis"].forEach(t=>this.spr[t]={p:on(),v:on()}),this.ik=[],this.look=null,this.lookW=0,this.rootK=1,this.off=on(),this.offFrom=on(),this.y=0,this.lie=0,this.tremble=0,this.roll=0,this.slump=0,this.idx=Qt.bones.map(t=>e.bone(t)),this.play("guard",{fade:0}),this.t=Math.random()*3}play(e,t={}){var r,a,o;let n=typeof e=="string"?Qt.clips[e]:null,s=n?null:typeof e=="string"?Ch[e]:e;if(!(!n&&!s)){for(let l=0;l<ts;l++)this.from.q[l].copy(this.out.q[l]);for(let l=0;l<4;l++)this.from.r[l]=this.out.r[l];return this.offFrom.copy(this.off),this.clip=n,this.name=typeof e=="string"?e:"pose",this.pose=s?s._o||(s._o=nv(s)):null,this.t=t.t||0,this.speed=(r=t.speed)!=null?r:1,this.fade=(a=t.fade)!=null?a:.18,this.ft=0,this.rootK=(o=t.root)!=null?o:1,this.end=t.end,this.onEnd=t.onEnd||null,this.hold=t.hold,this.t0=t.t||0,this}}hit(e,t=1,n=0){let s=this.spr,r=t;e==="head"?(s.neck.v.x-=9*r,s.neck.v.y+=n*9*r,s.neck.v.z+=n*3*r,s.spine.v.x-=4*r,s.spine.v.y+=n*4*r):e==="gut"?(s.spine.v.x+=9*r,s.neck.v.x+=5*r,s.pelvis.v.x-=2.5*r):e==="leg"?(s.pelvis.v.z+=(n||1)*4*r,s.spine.v.z-=(n||1)*3*r,s.spine.v.x+=2*r):(s.spine.v.x-=5*r,s.spine.v.y+=n*7*r,s.neck.v.x-=5*r)}update(e){var p,m,_,b;let t=this.f,n=this.out;if(this.clip){this.t+=e*this.speed,fd(this.clip,this.t,this.cur);let x=(p=this.end)!=null?p:this.clip.dur;if(!this.clip.loop&&!this.clip.pp&&this.t>=x){this.end!=null&&(this.t=x);let E=this.onEnd;E&&(this.onEnd=null,E())}}else{this.t+=e;for(let x=0;x<ts;x++)this.cur.q[x].copy(this.pose.q[x]);for(let x=0;x<4;x++)this.cur.r[x]=this.pose.r[x]}this.ft+=e;let s=this.fade>0?Xt(this.ft/this.fade):1;for(let x=0;x<ts;x++)n.q[x].slerpQuaternions(this.from.q[x],this.cur.q[x],s);for(let x=0;x<4;x++)n.r[x]=this.from.r[x]+(this.cur.r[x]-this.from.r[x])*s;for(let x in this.spr){let E=this.spr[x],w=x==="neck"?170:130,C=x==="neck"?15:13,y=Math.max(1,Math.ceil(e/.008)),S=e/y;for(let R=0;R<y;R++)E.v.addScaledVector(E.p,-w*S).multiplyScalar(Math.exp(-C*S)),E.p.addScaledVector(E.v,S);let F=x==="neck"?.75:.6;E.p.clampLength(0,F)}for(let x=0;x<ts;x++)this.idx[x].quaternion.copy(n.q[x]);let r=(x,E,w)=>{let C=t.bone(x);yn.setFromEuler(new Ut(E.p.x*w,E.p.y*w,E.p.z*w)),C.quaternion.premultiply(yn)};r("spine_01",this.spr.spine,.35),r("spine_02",this.spr.spine,.35),r("spine_03",this.spr.spine,.35),r("neck_01",this.spr.neck,.5),r("head",this.spr.neck,.6),r("pelvis",this.spr.pelvis,.5),this.slump&&(yn.setFromEuler(new Ut(this.slump*.35,0,0)),t.bone("spine_02").quaternion.premultiply(yn),t.bone("neck_01").quaternion.premultiply(yn));let a=Math.sin(performance.now()/1e3*(this.breath||2.2))*.012*(this.breathA||1);if(yn.setFromEuler(new Ut(-a,0,0)),t.bone("spine_03").quaternion.premultiply(yn),this.tremble){let x=this.tremble;yn.setFromEuler(new Ut(Math.sin(performance.now()/23)*.03*x,Math.sin(performance.now()/31)*.03*x,0)),t.bone("spine_01").quaternion.premultiply(yn)}let o=t.leg,l=t.bone("pelvis"),c=t.bones[0];this.off.set(n.r[0]*o*this.rootK,0,n.r[2]*o*this.rootK);let h=c.userData.rest;c.position.copy(h);let f=l.userData.rest;l.position.set(f.x,f.y,f.z),t.root.position.copy(this.base),t.root.rotation.set(0,this.yaw,0),t.root.scale.setScalar(this.scale),t.body.position.set(0,0,0),t.root.updateMatrixWorld(!0);let u=this.scale/t.H,d=1e9,g=1/u,v=this.base.y;for(let x of this.lowSet||sv){let E=t.bone(x),w=(E.matrixWorld.elements[13]-v)*g,C=(_=(m=t.radius[x])!=null?m:rv[x])!=null?_:.5;w-C<d&&(d=w-C)}if(c.position.y=h.y-d+(n.r[3]||0)*o+this.y,c.position.x=h.x+this.off.x,c.position.z=h.z+this.off.z,c.updateMatrixWorld(!0),this.look&&this.lookW>0){let x=t.bone("head");x.getWorldPosition(ud),bs.copy(this.look).sub(ud),t.root.worldToLocal(ev.copy(this.look)),x.parent.getWorldQuaternion(yn).invert(),bs.applyQuaternion(yn);let E=Math.atan2(bs.x,bs.z),w=-Math.atan2(bs.y,Math.hypot(bs.x,bs.z));Ss.setFromEuler(new Ut(Math.max(-.5,Math.min(.55,w)),Math.max(-1,Math.min(1,E)),0,"YXZ")),x.quaternion.slerp(Ss,this.lookW*.8),x.updateMatrixWorld(!0)}if(this.pose&&iv.has(this.name)&&this.ft>.02)for(let x of["l","r"]){if(t.stump.leg[x==="r"?0:1])continue;let E=t.bone("foot_"+x),w=E.getWorldPosition(on()),C=this.base.y+((b=t.radius["foot_"+x])!=null?b:t.radius.foot_l)*u;w.y>C+.004*this.scale&&(w.y=C,this.solve({chain:["thigh_"+x,"calf_"+x,"foot_"+x],target:w,w:Math.min(1,this.ft/.12)}))}for(let x of this.ik)x.w>0&&this.solve(x)}solve(e){let t=this.f,[n,s,r]=e.chain.map(C=>t.bone(C)),a=n.getWorldPosition(on()),o=s.getWorldPosition(on()),l=r.getWorldPosition(on()),c=a.distanceTo(o),h=o.distanceTo(l),f=l.clone().lerp(e.target,e.w),u=f.clone().sub(a),d=Math.max(Math.abs(c-h)*1.01,Math.min((c+h)*.998,u.length()));u.normalize();let g=o.clone().sub(a),v=g.clone().addScaledVector(u,-g.dot(u));v.lengthSq()<1e-8&&v.set(0,-1,0).addScaledVector(u,u.y),v.normalize();let p=(c*c+d*d-h*h)/(2*c*d),m=Math.sqrt(Math.max(0,1-p*p)),_=a.clone().addScaledVector(u,c*p).addScaledVector(v,c*m),b=a.clone().addScaledVector(u,d),x=(C,y,S)=>{yn.setFromUnitVectors(y.normalize(),S.normalize()),C.getWorldQuaternion(Ss),Ss.premultiply(yn),C.parent.getWorldQuaternion(hd).invert(),C.quaternion.copy(hd.multiply(Ss)),C.updateMatrixWorld(!0)};x(n,o.clone().sub(a),_.clone().sub(a));let E=s.getWorldPosition(on()),w=r.getWorldPosition(on());x(s,w.sub(E),b.clone().sub(E))}wpos(e,t=on()){return this.f.bone(e).getWorldPosition(t)}},iv=new Set(["grab","butt0","butt1","ram0","ram1","fold","reel","drag","groin","dive"]),sv=["foot_l","foot_r","ball_l","ball_r","pelvis","spine_03","head","calf_l","calf_r","hand_l","hand_r","lowerarm_l","lowerarm_r"],rv={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};function Rh(i,e,t){let n=Qt.clips[e],s=i.f,r=wa();fd(n,n.c,r);let a=i.idx.map(f=>f.quaternion.clone());i.idx.forEach((f,u)=>f.quaternion.copy(r.q[u]));let o=s.bone(t||n.e),l=new et,c=[];for(let f=o;f&&f!==s.body;f=f.parent)c.unshift(f);l.identity();for(let f of c){let u=f===s.bones[0]?on(r.r[0]*s.leg,0,r.r[2]*s.leg):f.userData.rest;l.multiply(tv.compose(u,f.quaternion,on(1,1,1)))}i.idx.forEach((f,u)=>f.quaternion.copy(a[u]));let h=l.elements;return on(h[12],h[13],h[14]).multiplyScalar(i.scale/s.H)}var Ih=new Map;function av(i,e=256){let t=document.createElement("canvas");t.width=t.height=e,i(t.getContext("2d"),e);let n=new wi(t);return n.wrapS=n.wrapT=ri,n.anisotropy=4,n}var br=i=>()=>(i=i*16807%2147483647)/2147483647;function Hl(i,e,t,n,s,r,a=.25){let o=br(r);for(let l=0;l<s;l++){let c=Math.floor(t+(n-t)*o());i.fillStyle=`rgba(${c},${c},${c},${a})`;let h=1+o()*3;i.fillRect(o()*e,o()*e,h,h)}}var ov={mail(i,e,t){i.fillStyle=t?"#000":"#55585e",i.fillRect(0,0,e,e);let n=8,s=e/n;for(let r=-1;r<=n*2;r++)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2;i.lineWidth=s*.17;let c=i.createLinearGradient(o,l-s*.4,o,l+s*.4);t?(c.addColorStop(0,"#fff"),c.addColorStop(1,"#555")):(c.addColorStop(0,"#e4e6ea"),c.addColorStop(1,"#8b8e94")),i.strokeStyle=c,i.beginPath(),i.ellipse(o,l,s*.4,s*.34,0,0,7),i.stroke()}},scale(i,e,t){i.fillStyle=t?"#000":"#222",i.fillRect(0,0,e,e);let n=4,s=e/n;for(let r=n*2;r>=-2;r--)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2,c=i.createLinearGradient(0,l,0,l+s);t?(c.addColorStop(0,"#222"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#999")):(c.addColorStop(0,"#777"),c.addColorStop(.75,"#fff"),c.addColorStop(1,"#aaa")),i.fillStyle=c,i.strokeStyle="#111",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-s*.49,l),i.lineTo(o-s*.49,l+s*.55),i.quadraticCurveTo(o-s*.4,l+s*.95,o,l+s),i.quadraticCurveTo(o+s*.4,l+s*.95,o+s*.49,l+s*.55),i.lineTo(o+s*.49,l),i.closePath(),i.fill(),i.stroke(),i.fillStyle=t?"#fff":"#ddd",i.beginPath(),i.arc(o,l+s*.62,s*.05,0,7),i.fill()}},leather(i,e,t){i.fillStyle=t?"#888":"#d8d8d8",i.fillRect(0,0,e,e),Hl(i,e,t?30:90,255,9e3,7,.16);let n=br(5);i.lineCap="round";for(let s=0;s<70;s++){i.strokeStyle=t?"rgba(0,0,0,.35)":"rgba(40,25,15,.18)",i.lineWidth=.6+n()*1.6;let r=n()*e,a=n()*e;i.beginPath(),i.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}},quilt(i,e,t){i.fillStyle=t?"#000":"#c9c9c9",i.fillRect(0,0,e,e);let n=4,s=e/n;for(let r=-1;r<=n;r++)for(let a=-1;a<=n;a++)for(let o of[0,.5]){let l=(a+.5+o)*s,c=(r+.5+o)*s,h=i.createRadialGradient(l,c,0,l,c,s*.5);h.addColorStop(0,"#fff"),h.addColorStop(1,t?"rgba(60,60,60,1)":"rgba(150,150,150,1)"),i.fillStyle=h,i.beginPath(),i.moveTo(l,c-s*.48),i.lineTo(l+s*.48,c),i.lineTo(l,c+s*.48),i.lineTo(l-s*.48,c),i.fill()}Hl(i,e,90,255,4e3,3,.12)},cloth(i,e,t){i.fillStyle=t?"#777":"#ddd",i.fillRect(0,0,e,e);for(let n=0;n<e;n+=4)i.fillStyle=t?"rgba(255,255,255,.5)":"rgba(255,255,255,.25)",i.fillRect(n,0,2,e),i.fillStyle=t?"rgba(0,0,0,.45)":"rgba(0,0,0,.12)",i.fillRect(0,n,e,2);Hl(i,e,60,255,5e3,11,.14)},fur(i,e,t){i.fillStyle=t?"#444":"#8a8a8a",i.fillRect(0,0,e,e);let n=br(9);for(let s=0;s<5200;s++){let r=Math.floor(60+195*n());i.strokeStyle=`rgba(${r},${r},${r},.55)`,i.lineWidth=.8+n();let a=n()*e,o=n()*e;for(let[l,c]of[[0,0],[-e,0],[0,-e]])i.beginPath(),i.moveTo(a+l,o+c),i.quadraticCurveTo(a+l+(n()-.5)*8,o+c+9,a+l+(n()-.5)*14,o+c+14+n()*12),i.stroke()}},strand(i,e,t){i.fillStyle=t?"#666":"#7d7d7d",i.fillRect(0,0,e,e);let n=br(13);for(let s=0;s<900;s++){let r=Math.floor(40+215*n());i.strokeStyle=`rgba(${r},${r},${r},.4)`,i.lineWidth=.6+n()*1.4;let a=n()*e;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*10,e*.3,a+(n()-.5)*10,e*.7,a,e),i.stroke()}},metal(i,e,t){i.fillStyle=t?"#888":"#d5d5d5",i.fillRect(0,0,e,e),Hl(i,e,t?60:120,255,7e3,21,.1);let n=br(77);for(let s=0;s<60;s++){i.strokeStyle=t?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)",i.lineWidth=.5+n();let r=n()*e,a=n()*e;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*60,a+(n()-.5)*60),i.stroke()}for(let s=0;s<14;s++){let r=n()*e,a=n()*e,o=8+n()*18,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,t?"rgba(0,0,0,.35)":"rgba(60,50,40,.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(r-o,a-o,o*2,o*2)}},wood(i,e,t){i.fillStyle=t?"#777":"#c8c8c8",i.fillRect(0,0,e,e);let n=br(31);for(let s=0;s<120;s++){let r=n()<.5?"0,0,0":"255,255,255";i.strokeStyle=`rgba(${r},${.08+n()*.22})`,i.lineWidth=.5+n()*2.5;let a=n()*e;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*18,e*.3,a+(n()-.5)*18,e*.6,a,e),i.stroke()}}};function ws(i,e){let t=i+(e?"b":"");if(!Ih.has(t)){let n=av((s,r)=>ov[i](s,r,e));e||(n.colorSpace=Ht),Ih.set(t,n)}return Ih.get(t)}function At(i,e,t={}){var s,r,a;let n=t.metal||0;return new ht(Object.assign({map:ws(i),bumpMap:ws(i,!0),bumpScale:(s=t.bump)!=null?s:1.2,color:e,metalness:n,roughness:(r=t.rough)!=null?r:n?.38:.85,side:(a=t.side)!=null?a:Wn},{}))}var Bn=(i,e,t)=>new P(i,e,t),ue=(i,e,t,n,s)=>{let r=new xt(i,e);return t&&r.position.set(...t),n&&r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=!0,r},Bt=(i="#8b9096",e=.35)=>At("metal",i,{metal:.92,rough:e,bump:.6}),Es=(i="#7a5230")=>At("wood",i,{rough:.75,bump:1}),Ts=(i="#4a3020")=>At("leather",i,{rough:.8}),Lh=(i,e=28)=>new ar(i.map(t=>new ye(t[0],t[1])),e);function Ph(i,e,t){let n=new li;i.forEach((o,l)=>{l===0?n.moveTo(o[0],o[1]):o.length===2?n.lineTo(o[0],o[1]):n.quadraticCurveTo(o[0],o[1],o[2],o[3])});let s=new Ti(n,{depth:1,steps:1,bevelEnabled:!1,curveSegments:14}),r=s.attributes.position,a=0;for(let o=0;o<r.count;o++)a=Math.max(a,r.getX(o));for(let o=0;o<r.count;o++){let l=r.getX(o),c=1-Math.pow(Math.max(0,l)/a,1.5)*.93;r.setZ(o,(r.getZ(o)-.5)*e*c)}return s.computeVertexNormals(),s}function Dh(i,e,t,n=!0,s=0){let r=new Lt,a=new Ei([Bn(0,-i*.3,0),Bn(s*.4,0,0),Bn(s,i*.35,0),Bn(0,i*.7,0)]);if(r.add(ue(new Xi(a,18,e,10),t)),r.add(ue(new pt(e*1.25,10,8),t,[0,-i*.3,0])),n)for(let o=0;o<7;o++)r.add(ue(new $t(e*1.08,e*.22,5,12),Ts("#3a2517"),[s*.2,-i*.12+o*e*1.1,0],[Math.PI/2+.12,0,0]));return r}function lv(i){let e=new Lt,t=new ht({color:"#cbb98f",roughness:.7}),n=new ht({color:"#120c08",roughness:1});return e.add(ue(new pt(i,14,12),t,[0,0,0],null,[.85,1,1.05])),e.add(ue(new Nt(i*.9,i*.55,i*.8),t,[0,-i*.85,i*.25])),[-1,1].forEach(s=>e.add(ue(new pt(i*.26,8,8),n,[s*i*.36,-i*.1,i*.86]))),e.add(ue(new Yn(i*.13,i*.25,4),n,[0,-i*.42,i*.95])),e}function dd(i){let e=new Lt;if(i==="club"){let t=Es("#7b5634");e.add(ue(Lh([[0,-1.5],[.2,-1.48],[.17,-1.2],[.2,0],[.3,2],[.5,4.4],[.55,5.4],[.42,5.95],[0,6.05]],16),t));let n=Bt("#6d7177");for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=r/6*6.28+s*.5,o=.44+s*.025;e.add(ue(new Yn(.085,.26,6),n,[Math.cos(a)*(o+.09),3.7+s*.55,Math.sin(a)*(o+.09)],[0,-a,-Math.PI/2]))}[3.35,5.62].forEach(s=>e.add(ue(new $t(s>5?.53:.43,.055,6,18),n,[0,s,0],[Math.PI/2,0,0])))}else if(i==="axe"){e.add(Dh(6.4,.15,Es("#80593a")));let t=Bt("#9aa0a6",.3);e.add(ue(Ph([[-.32,.34],[.35,.3],[.8,.62,1.75,1.05],[1.98,.1,1.7,-.95],[.95,-.5,.35,-.3],[-.32,-.34]],.36),t,[0,4,0])),e.add(ue(new Rt(.26,.26,.72,12),t,[0,4,0]))}else if(i==="vaxe"){e.add(Dh(7.4,.17,Es("#5d3b22"),!0,.12));let t=Bt("#59616a",.34);e.add(ue(Ph([[-.3,.5],[.5,.42],[1.2,.55,2.3,1.55],[3.05,.2,2.35,-1.75],[1.9,-1,1.15,-.75],[.7,-.45,-.3,-.45]],.4),t,[0,4.7,0])),e.add(ue(Ph([[-.2,.3],[-.2,-.3],[.85,-.05],[.85,.05]],.3),t,[0,4.7,0],[0,Math.PI,0])),e.add(ue(new Rt(.3,.33,1.15,14),t,[0,4.65,0]));let n=new ht({color:"#b9c4c9",metalness:.8,roughness:.3});for(let r=0;r<5;r++)[-1,1].forEach(a=>{e.add(ue(new Nt(.03,.3,.02),n,[.85+r*.24,4.72-r*.1,a*(.15-r*.012)],[0,0,r%2?.5:-.35])),e.add(ue(new Nt(.03,.16,.02),n,[.92+r*.24,4.78-r*.1,a*(.15-r*.012)],[0,0,.9]))});[3.7,5.35].forEach(r=>e.add(ue(new $t(.22,.06,6,16),Bt("#3d4247"),[.05,r,0],[Math.PI/2,0,0])));let s=lv(.34);s.position.set(0,-2.55,0),e.add(s)}else if(i==="sword"){let t=Bt("#c3c9cf",.2),n=new li;n.moveTo(-.27,0),n.lineTo(-.2,6.2),n.lineTo(0,7),n.lineTo(.2,6.2),n.lineTo(.27,0);let s=new Ti(n,{depth:.03,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1});e.add(ue(s,t,[0,.75,-.015])),e.add(ue(new Nt(.13,5.4,.17),Bt("#8d949b",.4),[0,3.5,0]));let r=Bt("#8a6a36",.35);e.add(ue(new Jr(.14,1.5,4,8),r,[0,.68,0],[0,0,Math.PI/2])),e.add(ue(new Rt(.13,.15,1.35,10),Ts("#2c1b10"),[0,-.02,0]));for(let a=0;a<6;a++)e.add(ue(new $t(.145,.025,4,10),r,[0,-.5+a*.2,0],[Math.PI/2,.15,0]));e.add(ue(new pt(.27,12,10),r,[0,-.85,0],null,[1,.8,.7]))}else{e.add(Dh(8,.17,Es("#6d4a2b")));let t=Bt("#666c73",.45);e.add(ue(new Nt(2.3,1.15,1.15,1,1,1),t,[0,5.2,0])),[-1,1].forEach(n=>e.add(ue(new Rt(.66,.74,.28,8),Bt("#7d848b",.4),[n*1.2,5.2,0],[0,Math.PI/8,Math.PI/2]))),e.add(ue(new Nt(.5,1.3,1.3),Bt("#4a4f55"),[0,5.2,0]))}return e.traverse(t=>{t.isMesh&&(t.castShadow=!0)}),e}var cv=(i,e,t={})=>{let n=new pt(1,32,18,0,6.2832,0,(t.cut||.5)*Math.PI);return ue(n,e,[i.c[0],i.c[1]+(t.dy||0),i.c[2]],null,[i.rx*(t.f||1.05),i.ry*(t.h||1.06),i.rz*(t.f||1.05)])};function hv(i,e,t,n=1.06,s=.14){let r=new Rt(1,1,s,32,1,!0);return e.side=_t,ue(r,e,[i.c[0],i.c[1]+t,i.c[2]],null,[i.rx*n,1,i.rz*n])}function uv(i,e,t,n,s=14,r=1.07){for(let a=0;a<s;a++){let o=a/s*6.283;e.add(ue(new pt(.045,6,5),t,[i.c[0]+Math.cos(o)*i.rx*r,i.c[1]+n,i.c[2]+Math.sin(o)*i.rz*r]))}}function fv(i,e,t=1){let n=new Ei([Bn(0,0,0),Bn(e*.55*t,.1*t,0),Bn(e*.98*t,.55*t,.05),Bn(e*1.02*t,1.25*t,.12)]),s=new Xi(n,22,.24*t,12),r=s.attributes.position;for(let a=0;a<=22;a++){let o=n.getPoint(a/22),l=1-Math.pow(a/22,1.4)*.94;for(let c=0;c<=12;c++){let h=a*13+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),ue(s,i)}function pd(i,e,t){let n=new Lt,s=!["bowl","hood","bear","cap","flower","grass"].includes(i),r=s?Bt(e,i==="steel"?.2:.36):i==="bowl"?Es(e):i==="bear"?At("fur",e,{rough:1,bump:3}):Ts(e),a=Bt(s?new Ae(e).multiplyScalar(.62).getStyle():"#6b5a3a",.42);if(i==="flower"){for(let c=0;c<16;c++){let h=c/16*6.283,f=["#f28cb1","#ffd84d","#ffffff","#c69cf2","#ff9a5c"][c%5],u=t.c[0]+Math.cos(h)*t.rx*1.05,d=t.c[2]+Math.sin(h)*t.rz*1.05,g=t.c[1]+.18;for(let v=0;v<5;v++)n.add(ue(new pt(.11,6,5),new ht({color:f,roughness:.8}),[u+Math.cos(v*1.256)*.12*Math.sin(h),g+Math.sin(v*1.256)*.12,d-Math.cos(v*1.256)*.12*Math.cos(h)]));n.add(ue(new pt(.08,6,5),new ht({color:"#e0a020"}),[u*1.02,g,d*1.02]))}return n.add(ue(new $t(1,.07,6,30),new ht({color:"#4e7a2e"}),[t.c[0],t.c[1]+.18,t.c[2]],[Math.PI/2,0,0],[t.rx*1.03,t.rz*1.03,1])),n}if(r.side=_t,i==="hood"||i==="bear"){let c=i==="bear"?1.14:1.07,h=new pt(1,36,24),f=h.attributes.position,u=[...h.index.array],d=[];for(let g=0;g<u.length;g+=3){let v=0,p=0,m=0;for(let _=0;_<3;_++)m+=f.getX(u[g+_])/3,v+=f.getY(u[g+_])/3,p+=f.getZ(u[g+_])/3;p>.12&&v<.3&&Math.abs(m)<.9||v<-.55||d.push(u[g],u[g+1],u[g+2])}if(h.setIndex(d),n.add(ue(h,r,t.c,null,[t.rx*c,t.ry*c*1.02,t.rz*c])),n.add(ue(new ar([[1,.1],[1.03,-.4],[1.14,-.95],[1.4,-1.3]].map(g=>new ye(...g)),30,.62,6.283-1.24),r,[t.c[0],t.c[1],t.c[2]-.12],null,[t.rx*c*.98,t.ry*.92,t.rz*c*.95])),i==="bear"){let g=At("fur","#2e2118",{rough:1,bump:3});[-1,1].forEach(v=>{n.add(ue(new pt(.34,12,10),r,[t.c[0]+v*t.rx*.78,t.c[1]+t.ry*.98,t.c[2]],null,[1,1,.55])),n.add(ue(new pt(.2,10,8),g,[t.c[0]+v*t.rx*.78,t.c[1]+t.ry*.98,t.c[2]+.13],null,[1,1,.5]))}),n.add(ue(new pt(.55,16,12),r,[t.c[0],t.c[1]+t.ry*.72,t.c[2]+t.rz*.98],null,[.85,.55,.9])),n.add(ue(new pt(.17,10,8),new ht({color:"#0d0a08",roughness:.35}),[t.c[0],t.c[1]+t.ry*.78,t.c[2]+t.rz*1.42],null,[1.2,.8,.8]));for(let v=-2;v<=2;v++)v&&n.add(ue(new Yn(.045,.22,6),new ht({color:"#e6dcc0"}),[t.c[0]+v*.13,t.c[1]+t.ry*.44,t.c[2]+t.rz*1.17],[Math.PI,0,0]))}return n}let o=1.075;n.add(cv(t,r,{f:o,h:1.1,cut:.5,dy:.02})),n.add(hv(t,a,.06,o+.012,.2)),(s||i==="cap")&&uv(t,n,Bt("#c9b98a",.3),.06,16,o+.03);let l=(c,h,f,u,d=Math.PI)=>{let g=new $t(1,.03,4,30,d),v=ue(g,u,[t.c[0],t.c[1]+.02,t.c[2]],[0,c,0]);return v.scale.set(t.rx*(o+.01),t.ry*1.11,t.rz*(o+.01)*1),v};if(["spangen","nasal","spect","horn","bowl","cap","steel"].includes(i)&&[0,Math.PI/2].forEach(c=>{let h=[];for(let u=0;u<=20;u++){let d=u/20*Math.PI;h.push(Bn(t.c[0]+Math.cos(d)*t.rx*(o+.012)*Math.cos(c),t.c[1]+.02+Math.sin(d)*t.ry*1.115,t.c[2]+Math.cos(d)*t.rz*(o+.012)*Math.sin(c)))}let f=new Xi(new Ei(h),30,.07,6);n.add(ue(f,a))}),["nasal","spect","horn","steel"].includes(i)&&n.add(ue(new Nt(.2,1,.07),a,[t.c[0],t.c[1]-.42,t.c[2]+t.rz*(o+.05)],[.02,0,0])),(i==="spect"||i==="steel")&&[-1,1].forEach(c=>{let h=ue(new $t(.31,.05,8,18),a,[t.c[0]+c*.41,t.c[1]-.34,t.c[2]+t.rz*(o-.04)],[0,c*.35,0],[1.05,.85,1]);n.add(h)}),(i==="steel"||i==="dome"||i==="spangen")&&[-1,1].forEach(c=>{let h=new li;h.moveTo(-.42,0),h.lineTo(.42,0),h.quadraticCurveTo(.45,-.8,.12,-1.25),h.lineTo(-.25,-1.1),h.quadraticCurveTo(-.45,-.6,-.42,0);let f=new Ti(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});n.add(ue(f,r,[t.c[0]+c*t.rx*1.06,t.c[1]-.02,t.c[2]+.25],[0,c*Math.PI/2,0],[c>0?-1:1,1,1]))}),i==="horn"){let c=new ht({color:"#d8c9a2",roughness:.5});[-1,1].forEach(h=>{let f=fv(c,h,1.15);f.position.set(t.c[0]+h*t.rx*.95,t.c[1]+t.ry*.42,t.c[2]),n.add(f),n.add(ue(new Rt(.3,.33,.2,14),a,[t.c[0]+h*t.rx*1.02,t.c[1]+t.ry*.42,t.c[2]],[0,0,Math.PI/2]))})}return i==="dome"&&n.add(ue(new Yn(.16,.5,12),a,[t.c[0],t.c[1]+t.ry*1.2,t.c[2]])),i==="steel"&&n.add(ue(new pt(.14,10,8),Bt("#c9a14a",.25),[t.c[0],t.c[1]+t.ry*1.16,t.c[2]])),n}var dv={1:["#0c0c0e",2.15,.12,.72,1.35,"cyl",.82],2:["#15151a",0,0,.95,1,"step"],3:["#101014",0,0,.95,.9,"wing"],4:["#b99b62",2.4,1.1,0,0,"cone"],5:["#c9ad72",1.75,.05,.85,.75,"dome"],6:["#14141a",0,0,.95,1.5,"cyl"],7:["#1a1a22",0,0,1.05,.7,"veil"],8:["#23262b",2,.55,.2,.5,"cone"],9:["#101014",0,0,.9,1.3,"fold"],10:["#c2a467",2.3,.95,0,0,"cone"],11:["#d8bf83",2.35,1.05,0,0,"cone"],12:["#c79a4a",2.7,-.25,.85,1.25,"cyl"],13:["#9c2424",0,0,.95,1.1,"taper"],14:["#e9e3d3",0,0,1.05,.5,"veil"],15:["#c8702a",0,0,1.2,.9,"turban"],16:["#5a4632",0,0,1.12,1,"fur"],17:["#23272f",0,0,1.45,.3,"beret"],18:["#6b4a2b",2.05,-.15,.92,1.05,"cyl"],19:["#3f5a38",1.5,0,.88,.95,"taper"],20:["#7a3b2a",0,0,1.08,1,"fur"],21:["#17171b",1.35,-.06,.98,.95,"dome"],22:["#c0407a",0,0,1.35,1.1,"turban"],23:["#2f5a3a",0,0,1,.6,"cyl"],24:["#8a7a4e",2,-.1,.95,.95,"dome"],25:["#22324a",1.2,.15,1.02,.55,"cyl"],26:["#1a1518",1.85,0,.95,.75,"cyl"],27:["#a33b3b",0,0,1.07,1,"knit"],28:["#f1efe8",0,0,1.1,.8,"veil"],29:["#141418",0,0,1,.75,"cyl"]};function md(i,e){let t=dv[i];if(!t)return null;let[n,s,r,a,o,l,c]=t,h=new Lt,f=l==="fur"?At("fur",n,{rough:1,bump:3}):At("cloth",n,{rough:.9,side:_t});f.side=_t,c&&(f.transparent=!0,f.opacity=c);let u=Math.max(e.rx,e.rz),d=e.c[1]+e.ry*.32,g=p=>(h.add(p),p),v=(p,m=36)=>ue(Lh(p,m),f,[e.c[0],d,e.c[2]-.02]);if(l==="cone")return g(v([[s*u,-r*u*.55],[s*u*.55,r*u*.15],[.12,r*u*.62+.55],[0,r*u*.64+.58]])),h;if(s&&g(v([[u*1,0],[u*s*.8,-Math.abs(r)*.3*Math.sign(r)],[u*s,-r*u*.5],[u*s,-r*u*.5-.04],[u*1,-.05]])),l==="cyl")g(v([[u*1.06,-.12],[u*a*1.14,o*.5],[u*a*1.08,o*1.05],[0,o*1.12]]));else if(l==="taper")g(v([[u*1.07,-.12],[u*.82,o],[0,o*1.05]]));else if(l==="dome"||l==="knit"||l==="fur")g(v([[u*1.1,-.35],[u*1.12,.1],[u*1,o*.75],[u*.62,o*1.2],[0,o*1.38]]));else if(l==="turban"){for(let p=0;p<5;p++)g(ue(new $t(u*(1.03-p*.09),.27,10,30),f,[e.c[0],d-.05+p*.23,e.c[2]],[Math.PI/2+(p%2?.1:-.1),p%2?.09:-.09,0]));g(v([[u*.8,.7],[u*.4,1.25],[0,1.35]]))}else if(l==="beret")g(v([[u*1.02,-.1],[u*1.45,.12],[u*1.3,.4],[0,.52]])).rotation.z=.16;else if(l==="veil"){g(v([[u*1.1,-.2],[u*1.12,.2],[u*.95,.85],[u*.5,1.2],[0,1.28]]));let p=g(ue(new Rt(u*1.12,u*1.35,2.4,24,1,!0,Math.PI*.6,Math.PI*.8*1),f,[e.c[0],d-1.3,e.c[2]-.05]));p.rotation.y=0,i===14&&[0,.16].forEach(m=>g(ue(new $t(u*1.12,.07,6,28),new ht({color:"#141414"}),[e.c[0],d+.28+m,e.c[2]],[Math.PI/2,0,0])))}else(l==="step"||l==="wing"||l==="fold")&&(g(v([[u*1.06,-.12],[u*1.04,o*.55],[0,o*.6]])),g(ue(Lh([[u*.9,0],[u*.82,o*.75],[0,o*.8]],30),f,[e.c[0],d+o*.35,e.c[2]-u*.22],null,[.95,1,.7])),l==="wing"&&[-1,1].forEach(p=>g(ue(new pt(1,16,8),f,[e.c[0]+p*u*1.65,d+.25,e.c[2]-u*.6],null,[.8,.3,.05]))));return[1,5,12,18,19,21,24,26].includes(i)&&g(ue(new Rt(u*a*1.15,u*a*1.17,.2,30,1,!0),At("cloth",i===5?"#e9e2cf":i===12?"#a33020":"#241a12",{side:_t}),[e.c[0],d+.16,e.c[2]-.02])),(i===1||i===4||i===5)&&[-1,1].forEach(p=>{let m=new Ei([Bn(p*e.rx*1.02,d,0),Bn(p*e.rx*.98,e.c[1]-e.ry*.6,.25),Bn(p*.35,e.c[1]-e.ry*1.12,.75)]);g(ue(new Xi(m,14,.035,5),new ht({color:i===5?"#e9e2cf":"#111"})))}),i===5&&[-1,1].forEach(p=>g(ue(new pt(.3,12,10),new ht({color:"#f3efe4",roughness:1}),[e.c[0]+p*u*.85,d+.35,e.c[2]+u*.4]))),i===6&&g(ue(new Nt(u*1.9,.9,.1),f,[e.c[0],d+o*1.1,e.c[2]+u*.1])),i===27&&g(ue(new pt(.36,12,10),At("fur","#efe8dc",{bump:3}),[e.c[0],d+1.55,e.c[2]])),(i===13||i===29)&&g(ue(new Rt(.03,.09,.9,6),new ht({color:"#141414"}),[e.c[0]+u*.5,d+o*.7,e.c[2]],[0,0,.25])),i===16&&[-1,1].forEach(p=>g(ue(new pt(1,14,10),f,[e.c[0]+p*e.rx*1.12,d-.65,e.c[2]],null,[.2,.75,.5]))),h}var Di=(i,e,t)=>new P(i,e,t),pv=["#F6DCCB","#EFC9AE","#E5B48F","#D79F76","#C48560","#A96B47","#8A5336","#5E3624","#46291C","#362117"],mv=i=>{let e=2166136261;for(let t of String(i))e^=t.charCodeAt(0),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Uh=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;function gv(i,e,t){let n=new or({map:e.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new Ae("#ff9a7a").multiplyScalar(.35),specularIntensity:.55});return t!=="low"&&(n.bumpMap=e.map,n.bumpScale=2.2),n.onBeforeCompile=s=>{Object.assign(s.uniforms,e.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;
${Uh}`).replace("#include <map_fragment>",`#include <map_fragment>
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
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`)},n.customProgramCacheKey=()=>"skin3",n}function Ea(i,e,t={}){var l,c;let n=Pi(i),s=Se.tex[i]||[.1,.1,.1],r=.3*s[0]+.59*s[1]+.11*s[2],a=new ht({map:n.t,alphaTest:(l=t.cut)!=null?l:.42,side:_t,roughness:(c=t.rough)!=null?c:.5,metalness:0});t.blend&&(a.alphaTest=.06,a.transparent=!0,a.depthWrite=!1);let o=new Ae(e);return a.userData.p=n.p,a.onBeforeCompile=h=>{h.uniforms.uH={value:o},h.uniforms.uL={value:Math.sqrt(Math.max(.002,r))},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uH;uniform float uL;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`)},a.customProgramCacheKey=()=>"hair2",a}var gd={m:{1:["short02","short01","short03"],2:["culturalibre_hair_05","cortu_short_messy_hair"],3:["long01","faydaen_hair_1"],4:["braid01"],5:["short04"],6:["short04"],8:["ponytail01"],9:["long01"],13:["short04"],14:["long01"],15:["ponytail01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]},f:{1:["bob02","short04"],2:["bob01","toigo_blunt_bob","bob02"],3:["long01","cortu_straight_bangs","faydaen_hair_1"],4:["braid01"],5:["ponytail01"],6:["short01"],8:["ponytail01"],9:["long01"],14:["long01"],15:["ponytail01"],18:["braid01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]}},xv=[5,8,10,11,12,13,14,17,18],_v=["eyebrow006","eyebrow001","eyebrow003","eyebrow010","eyebrow008"],xd={"#3A2415":"brown","#6A4420":"brown","#8A6A2F":"brownlight","#4E6E3E":"green","#4A7AA8":"blue","#7F8B94":"grey","#2A1A10":"brown"};function mi(i,e){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t.call(i,s,r),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Uh).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${e}) discard; }`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>"cut"+e+n,i}function Ln(i,e,t){let n=Se.rest,s=Se.src,r=Se.idx,a=new Map,o=[],l=[],c=[],h=Se.joints,f=Se.weights,u=new Uint8Array(Se.N);for(let v=0;v<s.length;v++){let p=s[v];u[p]||(u[p]=t.pick(n[p*3],n[p*3+1],n[p*3+2])?2:1)}for(let v=0;v<r.length;v+=3){let p=[s[r[v]],s[r[v+1]],s[r[v+2]]];p.some(m=>u[m]!==2)||p.forEach(m=>{a.has(m)||(a.set(m,o.length),o.push(m)),l.push(a.get(m))})}let d=new Float32Array(i.length);o.forEach(v=>{let p=typeof t.t=="function"?t.t(n[v*3],n[v*3+1],n[v*3+2]):t.t;for(let m=0;m<3;m++)d[v*3+m]=i[v*3+m]+e[v*3+m]*p});let g=t.tile||1;return o.forEach(v=>{let p=n[v*3],m=n[v*3+1],_=n[v*3+2],b=Math.abs(p),x,E;if(b>1.72&&m>1.2){let w=((b-1.68)*1.45+(5.25-m)*1.76)/2.28,C=b-1.68-w*.636,y=5.25-m-w*.772;x=Math.atan2(_-.13,C*.77-y*.64),x=Math.abs(x)*.62,E=w}else if(m<.1){let w=1.1+(.49-m)*.118;x=Math.abs(Math.atan2(b-w,_-.2))*.95,E=m}else x=Math.abs(Math.atan2(p,_-.3))*1.45,E=m;c.push(x*g,E*g)}),zl(d,h,f,Uint32Array.from(o),new Float32Array(c),Uint32Array.from(l),n)}function vv(i){let e=new Float32Array(i.length),t=Se.src,n=Se.idx;for(let s=0;s<n.length;s+=3){let r=t[n[s]]*3,a=t[n[s+1]]*3,o=t[n[s+2]]*3,l=i[a]-i[r],c=i[a+1]-i[r+1],h=i[a+2]-i[r+2],f=i[o]-i[r],u=i[o+1]-i[r+1],d=i[o+2]-i[r+2],g=c*d-h*u,v=h*f-l*d,p=l*u-c*f;for(let m of[r,a,o])e[m]+=g,e[m+1]+=v,e[m+2]+=p}for(let s=0;s<e.length;s+=3){let r=Math.hypot(e[s],e[s+1],e[s+2])||1;e[s]/=r,e[s+1]/=r,e[s+2]/=r}return e}async function Vl(i,e={}){var Un,Sr;await es();let t=i.g,n=t.sex==="f",s=e.q||"high",r=sd(i),a=mv((i.id||"")+(i.name||"")),o=e.vis||{},{P:l,heads:c}=od(ad(r.S,e.expr||r.ex),rd(t)),h=1e9,f=-1e9;for(let ee of Se.src){let he=l[ee*3+1];he<h&&(h=he),he>f&&(f=he)}let u=new Lt,d=new Lt;u.add(d);let g=Se.bones.map((ee,he)=>{let oe=new tr;oe.name=ee.name;let de=ee.parent<0?[0,0,0]:c[ee.parent];return oe.position.set(c[he][0]-de[0],c[he][1]-de[1],c[he][2]-de[2]),oe.userData.rest=oe.position.clone(),oe});Se.bones.forEach((ee,he)=>{ee.parent>=0&&g[ee.parent].add(g[he])}),d.add(g[0]),g[0].updateMatrixWorld(!0);let v=c.map(ee=>new et().makeTranslation(-ee[0],-ee[1],-ee[2])),p=new Xr(g,v),m=[],_=ee=>g[Se.bi[ee]],b=[],x=(ee,he,oe={})=>{let de=new Wr(ee,he);return de.bind(p,new et),de.frustumCulled=!1,de.castShadow=oe.cast!==!1,de.receiveShadow=!0,oe.order&&(de.renderOrder=oe.order),d.add(de),b.push(de),he.userData.p&&m.push(he.userData.p),de},E=vv(l),w=[],C=i.outfit||{},y=o.top,S=o.bottom,F=[],R=async(ee,he,oe={})=>{let de=await ld(ee);oe.hide!==!1&&w.push(de.hides);let Ue=cd(de),Je=Bl(de,l);oe.push;let st=zl(Je,Ue.J,Ue.W,de.source,de.uv,de.idx);if(oe.rest){let je=Bl(de,Se.rest),dt=new Float32Array(de.source.length*3);for(let rt=0;rt<de.source.length;rt++)for(let mt=0;mt<3;mt++)dt[rt*3+mt]=je[de.source[rt]*3+mt];st.setAttribute("aRest",new St(dt,3))}return oe.uvs&&st.setAttribute("uv",new St(B(de,oe.uvs),2)),x(st,he(de),oe)},B=(ee,he)=>{let oe=Bl(ee,Se.rest),de=ee.source.length,Ue=new Float32Array(de*2);for(let Je=0;Je<de;Je++){let st=ee.source[Je]*3,je=oe[st],dt=oe[st+1],rt=oe[st+2],mt=Math.abs(je),zt,Mn;if(mt>1.8&&dt>1.8){let Fn=((mt-1.68)*1.45+(5.25-dt)*1.76)/2.28,ei=mt-1.68-Fn*.636,wr=5.25-dt-Fn*.772;zt=Math.abs(Math.atan2(rt-.13,ei*.77-wr*.64))*.8,Mn=Fn}else zt=Math.abs(Math.atan2(je,rt-.3))*1.6,Mn=dt;Ue[Je*2]=zt*he,Ue[Je*2+1]=Mn*he}return Ue},z=(ee,he,oe={})=>{var Je;let de=Pi(ee.info.texture),Ue=new ht({map:de.t,roughness:(Je=oe.rough)!=null?Je:.9,metalness:0,side:_t});if(s!=="low"&&(Ue.bumpMap=de.t,Ue.bumpScale=2.5),he){let st=Se.tex[ee.info.texture],je=Math.max(.02,.3*st[0]+.59*st[1]+.11*st[2]),dt=new Ae(he);Ue.onBeforeCompile=rt=>{rt.uniforms.uC2={value:dt},rt.fragmentShader=rt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uC2;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${je.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`)},Ue.customProgramCacheKey=()=>"cloth"+je.toFixed(4)}return Ue.userData.p=de.p,Ue},V=(ee,he,oe)=>Math.abs(ee)<1.62&&he>.7&&he<5.55&&!(he>5&&Math.abs(ee)<.75-(he-5)*.2&&oe>.2),L=(ee,he)=>{x(Ln(l,E,{pick:(Je,st,je)=>st>.7&&st<1.95&&Math.abs(Je)<2,t:he?.2:.17,tile:.5}),mi(Ts(ee),"r.y<1.08||r.y>1.5"));let oe=ue(new $t(.3,.07,8,20),Bt("#b08a48",.3),null,null,[1,.8,1]),de=_("spine_01"),Ue=U(l,1.3);oe.position.set(0,-0+(1.3-1.19),Ue-c[Se.bi.spine_01][2]+.2),de.add(oe)},U=(ee,he)=>{let oe=-9;for(let de of Se.src)Math.abs(Se.rest[de*3+1]-he)<.16&&Math.abs(Se.rest[de*3])<.25&&(oe=Math.max(oe,ee[de*3+2]));return oe};if(y){let ee=y.col,he=y.tile;if(y.kind==="vest"){let oe=he==="fur";if(x(Ln(l,E,{pick:(de,Ue,Je)=>Math.abs(de)<2.1&&Ue>.3&&Ue<5.9,t:oe?.17:.12,tile:.45}),mi(At(he,ee,{rough:.9,bump:oe?5:2,side:_t}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${oe?".2":".02"}&&r.y>${oe?".0":"1.9"})||r.y<.82+n*${oe?".5":".03"}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${oe?".18":".02"}||r.y>5.62-ax*.12+n*.1`)),oe)x(Ln(l,E,{pick:(de,Ue,Je)=>Ue>4.2&&Ue<6&&Math.abs(de)<2.2,t:(de,Ue,Je)=>.3+.12*Math.sin(de*17+Je*7)*Math.cos(Ue*13),tile:.7}),mi(At("fur",ee,{rough:1,bump:6,side:_t}),"r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)"));else{for(let de=0;de<4;de++){let Ue=1.2+de*.62}L("#2c1b10")}}else if(y.kind==="cloth"&&he==="tunic")await R("rehmanpolanski_viking_tunic",oe=>z(oe,ee));else if(await R("rehmanpolanski_viking_tunic",()=>At(he,ee,{metal:y.metal?.6:0,rough:y.metal?.5:.85,bump:y.metal?2.4:2,side:_t}),{uvs:he==="mail"?.95:he==="scale"?.62:.55}),y.kind!=="plate"&&L("#3a2416",y.metal),y.kind==="plate"){let oe=Je=>"#"+new Ae(ee).lerp(new Ae("#dfe5ea"),.3).multiplyScalar(Je).getHexString(),de=(Je,st)=>{let je=Bt(oe(Je),st);return je.metalness=.62,je.envMapIntensity=2.2,je},Ue=()=>de(1,.34);x(Ln(l,E,{pick:(Je,st,je)=>Math.abs(Je)<1.75&&st>1.6&&st<5.6,t:(Je,st,je)=>.36+(je>0?.12*Math.exp(-Je*Je*3)*Math.exp(-Math.pow(st-3.9,2)):0),tile:.35}),mi(Ue(),"r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45")),x(Ln(l,E,{pick:(Je,st,je)=>Math.abs(Je)<2.1&&st>.1&&st<2.6,t:(Je,st)=>.33+.07*Math.abs(Math.sin(st*5.2)),tile:.35}),mi(de(.78,.38),"r.y<.55||r.y>2.12")),["l","r"].forEach((Je,st)=>{let je=st?-1:1,dt=_("upperarm_"+Je);[0,1,2].forEach(rt=>{let mt=ue(new pt(1,24,12,0,6.3,0,1.35),rt?de(.85,.34):Ue(),[je*(.02+rt*.3),.02-rt*.34,0],[0,0,-je*(.5+rt*.14)],[.98-rt*.1,.62,.98-rt*.08]);mt.material.side=_t,dt.add(mt)}),x(Ln(l,E,{pick:(rt,mt,zt)=>rt*je>3.25&&mt<3.4&&mt>2.3&&Math.abs(rt)<4.25,t:.16,tile:.35}),Ue())})}}y&&(y.kind==="cloth"||y.kind==="mail")&&["l","r"].forEach((ee,he)=>{let oe=he?-1:1;x(Ln(l,E,{pick:(de,Ue,Je)=>de*oe>3.25&&Ue<3.4&&Math.abs(de)<4.2&&Ue>2.4,t:.075,tile:.5}),Ts(y.tier>5?"#3c2517":"#4a3222"))});let D=!1;if(S){let ee=S.col;if(D=!0,S.kind==="loin"||S.kind==="grass"){D=!1;let he=S.kind==="grass"?46:0,oe=new Lt,de=_("pelvis"),Ue=c[Se.bi.pelvis];x(Ln(l,E,{pick:(je,dt,rt)=>dt>0&&dt<1.9&&Math.abs(je)<2.2,t:.13,tile:.6}),mi(At(he?"cloth":"fur",ee,{rough:1,bump:he?1:4,side:_t}),"r.y>1.36+n*.1||r.y<.45+n*.4"));let Je=je=>{let dt=0,rt=Math.sin(je),mt=Math.cos(je);for(let zt of Se.src)if(Math.abs(Se.rest[zt*3+1]-.8)<.2&&Math.abs(Se.rest[zt*3])<2.1){let Mn=l[zt*3]-Ue[0],Fn=l[zt*3+2]-Ue[2],ei=Mn*rt+Fn*mt;ei>dt&&Math.abs(Mn*mt-Fn*rt)<.35&&(dt=ei)}return dt+.12},st=At(he?"leather":"fur",ee,{rough:1,bump:he?1:4,side:_t});if(he)for(let je=0;je<he;je++){let dt=je/he*6.283,rt=Je(dt),mt=2.1+.5*Math.sin(je*7.1),zt=new Zt(.34,mt,1,3);oe.add(ue(zt,st,[Math.sin(dt)*(rt+.04*(je%3)),.1-mt/2,Math.cos(dt)*(rt+.04*(je%3))],[.05*(je%3),dt,.08*Math.sin(je*3)]))}else[0,Math.PI].forEach(je=>{let dt=new Zt(1.5,2.3,6,8),rt=dt.attributes.position;for(let mt=0;mt<rt.count;mt++){let zt=rt.getX(mt),Mn=rt.getY(mt);rt.setZ(mt,-zt*zt*.22+.06*Math.sin(zt*6)),Mn<-1.1&&rt.setY(mt,Mn+.22*Math.sin(zt*5+1))}dt.computeVertexNormals(),oe.add(ue(dt,st,[Math.sin(je)*Je(je),-.95,Math.cos(je)*Je(je)],[0,je,0]))});de.add(oe)}else S.tile==="pants"?await R("rehmanpolanski_viking_pants",he=>z(he,ee)):x(Ln(l,E,{pick:(he,oe,de)=>oe<1.9&&oe>-7.4&&Math.abs(he)<3,t:(he,oe)=>oe>-.6?.13:.17,tile:S.tile==="mail"?.75:.5}),mi(At(S.tile,ee,{metal:S.metal?.6:0,rough:S.metal?.5:.88,bump:2.4,side:_t}),"r.y>1.4||r.y<-6.95")),S.greave&&(x(Ln(l,E,{pick:(he,oe,de)=>oe<-3.6&&oe>-7.4,t:.27,tile:.35}),mi(Bt(S.greave,.3),"r.y>-4.15||r.y<-7.0")),["l","r"].forEach(he=>_("calf_"+he).add(ue(new pt(.62,18,12),Bt(S.greave,.28),[0,.05,.52],null,[1,1,.55]))))}(o.boots||S&&S.kind==="pants"&&S.tier>=5||y&&y.tier>=6)&&await R("rehmanpolanski_viking_boots",ee=>z(ee,null)),o.fur&&x(Ln(l,E,{pick:(ee,he,oe)=>he>3.9&&he<6.1&&Math.abs(ee)<2.6,t:(ee,he,oe)=>.42+.16*Math.sin(ee*21+oe*9)*Math.cos(he*17),tile:.7}),mi(At("fur",t.furC||"#6E6256",{rough:1,bump:6,side:_t}),"r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)"));let H=t.age||30,G=H<38?"young":H<58?"middleage":"old",J=`skin_${G}_${id(t.eth)}_${n?"female":"male"}.webp`,ne=Pi(J),K=Se.tex[J],_e=new Ae(pv[(t.skin||3)-1]);m.push(ne.p);let $e=new Ae(t.hairColor||"#2E1F14"),ce=t.hairStyle|0,q=!!o.helm,re=!q&&t.khat|0,ie=q||re,we=new Ae(Math.pow(_e.r/K[0],.72),Math.pow(_e.g/K[1],.72),Math.pow(_e.b/K[2],.72)),Ee=ce===0,Ie={uTint:{value:we},uUw:{value:new Ae(D?"#2a2622":t.uw||"#1E1E22")},uHair:{value:$e.clone().multiplyScalar(.8)},uFem:{value:n?1:0},uScalp:{value:Ee?H<45?0:.12:ce===21?.86:ce===7?.8:.9},uScalpMode:{value:ce===7?1:ce===6?0:ce===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][t.beard|0]||0},uTat:{value:t.tattoo|0},uScar:{value:t.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:Pi("mask_beard.webp",!1).t}};y&&n&&(Ie.uFem.value=1);let Be=gv(t,{map:ne.t,u:Ie},s),Pe=Se.idx;if(w.length){let ee=new Uint8Array(Se.N);w.forEach(oe=>{for(let de of oe)ee[de]=1});let he=[];for(let oe=0;oe<Pe.length;oe+=3)ee[Se.src[Pe[oe]]]&&ee[Se.src[Pe[oe+1]]]&&ee[Se.src[Pe[oe+2]]]||he.push(Pe[oe],Pe[oe+1],Pe[oe+2]);Pe=Uint32Array.from(he)}let Q=x(zl(l,Se.joints,Se.weights,Se.src,Se.uv,Pe,Se.rest),Be),ae=ee=>`eye_${xd[(ee||"").toUpperCase()]||xd[ee]||"brown"}.webp`;await R("low-poly",ee=>{let he=Pi(ae(t.eyeColor)),oe=new or({map:he.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06});return oe.userData.p=he.p,oe},{cast:!1}),await R("eyelashes01",ee=>Ea(ee.info.texture,"#0d0906",{blend:!0}),{cast:!1,order:3}),await R("teeth_front",ee=>{let he=Pi(ee.info.texture),oe=new ht({map:he.t,roughness:.35});return oe.userData.p=he.p,oe},{cast:!1}),await R(_v[Math.max(0,Math.min(4,Math.round(((t.p.brow||5)-1)/9*4)))],ee=>Ea(ee.info.texture,H>66?"#a8a49c":$e.clone().multiplyScalar(.62).getStyle(),{blend:!0}),{cast:!1,order:2});let se=0,Me=9,I=-9,He=-9,be=Se.bi.head,Ze=c[be];for(let ee of Se.src){let he=Se.rest[ee*3];Se.rest[ee*3+1]>7.45&&(He=Math.max(He,l[ee*3+1]),Math.abs(he)<.8&&(se=Math.max(se,Math.abs(l[ee*3])),Me=Math.min(Me,l[ee*3+2]),I=Math.max(I,l[ee*3+2])))}let ge=0,A=0;for(let ee of Se.src)Math.abs(Se.rest[ee*3+1]-7.66)<.06&&(ge+=l[ee*3+1],A++);ge/=A||1;let M={c:[0,ge-Ze[1],(Me+I)/2-Ze[2]],rx:se,ry:He-ge,rz:(I-Me)/2},O=_("head"),Z=t.hairColor||"#2E1F14",te=new Lt;O.add(te);let $=(n?gd.f:gd.m)[ce],Le=()=>new ht({map:ws("fur"),bumpMap:ws("fur",!0),bumpScale:2,color:$e.clone().multiplyScalar(1.5),roughness:.5});if(!Ee&&ce!==21&&ce!==7&&ce!==16&&$&&!(ie&&["afro01","cortu_strawberry_cloud_hair"].includes($[0]))&&!(ie&&/^short|cortu_short|cultural/.test($[Math.floor(a*$.length)]))){let ee=$[Math.floor(a*$.length)];await R(ee,he=>ie?mi(Ea(he.info.texture,Z),"r.y>7.5"):Ea(he.info.texture,Z),{hide:!1,rest:ie})}let ve=!ie,Xe=()=>{let ee=Le();return ee.map=ws("strand"),ee.bumpMap=ws("strand",!0),ee.bumpScale=3,ee.onBeforeCompile=he=>{he.vertexShader=he.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),he.fragmentShader=he.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Uh).replace("#include <map_fragment>",`#include <map_fragment>
if(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;`)},ee.customProgramCacheKey=()=>"slick",ee};if(ve&&xv.includes(ce)||ce===16&&ve){ce!==16&&!$&&x(Ln(l,E,{pick:(de,Ue,Je)=>Ue>6.3&&!(Math.abs(de)>.74&&Ue<7.56&&Ue>6.7),t:.085,tile:1.2}),Xe());let ee=(de,Ue,Je,st=1)=>te.add(ue(new pt(Je,18,14),Le(),[0,M.c[1]+M.ry*de,M.c[2]+Ue],null,[st,1,1])),he=(de,Ue,Je,st,je,dt=0,rt=0)=>te.add(ue(new $t(st,je,10,26),Le(),[de,M.c[1]+M.ry*Ue,M.c[2]+Je],[dt,rt,0])),oe=(de,Ue,Je,st)=>te.add(ue(new $t(st,.06,8,18),new ht({color:de,roughness:.6}),[0,M.c[1]+M.ry*Ue,M.c[2]+Je],[Math.PI/2,0,0]));if((ce===5||ce===13||ce===17)&&(te.add(ue(new Rt(.2,.26,.5,14),Le(),[0,M.c[1]+M.ry*1.12,M.c[2]-.1])),ee(1.42,-.1,ce===17?.3:.38,1),oe(ce===13?"#b3221c":"#2a1a10",1.1,-.1,.27),ce===17&&x(Ln(l,E,{pick:(de,Ue,Je)=>Ue>7.55&&Ue<8.02,t:.13,tile:1.6}),At("cloth","#141210",{side:_t}))),(ce===8||ce===12)&&(he(0,1.45,-.35,.42,.15,.3,Math.PI/2),oe("#c9a33a",1.08,-.25,.26)),ce===10&&[-1,1].forEach(de=>he(de*M.rx*.62,1.32,-.1,.36,.13,0,de*.5)),ce===11&&(ee(.15,-M.rz*1.05,.5,1.25),te.add(ue(new Rt(.045,.045,1.9,8),Bt("#c9a33a",.25),[0,M.c[1]+M.ry*.25,M.c[2]-M.rz*1.1],[0,0,1.3]))),ce===12&&ee(1,-.55,.52,1.3),ce===14&&(ee(1.12,-.25,.3),te.add(ue(new Rt(.34,.28,.36,14,1,!0),Bt("#d5dade",.2),[0,M.c[1]+M.ry*1.12,M.c[2]-.25]))),ce===16||ce===18){let de=new Lt;for(let Ue=0;Ue<15;Ue++)de.add(ue(new pt(.24-.007*Ue,10,8),Le(),[Ue%2?.07:-.07,-Ue*.26,-.1-Math.sin(Math.min(1,Ue/4))*.25],null,[1,1.1,.8]));ce===18&&de.add(ue(new Nt(.6,.8,.08),new ht({color:"#b3221c",roughness:.7}),[0,-4,-.4])),de.position.set(0,M.c[1]-M.ry*.35,M.c[2]-M.rz*.98),ce===16&&te.add(de)}}let Ge=t.beard|0,le=ee=>R(ee,he=>Ea(he.info.texture,Z,{cut:.35}),{hide:!1});if(Ge===3&&await le("beard_short"),(Ge===4||Ge===7)&&await le("rehmanpolanski_beard_viking"),Ge===6&&await le("beard_goatee"),(Ge===5||Ge===6||Ge===4)&&await le("rehmanpolanski_moustache_viking"),q)te.add(pd(o.helm.style,o.helm.col,M));else if(re){let ee=md(re,M);ee&&te.add(ee)}let pe=null,ze=i.weapon&&i.weapon.kind,Ne=(t.armOk||[1,1])[0]?"r":"l",De=c[Se.bi["hand_"+Ne]],nt=c[Se.bi["index_01_"+Ne]],N=c[Se.bi["pinky_01_"+Ne]],xe=Di(nt[0]-N[0],nt[1]-N[1],nt[2]-N[2]).normalize(),me=Di((nt[0]+N[0])/2-De[0],(nt[1]+N[1])/2-De[1],(nt[2]+N[2])/2-De[2]),Fe=Di().crossVectors(xe,me).normalize();if(ze&&ze!=="tank"){pe=dd(ze),me.addScaledVector(xe,-me.dot(xe));let ee=me.clone().normalize(),he=Di().crossVectors(ee,xe).normalize();pe.quaternion.setFromRotationMatrix(new et().makeBasis(ee,xe,he)),pe.position.copy(me).multiplyScalar(.95).addScaledVector(Fe,Ne==="r"?.24:-.24),_("hand_"+Ne).add(pe)}let fe=(ee,he)=>{let oe=c[Se.bi["index_01_"+ee]],de=c[Se.bi["pinky_01_"+ee]],Ue=Di(oe[0]-de[0],oe[1]-de[1],oe[2]-de[2]).normalize(),Je=ee==="l"?1:-1;["index","middle","ring","pinky"].forEach(Fn=>[1.25,1.75,1].forEach((ei,wr)=>_(`${Fn}_0${wr+1}_${ee}`).quaternion.setFromAxisAngle(Ue,-Je*ei*he)));let st=c[Se.bi["thumb_01_"+ee]],je=c[Se.bi["thumb_02_"+ee]],dt=Di(je[0]-st[0],je[1]-st[1],je[2]-st[2]).normalize(),rt=c[Se.bi["hand_"+ee]],mt=Di((oe[0]+de[0])/2-rt[0],(oe[1]+de[1])/2-rt[1],(oe[2]+de[2])/2-rt[2]).normalize(),zt=Di().crossVectors(Ue,mt).normalize().multiplyScalar(Je),Mn=Di().crossVectors(dt,zt.clone().addScaledVector(mt,.6)).normalize();[.35,.55,.75].forEach((Fn,ei)=>_(`thumb_0${ei+1}_${ee}`).quaternion.setFromAxisAngle(Mn,Fn*he))};fe("l",(Un=e.fist)!=null?Un:1),fe("r",(Sr=e.fist)!=null?Sr:1);let j=t.armOk||[!0,!0],ke=t.legOk||[!0,!0],tt={arm:[!j[0],!j[1]],leg:[!ke[0],!ke[1]]},wt=()=>At("cloth","#b7a487",{rough:1,bump:2});["r","l"].forEach((ee,he)=>{if(tt.arm[he]){let oe=_("lowerarm_"+ee);oe.scale.setScalar(.001);let de=ue(new pt(.46,14,12),wt(),oe.position.toArray(),null,[1,1.1,1]);_("upperarm_"+ee).add(de)}if(tt.leg[he]){let oe=_("calf_"+ee),de=c[Se.bi["calf_"+ee]][1]-h;oe.scale.setScalar(.001);let Ue=_("thigh_"+ee);Ue.add(ue(new Rt(.62,.5,1.1,16),Ts("#3a2517"),[oe.position.x,oe.position.y+.15,oe.position.z]));let Je=Es("#7b5634");Ue.add(ue(new Rt(.3,.16,de,12),Je,[oe.position.x,oe.position.y-de/2,oe.position.z])),Ue.add(ue(new Rt(.24,.26,.25,12),Bt("#5a5f65"),[oe.position.x,oe.position.y-de+.12,oe.position.z]))}}),d.scale.setScalar(1/(f-h)),d.position.y=0;let yt=Math.abs(c[Se.bi.thigh_l][1]-c[Se.bi.foot_l][1]);return await Promise.all(m.map(ee=>ee.catch(()=>null))),{root:u,body:d,bones:g,bone:_,heads:c,skel:p,skin:Q,u:Ie,wpn:pe,head:O,k:M,leg:yt,ymin:h,ymax:f,H:f-h,F:n,stump:tt,meshes:b,h:i,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,c[Se.bi.foot_l][1]-h),ball_l:Math.max(.2,c[Se.bi.ball_l][1]-h)},dispose(){b.forEach(ee=>{ee.geometry.dispose(),ee.material.dispose()}),p.dispose&&p.dispose(),d.traverse(ee=>{ee.isMesh&&!ee.isSkinnedMesh&&(ee.geometry.dispose(),ee.material.dispose&&ee.material.dispose())})}}}var vd=i=>()=>(i=i*16807%2147483647)/2147483647,_d={clear:["#5f86ad","#e8b98a","#ffdcb0",2.7,"#c9a184",.7],cloudy:["#67717c","#a7a8a6","#e6e2da",1.6,"#9aa0a4",.85],rain:["#4b5661","#7d878e","#ccd4da",1.25,"#7c868d",.8],storm:["#333c49","#5a636f","#c3d0e2",1.5,"#5a6470",1.05],snow:["#93a3b2","#d5dbe0","#f3f3f6",1.7,"#cfd6dc",1],heat:["#7fa3bf","#f3c27a","#ffd08a",3.3,"#e0b27a",.75],spring:["#79a9cf","#f1d3c2","#ffe9cf",2.7,"#dcc3b6",.85],dusk:["#29354e","#d0764a","#ffb072",2.4,"#8a5a48",.6]};function Fh(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new wi(s);return r.colorSpace=Ht,n&&(r.wrapS=r.wrapT=ri,r.repeat.set(...n)),r.anisotropy=4,r}function yv(i){return Fh(512,512,(e,t)=>{let n=vd(17);e.fillStyle=i?"#b9bcbf":"#6d553d",e.fillRect(0,0,t,t);for(let s=0;s<900;s++){let r=n()*t,a=n()*t,o=6+n()*42,l=n()<.5;for(let[c,h]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]]){let f=e.createRadialGradient(r+c,a+h,0,r+c,a+h,o);f.addColorStop(0,l?i?"rgba(225,230,236,.22)":"rgba(140,112,80,.2)":i?"rgba(120,125,135,.14)":"rgba(48,34,22,.2)"),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.fillRect(r+c-o,a+h-o,o*2,o*2)}}for(let s=0;s<5200;s++){let r=n();e.fillStyle=r<.5?`rgba(35,25,17,${.15+n()*.3})`:`rgba(178,152,118,${.1+n()*.28})`;let a=.6+n()*2.2;e.fillRect(n()*t,n()*t,a,a*.8)}},[7,7])}function Mv(i){let e=new an({transparent:!0,depthWrite:!1,blending:fa,side:_t,uniforms:{t:{value:0},s:{value:Math.random()*9}},vertexShader:"varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;uniform float t,s;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((v.x-.5)*2.,v.y);float q=n(vec2(u.x*2.5+s,u.y*3.-t*2.6))*.6+n(vec2(u.x*6.,u.y*7.-t*5.+s))*.4;float w=(1.-u.y)*.62;float d=abs(u.x+(q-.5)*.7*u.y)/max(.02,w*sqrt(max(0.,u.y*4.)));float f=smoothstep(1.,.15,d)*smoothstep(1.,.35,u.y+q*.35)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.4,.22,.02),vec3(2.2,1.35,.4),f*f);gl_FragColor=vec4(c*f,f);}`}),t=new xt(new Zt(1,1),e);return t.scale.set(i,i*1.8,1),t.renderOrder=5,t}function yd(i,e,t,n="clear",s=null){let r=new Lt,a=vd(4242),o=_d[n]||_d.clear,l=n==="snow",c=[],h={t:0};i.add(r),i.background=null,i.fog=new Hr(new Ae(o[4]),e*5,e*34);let f=new xt(new pt(e*60,32,20),new an({side:Jt,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ae(o[0])},b:{value:new Ae(o[1])},t:{value:0},k:{value:["cloudy","rain","storm","snow"].includes(n)?.85:.45}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float t,k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=max(0.,p.y);vec3 c=mix(b,a,pow(clamp(y*2.2,0.,1.),.6));vec2 q=p.xz/(y+.12)*1.1+t*.01;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;float cl=smoothstep(.72-k*.42,.95-k*.25,f)*smoothstep(.0,.16,y);c=mix(c,mix(a*.75,b*1.15+.05,f),cl*.8);c+=vec3(1.,.62,.3)*pow(max(0.,dot(p,normalize(vec3(-.55,.16,-.8)))),26.)*(1.-k)*.9;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));r.add(f);let u=new ci(o[2],o[3]);u.position.set(-e*1.15,e*1.55,e*1.1),u.castShadow=t!=="low",u.shadow.mapSize.setScalar(t==="high"?2048:1024);let d=u.shadow.camera;d.left=d.bottom=-e*1.15,d.right=d.top=e*1.15,d.near=.1,d.far=e*6,u.shadow.bias=-8e-4,u.shadow.normalBias=.012*e,u.shadow.radius=3,r.add(u,u.target);let g=new ci(n==="heat"||n==="clear"?"#ffb27a":"#a9c1e6",n==="storm"?.7:1.35);g.position.set(e,e*.7,-e*1.4),r.add(g),r.add(new ps(new Ae(o[0]).lerp(new Ae("#fff"),.35),l?"#c8cdd3":"#5c4531",o[5]*1.35));let v=yv(l),p=new ht({map:v,bumpMap:v,bumpScale:3,roughness:["rain","storm"].includes(n)?.42:.96,metalness:0}),m=new Zt(e*70,e*70,1,1),_=m.attributes.uv;v.repeat.set(1,1);for(let L=0;L<_.count;L++)_.setXY(L,_.getX(L)*70*e/2.6,_.getY(L)*70*e/2.6);let b=new xt(m,p);b.rotation.x=-Math.PI/2,b.receiveShadow=!0,r.add(b);{let L=t==="low"?500:1500,U=new Pt;U.setAttribute("position",new ot([-.5,0,0,.5,0,0,.15,1,.2,-.4,0,.2,.45,0,-.3,-.35,.8,-.25],3)),U.computeVertexNormals();let D=new Gi(U,new ht({color:l?"#c9cfd2":n==="spring"?"#6c8a3e":"#6a6b3a",roughness:1,side:_t}),L),H=new et,G=new Ut,J=new Vt,ne=new Ae,K=0;for(;K<L;){let _e=a()*6.283,$e=e*(1.25+Math.pow(a(),1.6)*7),ce=Math.sin(_e)*$e;if(ce>e*2.2)continue;let q=e*(.03+a()*.055);G.set((a()-.5)*.4,a()*6.28,(a()-.5)*.4),H.compose(new P(Math.cos(_e)*$e,0,ce),J.setFromEuler(G),new P(e*.02,q,e*.02)),D.setMatrixAt(K,H),D.setColorAt(K,ne.setScalar(.6+a()*.7)),K++}D.receiveShadow=!0,r.add(D)}let x=At("wood","#6a5b4a",{rough:.95,bump:3}),E=At("wood","#4a3f34",{rough:.95,bump:3}),w=new ht({color:"#77736c",roughness:1});{let U=new Rt(1,1.1,1,7),D=new Yn(1,1,7),H=new Gi(U,x,64),G=new Gi(D,x,64),J=new et,ne=new Vt,K=new P,_e=new P;for(let ce=0;ce<64;ce++){let q=Math.PI+(ce+.5)/64*Math.PI,re=Math.cos(q)*e*2.5,ie=Math.sin(q)*e*1.9-e*.15,we=e*(.44+a()*.12),Ee=e*.052;ne.setFromEuler(new Ut((a()-.5)*.08,a()*3,(a()-.5)*.08)),J.compose(K.set(re,we/2,ie),ne,_e.set(Ee,we,Ee)),H.setMatrixAt(ce,J),J.compose(K.set(re,we+Ee*.9,ie),ne,_e.set(Ee,Ee*2,Ee)),G.setMatrixAt(ce,J)}H.castShadow=H.receiveShadow=!0,r.add(H,G);let $e=["#7d2018","#23415e","#b28a35","#3d4a34","#6a5a48"];for(let ce=0;ce<9;ce++){let q=Math.PI+(ce+.8)/9.6*Math.PI,re=Math.cos(q)*e*2.41,ie=Math.sin(q)*e*1.8-e*.12,we=new Lt,Ee=Fh(128,128,Ie=>{if(Ie.fillStyle=$e[ce%5],Ie.fillRect(0,0,128,128),Ie.fillStyle="rgba(230,215,180,.85)",ce%3===0)Ie.fillRect(56,0,16,128),Ie.fillRect(0,56,128,16);else if(ce%3===1)for(let Be=0;Be<4;Be++)Ie.beginPath(),Ie.moveTo(64,64),Ie.arc(64,64,92,Be*1.571,Be*1.571+.785),Ie.fill();Ie.strokeStyle="rgba(0,0,0,.35)";for(let Be=0;Be<7;Be++)Ie.beginPath(),Ie.moveTo(Be*20+6,0),Ie.lineTo(Be*20+6,128),Ie.stroke()});we.add(ue(new Rt(e*.15,e*.15,e*.02,24),[At("metal","#5a5148",{metal:.7}),new ht({map:Ee,roughness:.85}),E])),we.add(ue(new $t(e*.15,e*.012,6,24),At("metal","#6a6f75",{metal:.8}),null,[Math.PI/2,0,0])),we.add(ue(new pt(e*.035,12,8),At("metal","#8a8f95",{metal:.85}),[0,e*.012,0],null,[1,.8,1])),we.position.set(re,e*.34,ie),we.rotation.set(Math.PI/2,0,0),we.rotation.order="YXZ",we.rotation.y=Math.atan2(-re,-ie),r.add(we)}}[[-1.55,-.95],[1.55,-.95],[-2.35,.35],[2.35,.35]].forEach(([L,U],D)=>{let H=new Lt;H.position.set(L*e,0,U*e),H.add(ue(new Rt(e*.022,e*.03,e*.8,8),E,[0,e*.4,0])),H.add(ue(new Rt(e*.085,e*.045,e*.1,12,1,!0),At("metal","#3c3f43",{metal:.8,side:_t}),[0,e*.83,0]));let G=Mv(e*.28);if(G.position.y=e*1.06,H.add(G),c.push(G),D<2){let J=new ua("#ff8a3c",e*e*2.1,e*4,2);J.position.set(0,e*1.05,e*.1),H.add(J),G.userData.l=J,G.userData.i=J.intensity}r.add(H)}),[[-2.05,-1.25],[2.1,-1.2],[.05,-2.05]].forEach(([L,U])=>{r.add(ue(new Rt(e*.015,e*.018,e*1.05,6),E,[L*e,e*.52,U*e],[0,0,.04]));let D=new ht({color:"#c9bb96",roughness:.8}),H=new Lt;H.add(ue(new pt(e*.055,14,12),D,null,null,[.85,1,1.05])),H.add(ue(new Nt(e*.05,e*.035,e*.05),D,[0,-e*.05,e*.015])),[-1,1].forEach(G=>H.add(ue(new pt(e*.016,8,6),new An({color:"#0c0806"}),[G*e*.021,-e*.004,e*.047]))),H.position.set(L*e,e*1.08,U*e),r.add(H)}),[[-4.6,-6.6,.45,1.15],[4.4,-7.4,-.4,1.25],[-9.2,-9.5,.6,1.2],[9.6,-10,-.7,1.2]].forEach(([L,U,D,H],G)=>{if(t==="low"&&G>1)return;let J=new Lt,ne=e*2.3*H,K=e*1*H,_e=e*.62*H,$e=At("fur",l?"#d8dde2":"#6e5b3c",{rough:1,bump:6});$e.map=$e.map.clone(),$e.map.repeat.set(4,3),J.add(ue(new Nt(ne,_e,K),x,[0,_e/2,0]));let ce=new li;ce.moveTo(-K*.72,0),ce.quadraticCurveTo(-K*.3,K*.42,0,K*.95),ce.quadraticCurveTo(K*.3,K*.42,K*.72,0);let q=new Ti(ce,{depth:ne*1.08,bevelEnabled:!1,steps:1,curveSegments:8}),re=q.attributes.uv;for(let ie=0;ie<re.count;ie++)re.setXY(ie,re.getX(ie)/e/1.1,re.getY(ie)/e/1.1);J.add(ue(q,$e,[-ne*.54,_e*.92,0],[0,Math.PI/2,0])),[-1,1].forEach(ie=>[-1,1].forEach(we=>J.add(ue(new Nt(e*.05,K*1.45,e*.06),E,[ie*ne*.55,_e+K*.45,we*K*.26],[we*-.72,0,0])))),J.add(ue(new Zt(e*.34*H,_e*.8),new An({color:"#ff9a48"}),[0,_e*.4,K*.505])),J.add(ue(new Zt(e*.12,e*.12),new An({color:"#ffb05a"}),[ne*.3,_e*.6,K*.505])),J.position.set(L*e,0,U*e),J.rotation.y=D,r.add(J)});let C=new xt(new Zt(e*80,e*22),new ht({color:new Ae(o[0]).multiplyScalar(.55),roughness:.18,metalness:.35}));C.rotation.x=-Math.PI/2,C.position.set(0,e*.02,-e*21),r.add(C);let y=(L,U,D)=>{let H=Math.sin(L*127.1+U*311.7+D*74.7)*43758.5453;return H-Math.floor(H)},S=(L,U,D)=>{let H=Math.floor(L),G=Math.floor(U),J=L-H,ne=U-G,K=J*J*(3-2*J),_e=ne*ne*(3-2*ne);return(y(H,G,D)*(1-K)+y(H+1,G,D)*K)*(1-_e)+(y(H,G+1,D)*(1-K)+y(H+1,G+1,D)*K)*_e},F=(L,U,D)=>{let H=0,G=.5,J=1;for(let ne=0;ne<5;ne++){let K=1-Math.abs(S(L,U,D+ne*9)*2-1),_e=K*K*J;H+=_e*G,J=Math.min(1,_e*1.6),G*=.52,L=L*2.03+1.7,U=U*2.03+3.1}return H},R=Fh(256,256,(L,U)=>{let D=L.createImageData(U,U);for(let H=0;H<U;H++)for(let G=0;G<U;G++){let J=(q,re)=>F(q/32,re/32,5),ne=G/U,K=H/U,_e=(J(G,H)*(1-ne)+J(G-U,H)*ne)*(1-K)+(J(G,H-U)*(1-ne)+J(G-U,H-U)*ne)*K,$e=Math.min(255,165+_e*130),ce=(H*U+G)*4;D.data[ce]=D.data[ce+1]=D.data[ce+2]=$e,D.data[ce+3]=255}L.putImageData(D,0,0)},[1,1]),B=(L,U,D,H,G)=>{let J=t==="low"?70:130,ne=t==="low"?24:44,K=[],_e=[],$e=[],ce=new Ae("#33404f").lerp(new Ae(o[4]),.42),q=new Ae("#59606a").lerp(new Ae(o[4]),.42),re=new Ae("#eef2f6").lerp(new Ae(o[4]),.18),ie=[];for(let Be=0;Be<=ne;Be++)for(let Pe=0;Pe<=J;Pe++){let Q=Pe/J,ae=Be/ne,se=Math.pow(Math.sin(Q*Math.PI),.75),Me=.52+.48*Math.pow(S(Q*4.5,G,G),1.2)+.16*(S(Q*13,G+4,G)-.5),I=F(Q*8+G+ae*1.2,ae*3.2,G),He=se*D*Math.max(0,Me*Math.pow(1-ae,1.15)+(I-.42)*.95*(1-ae*.7)*Math.min(1,ae*5+.25));ie.push(He),K.push((Q-.5)*H,He,ae*H*.34)}for(let Be=0;Be<=ne;Be++)for(let Pe=0;Pe<=J;Pe++){let Q=Be*(J+1)+Pe,ae=ie[Q],se=(ie[Q+(Pe<J?1:0)]-ie[Q-(Pe>0?1:0)])/(2*H/J),Me=(ie[Q+(Be<ne?J+1:0)]-ie[Q-(Be>0?J+1:0)])/(2*H*.34/ne),I=Math.hypot(se,Me),He=hn.smoothstep(ae/D+(S(Pe*.35,Be*.35,G)-.5)*.3-Math.max(0,I-1)*.17,.2,.31),be=ce.clone().lerp(q,hn.clamp(ae/D*1.6,0,1)).multiplyScalar(.85+.3*S(Pe*.8,Be*.8,G+2)).lerp(re,He);_e.push(be.r,be.g,be.b)}for(let Be=0;Be<ne;Be++)for(let Pe=0;Pe<J;Pe++){let Q=Be*(J+1)+Pe;$e.push(Q,Q+J+1,Q+1,Q+1,Q+J+1,Q+J+2)}let we=[];for(let Be=0;Be<K.length;Be+=3)we.push(K[Be]/(e*5),(K[Be+1]*1.1+K[Be+2]*.6)/(e*5));let Ee=new Pt;Ee.setAttribute("position",new ot(K,3)),Ee.setAttribute("uv",new ot(we,2)),Ee.setAttribute("color",new ot(_e,3)),Ee.setIndex($e),Ee.computeVertexNormals();let Ie=new xt(Ee,new ht({vertexColors:!0,map:R,bumpMap:R,bumpScale:e*1.2,roughness:1,fog:!1}));Ie.position.set(L*e,-e*.1,U*e),r.add(Ie)};B(-15,-37,e*13,e*34,3),B(14,-39,e*15,e*38,8),B(0,-46,e*10,e*50,21);{let L=t==="low"?60:150,U=new Yn(1,1,7),D=new Gi(U,new ht({color:l?"#a9b4b8":"#2f3f35",roughness:1}),L*3),H=new et,G=new Vt,J=0;for(let ne=0;ne<L;ne++){let K=a()<.5?-1:1,_e=K*e*(4.5+a()*16),$e=-e*(3+a()*12),ce=e*(1.4+a()*1.8);for(let q=0;q<3;q++)H.compose(new P(_e,ce*(.32+q*.24),$e),G,new P(ce*(.24-q*.06),ce*.45,ce*(.24-q*.06))),D.setMatrixAt(J++,H)}r.add(D)}let z=[];if(s){let L=s.n,U=[];for(let D=0;D<13;D++)U.push(D);U.forEach(D=>{let H=Math.PI+(D+.5)/13*Math.PI,G=(D*3+1)%L,J=s.t.clone();J.repeat.set(1/L,1),J.offset.set(G/L,0),a()<.5&&(J.repeat.x=-1/L,J.offset.x=(G+1)/L),J.needsUpdate=!0;let ne=e*(1.02+a()*.16),K=new xt(new Zt(ne*s.ar,ne),new ht({color:"#a8988a",map:J,alphaTest:.5,roughness:1,side:_t}));K.position.set(Math.cos(H)*e*(3+a()*.3),ne/2-e*.02,Math.sin(H)*e*(2.7+a()*.45)-e*.2),K.rotation.y=Math.atan2(-K.position.x*.5,-K.position.z+e*3)*.6,K.userData={y:K.position.y,p:a()*6.28,s:.7+a()*.6},r.add(K),z.push(K)})}let V=0;return{g:r,sun:u,rim:g,ground:b,cheer(L){V=Math.max(V,L)},update(L,U){f.material.uniforms.t.value=L,c.forEach((D,H)=>{D.material.uniforms.t.value=L,D.userData.l&&(D.userData.l.intensity=D.userData.i*(.82+.18*Math.sin(L*11+H*4)+.1*Math.sin(L*23+H)))}),V=Math.max(0,V-U*.35),z.forEach(D=>{let H=D.userData;D.position.y=H.y+e*(.012*Math.abs(Math.sin(L*2.2*H.s+H.p))+V*.11*Math.abs(Math.sin(L*7.5*H.s+H.p))),D.rotation.z=Math.sin(L*1.4*H.s+H.p)*.015*(1+V*3)})},dispose(){r.traverse(L=>{L.geometry&&L.geometry.dispose()}),i.remove(r)}}}function Gl(i,{sky:e="#8fa3b8",hor:t="#e8b98a",gnd:n="#2a1d14",sun:s=3}={}){let r=new Si,a=new pt(10,24,16),o=[],l=a.attributes.position,c=new Ae(e),h=new Ae(t),f=new Ae(n);for(let p=0;p<l.count;p++){let m=l.getY(p)/10,_=m>0?h.clone().lerp(c,Math.pow(m,.5)):h.clone().multiplyScalar(.6).lerp(f,Math.min(1,-m*4));o.push(_.r,_.g,_.b)}a.setAttribute("color",new ot(o,3)),r.add(new xt(a,new An({vertexColors:!0,side:Jt})));let u=new xt(new pt(1.6,12,8),new An({color:new Ae("#ffe2b8").multiplyScalar(s*4)}));u.position.set(-5,6,5),r.add(u);let d=new xt(new Nt(.6,6,3),new An({color:new Ae("#9fc0e8").multiplyScalar(s)}));d.position.set(8,2,-3),r.add(d);let g=new gr(i),v=g.fromScene(r,.03).texture;return g.dispose(),v}var xn=null,Cs=null,Oh=null,As=!0;var Wl=null,Nh=()=>{if(!xn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;xn=new i;let e=xn.createDynamicsCompressor();e.threshold.value=-14,Cs=xn.createGain(),Cs.gain.value=As?.8:0,Cs.connect(e),e.connect(xn.destination),Oh=xn.createBuffer(1,xn.sampleRate*2,xn.sampleRate);let t=Oh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}return xn.state==="suspended"&&xn.resume().catch(()=>{}),xn},bd=(i,e,t,n,s)=>{i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)};function gn(i,e,t,n,s,r,a,o){let l=xn.createBufferSource(),c=xn.createBiquadFilter(),h=xn.createGain();l.buffer=Oh,l.loop=!0,c.type=e,c.Q.value=s,c.frequency.setValueAtTime(t,i),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),i+r+o),bd(h,i,r,a,o),l.connect(c),c.connect(h),h.connect(Cs),l.start(i,Math.random()),l.stop(i+r+o+.05)}function ns(i,e,t,n,s,r,a){let o=xn.createOscillator(),l=xn.createGain();o.type=e,o.frequency.setValueAtTime(t,i),o.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s+a),bd(l,i,s,r,a),o.connect(l),l.connect(Cs),o.start(i),o.stop(i+s+a+.05)}var Md={punch(i,e){ns(i,"sine",150,48,.002,.75*e,.13),gn(i,"bandpass",1500,380,.8,.001,.55*e,.07)},heavy(i,e){ns(i,"sine",120,34,.002,1*e,.26),gn(i,"lowpass",1800,160,.7,.001,.8*e,.16),gn(i+.012,"bandpass",2600,900,1.4,.001,.35*e,.06)},blade(i,e){gn(i,"highpass",2600,4200,.7,.002,.35*e,.12),[2140,3270,4710].forEach((t,n)=>ns(i,"triangle",t,t*.985,.002,.09*e/(n+1),.5)),gn(i+.02,"lowpass",1400,200,.8,.001,.7*e,.15)},bone(i){for(let e=0;e<4;e++)gn(i+e*.022,"bandpass",2100-e*260,900,5,.001,.8,.028)},whoosh(i,e){gn(i,"bandpass",420,1500,1.3,.08,.32*e,.13)},fall(i,e){ns(i,"sine",82,30,.003,.9*e,.3),gn(i,"lowpass",700,90,.6,.004,.7*e,.28)},step(i){gn(i,"lowpass",420,110,.8,.003,.22,.07)},splat(i){gn(i,"bandpass",900,260,1.2,.002,.5,.12)},thunder(i){gn(i,"lowpass",3e3,120,.5,.004,1,.4),gn(i+.12,"lowpass",420,46,.6,.05,.95,2.2)},cheer(i,e){gn(i,"bandpass",620,820,.8,.28,.26*e,1.5),gn(i,"bandpass",1250,1e3,1.1,.35,.14*e,1.3);for(let t=0;t<5;t++)ns(i+Math.random()*.3,"sawtooth",150+Math.random()*130,120+Math.random()*90,.18,.018*e,.9)},drum(i,e){ns(i,"sine",96,40,.002,.85*e,.42),gn(i,"lowpass",500,100,.7,.001,.3*e,.09)},horn(i){[98,147,196].forEach((e,t)=>{ns(i,"sawtooth",e*.96,e,.22,.085/(t+1),1.4)})},coin(i){[1320,1980].forEach((e,t)=>ns(i+t*.07,"triangle",e,e,.002,.16,.28))},tap(i){gn(i,"bandpass",1800,900,2,.001,.14,.03)}},Gt={play(i,e=1){if(!(!As||!Md[i]))try{let t=Nh();t&&Md[i](t.currentTime+.005,e)}catch{}},unlock(){try{Nh()}catch{}},set(i){As=!!i,Cs&&(Cs.gain.value=As?.8:0),As||this.stopDrums()},get on(){return As},drums(){if(!As||Wl||!Nh())return;let i=0,e=[1,0,.45,0,.8,.35,.5,0];Wl=setInterval(()=>{let t=e[i++%8];t&&document.visibilityState!=="hidden"&&this.play("drum",t*.42)},290)},stopDrums(){clearInterval(Wl),Wl=null}};var it=(i=0,e=0,t=0)=>new P(i,e,t),Rs=i=>i[Math.floor(Math.random()*i.length)],qt=(i,e)=>i+Math.random()*(e-i),Bh=(i,e,t)=>Math.max(e,Math.min(t,i));Object.assign(Ch,{kneel:{thigh_l:[-8,0,4],thigh_r:[-8,0,-4],calf_l:[98,0,0],calf_r:[98,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[8],spine_02:[8],spine_03:[6],neck_01:[-12],head:[-14]},bow:{thigh_l:[-62,0,6],thigh_r:[-62,0,-6],calf_l:[140,0,0],calf_r:[140,0,0],foot_l:[30,0,0],foot_r:[30,0,0],spine_01:[22],spine_02:[20],spine_03:[16],neck_01:[8],head:[-8]},mount:{pelvis:[14],thigh_l:[-46,0,26],thigh_r:[-46,0,-26],calf_l:[118,0,0],calf_r:[118,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[8],head:[6]},groin:{pelvis:[18],thigh_l:[-52,0,2],thigh_r:[-44,0,-2],calf_l:[64,0,0],calf_r:[60,0,0],foot_l:[-26],foot_r:[-30],spine_01:[22],spine_02:[20],spine_03:[14],neck_01:[10],head:[-8]},grab:{pelvis:[4,-14],thigh_l:[-34,0,4],calf_l:[34],thigh_r:[22,0,-6],calf_r:[24],foot_r:[-30],spine_01:[6],spine_02:[4],spine_03:[2],neck_01:[2],head:[-4]},butt0:{pelvis:[-6,-8],thigh_l:[-30,0,4],calf_l:[34],thigh_r:[26,0,-6],calf_r:[18],foot_r:[-34],spine_01:[-12],spine_02:[-10],spine_03:[-8],neck_01:[-16],head:[-14]},butt1:{pelvis:[10,0],thigh_l:[-44,0,4],calf_l:[38],thigh_r:[30,0,-6],calf_r:[14],foot_r:[-40],spine_01:[18],spine_02:[14],spine_03:[10],neck_01:[26],head:[14]},ram0:{pelvis:[24,24],thigh_l:[-56,0,4],calf_l:[62],thigh_r:[18,0,-6],calf_r:[44],foot_r:[-44],spine_01:[14],spine_02:[10],spine_03:[6],neck_01:[-14],head:[-16]},ram1:{pelvis:[36,42],thigh_l:[-62,0,4],calf_l:[40],thigh_r:[36,0,-6],calf_r:[16],foot_r:[-50],spine_01:[16],spine_02:[10],spine_03:[6,10],neck_01:[-10,-18],head:[-16,-14]},dive:{pelvis:[62,0],thigh_l:[-52,0,6],calf_l:[60],thigh_r:[14,0,-6],calf_r:[24],foot_r:[-46],spine_01:[8],spine_02:[4],spine_03:[2],neck_01:[-22],head:[-22]},fold:{pelvis:[22],thigh_l:[-40,0,4],calf_l:[48],thigh_r:[8,0,-4],calf_r:[34],foot_r:[-34],spine_01:[24],spine_02:[20],spine_03:[14],neck_01:[8],head:[2]},drag:{pelvis:[16],thigh_l:[-38,0,5],calf_l:[42],thigh_r:[10,0,-5],calf_r:[28],foot_r:[-32],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[14],head:[6]},reel:{pelvis:[-10,-10],thigh_l:[-26,0,8],calf_l:[22],thigh_r:[26,0,-8],calf_r:[22],foot_r:[-36],spine_01:[-10],spine_02:[-10],spine_03:[-8],neck_01:[-18],head:[-14]}});var en=i=>["upperarm_"+i,"lowerarm_"+i,"hand_"+i],Sd=i=>["thigh_"+i,"calf_"+i,"foot_"+i],Ta=null,bv=async()=>{if(Ta)return Ta;try{let i=await Pi("crowd.webp").p;i.wrapS=ri,Ta={t:i,n:8,ar:.8333}}catch{Ta=null}return Ta},Xl=class{constructor(e,t){this.cv=e,this.o=t,this.q=t.q||"high",this.now=0,this.ts=1,this.slow=0,this.queue=[],this.run=!1,this.dead=!1,this.shake=0,this.zoom=0,this.parts=[],this.focus=it(),this.fx=[]}async init(){let e=this.o;if(await Promise.all([es(),Mr()]),this.dead)return;let t=this.r=new xr({canvas:this.cv,antialias:this.q!=="low",powerPreference:"high-performance"});t.shadowMap.enabled=this.q!=="low",t.shadowMap.type=Ai,t.toneMapping=ms,t.toneMappingExposure=1.08;let n=async(h,f,u)=>{let d=await Vl(h,{q:this.q,vis:f}),g=new yr(d);return g.scale=Math.max(.2,(h.cm||170)/100),g.h=h,g.side=u,g.yaw=u<0?Math.PI/2:-Math.PI/2,g.slowK=Bh(Math.pow((h.cm||170)/175,-.22),.72,1.3),g.wk=h.weapon&&h.weapon.kind!=="tank"?h.weapon.kind:null,g.int=h.st&&h.st.int||50,g.brk={arm:[0,0],leg:[0,0]},g.dir=-u,d.root.traverse(v=>{v.isMesh&&(v.receiveShadow=!0)}),g},[s,r]=await Promise.all([n(e.me,e.visA,-1),n(e.foe,e.visB,1)]);if(this.dead)return;this.A=s,this.B=r,s.foe=r,r.foe=s;let a=Math.max(s.scale,r.scale),o=Math.min(s.scale,r.scale);this.big=a,this.RR=Math.max(1.6,a)*1.12;let l=this.s=new Si,c=await bv();return l.environment=Gl(t,{sky:"#8fa3b8",hor:"#e0b690"}),l.environmentIntensity=.34,this.arena=yd(l,this.RR,this.q,e.weather||"clear",c),l.add(s.f.root,r.f.root),this.cam=new Yt(30,1,.05*a,this.RR*140),this.camP=it(0,1,5),this.camT=it(0,.8,0),this.gap0=(s.scale+r.scale)*.27+.05*a,this.home=[-this.gap0/2,this.gap0/2],s.home=this.home[0],r.home=this.home[1],[s,r].forEach(h=>{h.look=it(),h.lookW=0,h.x0=h.side*this.RR*2.15,h.base.set(h.x0,0,0),h.vx=0,h.tx=null}),this.makeFx(),this.resize(),this.warm(),this.ok=!0,this}warm(){this.step(0);try{this.r.compile(this.s,this.cam)}catch{}this.render()}resize(){let e=this.cv.clientWidth||360,t=this.cv.clientHeight||420,n=Math.min(this.q==="high"?2:this.q==="mid"?1.5:1,window.devicePixelRatio||1);this.W===e&&this.Hh===t||(this.W=e,this.Hh=t,this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix())}after(e,t){let n={t:this.now+e,fn:t};return this.queue.push(n),n}tween(e,t,n){this.fx.push({t:0,d:Math.max(.001,e),fn:t,done:n})}start(){this.run=!0;let e=performance.now(),t=n=>{if(!this.run||this.dead)return;if(this.raf=requestAnimationFrame(t),!this.cv.isConnected){this.dispose();return}let s=Math.min(.05,(n-e)/1e3);e=n,this.resize(),this.step(s),this.render()};this.raf=requestAnimationFrame(t)}step(e){if(!this.ok&&e)return;this.slow>0&&(this.slow-=e,this.slow<=0&&(this.ts=1));let t=e*this.ts*(this.rate||1);this.now+=t,this.real=(this.real||0)+e;for(let r=0;r<this.queue.length;r++)if(this.queue[r].t<=this.now){let a=this.queue.splice(r,1)[0];r--,a.fn()}for(let r=0;r<this.fx.length;r++){let a=this.fx[r];a.t+=t;let o=Math.min(1,a.t/a.d);a.fn(o),o>=1&&(this.fx.splice(r,1),r--,a.done&&a.done())}let{A:n,B:s}=this;[n,s].forEach(r=>{var o;let a=r.foe;if(r.tx!=null){let l=r.tx-r.base.x,c=(r.spd||2.4)*r.scale*.6*t;Math.abs(l)<=c?(r.base.x=r.tx,r.tx=null):r.base.x+=Math.sign(l)*c}r.lie||(a.wposH=null),r.look.copy(a.base).setY(a.scale*.85),r.lookT=(o=r.lookT)!=null?o:1,r.lookW+=(r.lookT-r.lookW)*Math.min(1,t*6)}),[n,s].forEach(r=>{r.onStep&&r.onStep(t),r.update(t)}),[n,s].forEach(r=>{r.post&&r.post(t)}),this.arena.update(this.real,e),this.particles(t),this.camera(e)}render(){this.r&&!this.dead&&this.r.render(this.s,this.cam)}camera(e){var f;let{A:t,B:n}=this,s=this.big,r=t.base.x+(t.off,0),a=n.base.x,o,l,c=s*1.12;if(this.mode==="run"){let u=Xt(this.now/this.introD),d=it(hn.lerp(-this.RR*3.6,0,u),hn.lerp(this.RR*1.5,s*.72,u),hn.lerp(this.dist(s*1.4,this.RR*4.6)*.92,this.dist(s*1.14,this.gap0+s*.62),u));this.camP.copy(d),this.camT.set(0,hn.lerp(s*.42,s*.53,u),0)}else{let u=C=>C.gone?C.home:C.base.x+(C.lie&&!this.mt?C.side*C.scale*.55:0),d=u(t),g=u(n),v=this.fcx!=null?this.fcx:(d+g)/2,p=Math.max(this.gap0+s*.62,Math.min(this.RR*3.2,Math.abs(g-d)+s*.6)),m=1-.2*this.zoom,_=this.dist(s*1.14,p)*m,b=(this.orbit||0)+Math.sin(this.real*.23)*.1,x=it(v+Math.sin(b)*_,s*(.66+(this.camH||0)),Math.cos(b)*_),E=it(v,s*(((f=this.lowT)!=null?f:.53)-(this.lift||0)*_/s),0),w=1-Math.exp(-e*(this.camK||3.2));this.camP.lerp(x,w),this.camT.lerp(E,w),this.zoom=Math.max(0,this.zoom-e*.9)}this.shake=Math.max(0,this.shake-e*2.6);let h=this.shake*this.shake*s*.05;this.cam.position.set(this.camP.x+qt(-h,h),this.camP.y+qt(-h,h),this.camP.z),this.cam.lookAt(this.camT.x+qt(-h,h)*.5,this.camT.y+qt(-h,h)*.5,this.camT.z)}dist(e,t){let n=Math.tan(this.cam.fov*Math.PI/360);return Math.max(e/2/n,t/2/(n*this.cam.aspect))*1.06}project(e,t=1.05){let n=e.lie?e.wpos("spine_03").add(it(0,e.scale*.25,0)):it(e.wpos("head").x,Math.max(e.scale*.3,e.wpos("head").y+e.scale*.12),0);return n.project(this.cam),{x:(n.x+1)/2*this.W,y:(1-n.y)/2*this.Hh}}makeFx(){let e=this.q==="low"?160:420,t=new Pt;this.pn=e,this.pp=new Float32Array(e*3).fill(-99),this.pc=new Float32Array(e*4),this.ps=new Float32Array(e),t.setAttribute("position",new St(this.pp,3)),t.setAttribute("col",new St(this.pc,4)),t.setAttribute("sz",new St(this.ps,1));let n=new an({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*k/-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,c.a<.5?0.:.55,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}"});this.pm=n;let s=new Yr(t,n);s.frustumCulled=!1,s.renderOrder=6,this.s.add(s),this.pts=s,this.pl=Array.from({length:e},()=>({l:0,v:it()})),this.pi=0,this.decals=[];let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff";for(let o=0;o<26;o++){let l=qt(0,6.28),c=Math.pow(Math.random(),1.5)*46;a.beginPath(),a.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,qt(2,18)*(1-c/64),0,7),a.fill()}this.dt=new wi(r),this.dm=new ht({color:"#3a0503",alphaMap:this.dt,transparent:!0,roughness:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}emit(e,t){var n,s;for(let r=0;r<t.n;r++){let a=this.pi=(this.pi+1)%this.pn,o=this.pl[a];o.m=o.l=qt(.6,1.2)*(t.life||.7),o.v.set(qt(-1,1),qt(-1,1),qt(-1,1)).multiplyScalar(t.spread||1).add(t.v||it()).multiplyScalar(this.big*.55),o.g=(n=t.g)!=null?n:9,o.kind=t.kind,o.a=(s=t.a)!=null?s:1,o.grow=t.grow||0,this.pp.set([e.x,e.y,e.z],a*3);let l=t.c,c=qt(.75,1.2);this.pc.set([l[0]*c,l[1]*c,l[2]*c,o.a],a*4),this.ps[a]=(t.s||.03)*qt(.5,1.5)*this.big}}blood(e,t,n=16){this.emit(e,{n:n*2,c:[.3,.012,.008],s:.011,v:it(t*1.6,.9,.3),spread:1.1,kind:"b",life:.9}),this.emit(e,{n:Math.ceil(n/3),c:[.3,.02,.01],s:.13,v:it(t*.7,.2,0),spread:.35,a:.3,g:1,life:.3})}dust(e,t=10,n=1){this.emit(it(e,.03*this.big,0),{n:t,c:this.o.weather==="snow"?[.8,.83,.87]:[.42,.34,.25],s:.3*n,v:it(0,.5,0),spread:.9,a:.2,g:-.1,life:1.1,grow:1.2})}decal(e,t,n){if(this.decals.length>26)return;let s=new xt(new Zt(1,1),this.dm);return s.rotation.set(-Math.PI/2,0,qt(0,6.28)),s.position.set(e,.003*this.big+this.decals.length*2e-4,t),s.scale.setScalar(n),s.receiveShadow=!0,this.s.add(s),this.decals.push(s),s}particles(e){this.pm.uniforms.k.value=this.Hh*Math.min(2,window.devicePixelRatio||1)/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n=0;n<this.pn;n++){let s=this.pl[n];if(s.l<=0)continue;s.l-=e,s.v.y-=s.g*e*this.big*.55;let r=n*3;this.pp[r]+=s.v.x*e,this.pp[r+1]+=s.v.y*e,this.pp[r+2]+=s.v.z*e,s.grow&&(this.ps[n]*=1+e*s.grow,s.v.multiplyScalar(1-e*1.5)),s.kind==="b"&&this.pp[r+1]<.004&&(Math.random()<.35&&this.decal(this.pp[r],this.pp[r+2],this.big*qt(.03,.09)),s.l=0),this.pc[n*4+3]=s.a*Math.min(1,s.l/s.m*2),s.l<=0&&(this.pp[r+1]=-99)}let t=this.pts.geometry.attributes;t.position.needsUpdate=t.col.needsUpdate=t.sz.needsUpdate=!0}stop(e=.07,t=.04){this.ts=t,this.slow=e}guard(e,t=.25){if(!(e.ko||e.beg||e.gone)&&(e.ik.length=0,e.slump=e.tired?.5:0,e.lowSet=null,e.y=0,e.lie=0,e.onStep=e.post=null,e.f.root.rotation.z=0,e.lookT=1,e.play(e.hurt?"hurt":"guard",{fade:t}),e.breath=2.2,e.breathA=e.tired?3:1.2,e.wk&&!e.hurt&&!e.brk.arm[e.f.stump.arm[0]?1:0])){let n=e.f.stump.arm[0]?"l":"r",s={chain:en(n),target:it(),w:0,g:1};e.ik=[s],e.onStep=r=>{let a=e.wpos("spine_03"),o=Math.sin(this.now*2.1)*.008;s.target.set(a.x+e.dir*e.scale*(.15+o),a.y-e.scale*(.055-o),(n==="r"?1:-1)*e.dir*e.scale*.095),s.w=Math.min(.92,s.w+r*4)}}}toHome(e,t=2.6){e.tx=e.home,e.spd=t}intro(e){this.mode="run",this.introD=e;let{A:t,B:n}=this;[t,n].forEach(s=>{let r=s.int<=10;s.play("run",{fade:0,root:0,speed:r?1.25:s.slowK*1.05}),s.t=Math.random(),r&&(s.slump=1.5),s.lookT=.6;let a=s.side*this.gap0*1.05;this.tween(e,o=>{s.base.x=hn.lerp(s.x0,a,o);let l=Math.floor(this.now/.34);s.st0!==l&&(s.st0=l,Gt.play("step"),this.dust(s.base.x,2,.6))})}),this.after(e,()=>{this.mode==="run"&&this.settle()})}settle(){this.mode=null,[this.A,this.B].forEach(e=>{e.name==="run"&&!e.busy&&this.guard(e,.2)})}sp(e,t){let n={head:"head",chest:"spine_03",gut:"spine_01",knee:"calf_l",groin:"pelvis"}[t]||"spine_03",s=e.wpos(n);return t==="head"&&(s.y+=e.scale*.045),t==="chest"&&(s.y+=e.scale*.03),s}strike(e,t,n,s={}){let r=e.foe,a=Qt.clips[t],o=(s.speed||1)*e.slowK,l=s.t0||0,c=(a.c-l)/o,h=s.end||a.e,f=/^hand/.test(h)?en(h.slice(-1)):Sd(h.slice(-1)),u=Rh(e,t),d=r.scale*(n==="head"?.052:.07),g=e.wk&&s.weapon?e.scale*.2:e.scale*.018,v=this.sp(r,n),p=v.x-e.dir*(u.z+d+g);e.busy=!0,e.play(t,{fade:Math.min(.14,c*.5),t:l,speed:o});let m=e.base.x,_=s.miss?p-e.dir*e.scale*.06:p;e.tx=null,this.tween(c,w=>{e.base.x=hn.lerp(m,_,Xt(w))});let b={chain:f,target:v.clone(),w:0};s.weapon&&e.wk||e.ik.push(b);let x=.13/o;e.onStep=()=>{let w=e.t-a.c;if(s.miss)b.target.set(v.x+e.dir*e.scale*.1,v.y,0);else{let S=this.sp(r,n);b.target.set(S.x-e.dir*(d+e.scale*.012),S.y,S.z*.6)}let C=Math.abs(v.y-u.y)/e.scale,y=Bh(.35+C*2,.45,1)*(s.miss?.5:1);b.w=w<0?Xt(1+w/(x*o*1.4))*y:Xt(1-w/.2)*y},this.after(c,()=>{s.onHit&&s.onHit(this.sp(r,n)),s.miss||this.stop(s.crit?.13:.06)});let E=Math.max(.15,(a.dur-a.c)/o-.12);return this.after(c+E,()=>{e.busy=!1,!e.ko&&!e.beg&&!e.gone&&(this.guard(e,.28),this.toHome(e))}),c}react(e,t,n,s,r={}){if(e.ko)return;let a=t==="head"?"head":t==="knee"?"leg":t==="gut"||t==="groin"?"gut":"chest";e.hit(a,n*(a==="head"?1.05:1),qt(-1,1));let o=e.scale*.1*n*Bh(e.foe.scale/e.scale,.3,2.2);e.busy||n>1.15&&(e.busy=!0,e.ik.length=0,e.onStep=null,e.play(a==="gut"?"fold":"reel",{fade:.1}),this.after(.42,()=>{e.busy=!1,!e.ko&&!e.beg&&this.guard(e,.4)}));let l=e.base.x;e.tx=null,this.tween(.26,c=>{e.base.x=l+s*o*(1-Math.pow(1-c,2))},()=>{!e.ko&&!e.beg&&!e.gone&&!e.lie&&this.toHome(e,1.6)})}gore(e,t,n,s){var o;let r=e.f.u,a=Math.max(0,(o=e.hpf)!=null?o:1);e.wound=Math.min(1,(e.wound||0)+n/Math.max(60,e.h.maxhp||150)*.9+(s?.08:0)),t==="head"&&(r.uBloodF.value=Math.min(.72,r.uBloodF.value+.09+(s?.2:0))),r.uBlood.value=Math.min(.5,e.wound*.6),r.uDirt.value=Math.min(.7,r.uDirt.value+.015),r.uWet.value=Math.min(1,r.uWet.value+.05)}event(e,t){let{A:n,B:s}=this,r=e.by==="A"?n:e.by==="B"?s:null,a=e.target==="A"?n:e.target==="B"?s:null,o=()=>t&&t();if(this.mode==="run"&&e.kind!=="info"&&e.kind!=="weather"&&e.kind!=="charge"&&this.settle(),a&&e.dmg!=null){let c=a===n?this.o.me.maxhp:this.o.foe.maxhp;a.hpf=(a===n?e.hpA:e.hpB)/c}if(r&&a&&r!==a&&(["hit","crit","counter","miss"].includes(e.kind)||e.kind==="kill"&&e.move))return this.attack(e,r,a,o);switch(e.kind){case"info":case"weather":return o(),e.kind==="info"?.75:1.15;case"charge":return this.charge(e,r,a,o);case"gp":return this.pound(e,r,a,o);case"escape":return this.escape(e,r,a,o);case"hair":return this.hair(e,r,a,o);case"tangle":return this.tangle(e,r,a,o);case"sand":case"stone":return this.throwIt(e,r,a,o);case"self":return a.busy=!0,a.ik.length=0,a.onStep=null,a.lookT=0,a.tx=null,a.play("slip",{fade:.12,t:.28,speed:1.15,root:.5,end:1.25}),this.after(.62,()=>{o(),Gt.play("fall",.8),this.shake=.6,this.dust(a.base.x,12),a.f.u.uDirt.value=Math.min(1,a.f.u.uDirt.value+.3),a.lie=1}),this.after(1.25,()=>this.rise(a)),2.5;case"stun":return o(),e.groin?this.groin(a,1.3):(a.play("hurt",{fade:.25}),a.hit("head",.5,qt(-1,1)),a.slump=.8,this.after(1,()=>this.guard(a,.3))),1.25;case"tired":return o(),a.tired=1,a.play("hurt",{fade:.3}),a.breath=9,a.breathA=5,this.after(1.25,()=>{a.tired=0,this.guard(a,.35)}),1.45;case"blind":return o(),this.eyes(a,1.1),1.25;case"env":return o(),a.hit("gut",.35),e.word==="덜덜"&&(a.tremble=1),this.after(.8,()=>a.tremble=0),e.word==="뚝"&&this.blood(a.wpos("spine_03"),a.side,6),.85;case"bolt":return o(),Gt.play("thunder"),this.flash=1,a.tremble=3,a.busy=!0,a.play("reel",{fade:.06}),this.shake=1,this.emit(a.wpos("head"),{n:40,c:[1.6,1.7,2.2],s:.035,spread:2.4,life:.4}),a.f.u.uDirt.value=1,this.after(1.1,()=>{a.tremble=0,a.busy=!1,this.guard(a,.4)}),1.7;case"guts":return o(),a.play("hurt",{fade:.15}),a.hit("gut",1.1),this.zoom=1,this.after(.85,()=>{a.hit("chest",-.6),this.guard(a,.3)}),1.5;case"peace":return o(),[n,s].forEach(c=>{c.gone=!1,c.ik.length=0,c.busy=!0,c.play("idle",{fade:.5})}),e.broken?this.after(.8,()=>[n,s].forEach(c=>{c.yaw=c.side<0?-Math.PI/2:Math.PI/2,c.lookT=0,c.play("limp",{fade:.4,root:0}),c.tx=c.side*this.RR*2,c.spd=.8})):this.after(.6,()=>[n,s].forEach(c=>{c.ik.push({chain:en("r"),target:it(),w:0});let h=c.ik[0];c.onStep=()=>{let f=c.foe.wpos("upperarm_l");h.target.copy(f),h.w=Math.min(.9,h.w+.03)},c.tx=c.side*(n.scale+s.scale)*.13,c.spd=1})),2.6;case"flee":return this.flee(r,o);case"kill":{if(this.mt){let c=a;return o(),c.ko=1,c.ik.length=0,c.tremble=0,c.play("fallback",{fade:.3,t:1.9}),this.after(.5,()=>this.dismount(!0)),this.pool(c),this.arena.cheer(1.2),1.8}return!r&&/벼락/.test(e.text||"")&&(this.flash=1,this.emit(a.wpos("head"),{n:50,c:[1.6,1.7,2.2],s:.035,spread:2.6,life:.4})),o(),this.die(a,a.side,.6),2.2}default:return o(),1}}attack(e,t,n,s){let r=e.kind==="kill",a=e.kind==="crit",o=e.kind==="miss",l=e.kind==="counter",c=e.weapon&&t.wk,h=c?"w":e.move||"punch",f=e.part||"",u={head:"head",kick:"chest",slam:"chest",bite:"chest",w:"chest",punch:Math.random()<.72?"head":"gut"}[h]||"chest";/턱|코|얼굴|이마/.test(f)?u="head":/명치/.test(f)?u="gut":/무릎|다리/.test(f)?u="knee":/낭심/.test(f)?u="groin":/팔|갈비/.test(f)&&(u="chest"),h==="w"&&Math.random()<.5&&(u="head"),n.scale<t.scale*.55&&(u==="gut"||u==="chest")&&(u="head"),n.scale>t.scale*1.9&&u==="head"&&(u="gut"),n.scale>t.scale*2.6&&(u="knee");let d=(a||r?1.45:.85)*(h==="slam"||h==="w"?1.2:1),g=a||r,v=E=>{if(s(),o){Gt.play("whoosh",.8);return}if(Gt.play(h==="w"?t.wk==="club"||t.wk==="maul"?"heavy":"blade":g||h==="slam"||h==="head"?"heavy":"punch",g?1:.75),(e.brk||/뼈|무릎/.test(f))&&Gt.play("bone"),g&&Gt.play("splat"),this.blood(E,t.dir,(g?26:9)*(h==="w"?1.5:1)),this.gore(n,u,e.dmg||10,a),this.shake=Math.max(this.shake,g?1:.45),g&&(this.zoom=1),e.brk&&this.breakLimb(n,e.brk),r){this.beggar(e)?this.beg(n):(this.stop(.5,.22),this.die(n,t.dir,d));return}if(e.groin){this.react(n,"gut",1,t.dir),this.after(.18,()=>this.groin(n,1.9));return}this.react(n,u,d,t.dir),this.arena.cheer(g?1:.25)};if(o&&this.after(.12,()=>this.dodge(n)),h==="head")return this.butt(t,n,v,o,g);if(h==="slam")return this.ram(t,n,v,o,g);if(h==="bite")return this.bite(t,n,v,o);let p,m={miss:o,crit:g,onHit:v,weapon:!!c},_=t.f.stump.arm,b=t.f.stump.leg;if(h==="w")p=Rs(["chop","slash","slash2"]),m.end="hand_"+(_[0]?"l":"r"),m.speed=1.1,m.t0=p==="chop"?0:p==="slash"?.12:.05;else if(h==="kick")p=b[1]?"kickr":b[0]?"kickl":Rs(["kickl","kickr"]),m.t0=.12,m.speed=1.12;else if(p=Rs(l?["cross2","hookl"]:g?["hook","cross","cross2"]:["jab","jab","cross","cross2","hookl","combo"]),_[0]&&/cross|hook$|combo/.test(p)&&(p="jab"),_[1]&&/jab|hookl/.test(p)&&(p="cross2"),p==="hook"&&(m.t0=.22),p==="combo"&&!o){let E=Qt.clips.combo;this.after(E.c2/t.slowK,()=>{if(!t.busy||n.ko||n.beg)return;let w=this.sp(n,"head");this.blood(w,t.dir,6),n.hit("head",.7,qt(-1,1)),this.shake=.4,this.stop(.05)})}return this.strike(t,p,u,m)+(g?1.15:l?.75:.62)+(r?1.2:0)+(e.groin?1.2:0)}dodge(e){if(e.busy||e.ko||e.beg)return;e.busy=!0;let t=e.base.x;Math.random()<.45&&!e.f.stump.leg.some(n=>n)?e.play("duck",{fade:.12,t:.12,speed:1.7,end:1.1}):e.play("reel",{fade:.12}),this.tween(.3,n=>{e.base.x=t+e.side*e.scale*.13*Xt(n)}),this.after(.6,()=>{e.busy=!1,e.ko||(this.guard(e,.3),this.toHome(e))})}hold(e,t,n,s){e.ik=[{chain:en("l"),target:it(),w:0,b:n},{chain:en("r"),target:it(),w:0,b:s}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.onStep=r=>{e.ik.forEach(a=>{let o=t.wpos(a.b[0]);a.target.set(o.x-e.dir*t.scale*(a.b[2]||0),o.y+t.scale*(a.b[1]||0),o.z),a.w=Math.min(a.mx||1,a.w+r*7)})}}near(e,t,n,s){let r=e.base.x,a=t.base.x-e.dir*n;e.tx=null,this.tween(s,o=>e.base.x=hn.lerp(r,a,Xt(o)))}butt(e,t,n,s,r){e.busy=!0;let a=(e.scale+t.scale)/2;return this.near(e,t,a*.29,.34),e.play("butt0",{fade:.3}),s||this.hold(e,t,["upperarm_r",.02],["upperarm_l",.02]),this.after(.42,()=>{e.play("butt1",{fade:.13}),this.near(e,t,a*(s?.26:.2),.12),this.after(.1,()=>{let o=this.sp(t,"head");n(o),s||this.stop(r?.13:.07),e.hit("head",.35)}),this.after(.42,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}),r?1.75:1.35}ram(e,t,n,s,r){e.busy=!0;let a=(e.scale+t.scale)/2;e.play("ram0",{fade:.2}),e.ik=[{chain:en("l"),target:it(),w:.8},{chain:en("r"),target:it(),w:.8}],e.onStep=()=>{let l=e.wpos("spine_03");e.ik[0].target.set(l.x+e.dir*e.scale*.13,l.y-e.scale*.05,-e.side*e.scale*-.03),e.ik[1].target.set(l.x+e.dir*e.scale*.12,l.y-e.scale*.09,e.side*e.scale*-.03)};let o=e.base.x;return this.tween(.22,l=>e.base.x=o+e.side*e.scale*.12*Xt(l),()=>{e.play("ram1",{fade:.13}),this.near(e,t,a*(s?.02:.2),.17),this.dust(e.base.x,5),this.after(.15,()=>{let l=this.sp(t,"chest");n(l),s||(this.stop(r?.13:.08),this.dust(t.base.x,6))}),this.after(.5,()=>{e.busy=!1,this.guard(e,.35),this.toHome(e)})}),r?1.8:1.4}bite(e,t,n,s){e.busy=!0;let r=(e.scale+t.scale)/2;return this.near(e,t,r*.24,.32),e.play("grab",{fade:.25}),s||this.hold(e,t,["upperarm_r",0],["upperarm_l",0]),this.after(.42,()=>{e.play("butt1",{fade:.2}),this.after(.14,()=>{if(n(this.sp(t,"chest").setY(this.sp(t,"head").y-t.scale*.09)),!s)for(let a=1;a<4;a++)this.after(a*.13,()=>{e.hit("head",.5,a%2?1:-1),t.hit("chest",.35,a%2?1:-1)})}),this.after(.75,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}),1.6}groin(e,t){e.busy=!0,e.tx=null,e.play("groin",{fade:.16}),e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.lookT=0,e.tremble=1,e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("pelvis");s.target.set(a.x+e.dir*e.scale*.1,a.y-e.scale*.02,(r?-1:1)*e.scale*.02*-e.side),s.w=Math.min(1,s.w+n*6)}),this.after(t,()=>{e.busy=!1,e.tremble=0,!e.ko&&!e.beg&&this.guard(e,.4)})}eyes(e,t){e.busy=!0,e.play("hurt",{fade:.15}),e.lookT=0,e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("head");s.target.set(a.x+e.dir*e.scale*(.085+.008*Math.sin(this.now*22+r)),a.y+e.scale*(.03+.008*Math.sin(this.now*19)),(r?-1:1)*-e.side*e.scale*.03),s.w=Math.min(1,s.w+n*6)}),this.after(t,()=>{e.busy=!1,!e.ko&&!e.beg&&this.guard(e,.3)})}rise(e){e.ko||(e.lie=1,e.play("getup",{fade:.35,t:.55,speed:2.6,root:.3,end:3.45}),this.after(1.05,()=>{e.busy=!1,e.lie=0,this.guard(e,.3),this.toHome(e)}))}charge(e,t,n,s){let r=Math.max(.05,(this.introD||0)-this.now);t.busy=!0;let a=()=>{this.mode==="run"&&(this.mode=null),n.name==="run"&&this.guard(n,.18);let c=(t.scale+n.scale)/2;if(e.move==="fly"&&!t.f.stump.leg.some(h=>h)){let h=Qt.clips.fly,f=1*t.slowK,u=0,d=(h.c-u)/f,g=Rh(t,"fly");g.z-=Qt.clips.fly.r[Math.round(h.c*30)*4+2]/4e3*t.f.leg*t.scale/t.f.H;let v=this.sp(n,n.scale>t.scale*1.5?"gut":"chest");t.play("fly",{fade:.12,t:u,speed:f,root:0}),t.lookT=.3;let p=t.base.x,m=v.x-t.dir*(g.z+n.scale*.06)+(e.hit?0:t.dir*t.scale*.25),_={chain:Sd("r"),target:v.clone(),w:0};return e.hit&&(t.ik=[_]),t.onStep=()=>{let b=t.t-h.c;_.target.copy(this.sp(n,"chest")),_.w=b<0?Xt(1+b/.2)*.85:Xt(1-b/.15)*.85},this.tween(d,b=>t.base.x=hn.lerp(p,m,b)),e.hit||this.after(d-.2,()=>this.dodge(n)),this.after(d,()=>{s(),Gt.play(e.hit?"heavy":"whoosh"),e.hit?(this.blood(v,t.dir,14),this.gore(n,"chest",e.dmg||12,1),this.shake=1,this.zoom=.8,this.stop(.16),this.arena.cheer(1),this.down(n,t.dir,!this.lethalNext)):this.crash(t,e)}),this.after(d+(h.dur-h.c)/f-.1,()=>{e.hit&&(t.busy=!1,this.guard(t,.3),this.toHome(t))}),d+(e.hit?1.95:2.4)}return e.move==="takedown"?(t.play("dive",{fade:.2}),this.near(t,n,c*.22,.28),t.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],t.onStep=h=>t.ik.forEach((f,u)=>{let d=n.wpos("pelvis");f.target.set(d.x-t.dir*n.scale*.02,d.y+n.scale*.02,(u?1:-1)*t.dir*n.scale*.09),f.w=Math.min(1,f.w+h*6)}),this.after(.3,()=>{if(e.hit)this.shake=.9,Gt.play("heavy",.8),this.mount(t,n),this.after(.42,s);else{s(),n.hit("gut",.6),t.hit("chest",.8);let h=t.base.x;this.tween(.35,f=>t.base.x=h+t.side*t.scale*.3*Xt(f)),this.after(.4,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}}),e.hit?1.35:1.4):(t.play("ram1",{fade:.18}),this.near(t,n,c*(e.hit?.2:-.35),.26),e.hit||this.after(.05,()=>this.dodge(n)),this.after(.24,()=>{s(),Gt.play(e.hit?"heavy":"whoosh"),e.hit?(this.shake=1,this.zoom=.8,this.stop(.16),this.dust(n.base.x,14),this.gore(n,"chest",e.dmg||12,1),this.blood(this.sp(n,"head"),t.dir,8),this.arena.cheer(1),this.down(n,t.dir,!this.lethalNext),this.after(.45,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})):this.crash(t,e)}),e.hit?2.2:2.6)},o=0,l=Math.max(0,r-.32);return this.after(l,()=>{o=a()}),l+(e.move==="takedown"?1.4:e.hit?2.35:2.75)}crash(e,t){e.ik.length=0,e.onStep=null,e.lookT=0,e.play("slip",{fade:.12,t:.62,speed:1.1,root:.25,end:1.3}),e.lie=1,this.shake=.7,this.dust(e.base.x,14),e.f.u.uDirt.value=Math.min(1,e.f.u.uDirt.value+.4);let n=e.base.x;this.after(.95,()=>{this.rise(e)})}down(e,t,n=!0){e.busy=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.tx=null;let s=e.base.x;e.play("fallback",{fade:.1,t:.12,speed:1.5,root:0,end:1.2}),this.tween(.55,r=>{e.base.x=s+t*e.scale*.42*(1-Math.pow(1-r,2)),e.y=Math.sin(r*Math.PI)*e.f.leg*.22},()=>{Gt.play("fall",.8),this.dust(e.base.x+t*e.scale*.3,14),this.shake=Math.max(this.shake,.6),e.lie=1,e.f.u.uDirt.value=Math.min(1,e.f.u.uDirt.value+.3)}),this.after(.85,()=>{!e.ko&&n&&this.rise(e)})}die(e,t,n=1){if(!e.ko){if(e.ko=1,e.busy=!0,e.ik.length=0,e.onStep=null,e.tremble=0,e.lookT=0,e.lookW*=.3,e.tx=null,e.slump=0,e.lie)e.play("fallback",{fade:.4,t:1.95});else if(e.kn){e.play("fallback",{fade:.28,t:.52,speed:.9,root:0});let s=e.base.x;this.tween(.5,r=>{e.base.x=s+t*e.scale*.16*r},()=>{e.lie=1,this.shake=.6,this.dust(e.base.x+t*e.scale*.25,10)})}else{let s=e.base.x,r=Math.random()<.3;e.play(r?"slip":"fallback",{fade:.12,t:r?.42:.1,speed:r?1:1.2,root:0}),this.tween(.62,a=>{e.base.x=s+t*e.scale*(.2+.22*n)*(1-Math.pow(1-a,2)),e.y=Math.sin(a*Math.PI)*e.f.leg*.13*n},()=>{e.lie=1,Gt.play("fall"),this.shake=.8,this.dust(e.base.x+t*e.scale*.25,18)}),e.f.wpn&&this.dropWeapon(e,t),r&&this.after(1.25,()=>e.play("fallback",{fade:.8,t:1.95,root:0}))}this.after(.95,()=>this.pool(e)),this.arena.cheer(1.6),Gt.play("cheer",1.1),this.tween(1.6,s=>{this.orbit=e.side*.34*Xt(s),this.lowT=.53-.14*Xt(s)})}}pool(e){let t=e.wpos("spine_03"),n=e.wpos("head"),s=this.decal(hn.lerp(t.x,n.x,.6),t.z+e.scale*.03,.01);s&&this.tween(4,r=>s.scale.setScalar(e.scale*.62*Math.sqrt(r)+.01)),e.f.u.uPale.value=.35}dropWeapon(e,t){let n=e.f.wpn;n.updateWorldMatrix(!0,!1),Gt.play("blade",.25);let s=it(),r=new Vt,a=it();n.matrixWorld.decompose(s,r,a),this.s.add(n),n.position.copy(s),n.quaternion.copy(r),n.scale.copy(a),e.f.wpn=null;let o=it(t*qt(.4,1),2.1,qt(.2,.8)).multiplyScalar(e.scale*.7),l=it(0,0,-t).normalize(),c=9.8*e.scale*.5,h=qt(6,10),f=!1,u=this.now;this.tween(2,()=>{let d=Math.min(.05,this.now-u);if(u=this.now,!f&&(o.y-=c*d,n.position.addScaledVector(o,d),n.quaternion.premultiply(new Vt().setFromAxisAngle(l,h*d)),n.position.y<e.scale*.02))if(n.position.y=e.scale*.02,o.y<-1*e.scale*.4)o.y*=-.28,o.x*=.5,o.z*=.5,h*=.4;else{f=!0;let g=it(0,1,0).applyQuaternion(n.quaternion);g.y=0,g.normalize(),n.quaternion.setFromRotationMatrix(new et().makeBasis(it().crossVectors(g,it(0,1,0)).normalize(),g,it(0,-1,0).multiplyScalar(-1)))}})}breakLimb(e,t){let n=t.i?"l":"r";e.brk[t.t][t.i]=1;let s=(t.t==="arm"?"lowerarm_":"calf_")+n,r=e.f.bone(s),a=e.post;e.limp=(e.limp||[]).concat([[t.t,n]]),e._lu||(e._lu=e.update,e.update=o=>{if(e._lu.call(e,o),!e.ko){for(let[l,c]of e.limp)if(l==="arm"){let h=e.f.bone("upperarm_"+c),f=e.f.bone("lowerarm_"+c),u=Math.sin(this.now*3)*.08;h.quaternion.slerp(new Vt().setFromEuler(new Ut(u,0,(c==="l"?-1:1)*.62)),.85),f.quaternion.slerp(new Vt().setFromEuler(new Ut(.5,0,(c==="l"?1:-1)*.5)),.85),h.updateMatrixWorld(!0)}}}),t.t==="leg"&&(e.hurt=1)}mount(e,t){this.mt={a:e,t};let n=t.scale;t.busy=e.busy=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.lie=1;let s=t.base.x;t.play("fallback",{fade:.12,t:.2,speed:1.9,root:0,end:1.25}),this.tween(.4,r=>t.base.x=s+e.dir*n*.2*Xt(r),()=>{this.dust(t.base.x+e.dir*n*.3,14),this.shake=.8}),this.after(.25,()=>{e.ik.length=0,e.onStep=null,e.play("mount",{fade:.25}),e.lowSet=["foot_l","foot_r","calf_l","calf_r","ball_l","ball_r"];let r=e.base.x;this.tween(.28,a=>{let o=t.wpos("pelvis").x;e.base.x=hn.lerp(r,o+e.dir*e.scale*.02,Xt(a))}),e.lookT=0}),this.after(.55,()=>{this.mt&&(t.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],t.onStep=r=>t.ik.forEach((a,o)=>{let l=t.wpos("head");a.target.set(l.x-e.dir*n*-.02,l.y+n*(.1+.012*Math.sin(this.now*13+o*2)),(o?-1:1)*n*.05),a.w=Math.min(.95,a.w+r*5)}),e.ik=[{chain:en("l"),target:it(),w:.8},{chain:en("r"),target:it(),w:.8}],e.gs=0,e.onStep=()=>{let r=e.wpos("spine_03"),a=t.wpos("head");e.ik.forEach((o,l)=>{var d,g;let c=this.now-((g=(d=e.gt)==null?void 0:d[l])!=null?g:-9),h=it(r.x+e.dir*e.scale*.1,r.y+e.scale*.13,(l?1:-1)*e.scale*.1*e.dir),f=it(a.x-e.dir*0,a.y+n*.06,a.z),u=c<0?0:c<.16?Xt(c/.16):c<.42?1-Xt((c-.16)/.26):0;o.target.lerpVectors(h,f,u)})})}),this.fcx=t.base.x,this.lowT=.36}pound(e,t,n,s){if(!this.mt)return s(),.6;let r=2;t.gt=t.gt||[];for(let a=0;a<r;a++)this.after(a*.3,()=>{t.gs^=1,t.gt[t.gs]=this.now,t.hit("gut",.35,t.gs?1:-1),this.after(.15,()=>{a===0&&s(),Gt.play("punch",.85);let o=n.wpos("head").add(it(0,n.scale*.05,0));this.blood(o,t.dir,9),n.hit("head",.7,t.gs?1:-1),this.gore(n,"head",(e.dmg||10)/r,0),this.shake=.55,this.stop(.045),this.arena.cheer(.5)})});return .78}dismount(){let e=this.mt;if(!e)return;this.mt=null,this.fcx=null,this.lowT=void 0;let{a:t,t:n}=e;t.ik.length=0,t.onStep=null,t.lowSet=null,t.busy=!1,this.guard(t,.45);let s=n.wpos("pelvis").x;t.tx=s+t.side*(t.scale+n.scale)*.3,t.spd=2.5,t.home=t.tx}escape(e,t,n,s){if(s(),!this.mt)return 1;let r=t,a=n;return r.ik.length=0,r.onStep=null,this.shake=.5,a.home=a===this.A?this.home[0]:this.home[1],r.home=r===this.A?this.home[0]:this.home[1],this.dismount(),a.home=a===this.A?this.home[0]:this.home[1],this.toHome(a,3),this.rise(r),1.35}hair(e,t,n,s){s(),this.tg={a:t,t:n},t.busy=n.busy=!0;let r=(t.scale+n.scale)/2;this.near(t,n,r*.43,.3),t.play("grab",{fade:.25}),this.hold(t,n,["head",.05,.02],["head",.07,-.01]),n.play("drag",{fade:.3}),n.lookT=0,this.after(.35,()=>{this.hold(n,t,["lowerarm_r",0],["lowerarm_l",0]),n.ik.forEach(o=>o.mx=.75),this.shake=.5});let a=t.base.x;return 1.35}tangle(e,t,n,s){this.tg||this.hair(e,t,n,()=>{});let r=Rs([-1,1]),{A:a,B:o}=this,l=a.base.x,c=o.base.x;this.tween(.4,f=>{let u=Math.sin(f*Math.PI)*r*.07*this.big;a.base.x=l+u,o.base.x=c+u}),this.after(.16,()=>{s(),Gt.play("punch",.6),t.hit("gut",.5,r),n.hit("head",1,r),this.blood(this.sp(n,"head"),t.dir,5),this.gore(n,"head",e.dmg||5,0),this.shake=.4}),clearTimeout(0);let h=this.tgId=(this.tgId||0)+1;return this.after(1.05,()=>{this.tgId===h&&this.untangle()}),.95}untangle(){this.tg&&(this.tg=null,[this.A,this.B].forEach(e=>{e.busy=!1,!e.ko&&!e.beg&&(this.guard(e,.3),this.toHome(e))}))}throwIt(e,t,n,s){t.busy=!0;let r=e.kind==="sand",a=Qt.clips.throwr;return t.ik.length=0,t.play("duck",{fade:.2,t:.25,speed:1.6,end:.75}),this.after(.42,()=>{r&&this.dust(t.base.x+t.dir*t.scale*.12,5,.7),t.play("throwr",{fade:.16,t:.1,speed:1.25})}),this.after(.42+(a.c-.1)/1.25,()=>{let o=t.wpos("hand_r"),l=this.sp(n,"head");if(e.hit||(l.x+=t.dir*n.scale*.3,l.y+=n.scale*.12,this.dodge(n)),r)this.emit(o,{n:60,c:[.55,.43,.28],s:.02,v:l.clone().sub(o).multiplyScalar(2.6/(this.big*.55)).add(it(0,.6,0)),spread:.38,g:4,life:.5}),this.emit(o,{n:10,c:[.5,.4,.28],s:.16,v:l.clone().sub(o).multiplyScalar(2/(this.big*.55)),spread:.25,g:1,life:.6,a:.3}),this.after(.32,()=>{s(),e.hit&&(n.hit("head",.8),this.eyes(n,1))});else{let c=new xt(new Kr(t.scale*.028),new ht({color:"#77736b",roughness:1}));c.castShadow=!0,this.s.add(c),this.tween(.26,h=>{c.position.lerpVectors(o,l,h),c.position.y+=Math.sin(h*Math.PI)*t.scale*.07,c.rotation.x+=.4},()=>{if(s(),e.hit){this.blood(l,t.dir,14),this.gore(n,"head",e.dmg||8,1),this.react(n,"head",e.stun?1.4:.9,t.dir),this.shake=.5,this.stop(.06);let h=it(-t.dir*.6*t.scale,.5*t.scale,.3*t.scale),u=this.now;this.tween(1.2,()=>{let d=this.now-u;u=this.now,h.y-=6*t.scale*d,c.position.addScaledVector(h,d),c.position.y<t.scale*.02&&(c.position.y=t.scale*.02,h.set(0,0,0))})}})}}),this.after(1.35,()=>{t.busy=!1,this.guard(t,.3)}),1.95}flee(e,t){this.mt&&this.dismount(),t(),e.gone=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.busy=!0;let n=e.yaw,s=n+Math.PI;this.tween(.3,a=>e.yaw=hn.lerp(n,s,Xt(a))),e.play("run",{fade:.2,root:0,speed:1.2*e.slowK}),e.tx=e.side*this.RR*6,e.spd=6.4,this.fcx=0;let r=e.foe;return this.after(.5,()=>{r.play("cheer",{fade:.3,t:.1}),r.lookT=1,this.arena.cheer(1.2)}),2.4}beggar(e){let t=this.o.mercy;return t&&e.target===(t===!0?"B":t)}beg(e){if(e.ko)return;e.beg=1,e.busy=!0,e.tx=null,e.ik.length=0,e.onStep=null,this.mt&&this.dismount(),e.play("reel",{fade:.1}),this.after(.35,()=>{e.play("kneel",{fade:.45}),e.kn=1,this.after(.4,()=>this.dust(e.base.x,6)),e.tremble=1.2,e.lookT=1,e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.f.wpn&&this.dropWeapon(e,e.side),e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("spine_03"),o=Math.sin(this.now*2.6)*.02;s.target.set(a.x+e.dir*e.scale*(.2+o),a.y+e.scale*(.07+o),(r?-1:1)*-e.side*e.scale*.016),s.w=Math.min(1,s.w+n*3)})});let t=e.foe;this.after(1,()=>{t.busy||(t.tx=e.base.x-t.dir*(t.scale+e.scale)*.27,t.spd=1.1),this.camH=.05,this.zoom=0})}mercy(e,t){let n=this.A.beg?this.A:this.B,s=n.foe;if(!n.beg){t&&t();return}if(n.tremble=0,e){n.beg=0,n.ik.length=0,n.onStep=null,s.play("idle",{fade:.4}),n.play("bow",{fade:.4}),this.after(1.1,()=>{this.flee(n,()=>{}),t&&t()});return}s.ik.length=0;let r=s.wk?"chop":"hook";this.strike(s,r,"head",{weapon:!!s.wk,crit:!0,onHit:a=>{n.beg=0,this.blood(a,s.dir,50),this.gore(n,"head",80,1),this.shake=1.2,this.stop(.6,.2),this.die(n,s.dir,.5),t&&t()}})}cut(e=[]){this.queue.length=0,this.fx.length=0,this.mode=null,this.mt=this.tg=null,this.fcx=null,this.lowT=void 0,this.ts=1,this.slow=0,[this.A,this.B].forEach(t=>{t.ko=t.beg=0,t.busy=!1,t.gone=!1,t.ik.length=0,t.onStep=t.post=null,t.tx=null,t.lowSet=null,t.tremble=0,t.tired=0,t.slump=0,t.lie=0,t.kn=0,t.y=0,t.yaw=t.side<0?Math.PI/2:-Math.PI/2,t.home=t===this.A?this.home[0]:this.home[1],t.base.set(t.home,0,0)}),e.forEach(t=>{let n=t.target==="A"?this.A:t.target==="B"?this.B:null;n&&(t.brk&&this.breakLimb(n,t.brk),t.dmg&&t.hpA!=null&&(n.hpf=n===this.A?t.hpA/this.o.me.maxhp:t.hpB/this.o.foe.maxhp,this.gore(n,t.part==="턱"||/얼굴|코|이마/.test(t.part||"")?"head":"chest",t.dmg,t.kind==="crit")))}),[this.A,this.B].forEach(t=>this.guard(t,0)),this.camP.set(0,this.big*.66,this.dist(this.big*1.14,this.gap0+this.big*.75))}win(e){let t=e==="A"?this.A:this.B;if(t.ko||t.gone)return;t.busy=!0,t.ik.length=0,t.onStep=null,t.slump=0,t.lookT=0,this.arena.cheer(2),Gt.play("cheer",1.3),Gt.play("horn");let n=t.yaw,s=t.side<0?.5:-.5;this.after(.35,()=>{this.tween(.7,r=>t.yaw=hn.lerp(n,s,Xt(r))),t.play(Rs(["flex","cheer"]),{fade:.4,t:.2,onEnd:()=>t.play("idle",{fade:.6})}),this.camK=1.6,this.fcx=t.base.x*.55+(t.foe.lie?t.foe.base.x*.45:0)})}dispose(){if(!this.dead){this.dead=!0,this.run=!1,cancelAnimationFrame(this.raf);try{[this.A,this.B].forEach(e=>e&&e.f.dispose()),this.arena&&this.arena.dispose(),this.s&&this.s.environment&&this.s.environment.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss())}catch{}}}};var Sv=(i,e)=>JSON.stringify([i.g,i.outfit||{},i.weapon&&i.weapon.kind,!!e]),ql=class{constructor(){this.views=new Set,this.cache=new Map,this.busy=!1,this.last=0}init(){if(this.r)return;let e=this.r=new xr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0});e.outputColorSpace=Ht,e.toneMapping=ms,e.toneMappingExposure=1.02,e.shadowMap.enabled=!0,e.shadowMap.type=Ai;let t=this.s=new Si;t.environment=Gl(e,{sky:"#7f93ab",hor:"#e2b48a"}),t.environmentIntensity=.42;let n=this.k=new ci("#ffe9d0",2.7);n.position.set(-1.7,2.5,1.9),n.castShadow=!0,n.shadow.mapSize.setScalar(1024),Object.assign(n.shadow.camera,{left:-.8,right:.8,top:1.35,bottom:-.2,near:.1,far:7}),n.shadow.bias=-8e-4,n.shadow.normalBias=.006,n.shadow.radius=3;let s=new ci("#ff8f4a",1.9);s.position.set(1.8,1.3,-1.7);let r=new ci("#8fb4e8",1.1);r.position.set(-2,1,-2),t.add(n,s,r,new ps("#b9c4d4","#4a3424",.55));let a=new xt(new Zt(4,4),new oa({opacity:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,t.add(a),this.floor=a,this.c=new Yt(22,1,.05,30)}async fighter(e,t,n,s){let r=Sv(e,t);if(this.cache.has(r)){let o=this.cache.get(r);return this.cache.delete(r),this.cache.set(r,o),o}let a=(async()=>{await Promise.all([es(),Mr()]);let o=await Vl(e,{q:s||"high",vis:n}),l=new yr(o);return l.scale=1,l.play("idle",{fade:0}),l.lookW=0,t&&(o.u.uPale.value=.8,o.u.uDirt.value=.5),l})();for(this.cache.set(r,a),a.catch(()=>this.cache.delete(r));this.cache.size>4;){let o=this.cache.keys().next().value,l=this.cache.get(o);this.cache.delete(o),Promise.resolve(l).then(c=>{[...this.views].some(h=>h.a===c)||c.f.dispose()}).catch(()=>{})}return a}mount(e,t){let n=Object.assign({cv:e,yaw:t.mode==="bust"||t.mode==="thumb"?.28:.35,t:0},t);if(e._s=n,this.views.add(n),t.mode==="idle"||t.mode==="birth"){let s=null,r=0,a=0;e.style.touchAction="pan-y",e.addEventListener("pointerdown",l=>{s=l.clientX,r=n.yaw,a=0}),e.addEventListener("pointermove",l=>{if(s==null)return;let c=l.clientX-s;a=Math.max(a,Math.abs(c)),n.yaw=r+c*.012});let o=()=>{s!=null&&a<6&&n.a&&t.mode==="idle"&&(n.a.play("flex",{fade:.25,t:.15,speed:1.1,onEnd:()=>n.a&&n.a.play("idle",{fade:.5})}),n.onShout&&n.onShout()),s=null};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",()=>{s=null}),e.addEventListener("pointerleave",()=>{s=null})}if(t.mode==="thumb"&&window.IntersectionObserver){n.wait=!0;let s=new IntersectionObserver(r=>{r.some(a=>a.isIntersecting)&&(n.wait=!1,s.disconnect())},{rootMargin:"150px"});s.observe(e)}return!n.wait&&t.mode!=="thumb"&&this.load(n),n}async load(e){if(!e.loading){e.loading=!0;try{e.a=await this.fighter(e.h,e.dead,e.vis,e.mode==="thumb"?"low":"high"),e.cv.classList.add("ready"),e.onReady&&e.onReady()}catch(t){console.warn("전사 그리기 실패",t),e.failed=!0,e.onFail&&e.onFail(t)}}}draw(e,t,n){this.init();let s=e.cv,r=Math.min(2,window.devicePixelRatio||1),a=Math.max(2,Math.round((e.w||s.clientWidth)*(e.w?1:r))),o=Math.max(2,Math.round((e.hh||s.clientHeight)*(e.w?1:r)));if(a<8||o<8)return!1;let l=e.a,c=e.mode==="bust"||e.mode==="thumb";(this.W!==a||this.Hh!==o)&&(this.r.setSize(a,o,!1),this.W=a,this.Hh=o),(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),l.yaw=e.yaw,l.base.set(0,0,0),l.cu!==t?(l.update(n),l.cu=t):(l.f.root.rotation.y=e.yaw,l.f.root.updateMatrixWorld(!0));let h=this.c;if(h.aspect=a/o,c){let u=l.wpos("head"),d=e.mode==="thumb";h.fov=16;let g=(d?1.02:1.55)*Math.max(1,.8/h.aspect);h.position.set(u.x*.6,u.y+.02,g),h.lookAt(u.x*.75,u.y-(d?0:.055),0),this.floor.visible=!1}else{h.fov=20;let u=1.24,d=u/2/Math.tan(h.fov*Math.PI/360)*Math.max(1,.62/u/h.aspect);h.position.set(0,.62,d),h.lookAt(0,.53,0),this.floor.visible=!0}h.updateProjectionMatrix(),this.s.add(l.f.root),this.r.render(this.s,h),this.s.remove(l.f.root);let f=s.getContext("2d");return f.clearRect(0,0,a,o),f.drawImage(this.r.domElement,0,0),e.drawn=!0,!0}tick(e){if(this.paused)return;let t=Math.min(.06,(e-this.last)/1e3);if(t<.028)return;this.last=e;let n=0;for(let s of this.views){if(!s.cv.isConnected){this.views.delete(s);continue}if(s.failed||s.wait)continue;if(!s.a){s.mode==="thumb"&&!s.loading&&!this.busy&&(this.busy=!0,this.load(s).finally(()=>{this.busy=!1}));continue}if(s.mode==="thumb"){!s.drawn&&n++<1&&this.draw(s,e,.001)&&(s.a=null,this.views.delete(s));continue}if(s.static&&s.drawn)continue;let r=s.cv.getBoundingClientRect();r.bottom<-40||r.top>innerHeight+40||this.draw(s,e,t)}}async bust(e,t,n,s){let r=await this.fighter(e,!1,s,"high"),a=document.createElement("canvas");return this.draw({cv:a,a:r,w:t,hh:n,yaw:.28,mode:"bust"},performance.now(),.001),a}free(){this.paused=!0;for(let[,e]of this.cache)Promise.resolve(e).then(t=>t.f.dispose()).catch(()=>{});this.cache.clear(),this.views.clear(),this.r&&(this.r.dispose(),this.r.forceContextLoss(),this.r=null,this.s=null,this.W=0)}resume(){this.paused=!1}};var wd=document.currentScript,wv=wd?wd.src:"",Yl=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(wv);ed((Yl&&Yl[1]||"./")+"human/",Yl&&Yl[2]);var zh=!1;try{let i=document.createElement("canvas"),e=i.getContext("webgl2");zh=!!e;let t=e&&e.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}var Zl=new ql;window.BDE={ok:zh,Battle:Xl,Sound:Gt,studio:Zl,vis:()=>({}),load:()=>Promise.all([es(),Mr()]),mount:(i,e)=>Zl.mount(i,Object.assign({vis:window.BDE.vis(e.h)},e)),bust:(i,e,t)=>Zl.bust(i,e,t,window.BDE.vis(i)),tick:i=>{if(zh)try{Zl.tick(i)}catch(e){console.error(e)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
