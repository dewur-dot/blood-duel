(()=>{var qu=0,Yc=1,Yu=2;var Bi=1,Zu=2,yr=3,Qn=0,je=1,me=2,bi=0,ys=1,ya=2,Zc=3,$c=4,$u=5;var ji=100,Ju=101,Ku=102,ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,go=204,xo=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,_o=0,vo=1,yo=2,Ms=3,Mo=4,bo=5,So=6,wo=7,Jc=0,pf=1,mf=2,ri=0,Kc=1,jc=2,Qc=3,ws=4,th=5,eh=6,nh=7,Lc="attached",gf="detached",ih=300,rs=301,Es=302,tl=303,el=304,Ma=306,Qi=1e3,vi=1001,Eo=1002,rn=1003,xf=1004;var ba=1005;var Je=1006,nl=1007;var as=1008;var wn=1009,sh=1010,rh=1011,Mr=1012,il=1013,ai=1014,Bn=1015,Si=1016,sl=1017,rl=1018,br=1020,ah=35902,oh=35899,lh=1021,ch=1022,zn=1023,yi=1026,os=1027,al=1028,ol=1029,Ts=1030,ll=1031;var cl=1033,Sa=33776,wa=33777,Ea=33778,Ta=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37488,_l=37489,vl=37490,yl=37491,Ml=37808,bl=37809,Sl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Il=37817,Pl=37818,Dl=37819,Ll=37820,Fl=37821,Ul=36492,Nl=36494,Ol=36495,Bl=36283,zl=36284,kl=36285,Hl=36286;var Wr=2300,To=2301,po=2302,Fc=2303,Uc=2400,Nc=2401,Oc=2402;var _f=3200;var hh=0,vf=1,oi="",Ge="srgb",bs="srgb-linear",Xr="linear",Ee="srgb";var _s=7680;var Bc=519,yf=512,Mf=513,bf=514,Vl=515,Sf=516,wf=517,Gl=518,Ef=519,zc=35044;var uh="300 es",jn=2e3,ir=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=sr("canvas");return i.style.display="block",i}var uu={},rr=null;function fh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Af(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Af(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qr(...i){let t=i.join(" ");t in uu||(uu[t]=!0,jt(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rf={[_o]:vo,[yo]:So,[Mo]:wo,[Ms]:bo,[vo]:_o,[So]:yo,[wo]:Mo,[bo]:Ms},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,kr=Math.PI/180,ar=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(fu=i);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(i){return i*kr}function dp(i){return i*ar}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function er(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:kr,RAD2DEG:ar,generateUUID:ls,clamp:he,euclideanModulo:dh,mapLinear:np,inverseLerp:ip,lerp:Hr,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:fp,radToDeg:dp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:xp,normalize:yn,denormalize:er},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new F,du=new ze,le=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],x=s[7],E=s[2],w=s[5],A=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*m+o*_+l*w,r[6]=a*g+o*x+l*A,r[1]=c*v+h*y+f*E,r[4]=c*m+h*_+f*w,r[7]=c*g+h*x+f*A,r[2]=u*v+d*y+p*E,r[5]=u*m+d*_+p*w,r[8]=u*g+d*x+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new le,pu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var xe=_p();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=sr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var yp=0,cc=new F,mn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Je,a=as,o=zn,l=wn,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ls(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ih;mn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(d+1)/2,E=(g+1)/2,w=(h+u)/4,A=(f+v)/4,M=(p+m)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new mn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Xi.crossVectors(n,In),Xi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Xi.crossVectors(n,In)),Xi.normalize(),ka.crossVectors(In,Xi),s[0]=Xi.x,s[4]=ka.x,s[8]=In.x,s[1]=Xi.y,s[5]=ka.y,s[9]=In.y,s[2]=Xi.z,s[6]=ka.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],_=n[7],x=n[11],E=n[15],w=s[0],A=s[4],M=s[8],S=s[12],P=s[1],C=s[5],N=s[9],k=s[13],V=s[2],L=s[6],D=s[10],U=s[14],O=s[3],G=s[7],Z=s[11],it=s[15];return r[0]=a*w+o*P+l*V+c*O,r[4]=a*A+o*C+l*L+c*G,r[8]=a*M+o*N+l*D+c*Z,r[12]=a*S+o*k+l*U+c*it,r[1]=h*w+f*P+u*V+d*O,r[5]=h*A+f*C+u*L+d*G,r[9]=h*M+f*N+u*D+d*Z,r[13]=h*S+f*k+u*U+d*it,r[2]=p*w+v*P+m*V+g*O,r[6]=p*A+v*C+m*L+g*G,r[10]=p*M+v*N+m*D+g*Z,r[14]=p*S+v*k+m*U+g*it,r[3]=y*w+_*P+x*V+E*O,r[7]=y*A+_*C+x*L+E*G,r[11]=y*M+_*N+x*D+E*Z,r[15]=y*S+_*k+x*U+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*d-c*u,_=o*d-c*f,x=o*u-l*f,E=a*d-c*h,w=a*u-l*h,A=a*f-o*h;return e*(v*y-m*_+g*x)-n*(p*y-m*E+g*w)+s*(p*_-v*E+g*A)-r*(p*x-v*w+m*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,_=e*l-s*a,x=e*c-r*a,E=n*l-s*o,w=n*c-r*o,A=s*c-r*l,M=h*v-f*p,S=h*m-u*p,P=h*g-d*p,C=f*m-u*v,N=f*g-d*v,k=u*g-d*m,V=y*k-_*N+x*C+E*P-w*S+A*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/V;return t[0]=(o*k-l*N+c*C)*L,t[1]=(s*N-n*k-r*C)*L,t[2]=(v*A-m*w+g*E)*L,t[3]=(u*w-f*A-d*E)*L,t[4]=(l*P-a*k-c*S)*L,t[5]=(e*k-s*P+r*S)*L,t[6]=(m*x-p*A-g*_)*L,t[7]=(h*A-u*x+d*_)*L,t[8]=(a*N-o*P+c*M)*L,t[9]=(n*P-e*N-r*M)*L,t[10]=(p*w-v*x+g*y)*L,t[11]=(f*x-h*w-d*y)*L,t[12]=(o*S-a*C-l*M)*L,t[13]=(e*C-n*S+s*M)*L,t[14]=(v*_-p*E-m*y)*L,t[15]=(h*E-f*_+u*y)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,y=l*c,_=l*h,x=l*f,E=n.x,w=n.y,A=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+x)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+_)*A,s[9]=(m-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ir)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new F,$n=new Qt,Mp=new F(0,0,0),bp=new F(1,1,1),Xi=new F,ka=new F,In=new F,gu=new Qt,xu=new ze,Ue=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,_u=new F,Gs=new ze,Ri=new Qt,Ha=new F,Lr=new F,wp=new F,Ep=new ze,vu=new F(1,0,0),yu=new F(0,1,0),Mu=new F(0,0,1),bu={type:"added"},Tp={type:"removed"},Ws={type:"childadded",child:null},hc={type:"childremoved",child:null},an=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ue,n=new ze,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new le}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Lr,Ha,this.up):Ri.lookAt(Ha,Lr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=dh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=If[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return xe.workingToColorSpace(pn.copy(this),t),Math.round(he(pn.r*255,0,255))*65536+Math.round(he(pn.g*255,0,255))*256+Math.round(he(pn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ge){xe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Va);let n=Hr(qi.h,Va.h,e),s=Hr(qi.s,Va.s,e),r=Hr(qi.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Tt;Tt.NAMES=If;var $r=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ti=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new F,Ii=new F,fc=new F,Pi=new F,Xs=new F,qs=new F,Su=new F,dc=new F,pc=new F,mc=new F,gc=new Pe,xc=new Pe,_c=new Pe,Ki=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ii.subVectors(n,e),fc.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Ii),l=Jn.dot(fc),c=Ii.dot(Ii),h=Ii.dot(fc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ii.subVectors(t,e),Jn.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Jn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),dc.subVectors(t,n);let l=Xs.dot(dc),c=qs.dot(dc);if(l<=0&&c<=0)return e.copy(n);pc.subVectors(t,s);let h=Xs.dot(pc),f=qs.dot(pc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);mc.subVectors(t,r);let d=Xs.dot(mc),p=qs.dot(mc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(qs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Su.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Su,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Wa.subVectors(this.max,Fr),Ys.subVectors(t.a,Fr),Zs.subVectors(t.b,Fr),$s.subVectors(t.c,Fr),Yi.subVectors(Zs,Ys),Zi.subVectors($s,Zs),ps.subVectors(Ys,$s);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return!vc(e,Ys,Zs,$s,Wa)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Ys,Zs,$s,Wa))?!1:(Xa.crossVectors(Yi,Zi),e=[Xa.x,Xa.y,Xa.z],vc(e,Ys,Zs,$s,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],Kn=new F,Ga=new Ln,Ys=new F,Zs=new F,$s=new F,Yi=new F,Zi=new F,ps=new F,Fr=new F,Wa=new F,Xa=new F,ms=new F;function vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new F,qa=new vt,Cp=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var Jr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=new Ln,Ur=new F,yc=new F,ei=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(yc)),this.expandByPoint(Ur.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,Wn=new Qt,Mc=new an,Js=new F,Pn=new Ln,Nr=new Ln,sn=new F,De=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Pn.min,Nr.min),Pn.expandByPoint(sn),sn.addVectors(Pn.max,Nr.max),Pn.expandByPoint(sn)):(Pn.expandByPoint(Nr.min),Pn.expandByPoint(Nr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),sn.add(Js)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new F,l[M]=new F;let c=new F,h=new F,f=new F,u=new vt,d=new vt,p=new vt,v=new F,m=new F;function g(M,S,P){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,P),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[M].add(v),o[S].add(v),o[P].add(v),l[M].add(m),l[S].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let M=0,S=y.length;M<S;++M){let P=y[M],C=P.start,N=P.count;for(let k=C,V=C+N;k<V;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new F,x=new F,E=new F,w=new F;function A(M){E.fromBufferAttribute(s,M),w.copy(E);let S=o[M];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);let C=x.dot(l[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,S=y.length;M<S;++M){let P=y[M],C=P.start,N=P.count;for(let k=C,V=C+N;k<V;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ae(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pp=0,Mi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ys,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=xo,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new F,bc=new F,Ya=new F,$i=new F,Sc=new F,Za=new F,wc=new F,cr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=$i.dot(this.direction),l=-$i.dot(Ya),c=$i.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bc).addScaledVector(Ya,u),d}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){Sc.subVectors(e,t),Za.subVectors(n,t),wc.crossVectors(Sc,Za);let a=this.direction.dot(wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);let l=o*this.direction.dot(Za.crossVectors($i,Za));if(l<0)return null;let c=o*this.direction.dot(Sc.cross($i));if(c<0||l+c>a)return null;let h=-o*$i.dot(wc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Qt,gs=new cr,$a=new ei,Eu=new F,Ja=new F,Ka=new F,ja=new F,Ec=new F,Qa=new F,Tu=new F,to=new F,ve=class extends an{constructor(t=new De,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,t),a?Qa.addScaledVector(Ec,h):Qa.addScaledVector(Ec.sub(e),h))}e.add(Qa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!($a.containsPoint(gs.origin)===!1&&(gs.intersectSphere($a,Eu)===null||gs.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){let w=o.getX(x),A=o.getX(x+1),M=o.getX(x+2);s=eo(this,g,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=eo(this,a,t,n,c,h,f,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){let w=x,A=x+1,M=x+2;s=eo(this,g,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,_=m+1,x=m+2;s=eo(this,a,t,n,c,h,f,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ja),i.getVertexPosition(l,Ka),i.getVertexPosition(c,ja);let h=Dp(i,t,e,n,Ja,Ka,ja,Tu);if(h){let f=new F;Ki.getBarycoord(Tu,Ja,Ka,ja,f),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,l,c,f,new vt)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,o,l,c,f,new vt)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ki.getNormal(Ja,Ka,ja,u.normal),h.face=u,h.barycoord=f}return h}var Au=new F,Cu=new Pe,Ru=new Pe,Lp=new F,Iu=new Qt,no=new F,Tc=new ei,Pu=new Qt,Ac=new cr,jr=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,no),this.boundingBox.expandByPoint(no)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,no),this.boundingSphere.expandByPoint(no)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(s),t.ray.intersectsSphere(Tc)!==!1&&(Pu.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ac)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Cu.fromBufferAttribute(s.attributes.skinIndex,t),Ru.fromBufferAttribute(s.attributes.skinWeight,t),Au.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ru.getComponent(r);if(a!==0){let o=Cu.getComponent(r);Iu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Lp.copy(Au).applyMatrix4(Iu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},hr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,h=rn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=new Qt,Fp=new Qt,Qr=class i{constructor(t=[],e=[]){this.uuid=ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Fp;Du.multiplyMatrices(o,e[r]),Du.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ur(e,t,t,zn,Bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(jt("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ta=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Qt,Lu=new Qt,io=[],Fu=new Ln,Up=new Qt,Or=new ve,Br=new ei,ts=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Fu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Br.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Lu.multiplyMatrices(n,Ks),Or.matrixWorld=Lu,Or.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,al,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cc=new F,Np=new F,Op=new le,_i=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new ei,Bp=new vt(.5,.5),so=new F,fr=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-y).normalize(),s[1].setComponents(c+a,d+h,g+p,E+y).normalize(),s[2].setComponents(c+o,d+f,g+v,E+_).normalize(),s[3].setComponents(c-o,d-f,g-v,E-_).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,g-m,E-x).normalize();else if(s[4].setComponents(c-l,d-u,g-m,E-x).normalize(),e===jn)s[5].setComponents(c+l,d+u,g+m,E+x).normalize();else if(e===ir)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Bp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Io=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uu=new Qt,kc=new cr,ro=new ei,ao=new F,ea=class extends an{constructor(t=new De,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Uu.copy(s).invert(),kc.copy(t.ray).applyMatrix4(Uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);ao.fromBufferAttribute(f,m),Nu(ao,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)ao.fromBufferAttribute(f,p),Nu(ao,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nu(i,t,e,n,s,r,a){let o=kc.distanceSqToPoint(i);if(o<e){let l=new F;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends mn{constructor(t=[],e=rs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends mn{constructor(t,e,n=ai,s,r,a,o=rn,l=rn,c,h=yi,f=1){if(h!==yi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Po=class extends es{constructor(t,e=ai,n=rs,s,r,a=rn,o=rn,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function p(v,m,g,y,_,x,E,w,A,M,S){let P=x/A,C=E/M,N=x/2,k=E/2,V=w/2,L=A+1,D=M+1,U=0,O=0,G=new F;for(let Z=0;Z<D;Z++){let it=Z*C-k;for(let Q=0;Q<L;Q++){let mt=Q*P-N;G[v]=mt*y,G[m]=it*_,G[g]=V,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=w>0?1:-1,h.push(G.x,G.y,G.z),f.push(Q/A),f.push(1-Z/M),U+=1}}for(let Z=0;Z<M;Z++)for(let it=0;it<A;it++){let Q=u+it+L*Z,mt=u+it+L*(Z+1),Ht=u+(it+1)+L*(Z+1),At=u+(it+1)+L*Z;l.push(Q,mt,At),l.push(mt,Ht,At),O+=6}o.addGroup(d,O,S),d+=O,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sa=class i extends De{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,v=s+1,m=new F,g=new F;for(let y=0;y<=p;y++){let _=0,x=0,E=0,w=0;if(y<=n){let S=y/n,P=S*Math.PI/2;x=-h-t*Math.cos(P),E=t*Math.sin(P),w=-t*Math.cos(P),_=S*f}else if(y<=n+r){let S=(y-n)/r;x=-h+S*e,E=t,w=0,_=f+S*u}else{let S=(y-n-r)/n,P=S*Math.PI/2;x=h+t*Math.sin(P),E=t*Math.cos(P),w=t*Math.sin(P),_=f+u+S*f}let A=Math.max(0,Math.min(1,_/d)),M=0;y===0?M=.5/s:y===p&&(M=-.5/s);for(let S=0;S<=s;S++){let P=S/s,C=P*Math.PI*2,N=Math.sin(C),k=Math.cos(C);g.x=-E*k,g.y=x,g.z=E*N,o.push(g.x,g.y,g.z),m.set(-E*k,w,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+M,A)}if(y>0){let S=(y-1)*v;for(let P=0;P<s;P++){let C=S+P,N=S+P+1,k=y*v+P,V=y*v+P+1;a.push(C,N,k),a.push(N,V,k)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var be=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function y(){let x=new F,E=new F,w=0,A=(e-t)/n;for(let M=0;M<=r;M++){let S=[],P=M/r,C=P*(e-t)+t;for(let N=0;N<=s;N++){let k=N/s,V=k*l+o,L=Math.sin(V),D=Math.cos(V);E.x=C*L,E.y=-P*n+m,E.z=C*D,f.push(E.x,E.y,E.z),x.set(L,A,D).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-P),S.push(p++)}v.push(S)}for(let M=0;M<s;M++)for(let S=0;S<r;S++){let P=v[S][M],C=v[S+1][M],N=v[S+1][M+1],k=v[S][M+1];(t>0||S!==0)&&(h.push(P,C,k),w+=3),(e>0||S!==r-1)&&(h.push(C,N,k),w+=3)}c.addGroup(g,w,0),g+=w}function _(x){let E=p,w=new vt,A=new F,M=0,S=x===!0?t:e,P=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let V=N/s*l+o,L=Math.cos(V),D=Math.sin(V);A.x=S*D,A.y=m*P,A.z=S*L,f.push(A.x,A.y,A.z),u.push(0,P,0),w.x=L*.5+.5,w.y=D*.5*P+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let k=E+N,V=C+N;x===!0?h.push(V,V+1,k):h.push(V+1,V,k),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ni=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new F,x=new F,E=new F;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],x),d(e[w+2],E),l(_,x,E,y)}function l(y,_,x,E){let w=E+1,A=[];for(let M=0;M<=w;M++){A[M]=[];let S=y.clone().lerp(x,M/w),P=_.clone().lerp(x,M/w),C=w-M;for(let N=0;N<=C;N++)N===0&&M===w?A[M][N]=S:A[M][N]=S.clone().lerp(P,N/C)}for(let M=0;M<w;M++)for(let S=0;S<2*(w-M)-1;S++){let P=Math.floor(S/2);S%2===0?(u(A[M][P+1]),u(A[M+1][P]),u(A[M][P])):(u(A[M][P+1]),u(A[M+1][P+1]),u(A[M+1][P]))}}function c(y){let _=new F;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let y=new F;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let x=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(x,1-E)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],x=a[y+2],E=a[y+4],w=Math.max(_,x,E),A=Math.min(_,x,E);w>.9&&A<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){let x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){let y=new F,_=new F,x=new F,E=new F,w=new vt,A=new vt,M=new vt;for(let S=0,P=0;S<r.length;S+=9,P+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[P+0],a[P+1]),A.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),E.copy(y).add(_).add(x).divideScalar(3);let C=m(E);v(w,P+0,y,C),v(A,P+2,_,C),v(M,P+4,x,C)}}function v(y,_,x,E){E<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ra=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Qt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},dr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lo=class extends dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var oo=new F,Rc=new ph,Ic=new ph,Pc=new ph,Xn=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Ic.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Pc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ic.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Pc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Rc.calc(l),Ic.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zp(i,t){let e=1-i;return e*e*t}function kp(i,t){return 2*(1-i)*i*t}function Hp(i,t){return i*i*t}function Vr(i,t,e,n){return zp(i,t)+kp(i,e)+Hp(i,n)}function Vp(i,t){let e=1-i;return e*e*e*t}function Gp(i,t){let e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return Vp(i,t)+Gp(i,e)+Wp(i,n)+Xp(i,s)}var aa=class extends Un{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Un{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y),Gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Un{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Un{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,s.x,r.x,a.x),Vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Un{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,s.x,r.x,a.x),Vr(t,s.y,r.y,a.y),Vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ou(o,l.x,c.x,h.x,f.x),Ou(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Xn,CubicBezierCurve:aa,CubicBezierCurve3:Fo,EllipseCurve:dr,LineCurve:oa,LineCurve3:Uo,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Oo=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new No[s.type]().fromJSON(s))}return this}},ua=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oa(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new aa(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new dr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nn=class extends ua{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ua().fromJSON(s))}return this}};function qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Kp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return fa(r,a,e,o,l,c,0),a}function Pf(i,t,e,n,s){let r;if(s===lm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&pr(r,r.next)&&(pa(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||ke(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&nm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zp(i,n,s,r):Yp(i)){t.push(l.i,i.i,c.i),pa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$p(Ss(i),t),fa(i,t,e,n,s,r,2)):a===2&&Jp(i,t,e,n,s,r):fa(Ss(i),t,e,n,s,r,1);break}}}function Yp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&zr(s,o,r,l,a,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=Hc(d,p,t,e,n),y=Hc(v,m,t,e,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=g&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&zr(o,h,l,f,c,u,_.x,_.y)&&ke(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&zr(o,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&zr(o,h,l,f,c,u,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&zr(o,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&Lf(n,e,e.next,s)&&da(n,s)&&da(s,n)&&(t.push(n.i,e.i,s.i),pa(e),pa(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function Jp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rm(a,o)){let l=Ff(a,o);a=Ss(a,a.next),l=Ss(l,l.next),fa(a,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sm(c))}s.sort(jp);for(let r=0;r<s.length;r++)e=Qp(s[r],e);return e}function jp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qp(i,t){let e=tm(i,t);if(!e)return t;let n=Ff(e,i);return Ss(n,n.next),Ss(e,e.next)}function tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);da(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&em(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function em(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function nm(i,t,e,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Df(i,t,e,n,s,r,a,o)}function rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!am(i,t)&&(da(i,t)&&da(t,i)&&om(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||pr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=co(ke(i,t,e)),r=co(ke(i,t,n)),a=co(ke(e,n,i)),o=co(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function am(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function da(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function om(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ff(i,t){let e=Vc(i.i,i.x,i.y),n=Vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bu(i,t,e,n){let s=Vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gc=class{static triangulate(t,e,n=2){return qp(t,e,n)}},vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zu(t),ku(n,t);let a=t.length;e.forEach(zu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ku(n,e[l]);let o=Gc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ii=class i extends De{constructor(t=new Nn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:cm,_,x=!1,E,w,A,M;if(g){_=g.getSpacedPoints(h),x=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,tt),w=new F,A=new F,M=new F}u||(m=0,d=0,p=0,v=0);let S=o.extractPoints(c),P=S.shape,C=S.holes;if(!vs.isClockWise(P)){P=P.reverse();for(let tt=0,rt=C.length;tt<rt;tt++){let lt=C[tt];vs.isClockWise(lt)&&(C[tt]=lt.reverse())}}function k(tt){let lt=10000000000000001e-36,bt=tt[0];for(let I=1;I<=tt.length;I++){let Vt=I%tt.length,wt=tt[Vt],$t=wt.x-bt.x,Mt=wt.y-bt.y,R=$t*$t+Mt*Mt,b=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(bt.x),Math.abs(bt.y)),z=lt*b*b;if(R<=z){tt.splice(Vt,1),I--;continue}bt=wt}}k(P),C.forEach(k);let V=C.length,L=P;for(let tt=0;tt<V;tt++){let rt=C[tt];P=P.concat(rt)}function D(tt,rt,lt){return rt||ee("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,lt)}let U=P.length;function O(tt,rt,lt){let bt,I,Vt,wt=tt.x-rt.x,$t=tt.y-rt.y,Mt=lt.x-tt.x,R=lt.y-tt.y,b=wt*wt+$t*$t,z=wt*R-$t*Mt;if(Math.abs(z)>Number.EPSILON){let W=Math.sqrt(b),at=Math.sqrt(Mt*Mt+R*R),j=rt.x-$t/W,Ct=rt.y+wt/W,xt=lt.x-R/at,Wt=lt.y+Mt/at,Jt=((xt-j)*R-(Wt-Ct)*Mt)/(wt*R-$t*Mt);bt=j+wt*Jt-tt.x,I=Ct+$t*Jt-tt.y;let ft=bt*bt+I*I;if(ft<=2)return new vt(bt,I);Vt=Math.sqrt(ft/2)}else{let W=!1;wt>Number.EPSILON?Mt>Number.EPSILON&&(W=!0):wt<-Number.EPSILON?Mt<-Number.EPSILON&&(W=!0):Math.sign($t)===Math.sign(R)&&(W=!0),W?(bt=-$t,I=wt,Vt=Math.sqrt(b)):(bt=wt,I=$t,Vt=Math.sqrt(b/2))}return new vt(bt/Vt,I/Vt)}let G=[];for(let tt=0,rt=L.length,lt=rt-1,bt=tt+1;tt<rt;tt++,lt++,bt++)lt===rt&&(lt=0),bt===rt&&(bt=0),G[tt]=O(L[tt],L[lt],L[bt]);let Z=[],it,Q=G.concat();for(let tt=0,rt=V;tt<rt;tt++){let lt=C[tt];it=[];for(let bt=0,I=lt.length,Vt=I-1,wt=bt+1;bt<I;bt++,Vt++,wt++)Vt===I&&(Vt=0),wt===I&&(wt=0),it[bt]=O(lt[bt],lt[Vt],lt[wt]);Z.push(it),Q=Q.concat(it)}let mt;if(m===0)mt=vs.triangulateShape(L,C);else{let tt=[],rt=[];for(let lt=0;lt<m;lt++){let bt=lt/m,I=d*Math.cos(bt*Math.PI/2),Vt=p*Math.sin(bt*Math.PI/2)+v;for(let wt=0,$t=L.length;wt<$t;wt++){let Mt=D(L[wt],G[wt],Vt);yt(Mt.x,Mt.y,-I),bt===0&&tt.push(Mt)}for(let wt=0,$t=V;wt<$t;wt++){let Mt=C[wt];it=Z[wt];let R=[];for(let b=0,z=Mt.length;b<z;b++){let W=D(Mt[b],it[b],Vt);yt(W.x,W.y,-I),bt===0&&R.push(W)}bt===0&&rt.push(R)}}mt=vs.triangulateShape(tt,rt)}let Ht=mt.length,At=p+v;for(let tt=0;tt<U;tt++){let rt=u?D(P[tt],Q[tt],At):P[tt];x?(A.copy(E.normals[0]).multiplyScalar(rt.x),w.copy(E.binormals[0]).multiplyScalar(rt.y),M.copy(_[0]).add(A).add(w),yt(M.x,M.y,M.z)):yt(rt.x,rt.y,0)}for(let tt=1;tt<=h;tt++)for(let rt=0;rt<U;rt++){let lt=u?D(P[rt],Q[rt],At):P[rt];x?(A.copy(E.normals[tt]).multiplyScalar(lt.x),w.copy(E.binormals[tt]).multiplyScalar(lt.y),M.copy(_[tt]).add(A).add(w),yt(M.x,M.y,M.z)):yt(lt.x,lt.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let rt=tt/m,lt=d*Math.cos(rt*Math.PI/2),bt=p*Math.sin(rt*Math.PI/2)+v;for(let I=0,Vt=L.length;I<Vt;I++){let wt=D(L[I],G[I],bt);yt(wt.x,wt.y,f+lt)}for(let I=0,Vt=C.length;I<Vt;I++){let wt=C[I];it=Z[I];for(let $t=0,Mt=wt.length;$t<Mt;$t++){let R=D(wt[$t],it[$t],bt);x?yt(R.x,R.y+_[h-1].y,_[h-1].x+lt):yt(R.x,R.y,f+lt)}}}q(),$();function q(){let tt=s.length/3;if(u){let rt=0,lt=U*rt;for(let bt=0;bt<Ht;bt++){let I=mt[bt];St(I[2]+lt,I[1]+lt,I[0]+lt)}rt=h+m*2,lt=U*rt;for(let bt=0;bt<Ht;bt++){let I=mt[bt];St(I[0]+lt,I[1]+lt,I[2]+lt)}}else{for(let rt=0;rt<Ht;rt++){let lt=mt[rt];St(lt[2],lt[1],lt[0])}for(let rt=0;rt<Ht;rt++){let lt=mt[rt];St(lt[0]+U*h,lt[1]+U*h,lt[2]+U*h)}}n.addGroup(tt,s.length/3-tt,0)}function $(){let tt=s.length/3,rt=0;nt(L,rt),rt+=L.length;for(let lt=0,bt=C.length;lt<bt;lt++){let I=C[lt];nt(I,rt),rt+=I.length}n.addGroup(tt,s.length/3-tt,1)}function nt(tt,rt){let lt=tt.length;for(;--lt>=0;){let bt=lt,I=lt-1;I<0&&(I=tt.length-1);for(let Vt=0,wt=h+m*2;Vt<wt;Vt++){let $t=U*Vt,Mt=U*(Vt+1),R=rt+bt+$t,b=rt+I+$t,z=rt+I+Mt,W=rt+bt+Mt;Rt(R,b,z,W)}}}function yt(tt,rt,lt){l.push(tt),l.push(rt),l.push(lt)}function St(tt,rt,lt){Ut(tt),Ut(rt),Ut(lt);let bt=s.length/3,I=y.generateTopUV(n,s,bt-3,bt-2,bt-1);Nt(I[0]),Nt(I[1]),Nt(I[2])}function Rt(tt,rt,lt,bt){Ut(tt),Ut(rt),Ut(bt),Ut(rt),Ut(lt),Ut(bt);let I=s.length/3,Vt=y.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);Nt(Vt[0]),Nt(Vt[1]),Nt(Vt[3]),Nt(Vt[1]),Nt(Vt[2]),Nt(Vt[3])}function Ut(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Nt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new No[s.type]().fromJSON(s)),new i(n,t.options)}},cm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(u,1-p),new vt(v,1-g)]:[new vt(o,1-l),new vt(h,1-f),new vt(d,1-p),new vt(m,1-g)]}};function hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends De{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new F,u=new vt,d=new F,p=new F,v=new F,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*s,x=Math.sin(_),E=Math.cos(_);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*x,f.y=t[w].y,f.z=t[w].x*E,a.push(f.x,f.y,f.z),u.x=y/e,u.y=w/(t.length-1),o.push(u.x,u.y);let A=l[3*w+0]*x,M=l[3*w+1],S=l[3*w+0]*E;c.push(A,M,S)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let x=_+y*t.length,E=x,w=x+t.length,A=x+t.length+1,M=x+1;r.push(E,w,M),r.push(A,M,w)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ke=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let _=0;_<c;_++){let x=_*f-r;p.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,x=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;d.push(_,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ue=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let w=E/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(w+x,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=h[g][y+1],x=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||a>0)&&d.push(_,x,w),(g!==n-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xe=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,p=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,_=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,y,x),l.push(y,_,x)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var si=class i extends De{constructor(t=new ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new vt,h=new F,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),g()}function m(_){h=t.getPointAt(_/e,h);let x=a.normals[_],E=a.binormals[_];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,M=Math.sin(A),S=-Math.cos(A);l.x=S*x.x+M*E.x,l.y=S*x.y+M*E.y,l.z=S*x.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),w=(s+1)*_+(x-1),A=(s+1)*_+x,M=(s+1)*(_-1)+x;p.push(E,w,M),p.push(w,A,M)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new No[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ma=class extends Mi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Tt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Uf={clone:As,merge:gn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bo=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gr=class extends ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zo=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-n;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*n-e;break;case Oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*v+.5*p,x=d*m-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+_*a[l+E]+x*a[f+E];return r}},Vo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Go=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(n-e)/(s-e),m=1-v;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*v;return r}let d=o*2,p=t-1;for(let v=0;v!==o;++v){let m=a[c+v],g=a[l+v],y=p*d+v*2,_=u[y],x=u[y+1],E=t*d+v*2,w=f[E],A=f[E+1],M=(n-e)/(s-e),S,P,C,N,k;for(let V=0;V<8;V++){S=M*M,P=S*M,C=1-M,N=C*C,k=N*C;let D=k*e+3*N*M*_+3*C*S*w+P*s-n;if(Math.abs(D)<1e-10)break;let U=3*N*(_-e)+6*C*M*(w-_)+3*S*(s-w);if(Math.abs(U)<1e-10)break;M=M-D/U,M=Math.max(0,Math.min(1,M))}r[v]=k*m+3*N*M*x+3*C*S*A+P*g}return r}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ep(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=To;var is=class extends On{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Wr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends On{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Hu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $o=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new $o,xr=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,Jo=class extends xr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=js.get(a);f===void 0&&(f=[],js.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=sr("img");function l(){h(),e&&e(this);let f=js.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}js.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),mo.remove(`image:${t}`);let u=js.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}js.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var xa=class extends xr{constructor(t){super(t)}load(t,e,n,s){let r=new mn,a=new Jo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_r=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oi=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new Qt,Vu=new F,Gu=new F,Ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===ir||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new F,fo=new ze,xi=new F,_a=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(uo,fo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new F,Wu=new vt,Xu=new vt,We=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wc=class extends Ko{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},va=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vr=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xc=class extends Ko{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sn=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,tr=1,jo=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new We(Qs,tr,t,e);r.layers=this.layers,this.add(r);let a=new We(Qs,tr,t,e);a.layers=this.layers,this.add(a);let o=new We(Qs,tr,t,e);o.layers=this.layers,this.add(o);let l=new We(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new We(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gh="\\[\\]\\.:\\/",pm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",mm="[^"+gh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",xh),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),ym=new RegExp("^"+gm+xm+_m+vm+"$"),Mm=["material","materials","bones","map"],qc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=qc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);function _h(i,t,e,n){let s=bm(n);switch(e){case lh:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case xl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case vl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Nl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case wn:case sh:return{byteLength:1,components:1};case Mr:case rh:case Si:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case ai:case il:case Bn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function rd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Im,aomap_fragment:Pm,aomap_pars_fragment:Dm,batching_pars_vertex:Lm,batching_vertex:Fm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Gm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:x0,envmap_vertex:o0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:E0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:D0,map_particle_fragment:L0,map_particle_pars_fragment:F0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:og,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:wg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Cg,cube_frag:Rg,depth_vert:Ig,depth_frag:Pg,distance_vert:Dg,distance_frag:Lg,equirect_vert:Fg,equirect_frag:Ug,linedashed_vert:Ng,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Gg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Jg,meshtoon_frag:Kg,points_vert:jg,points_frag:Qg,shadow_vert:tx,shadow_frag:ex,sprite_vert:nx,sprite_frag:ix},It={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ei={basic:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Tt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:gn([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:gn([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:gn([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:gn([It.common,It.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:gn([It.lights,It.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ei.physical={uniforms:gn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Wl={r:0,b:0,g:0},Cs=new Ue,sx=new Qt;function rx(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let x=y.backgroundBlurriness>0;_=t.get(_,x)}return _}function p(y){let _=!1,x=d(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,_){let x=d(_);x&&(x.isCubeTexture||x.mapping===Ma)?(c===void 0&&(c=new ve(new Ne(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:As(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Cs.copy(_.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Cs)),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new Ke(2,2),new on({name:"BackgroundMaterial",uniforms:As(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Wl,mh(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:v,dispose:g}}function ax(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,N,k,V,L){let D=!1,U=f(C,V,k,N);r!==U&&(r=U,c(r.object)),D=d(C,V,k,L),D&&p(C,V,k,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(C,N,k,V),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,N,k,V){let L=V.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let U=C.isInstancedMesh===!0?C.id:0,O=D[U];O===void 0&&(O={},D[U]=O);let G=O[k.id];G===void 0&&(G={},O[k.id]=G);let Z=G[L];return Z===void 0&&(Z=u(l()),G[L]=Z),Z}function u(C){let N=[],k=[],V=[];for(let L=0;L<e;L++)N[L]=0,k[L]=0,V[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:V,object:C,attributes:{},index:null}}function d(C,N,k,V){let L=r.attributes,D=N.attributes,U=0,O=k.getAttributes();for(let G in O)if(O[G].location>=0){let it=L[G],Q=D[G];if(Q===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==V}function p(C,N,k,V){let L={},D=N.attributes,U=0,O=k.getAttributes();for(let G in O)if(O[G].location>=0){let it=D[G];it===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),L[G]=Q,U++}r.attributes=L,r.attributesNum=U,r.index=V}function v(){let C=r.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let k=r.newAttributes,V=r.enabledAttributes,L=r.attributeDivisors;k[C]=1,V[C]===0&&(i.enableVertexAttribArray(C),V[C]=1),L[C]!==N&&(i.vertexAttribDivisor(C,N),L[C]=N)}function y(){let C=r.newAttributes,N=r.enabledAttributes;for(let k=0,V=N.length;k<V;k++)N[k]!==C[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function _(C,N,k,V,L,D,U){U===!0?i.vertexAttribIPointer(C,N,k,L,D):i.vertexAttribPointer(C,N,k,V,L,D)}function x(C,N,k,V){v();let L=V.attributes,D=k.getAttributes(),U=N.defaultAttributeValues;for(let O in D){let G=D[O];if(G.location>=0){let Z=L[O];if(Z===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let it=Z.normalized,Q=Z.itemSize,mt=t.get(Z);if(mt===void 0)continue;let Ht=mt.buffer,At=mt.type,q=mt.bytesPerElement,$=At===i.INT||At===i.UNSIGNED_INT||Z.gpuType===il;if(Z.isInterleavedBufferAttribute){let nt=Z.data,yt=nt.stride,St=Z.offset;if(nt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)g(G.location+Rt,nt.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)m(G.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Rt=0;Rt<G.locationSize;Rt++)_(G.location+Rt,Q/G.locationSize,At,it,yt*q,(St+Q/G.locationSize*Rt)*q,$)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt,Z.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let nt=0;nt<G.locationSize;nt++)_(G.location+nt,Q/G.locationSize,At,it,Q*q,Q/G.locationSize*nt*q,$)}}else if(U!==void 0){let it=U[O];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}y()}function E(){S();for(let C in n){let N=n[C];for(let k in N){let V=N[k];for(let L in V){let D=V[L];for(let U in D)h(D[U].object),delete D[U];delete V[L]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let k in N){let V=N[k];for(let L in V){let D=V[L];for(let U in D)h(D[U].object),delete D[U];delete V[L]}}delete n[C.id]}function A(C){for(let N in n){let k=n[N];for(let V in k){let L=k[V];if(L[C.id]===void 0)continue;let D=L[C.id];for(let U in D)h(D[U].object),delete D[U];delete L[C.id]}}}function M(C){for(let N in n){let k=n[N],V=C.isInstancedMesh===!0?C.id:0,L=k[V];if(L!==void 0){for(let D in L){let U=L[D];for(let O in U)h(U[O].object),delete U[O];delete L[D]}delete k[V],Object.keys(k).length===0&&delete n[N]}}}function S(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ox(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let M=A===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!M)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:w}}function cx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _i,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,x=g.clippingState||null;l.value=x,x=h(p,u,_,d);for(let E=0;E!==_;++E)x[E]=e[E];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,x=d;_!==v;++_,x+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var cs=4,Of=[.125,.215,.35,.446,.526,.582],Is=20,hx=256,Aa=new vr,Bf=new Tt,vh=null,yh=0,Mh=0,bh=!1,ux=new F,Er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ux}=r;vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,yh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Si,format:zn,colorSpace:bs,depthBuffer:!1},s=zf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=fx(r)),this._blurMaterial=px(r,t,e),this._ggxMaterial=dx(r,t,e)}return s}_compileMaterial(t){let e=new ve(new De,t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Bf),f.toneMapping=ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ve(new Ne,new Fn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,g=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,g=!0):(m.color.copy(Bf),g=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;Sr(s,x*E,_>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Aa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[n],m=3*v*(n>p-cs?n-p+cs:0),g=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,Sr(r,m,g,3*v,2*v),s.setRenderTarget(r),s.render(o,Aa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Sr(t,m,g,3*v,2*v),s.setRenderTarget(t),s.render(o,Aa)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ee("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):Is;m>Is&&jt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let g=[],y=0;for(let A=0;A<Is;++A){let M=A/v,S=Math.exp(-M*M/2);g.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let x=this._sizeLods[s],E=3*x*(s>_-cs?s-_+cs:0),w=4*(this._cubeSize-x);Sr(e,E,w,3*x,2*x),l.setRenderTarget(e),l.render(f,Aa)}};function fx(i){let t=[],e=[],n=[],s=i,r=i-cs+1+Of.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-cs?l=Of[a-i+cs-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,m=2,g=1,y=new Float32Array(v*p*d),_=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,M=w>2?0:-1,S=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];y.set(S,v*p*w),_.set(u,m*p*w);let P=[w,w,w,w,w,w];x.set(P,g*p*w)}let E=new De;E.setAttribute("position",new Ae(y,v)),E.setAttribute("uv",new Ae(_,m)),E.setAttribute("faceIndex",new Ae(x,g)),n.push(new ve(E,null)),s>cs&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function zf(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dx(i,t,e){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function px(i,t,e){let n=new Float32Array(Is),s=new F(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function kf(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hf(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}var ql=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:bi});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=Je),new jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===tl||d===el)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ql(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,p=d===tl||d===el,v=d===rs||d===Es;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Er(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Er(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===tl?u.mapping=rs:d===el&&(u.mapping=Es),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){let E=y[_+0],w=y[_+1],A=y[_+2];u.push(E,w,w,A,A,E)}}else{let y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let E=_+0,w=_+1,A=_+2;u.push(E,w,w,A,A,E)}}let m=new(p.count>=65535?Kr:Jr)(u,1);m.version=v;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function _x(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function f(u,d,p,v){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*v[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*f),A=new Yr(w,x,E,f);A.type=Bn,A.needsUpdate=!0;let M=_*4;for(let P=0;P<f;P++){let C=m[P],N=g[P],k=y[P],V=x*E*4*P;for(let L=0;L<C.count;L++){let D=L*M;d===!0&&(s.fromBufferAttribute(C,L),w[V+D+0]=s.x,w[V+D+1]=s.y,w[V+D+2]=s.z,w[V+D+3]=0),p===!0&&(s.fromBufferAttribute(N,L),w[V+D+4]=s.x,w[V+D+5]=s.y,w[V+D+6]=s.z,w[V+D+7]=0),v===!0&&(s.fromBufferAttribute(k,L),w[V+D+8]=s.x,w[V+D+9]=s.y,w[V+D+10]=s.z,w[V+D+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new vt(x,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Mx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bx={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function Sx(i,t,e,n,s){let r=new Dn(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Dn(t,e,{type:Si,depthBuffer:!1,stencilBuffer:!1}),o=new De;o.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ae([0,2,0,0,2,0],2));let l=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ve(o,l),h=new vr(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,m=[],g=!1;this.setSize=function(y,_){r.setSize(y,_),a.setSize(y,_);for(let x=0;x<m.length;x++){let E=m[x];E.setSize&&E.setSize(y,_)}},this.setEffects=function(y){m=y,g=m.length>0&&m[0].isRenderPass===!0;let _=r.width,x=r.height;for(let E=0;E<m.length;E++){let w=m[E];w.setSize&&w.setSize(_,x)}},this.begin=function(y,_){if(d||y.toneMapping===ri&&m.length===0)return!1;if(v=_,_!==null){let x=_.width,E=_.height;(r.width!==x||r.height!==E)&&this.setSize(x,E)}return g===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=ri,!0},this.hasRenderPass=function(){return g},this.end=function(y,_){y.toneMapping=p,d=!0;let x=r,E=a;for(let w=0;w<m.length;w++){let A=m[w];if(A.enabled!==!1&&(A.render(y,E,x,_),A.needsSwap!==!1)){let M=x;x=E,E=M}}if(f!==y.outputColorSpace||u!==y.toneMapping){f=y.outputColorSpace,u=y.toneMapping,l.defines={},xe.getTransfer(f)===Ee&&(l.defines.SRGB_TRANSFER="");let w=bx[u];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(v),y.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var ad=new mn,Eh=new es(1,1),od=new Yr,ld=new Ro,cd=new na,Vf=[],Gf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function Cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),tn(e,n)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),tn(e,n)}}function Ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),tn(e,n)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?Gl:Vl,r=Eh):r=ad,e.setTexture2D(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ld,s)}function Hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cd,s)}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||od,s)}function Gx(i){switch(i){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Dx;case 35668:case 35672:return Lx;case 35669:case 35673:return Fx;case 5125:return Ux;case 36294:return Nx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Wx(i,t){i.uniform1fv(this.addr,t)}function Xx(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function qx(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Yx(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Zx(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $x(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jx(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kx(i,t){i.uniform1iv(this.addr,t)}function jx(i,t){i.uniform2iv(this.addr,t)}function Qx(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eh:a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ld,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cd,r[a])}function l_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||od,r[a])}function c_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(e,c===void 0?new Th(o,i,t):new Ah(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ch(o),Yf(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,f_=0;function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $f=new le;function p_(i){xe._getMatrix($f,xe.workingColorSpace,i);let t=`mat3( ${$f.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(t),o)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var g_={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[ws]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function x_(i,t){let e=g_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new F;function __(){xe.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function Kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(b_,w_)}var S_=new Map;function w_(i,t){let e=fe[t];if(e===void 0){let n=S_.get(t);if(n!==void 0)e=fe[n],jt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(E_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var A_={[Bi]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function C_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[rs]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[Ma]:"ENVMAP_TYPE_CUBE_UV"};function I_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":R_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var P_={[Es]:"ENVMAP_MODE_REFRACTION"};function D_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L_[i.combine]||"ENVMAP_BLENDING_NONE"}function U_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function N_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C_(e),c=I_(e),h=D_(e),f=F_(e),u=U_(e),d=v_(e),p=y_(r),v=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ra).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?fe.tonemapping_pars_fragment:"",e.toneMapping!==ri?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Rh(a),a=Kf(a,e),a=jf(a,e),o=Rh(o),o=Kf(o,e),o=jf(o,e),a=Qf(a),o=Qf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+m+a,x=y+g+o,E=Zf(s,s.VERTEX_SHADER,_),w=Zf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(w)||"",L=N.trim(),D=k.trim(),U=V.trim(),O=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,w);else{let Z=Jf(s,E,"vertex"),it=Jf(s,w,"fragment");ee("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Z+`
`+it)}else L!==""?jt("WebGLProgram: Program Info Log:",L):(D===""||U==="")&&(G=!1);G&&(C.diagnostics={runnable:O,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(E),s.deleteShader(w),M=new wr(s,v),S=M_(s,v)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,u_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var O_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(i,t,e,n,s,r){let a=new Zr,o=new Ih,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,S,P,C,N){let k=C.fog,V=N.geometry,L=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=t.get(M.envMap||L,D),O=U&&U.mapping===Ma?U.image.height:null,G=d[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&jt("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=Z!==void 0?Z.length:0,Q=0;V.morphAttributes.position!==void 0&&(Q=1),V.morphAttributes.normal!==void 0&&(Q=2),V.morphAttributes.color!==void 0&&(Q=3);let mt,Ht,At,q;if(G){let _e=Ei[G];mt=_e.vertexShader,Ht=_e.fragmentShader}else mt=M.vertexShader,Ht=M.fragmentShader,o.update(M),At=o.getVertexShaderID(M),q=o.getFragmentShaderID(M);let $=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),yt=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,Rt=!!M.map,Ut=!!M.matcap,Nt=!!U,tt=!!M.aoMap,rt=!!M.lightMap,lt=!!M.bumpMap,bt=!!M.normalMap,I=!!M.displacementMap,Vt=!!M.emissiveMap,wt=!!M.metalnessMap,$t=!!M.roughnessMap,Mt=M.anisotropy>0,R=M.clearcoat>0,b=M.dispersion>0,z=M.iridescence>0,W=M.sheen>0,at=M.transmission>0,j=Mt&&!!M.anisotropyMap,Ct=R&&!!M.clearcoatMap,xt=R&&!!M.clearcoatNormalMap,Wt=R&&!!M.clearcoatRoughnessMap,Jt=z&&!!M.iridescenceMap,ft=z&&!!M.iridescenceThicknessMap,pt=W&&!!M.sheenColorMap,Ot=W&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,Lt=!!M.specularColorMap,se=!!M.specularIntensityMap,B=at&&!!M.transmissionMap,_t=at&&!!M.thicknessMap,gt=!!M.gradientMap,Ft=!!M.alphaMap,dt=M.alphaTest>0,et=!!M.alphaHash,kt=!!M.extensions,ne=ri;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Te={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:Ht,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:yt,instancingColor:yt&&N.instanceColor!==null,instancingMorph:yt&&N.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bs,alphaToCoverage:!!M.alphaToCoverage,map:Rt,matcap:Ut,envMap:Nt,envMapMode:Nt&&U.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:rt,bumpMap:lt,normalMap:bt,displacementMap:I,emissiveMap:Vt,normalMapObjectSpace:bt&&M.normalMapType===vf,normalMapTangentSpace:bt&&M.normalMapType===hh,metalnessMap:wt,roughnessMap:$t,anisotropy:Mt,anisotropyMap:j,clearcoat:R,clearcoatMap:Ct,clearcoatNormalMap:xt,clearcoatRoughnessMap:Wt,dispersion:b,iridescence:z,iridescenceMap:Jt,iridescenceThicknessMap:ft,sheen:W,sheenColorMap:pt,sheenRoughnessMap:Ot,specularMap:Bt,specularColorMap:Lt,specularIntensityMap:se,transmission:at,transmissionMap:B,thicknessMap:_t,gradientMap:gt,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:Ft,alphaTest:dt,alphaHash:et,combine:M.combine,mapUv:Rt&&p(M.map.channel),aoMapUv:tt&&p(M.aoMap.channel),lightMapUv:rt&&p(M.lightMap.channel),bumpMapUv:lt&&p(M.bumpMap.channel),normalMapUv:bt&&p(M.normalMap.channel),displacementMapUv:I&&p(M.displacementMap.channel),emissiveMapUv:Vt&&p(M.emissiveMap.channel),metalnessMapUv:wt&&p(M.metalnessMap.channel),roughnessMapUv:$t&&p(M.roughnessMap.channel),anisotropyMapUv:j&&p(M.anisotropyMap.channel),clearcoatMapUv:Ct&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:xt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(M.sheenRoughnessMap.channel),specularMapUv:Bt&&p(M.specularMap.channel),specularColorMapUv:Lt&&p(M.specularColorMap.channel),specularIntensityMapUv:se&&p(M.specularIntensityMap.channel),transmissionMapUv:B&&p(M.transmissionMap.channel),thicknessMapUv:_t&&p(M.thicknessMap.channel),alphaMapUv:Ft&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||Mt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Rt||Ft),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Rt&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:Vt&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===me,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function g(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=d[M.type],P;if(S){let C=Ei[S];P=Uf.clone(C.uniforms)}else P=M.uniforms;return P}function x(M,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new N_(i,S,M,s),c.push(P),h.set(S,P)),P}function E(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:x,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:A}}function z_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,v,m,g){let y=o(u,d,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,d,p,v,m,g){let y=o(u,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(d||ed),s.length>1&&s.sort(d||ed)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function H_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nd,i.set(n,[a])):s>=r.length?(a=new nd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function V_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Tt};break;case"SpotLight":e={position:new F,direction:new F,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W_=0;function X_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q_(i){let t=new V_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Qt,a=new Qt;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,y=0,_=0,x=0,E=0,w=0,A=0;c.sort(X_);for(let S=0,P=c.length;S<P;S++){let C=c[S],N=C.color,k=C.intensity,V=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ts?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*k,f+=N.g*k,u+=N.b*k;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],k);A++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=D,d++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(N).multiplyScalar(k),D.distance=V,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;let U=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,U.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=U.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=L,x++}v++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(N).multiplyScalar(k),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let U=C.shadow,O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=D,p++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(k),D.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[g]=D,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==v||M.rectAreaLength!==m||M.hemiLength!==g||M.numDirectionalShadows!==y||M.numPointShadows!==_||M.numSpotShadows!==x||M.numSpotMaps!==E||M.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,M.directionalLength=d,M.pointLength=p,M.spotLength=v,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=y,M.numPointShadows=_,M.numSpotShadows=x,M.numSpotMaps=E,M.numLightProbes=A,n.version=W_++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let _=c[g];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function id(i){let t=new q_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Y_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new id(i),t.set(s,[o])):r>=a.length?(o=new id(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,J_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],K_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sd=new Qt,Ca=new F,wh=new F;function j_(i,t,e){let n=new fr,s=new vt,r=new vt,a=new Pe,o=new zo,l=new ko,c={},h=e.maxTextureSize,f={[Qn]:je,[je]:Qn,[me]:me},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Z_,fragmentShader:$_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ve(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let g=this.type;this.render=function(w,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Zu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Bi);let S=i.getRenderTarget(),P=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&A.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(L=>L.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,L=w.length;V<L;V++){let D=w[V],U=D.shadow;if(U===void 0){jt("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===yr){if(D.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Dn(s.x,s.y,{format:Ts,type:Si,minFilter:Je,magFilter:Je,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new es(s.x,s.y,Bn),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=yi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn}else D.isPointLight?(U.map=new ql(s.x),U.map.depthTexture=new Po(s.x,ai)):(U.map=new Dn(s.x,s.y),U.map.depthTexture=new es(s.x,s.y,ai)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=yi,this.type===Bi?(U.map.depthTexture.compareFunction=G?Gl:Vl,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn);U.camera.updateProjectionMatrix()}let Z=U.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<Z;it++){if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,it),i.clear();else{it===0&&(i.setRenderTarget(U.map),i.clear());let Q=U.getViewport(it);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(a)}if(D.isPointLight){let Q=U.camera,mt=U.matrix,Ht=D.distance||Q.far;Ht!==Q.far&&(Q.far=Ht,Q.updateProjectionMatrix()),Ca.setFromMatrixPosition(D.matrixWorld),Q.position.copy(Ca),wh.copy(Q.position),wh.add(J_[it]),Q.up.copy(K_[it]),Q.lookAt(wh),Q.updateMatrixWorld(),mt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),sd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(sd,Q.coordinateSystem,Q.reversedDepth)}else U.updateMatrices(D);n=U.getFrustum(),x(A,M,U.camera,D,this.type)}U.isPointLightShadow!==!0&&this.type===yr&&y(U,M),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(S,P,C)};function y(w,A){let M=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Dn(s.x,s.y,{format:Ts,type:Si})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,M,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,M,d,v,null)}function _(w,A,M,S){let P=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)P=C;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=P.uuid,k=A.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let L=V[k];L===void 0&&(L=P.clone(),V[k]=L,A.addEventListener("dispose",E)),P=L}if(P.visible=A.visible,P.wireframe=A.wireframe,S===yr?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:f[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=M}return P}function x(w,A,M,S,P){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===yr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let k=t.update(w),V=w.material;if(Array.isArray(V)){let L=k.groups;for(let D=0,U=L.length;D<U;D++){let O=L[D],G=V[O.materialIndex];if(G&&G.visible){let Z=_(w,G,S,P);w.onBeforeShadow(i,w,A,M,k,Z,O),i.renderBufferDirect(M,null,k,Z,w,O),w.onAfterShadow(i,w,A,M,k,Z,O)}}}else if(V.visible){let L=_(w,V,S,P);w.onBeforeShadow(i,w,A,M,k,L,null),i.renderBufferDirect(M,null,k,L,w,null),w.onAfterShadow(i,w,A,M,k,L,null)}}let N=w.children;for(let k=0,V=N.length;k<V;k++)x(N[k],A,M,S,P)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let S=c[M],P=w.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function Q_(i,t){function e(){let B=!1,_t=new Pe,gt=null,Ft=new Pe(0,0,0,0);return{setMask:function(dt){gt!==dt&&!B&&(i.colorMask(dt,dt,dt,dt),gt=dt)},setLocked:function(dt){B=dt},setClear:function(dt,et,kt,ne,Te){Te===!0&&(dt*=ne,et*=ne,kt*=ne),_t.set(dt,et,kt,ne),Ft.equals(_t)===!1&&(i.clearColor(dt,et,kt,ne),Ft.copy(_t))},reset:function(){B=!1,gt=null,Ft.set(-1,0,0,0)}}}function n(){let B=!1,_t=!1,gt=null,Ft=null,dt=null;return{setReversed:function(et){if(_t!==et){let kt=t.get("EXT_clip_control");et?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),_t=et;let ne=dt;dt=null,this.setClear(ne)}},getReversed:function(){return _t},setTest:function(et){et?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(et){gt!==et&&!B&&(i.depthMask(et),gt=et)},setFunc:function(et){if(_t&&(et=Rf[et]),Ft!==et){switch(et){case _o:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=et}},setLocked:function(et){B=et},setClear:function(et){dt!==et&&(dt=et,_t&&(et=1-et),i.clearDepth(et))},reset:function(){B=!1,gt=null,Ft=null,dt=null,_t=!1}}}function s(){let B=!1,_t=null,gt=null,Ft=null,dt=null,et=null,kt=null,ne=null,Te=null;return{setTest:function(_e){B||(_e?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!B&&(i.stencilMask(_e),_t=_e)},setFunc:function(_e,Yn,An){(gt!==_e||Ft!==Yn||dt!==An)&&(i.stencilFunc(_e,Yn,An),gt=_e,Ft=Yn,dt=An)},setOp:function(_e,Yn,An){(et!==_e||kt!==Yn||ne!==An)&&(i.stencilOp(_e,Yn,An),et=_e,kt=Yn,ne=An)},setLocked:function(_e){B=_e},setClear:function(_e){Te!==_e&&(i.clearStencil(_e),Te=_e)},reset:function(){B=!1,_t=null,gt=null,Ft=null,dt=null,et=null,kt=null,ne=null,Te=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,y=null,_=null,x=null,E=null,w=null,A=new Tt(0,0,0),M=0,S=!1,P=null,C=null,N=null,k=null,V=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=U>=2);let G=null,Z={},it=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),mt=new Pe().fromArray(it),Ht=new Pe().fromArray(Q);function At(B,_t,gt,Ft){let dt=new Uint8Array(4),et=i.createTexture();i.bindTexture(B,et),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<gt;kt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(_t+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return et}let q={};q[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Ms),lt(!1),bt(Yc),$(i.CULL_FACE),tt(bi);function $(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function nt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function yt(B,_t){return f[B]!==_t?(i.bindFramebuffer(B,_t),f[B]=_t,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function St(B,_t){let gt=d,Ft=!1;if(B){gt=u.get(_t),gt===void 0&&(gt=[],u.set(_t,gt));let dt=B.textures;if(gt.length!==dt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,kt=dt.length;et<kt;et++)gt[et]=i.COLOR_ATTACHMENT0+et;gt.length=dt.length,Ft=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(gt)}function Rt(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let Ut={[ji]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};Ut[ju]=i.MIN,Ut[Qu]=i.MAX;let Nt={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(B,_t,gt,Ft,dt,et,kt,ne,Te,_e){if(B===bi){v===!0&&(nt(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),B!==$u){if(B!==m||_e!==S){if((g!==ji||x!==ji)&&(i.blendEquation(i.FUNC_ADD),g=ji,x=ji),_e)switch(B){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",B);break}else switch(B){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",B);break}y=null,_=null,E=null,w=null,A.set(0,0,0),M=0,m=B,S=_e}return}dt=dt||_t,et=et||gt,kt=kt||Ft,(_t!==g||dt!==x)&&(i.blendEquationSeparate(Ut[_t],Ut[dt]),g=_t,x=dt),(gt!==y||Ft!==_||et!==E||kt!==w)&&(i.blendFuncSeparate(Nt[gt],Nt[Ft],Nt[et],Nt[kt]),y=gt,_=Ft,E=et,w=kt),(ne.equals(A)===!1||Te!==M)&&(i.blendColor(ne.r,ne.g,ne.b,Te),A.copy(ne),M=Te),m=B,S=!1}function rt(B,_t){B.side===me?nt(i.CULL_FACE):$(i.CULL_FACE);let gt=B.side===je;_t&&(gt=!gt),lt(gt),B.blending===ys&&B.transparent===!1?tt(bi):tt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ft=B.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Vt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function bt(B){B!==qu?($(i.CULL_FACE),B!==C&&(B===Yc?i.cullFace(i.BACK):B===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),C=B}function I(B){B!==N&&(D&&i.lineWidth(B),N=B)}function Vt(B,_t,gt){B?($(i.POLYGON_OFFSET_FILL),(k!==_t||V!==gt)&&(k=_t,V=gt,a.getReversed()&&(_t=-_t),i.polygonOffset(_t,gt))):nt(i.POLYGON_OFFSET_FILL)}function wt(B){B?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function $t(B){B===void 0&&(B=i.TEXTURE0+L-1),G!==B&&(i.activeTexture(B),G=B)}function Mt(B,_t,gt){gt===void 0&&(G===null?gt=i.TEXTURE0+L-1:gt=G);let Ft=Z[gt];Ft===void 0&&(Ft={type:void 0,texture:void 0},Z[gt]=Ft),(Ft.type!==B||Ft.texture!==_t)&&(G!==gt&&(i.activeTexture(gt),G=gt),i.bindTexture(B,_t||q[B]),Ft.type=B,Ft.texture=_t)}function R(){let B=Z[G];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){ee("WebGLState:",B)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(B){ee("WebGLState:",B)}}function W(){try{i.texSubImage2D(...arguments)}catch(B){ee("WebGLState:",B)}}function at(){try{i.texSubImage3D(...arguments)}catch(B){ee("WebGLState:",B)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ee("WebGLState:",B)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ee("WebGLState:",B)}}function xt(){try{i.texStorage2D(...arguments)}catch(B){ee("WebGLState:",B)}}function Wt(){try{i.texStorage3D(...arguments)}catch(B){ee("WebGLState:",B)}}function Jt(){try{i.texImage2D(...arguments)}catch(B){ee("WebGLState:",B)}}function ft(){try{i.texImage3D(...arguments)}catch(B){ee("WebGLState:",B)}}function pt(B){mt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),mt.copy(B))}function Ot(B){Ht.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ht.copy(B))}function Bt(B,_t){let gt=c.get(_t);gt===void 0&&(gt=new WeakMap,c.set(_t,gt));let Ft=gt.get(B);Ft===void 0&&(Ft=i.getUniformBlockIndex(_t,B.name),gt.set(B,Ft))}function Lt(B,_t){let Ft=c.get(_t).get(B);l.get(_t)!==Ft&&(i.uniformBlockBinding(_t,Ft,B.__bindingPointIndex),l.set(_t,Ft))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Z={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,y=null,_=null,x=null,E=null,w=null,A=new Tt(0,0,0),M=0,S=!1,P=null,C=null,N=null,k=null,V=null,mt.set(0,0,i.canvas.width,i.canvas.height),Ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:nt,bindFramebuffer:yt,drawBuffers:St,useProgram:Rt,setBlending:tt,setMaterial:rt,setFlipSided:lt,setCullFace:bt,setLineWidth:I,setPolygonOffset:Vt,setScissorTest:wt,activeTexture:$t,bindTexture:Mt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Jt,texImage3D:ft,updateUBOMapping:Bt,uniformBlockBinding:Lt,texStorage2D:xt,texStorage3D:Wt,texSubImage2D:W,texSubImage3D:at,compressedTexSubImage2D:j,compressedTexSubImage3D:Ct,scissor:pt,viewport:Ot,reset:se}}function tv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):sr("canvas")}function v(R,b,z){let W=1,at=Mt(R);if((at.width>z||at.height>z)&&(W=z/Math.max(at.width,at.height)),W<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let j=Math.floor(W*at.width),Ct=Math.floor(W*at.height);f===void 0&&(f=p(j,Ct));let xt=b?p(j,Ct):f;return xt.width=j,xt.height=Ct,xt.getContext("2d").drawImage(R,0,0,j,Ct),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+j+"x"+Ct+")."),xt}else return"data"in R&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,b,z,W,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),b===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Ct=at?Xr:xe.getTransfer(W);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Ct===Ee?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,b){let z;return R?b===null||b===ai||b===br?z=i.DEPTH24_STENCIL8:b===Bn?z=i.DEPTH32F_STENCIL8:b===Mr&&(z=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ai||b===br?z=i.DEPTH_COMPONENT24:b===Bn?z=i.DEPTH_COMPONENT32F:b===Mr&&(z=i.DEPTH_COMPONENT16),z}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==Je?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){let b=R.target;b.removeEventListener("dispose",w),M(b),b.isVideoTexture&&h.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),P(b)}function M(R){let b=n.get(R);if(b.__webglInit===void 0)return;let z=R.source,W=u.get(z);if(W){let at=W[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(R),Object.keys(W).length===0&&u.delete(z)}n.remove(R)}function S(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let z=R.source,W=u.get(z);delete W[b.__cacheKey],a.memory.textures--}function P(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let at=0;at<b.__webglFramebuffer[W].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[W][at]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=R.textures;for(let W=0,at=z.length;W<at;W++){let j=n.get(z[W]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[W])}n.remove(R)}let C=0;function N(){C=0}function k(){let R=C;return R>=s.maxTextures&&jt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function L(R,b){let z=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let W=R.image;if(W===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function D(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function U(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function O(R,b){let z=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&z.__version!==R.version){$(z,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let G={[Qi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Z={[rn]:i.NEAREST,[xf]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},it={[yf]:i.NEVER,[Ef]:i.ALWAYS,[Mf]:i.LESS,[Vl]:i.LEQUAL,[bf]:i.EQUAL,[Gl]:i.GEQUAL,[Sf]:i.GREATER,[wf]:i.NOTEQUAL};function Q(R,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Je||b.magFilter===nl||b.magFilter===ba||b.magFilter===as||b.minFilter===Je||b.minFilter===nl||b.minFilter===ba||b.minFilter===as)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,G[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,G[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,G[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,it[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==ba&&b.minFilter!==as||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));let W=b.source,at=u.get(W);at===void 0&&(at={},u.set(W,at));let j=V(b);if(j!==R.__cacheKey){at[j]===void 0&&(at[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),at[j].usedTimes++;let Ct=at[R.__cacheKey];Ct!==void 0&&(at[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(b)),R.__cacheKey=j,R.__webglTexture=at[j].texture}return z}function Ht(R,b,z){return Math.floor(Math.floor(R/z)/b)}function At(R,b,z,W){let j=R.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,W,b.data);else{j.sort((ft,pt)=>ft.start-pt.start);let Ct=0;for(let ft=1;ft<j.length;ft++){let pt=j[Ct],Ot=j[ft],Bt=pt.start+pt.count,Lt=Ht(Ot.start,b.width,4),se=Ht(pt.start,b.width,4);Ot.start<=Bt+1&&Lt===se&&Ht(Ot.start+Ot.count-1,b.width,4)===Lt?pt.count=Math.max(pt.count,Ot.start+Ot.count-pt.start):(++Ct,j[Ct]=Ot)}j.length=Ct+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ft=0,pt=j.length;ft<pt;ft++){let Ot=j[ft],Bt=Math.floor(Ot.start/4),Lt=Math.ceil(Ot.count/4),se=Bt%b.width,B=Math.floor(Bt/b.width),_t=Lt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,se,B,_t,gt,z,W,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function q(R,b,z){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);let at=mt(R,b),j=b.source;e.bindTexture(W,R.__webglTexture,i.TEXTURE0+z);let Ct=n.get(j);if(j.version!==Ct.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let xt=xe.getPrimaries(xe.workingColorSpace),Wt=b.colorSpace===oi?null:xe.getPrimaries(b.colorSpace),Jt=b.colorSpace===oi||xt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ft=v(b.image,!1,s.maxTextureSize);ft=$t(b,ft);let pt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Bt=_(b.internalFormat,pt,Ot,b.colorSpace,b.isVideoTexture);Q(W,b);let Lt,se=b.mipmaps,B=b.isVideoTexture!==!0,_t=Ct.__version===void 0||at===!0,gt=j.dataReady,Ft=E(b,ft);if(b.isDepthTexture)Bt=x(b.format===os,b.type),_t&&(B?e.texStorage2D(i.TEXTURE_2D,1,Bt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ft.width,ft.height,0,pt,Ot,null));else if(b.isDataTexture)if(se.length>0){B&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,se[0].width,se[0].height);for(let dt=0,et=se.length;dt<et;dt++)Lt=se[dt],B?gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,pt,Ot,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,pt,Ot,Lt.data);b.generateMipmaps=!1}else B?(_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ft.width,ft.height),gt&&At(b,ft,pt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Bt,ft.width,ft.height,0,pt,Ot,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Bt,se[0].width,se[0].height,ft.depth);for(let dt=0,et=se.length;dt<et;dt++)if(Lt=se[dt],b.format!==zn)if(pt!==null)if(B){if(gt)if(b.layerUpdates.size>0){let kt=_h(Lt.width,Lt.height,b.format,b.type);for(let ne of b.layerUpdates){let Te=Lt.data.subarray(ne*kt/Lt.data.BYTES_PER_ELEMENT,(ne+1)*kt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,ne,Lt.width,Lt.height,1,pt,Te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ft.depth,pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ft.depth,pt,Ot,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Lt.width,Lt.height,ft.depth,0,pt,Ot,Lt.data)}else{B&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,se[0].width,se[0].height);for(let dt=0,et=se.length;dt<et;dt++)Lt=se[dt],b.format!==zn?pt!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,Lt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,pt,Ot,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,pt,Ot,Lt.data)}else if(b.isDataArrayTexture)if(B){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Bt,ft.width,ft.height,ft.depth),gt)if(b.layerUpdates.size>0){let dt=_h(ft.width,ft.height,b.format,b.type);for(let et of b.layerUpdates){let kt=ft.data.subarray(et*dt/ft.data.BYTES_PER_ELEMENT,(et+1)*dt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,pt,Ot,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,pt,Ot,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ft.width,ft.height,ft.depth,0,pt,Ot,ft.data);else if(b.isData3DTexture)B?(_t&&e.texStorage3D(i.TEXTURE_3D,Ft,Bt,ft.width,ft.height,ft.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,pt,Ot,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ft.width,ft.height,ft.depth,0,pt,Ot,ft.data);else if(b.isFramebufferTexture){if(_t)if(B)e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ft.width,ft.height);else{let dt=ft.width,et=ft.height;for(let kt=0;kt<Ft;kt++)e.texImage2D(i.TEXTURE_2D,kt,Bt,dt,et,0,pt,Ot,null),dt>>=1,et>>=1}}else if(se.length>0){if(B&&_t){let dt=Mt(se[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Bt,dt.width,dt.height)}for(let dt=0,et=se.length;dt<et;dt++)Lt=se[dt],B?gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,pt,Ot,Lt):e.texImage2D(i.TEXTURE_2D,dt,Bt,pt,Ot,Lt);b.generateMipmaps=!1}else if(B){if(_t){let dt=Mt(ft);e.texStorage2D(i.TEXTURE_2D,Ft,Bt,dt.width,dt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ot,ft)}else e.texImage2D(i.TEXTURE_2D,0,Bt,pt,Ot,ft);m(b)&&g(W),Ct.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,z){if(b.image.length!==6)return;let W=mt(R,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let j=n.get(at);if(at.version!==j.__version||W===!0){e.activeTexture(i.TEXTURE0+z);let Ct=xe.getPrimaries(xe.workingColorSpace),xt=b.colorSpace===oi?null:xe.getPrimaries(b.colorSpace),Wt=b.colorSpace===oi||Ct===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let et=0;et<6;et++)!Jt&&!ft?pt[et]=v(b.image[et],!0,s.maxCubemapSize):pt[et]=ft?b.image[et].image:b.image[et],pt[et]=$t(b,pt[et]);let Ot=pt[0],Bt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),se=_(b.internalFormat,Bt,Lt,b.colorSpace),B=b.isVideoTexture!==!0,_t=j.__version===void 0||W===!0,gt=at.dataReady,Ft=E(b,Ot);Q(i.TEXTURE_CUBE_MAP,b);let dt;if(Jt){B&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,se,Ot.width,Ot.height);for(let et=0;et<6;et++){dt=pt[et].mipmaps;for(let kt=0;kt<dt.length;kt++){let ne=dt[kt];b.format!==zn?Bt!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt,0,0,ne.width,ne.height,Bt,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt,se,ne.width,ne.height,0,ne.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt,0,0,ne.width,ne.height,Bt,Lt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt,se,ne.width,ne.height,0,Bt,Lt,ne.data)}}}else{if(dt=b.mipmaps,B&&_t){dt.length>0&&Ft++;let et=Mt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,se,et.width,et.height)}for(let et=0;et<6;et++)if(ft){B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt[et].width,pt[et].height,Bt,Lt,pt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,pt[et].width,pt[et].height,0,Bt,Lt,pt[et].data);for(let kt=0;kt<dt.length;kt++){let Te=dt[kt].image[et].image;B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt+1,0,0,Te.width,Te.height,Bt,Lt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt+1,se,Te.width,Te.height,0,Bt,Lt,Te.data)}}else{B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Lt,pt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Bt,Lt,pt[et]);for(let kt=0;kt<dt.length;kt++){let ne=dt[kt];B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt+1,0,0,Bt,Lt,ne.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt+1,se,Bt,Lt,ne.image[et])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),j.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,z,W,at,j){let Ct=r.convert(z.format,z.colorSpace),xt=r.convert(z.type),Wt=_(z.internalFormat,Ct,xt,z.colorSpace),Jt=n.get(b),ft=n.get(z);if(ft.__renderTarget=b,!Jt.__hasExternalTextures){let pt=Math.max(1,b.width>>j),Ot=Math.max(1,b.height>>j);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,j,Wt,pt,Ot,b.depth,0,Ct,xt,null):e.texImage2D(at,j,Wt,pt,Ot,0,Ct,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,at,ft.__webglTexture,0,I(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,at,ft.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(R,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let W=b.depthTexture,at=W&&W.isDepthTexture?W.type:null,j=x(b.stencilBuffer,at),Ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),j,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,R)}else{let W=b.textures;for(let at=0;at<W.length;at++){let j=W[at],Ct=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),Wt=_(j.internalFormat,Ct,xt,j.colorSpace);Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Wt,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(R,b,z){let W=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);if(at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W){if(at.__webglInit===void 0&&(at.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),at.__webglTexture===void 0){at.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b.depthTexture);let Jt=r.convert(b.depthTexture.format),ft=r.convert(b.depthTexture.type),pt;b.depthTexture.format===yi?pt=i.DEPTH_COMPONENT24:b.depthTexture.format===os&&(pt=i.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,pt,b.width,b.height,0,Jt,ft,null)}}else L(b.depthTexture,0);let j=at.__webglTexture,Ct=I(b),xt=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Wt=b.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,xt,j,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,xt,j,0);else if(b.depthTexture.format===os)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,xt,j,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,xt,j,0);else throw new Error("Unknown depthTexture format")}function Rt(R){let b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",at)};W.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=W}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let W=0;W<6;W++)St(b.__webglFramebuffer[W],R,W);else{let W=R.texture.mipmaps;W&&W.length>0?St(b.__webglFramebuffer[0],R,0):St(b.__webglFramebuffer,R,0)}else if(z){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),yt(b.__webglDepthbuffer[W],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}else{let W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),yt(b.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,b,z){let W=n.get(R);b!==void 0&&nt(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Rt(R)}function Nt(R){let b=R.texture,z=n.get(R),W=n.get(b);R.addEventListener("dispose",A);let at=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ct=at.length>1;if(Ct||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[xt]=[];for(let Wt=0;Wt<b.mipmaps.length;Wt++)z.__webglFramebuffer[xt][Wt]=i.createFramebuffer()}else z.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)z.__webglFramebuffer[xt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let xt=0,Wt=at.length;xt<Wt;xt++){let Jt=n.get(at[xt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Vt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let xt=0;xt<at.length;xt++){let Wt=at[xt];z.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[xt]);let Jt=r.convert(Wt.format,Wt.colorSpace),ft=r.convert(Wt.type),pt=_(Wt.internalFormat,Jt,ft,Wt.colorSpace,R.isXRRenderTarget===!0),Ot=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,z.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)nt(z.__webglFramebuffer[xt][Wt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt);else nt(z.__webglFramebuffer[xt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let xt=0,Wt=at.length;xt<Wt;xt++){let Jt=at[xt],ft=n.get(Jt),pt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,ft.__webglTexture),Q(pt,Jt),nt(z.__webglFramebuffer,R,Jt,i.COLOR_ATTACHMENT0+xt,pt,0),m(Jt)&&g(pt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,W.__webglTexture),Q(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)nt(z.__webglFramebuffer[Wt],R,b,i.COLOR_ATTACHMENT0,xt,Wt);else nt(z.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&g(xt),e.unbindTexture()}R.depthBuffer&&Rt(R)}function tt(R){let b=R.textures;for(let z=0,W=b.length;z<W;z++){let at=b[z];if(m(at)){let j=y(R),Ct=n.get(at).__webglTexture;e.bindTexture(j,Ct),g(j),e.unbindTexture()}}}let rt=[],lt=[];function bt(R){if(R.samples>0){if(Vt(R)===!1){let b=R.textures,z=R.width,W=R.height,at=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(R),xt=b.length>1;if(xt)for(let Jt=0;Jt<b.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Wt=R.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Jt]);let ft=n.get(b[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,z,W,0,0,z,W,at,i.NEAREST),l===!0&&(rt.length=0,lt.length=0,rt.push(i.COLOR_ATTACHMENT0+Jt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(j),lt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Jt=0;Jt<b.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Jt]);let ft=n.get(b[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function Vt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function $t(R,b){let z=R.colorSpace,W=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==bs&&z!==oi&&(xe.getTransfer(z)===Ee?(W!==zn||at!==wn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",z)),b}function Mt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=U,this.setTextureCube=O,this.rebindTextures=Ut,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Vt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ev(i,t){function e(n,s=oi){let r,a=xe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===zn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===Sa||n===wa||n===Ea||n===Ta)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vl)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Dl||n===Ll||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Nl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===kl||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new Dh,g={},y=e.getContextAttributes(),_=null,x=null,E=[],w=[],A=new vt,M=null,S=new We;S.viewport=new Pe;let P=new We;P.viewport=new Pe;let C=[S,P],N=new Qo,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=E[q];return $===void 0&&($=new lr,E[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=E[q];return $===void 0&&($=new lr,E[q]=$),$.getGripSpace()},this.getHand=function(q){let $=E[q];return $===void 0&&($=new lr,E[q]=$),$.getHandSpace()};function L(q){let $=w.indexOf(q.inputSource);if($===-1)return;let nt=E[$];nt!==void 0&&(nt.update(q.inputSource,q.frame,c||a),nt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let q=0;q<E.length;q++){let $=w[q];$!==null&&(w[q]=null,E[q].disconnect($))}k=null,V=null,m.reset();for(let q in g)delete g[q];t.setRenderTarget(_),d=null,u=null,f=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,yt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?os:yi,yt=y.stencil?br:ai);let Rt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Dn(u.textureWidth,u.textureHeight,{format:zn,type:wn,depthTexture:new es(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Dn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(q){for(let $=0;$<q.removed.length;$++){let nt=q.removed[$],yt=w.indexOf(nt);yt>=0&&(w[yt]=null,E[yt].disconnect(nt))}for(let $=0;$<q.added.length;$++){let nt=q.added[$],yt=w.indexOf(nt);if(yt===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=w.length){w.push(nt),yt=Rt;break}else if(w[Rt]===null){w[Rt]=nt,yt=Rt;break}if(yt===-1)break}let St=E[yt];St&&St.connect(nt)}}let O=new F,G=new F;function Z(q,$,nt){O.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(nt.matrixWorld);let yt=O.distanceTo(G),St=$.projectionMatrix.elements,Rt=nt.projectionMatrix.elements,Ut=St[14]/(St[10]-1),Nt=St[14]/(St[10]+1),tt=(St[9]+1)/St[5],rt=(St[9]-1)/St[5],lt=(St[8]-1)/St[0],bt=(Rt[8]+1)/Rt[0],I=Ut*lt,Vt=Ut*bt,wt=yt/(-lt+bt),$t=wt*-lt;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($t),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),St[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Mt=Ut+wt,R=Nt+wt,b=I-$t,z=Vt+(yt-$t),W=tt*Nt/R*Mt,at=rt*Nt/R*Mt;q.projectionMatrix.makePerspective(b,z,W,at,Mt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,nt=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),N.near=P.near=S.near=$,N.far=P.far=S.far=nt,(k!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=q.layers.mask|6,S.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let yt=q.parent,St=N.cameras;it(N,yt);for(let Rt=0;Rt<St.length;Rt++)it(St[Rt],yt);St.length===2?Z(N,S,P):N.projectionMatrix.copy(S.projectionMatrix),Q(q,N,yt)};function Q(q,$,nt){nt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(nt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ar*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(q){return g[q]};let mt=null;function Ht(q,$){if(h=$.getViewerPose(c||a),p=$,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let yt=!1;nt.length!==N.cameras.length&&(N.cameras.length=0,yt=!0);for(let Nt=0;Nt<nt.length;Nt++){let tt=nt[Nt],rt=null;if(d!==null)rt=d.getViewport(tt);else{let bt=f.getViewSubImage(u,tt);rt=bt.viewport,Nt===0&&(t.setRenderTargetTextures(x,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(x))}let lt=C[Nt];lt===void 0&&(lt=new We,lt.layers.enable(Nt),lt.viewport=new Pe,C[Nt]=lt),lt.matrix.fromArray(tt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(tt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(rt.x,rt.y,rt.width,rt.height),Nt===0&&(N.matrix.copy(lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),yt===!0&&N.cameras.push(lt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Nt=f.getDepthInformation(nt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<nt.length;Nt++){let tt=nt[Nt].camera;if(tt){let rt=g[tt];rt||(rt=new ia,g[tt]=rt);let lt=f.getCameraImage(tt);rt.sourceTexture=lt}}}}for(let nt=0;nt<E.length;nt++){let yt=w[nt],St=E[nt];yt!==null&&St!==void 0&&St.update(yt,$,c||a)}mt&&mt(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let At=new rd;At.setAnimationLoop(Ht),this.setAnimationLoop=function(q){mt=q},this.dispose=function(){}}},Rs=new Ue,sv=new Qt;function rv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,mh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,x){g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Rs.copy(x),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let _=f();y.__bindingPointIndex=_;let x=i.createBuffer(),E=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=x.length;w<A;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,P=M.length;S<P;S++){let C=M[S];if(d(C,w,S,E)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],V=0;for(let L=0;L<k.length;L++){let D=k[L],U=v(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+V,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,V),V+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,E){let w=y.value,A=_+"_"+x;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{let M=E[A];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return E[A]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function p(y){let _=y.uniforms,x=0,E=16;for(let A=0,M=_.length;A<M;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let P=0,C=S.length;P<C;P++){let N=S[P],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,L=k.length;V<L;V++){let D=k[V],U=v(D),O=x%E,G=O%U.boundary,Z=O+G;x+=G,Z!==0&&E-Z<U.storage&&(x+=E-Z),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=U.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):jt("WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function lv(){return wi===null&&(wi=new ur(ov,16,16,Ts,Si),wi.name="DFG_LUT",wi.minFilter=Je,wi.magFilter=Je,wi.wrapS=vi,wi.wrapT=vi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Tr=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([cl,ll,ol]),g=new Set([wn,ai,Mr,br,sl,rl]),y=new Uint32Array(4),_=new Int32Array(4),x=null,E=null,w=[],A=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1;this._outputColorSpace=Ge;let C=0,N=0,k=null,V=-1,L=null,D=new Pe,U=new Pe,O=null,G=new Tt(0),Z=0,it=e.width,Q=e.height,mt=1,Ht=null,At=null,q=new Pe(0,0,it,Q),$=new Pe(0,0,it,Q),nt=!1,yt=new fr,St=!1,Rt=!1,Ut=new Qt,Nt=new F,tt=new Pe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function bt(){return k===null?mt:1}let I=n;function Vt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Te,!1),I===null){let H="webgl2";if(I=Vt(H,T),I===null)throw Vt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw ee("WebGLRenderer: "+T.message),T}let wt,$t,Mt,R,b,z,W,at,j,Ct,xt,Wt,Jt,ft,pt,Ot,Bt,Lt,se,B,_t,gt,Ft;function dt(){wt=new gx(I),wt.init(),_t=new ev(I,wt),$t=new lx(I,wt,t,_t),Mt=new Q_(I,wt),$t.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),R=new vx(I),b=new z_,z=new tv(I,wt,Mt,b,$t,_t,R),W=new mx(S),at=new wm(I),gt=new ax(I,at),j=new xx(I,at,R,gt),Ct=new Mx(I,j,at,gt,R),Lt=new yx(I,$t,z),pt=new cx(b),xt=new B_(S,W,wt,$t,gt,pt),Wt=new rv(S,b),Jt=new H_,ft=new Y_(wt),Bt=new rx(S,W,Mt,Ct,p,l),Ot=new j_(S,Ct,$t),Ft=new av(I,R,$t,Mt),se=new ox(I,wt,R),B=new _x(I,wt,R),R.programs=xt.programs,S.capabilities=$t,S.extensions=wt,S.properties=b,S.renderLists=Jt,S.shadowMap=Ot,S.state=Mt,S.info=R}dt(),v!==wn&&(M=new Sx(v,e.width,e.height,s,r));let et=new Lh(S,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T!==void 0&&(mt=T,this.setSize(it,Q,!1))},this.getSize=function(T){return T.set(it,Q)},this.setSize=function(T,H,J=!0){if(et.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,Q=H,e.width=Math.floor(T*mt),e.height=Math.floor(H*mt),J===!0&&(e.style.width=T+"px",e.style.height=H+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(it*mt,Q*mt).floor()},this.setDrawingBufferSize=function(T,H,J){it=T,Q=H,mt=J,e.width=Math.floor(T*J),e.height=Math.floor(H*J),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(v===wn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,H,J,Y){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,H,J,Y),Mt.viewport(D.copy(q).multiplyScalar(mt).round())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,H,J,Y){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,H,J,Y),Mt.scissor(U.copy($).multiplyScalar(mt).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){Mt.setScissorTest(nt=T)},this.setOpaqueSort=function(T){Ht=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,J=!0){let Y=0;if(T){let X=!1;if(k!==null){let Pt=k.texture.format;X=m.has(Pt)}if(X){let Pt=k.texture.type,zt=g.has(Pt),Dt=Bt.getClearColor(),Xt=Bt.getClearAlpha(),Yt=Dt.r,oe=Dt.g,de=Dt.b;zt?(y[0]=Yt,y[1]=oe,y[2]=de,y[3]=Xt,I.clearBufferuiv(I.COLOR,0,y)):(_[0]=Yt,_[1]=oe,_[2]=de,_[3]=Xt,I.clearBufferiv(I.COLOR,0,_))}else Y|=I.COLOR_BUFFER_BIT}H&&(Y|=I.DEPTH_BUFFER_BIT),J&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),Bt.dispose(),Jt.dispose(),ft.dispose(),b.dispose(),W.dispose(),Ct.dispose(),gt.dispose(),Ft.dispose(),xt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Pr),et.removeEventListener("sessionend",K),ct.stop()};function kt(T){T.preventDefault(),fh("WebGLRenderer: Context Lost."),P=!0}function ne(){fh("WebGLRenderer: Context Restored."),P=!1;let T=R.autoReset,H=Ot.enabled,J=Ot.autoUpdate,Y=Ot.needsUpdate,X=Ot.type;dt(),R.autoReset=T,Ot.enabled=H,Ot.autoUpdate=J,Ot.needsUpdate=Y,Ot.type=X}function Te(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let H=T.target;H.removeEventListener("dispose",_e),Yn(H)}function Yn(T){An(T),b.remove(T)}function An(T){let H=b.get(T).programs;H!==void 0&&(H.forEach(function(J){xt.releaseProgram(J)}),T.isShaderMaterial&&xt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,J,Y,X,Pt){H===null&&(H=rt);let zt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=ge(T,H,J,Y,X);Mt.setMaterial(Y,zt);let Xt=J.index,Yt=1;if(Y.wireframe===!0){if(Xt=j.getWireframeAttribute(J),Xt===void 0)return;Yt=2}let oe=J.drawRange,de=J.attributes.position,Zt=oe.start*Yt,Re=(oe.start+oe.count)*Yt;Pt!==null&&(Zt=Math.max(Zt,Pt.start*Yt),Re=Math.min(Re,(Pt.start+Pt.count)*Yt)),Xt!==null?(Zt=Math.max(Zt,0),Re=Math.min(Re,Xt.count)):de!=null&&(Zt=Math.max(Zt,0),Re=Math.min(Re,de.count));let Ve=Re-Zt;if(Ve<0||Ve===1/0)return;gt.setup(X,Y,Dt,J,Xt);let He,Ie=se;if(Xt!==null&&(He=at.get(Xt),Ie=B,Ie.setIndex(He)),X.isMesh)Y.wireframe===!0?(Mt.setLineWidth(Y.wireframeLinewidth*bt()),Ie.setMode(I.LINES)):Ie.setMode(I.TRIANGLES);else if(X.isLine){let fn=Y.linewidth;fn===void 0&&(fn=1),Mt.setLineWidth(fn*bt()),X.isLineSegments?Ie.setMode(I.LINES):X.isLineLoop?Ie.setMode(I.LINE_LOOP):Ie.setMode(I.LINE_STRIP)}else X.isPoints?Ie.setMode(I.POINTS):X.isSprite&&Ie.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)qr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let fn=X._multiDrawStarts,qt=X._multiDrawCounts,Rn=X._multiDrawCount,Me=Xt?at.get(Xt).bytesPerElement:1,Zn=b.get(Y).currentProgram.getUniforms();for(let gi=0;gi<Rn;gi++)Zn.setValue(I,"_gl_DrawID",gi),Ie.render(fn[gi]/Me,qt[gi])}else if(X.isInstancedMesh)Ie.renderInstances(Zt,Ve,X.count);else if(J.isInstancedBufferGeometry){let fn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,qt=Math.min(J.instanceCount,fn);Ie.renderInstances(Zt,Ve,qt)}else Ie.render(Zt,Ve)};function Oa(T,H,J){T.transparent===!0&&T.side===me&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,Kt(T,H,J),T.side=Qn,T.needsUpdate=!0,Kt(T,H,J),T.side=me):Kt(T,H,J)}this.compile=function(T,H,J=null){J===null&&(J=T),E=ft.get(J),E.init(H),A.push(E),J.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();let Y=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pt=X.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let Dt=Pt[zt];Oa(Dt,J,X),Y.add(Dt)}else Oa(Pt,J,X),Y.add(Pt)}),E=A.pop(),Y},this.compileAsync=function(T,H,J=null){let Y=this.compile(T,H,J);return new Promise(X=>{function Pt(){if(Y.forEach(function(zt){b.get(zt).currentProgram.isReady()&&Y.delete(zt)}),Y.size===0){X(T);return}setTimeout(Pt,10)}wt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ba=null;function za(T){Ba&&Ba(T)}function Pr(){ct.stop()}function K(){ct.start()}let ct=new rd;ct.setAnimationLoop(za),typeof self!="undefined"&&ct.setContext(self),this.setAnimationLoop=function(T){Ba=T,et.setAnimationLoop(T),T===null?ct.stop():ct.start()},et.addEventListener("sessionstart",Pr),et.addEventListener("sessionend",K),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let J=et.enabled===!0&&et.isPresenting===!0,Y=M!==null&&(k===null||J)&&M.begin(S,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,H,k),E=ft.get(T,A.length),E.init(H),A.push(E),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),yt.setFromProjectionMatrix(Ut,jn,H.reversedDepth),Rt=this.localClippingEnabled,St=pt.init(this.clippingPlanes,Rt),x=Jt.get(T,w.length),x.init(),w.push(x),et.enabled===!0&&et.isPresenting===!0){let zt=S.xr.getDepthSensingMesh();zt!==null&&st(zt,H,-1/0,S.sortObjects)}st(T,H,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(Ht,At),lt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,lt&&Bt.addToRenderList(x,T),this.info.render.frame++,St===!0&&pt.beginShadows();let X=E.state.shadowsArray;if(Ot.render(X,T,H),St===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&M.hasRenderPass())===!1){let zt=x.opaque,Dt=x.transmissive;if(E.setupLights(),H.isArrayCamera){let Xt=H.cameras;if(Dt.length>0)for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let de=Xt[Yt];Et(zt,Dt,T,de)}lt&&Bt.render(T);for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let de=Xt[Yt];ht(x,T,de,de.viewport)}}else Dt.length>0&&Et(zt,Dt,T,H),lt&&Bt.render(T),ht(x,T,H)}k!==null&&N===0&&(z.updateMultisampleRenderTarget(k),z.updateRenderTargetMipmap(k)),Y&&M.end(S),T.isScene===!0&&T.onAfterRender(S,T,H),gt.resetDefaultState(),V=-1,L=null,A.pop(),A.length>0?(E=A[A.length-1],St===!0&&pt.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function st(T,H,J,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||yt.intersectsSprite(T)){Y&&tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let zt=Ct.update(T),Dt=T.material;Dt.visible&&x.push(T,zt,Dt,J,tt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||yt.intersectsObject(T))){let zt=Ct.update(T),Dt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),tt.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),tt.copy(zt.boundingSphere.center)),tt.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Dt)){let Xt=zt.groups;for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let de=Xt[Yt],Zt=Dt[de.materialIndex];Zt&&Zt.visible&&x.push(T,zt,Zt,J,tt.z,de)}}else Dt.visible&&x.push(T,zt,Dt,J,tt.z,null)}}let Pt=T.children;for(let zt=0,Dt=Pt.length;zt<Dt;zt++)st(Pt[zt],H,J,Y)}function ht(T,H,J,Y){let{opaque:X,transmissive:Pt,transparent:zt}=T;E.setupLightsView(J),St===!0&&pt.setGlobalState(S.clippingPlanes,J),Y&&Mt.viewport(D.copy(Y)),X.length>0&&Gt(X,H,J),Pt.length>0&&Gt(Pt,H,J),zt.length>0&&Gt(zt,H,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Et(T,H,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Zt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:Zt?Si:wn,minFilter:as,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[Y.id],zt=Y.viewport||D;Pt.setSize(zt.z*S.transmissionResolutionScale,zt.w*S.transmissionResolutionScale);let Dt=S.getRenderTarget(),Xt=S.getActiveCubeFace(),Yt=S.getActiveMipmapLevel();S.setRenderTarget(Pt),S.getClearColor(G),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),lt&&Bt.render(J);let oe=S.toneMapping;S.toneMapping=ri;let de=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),St===!0&&pt.setGlobalState(S.clippingPlanes,Y),Gt(T,J,Y),z.updateMultisampleRenderTarget(Pt),z.updateRenderTargetMipmap(Pt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Re=0,Ve=H.length;Re<Ve;Re++){let He=H[Re],{object:Ie,geometry:fn,material:qt,group:Rn}=He;if(qt.side===me&&Ie.layers.test(Y.layers)){let Me=qt.side;qt.side=je,qt.needsUpdate=!0,te(Ie,J,Y,fn,qt,Rn),qt.side=Me,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(z.updateMultisampleRenderTarget(Pt),z.updateRenderTargetMipmap(Pt))}S.setRenderTarget(Dt,Xt,Yt),S.setClearColor(G,Z),de!==void 0&&(Y.viewport=de),S.toneMapping=oe}function Gt(T,H,J){let Y=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Pt=T.length;X<Pt;X++){let zt=T[X],{object:Dt,geometry:Xt,group:Yt}=zt,oe=zt.material;oe.allowOverride===!0&&Y!==null&&(oe=Y),Dt.layers.test(J.layers)&&te(Dt,H,J,Xt,oe,Yt)}}function te(T,H,J,Y,X,Pt){T.onBeforeRender(S,H,J,Y,X,Pt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(S,H,J,Y,T,Pt),X.transparent===!0&&X.side===me&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,S.renderBufferDirect(J,H,Y,X,T,Pt),X.side=Qn,X.needsUpdate=!0,S.renderBufferDirect(J,H,Y,X,T,Pt),X.side=me):S.renderBufferDirect(J,H,Y,X,T,Pt),T.onAfterRender(S,H,J,Y,X,Pt)}function Kt(T,H,J){H.isScene!==!0&&(H=rt);let Y=b.get(T),X=E.state.lights,Pt=E.state.shadowsArray,zt=X.state.version,Dt=xt.getParameters(T,X.state,Pt,H,J),Xt=xt.getProgramCacheKey(Dt),Yt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=W.get(T.envMap||Y.environment,oe),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",_e),Yt=new Map,Y.programs=Yt);let de=Yt.get(Xt);if(de!==void 0){if(Y.currentProgram===de&&Y.lightsStateVersion===zt)return re(T,Dt),de}else Dt.uniforms=xt.getUniforms(T),T.onBeforeCompile(Dt,S),de=xt.acquireProgram(Dt,Xt),Yt.set(Xt,de),Y.uniforms=Dt.uniforms;let Zt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),re(T,Dt),Y.needsLights=Cn(T),Y.lightsStateVersion=zt,Y.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.currentProgram=de,Y.uniformsList=null,de}function pe(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function re(T,H){let J=b.get(T);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function ge(T,H,J,Y,X){H.isScene!==!0&&(H=rt),z.resetTextureUnits();let Pt=H.fog,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Dt=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:bs,Xt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Yt=W.get(Y.envMap||zt,Xt),oe=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,de=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Zt=!!J.morphAttributes.position,Re=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color,He=ri;Y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(He=S.toneMapping);let Ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,fn=Ie!==void 0?Ie.length:0,qt=b.get(Y),Rn=E.state.lights;if(St===!0&&(Rt===!0||T!==L)){let nn=T===L&&Y.id===V;pt.setState(Y,T,nn)}let Me=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Rn.state.version||qt.outputColorSpace!==Dt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Yt||Y.fog===!0&&qt.fog!==Pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==pt.numPlanes||qt.numIntersection!==pt.numIntersection)||qt.vertexAlphas!==oe||qt.vertexTangents!==de||qt.morphTargets!==Zt||qt.morphNormals!==Re||qt.morphColors!==Ve||qt.toneMapping!==He||qt.morphTargetsCount!==fn)&&(Me=!0):(Me=!0,qt.__version=Y.version);let Zn=qt.currentProgram;Me===!0&&(Zn=Kt(Y,H,X));let gi=!1,ds=!1,zs=!1,Le=Zn.getUniforms(),cn=qt.uniforms;if(Mt.useProgram(Zn.program)&&(gi=!0,ds=!0,zs=!0),Y.id!==V&&(V=Y.id,ds=!0),gi||L!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Le.setValue(I,"projectionMatrix",T.projectionMatrix),Le.setValue(I,"viewMatrix",T.matrixWorldInverse);let Wi=Le.map.cameraPosition;Wi!==void 0&&Wi.setValue(I,Nt.setFromMatrixPosition(T.matrixWorld)),$t.logarithmicDepthBuffer&&Le.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Le.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,ds=!0,zs=!0)}if(qt.needsLights&&(Rn.state.directionalShadowMap.length>0&&Le.setValue(I,"directionalShadowMap",Rn.state.directionalShadowMap,z),Rn.state.spotShadowMap.length>0&&Le.setValue(I,"spotShadowMap",Rn.state.spotShadowMap,z),Rn.state.pointShadowMap.length>0&&Le.setValue(I,"pointShadowMap",Rn.state.pointShadowMap,z)),X.isSkinnedMesh){Le.setOptional(I,X,"bindMatrix"),Le.setOptional(I,X,"bindMatrixInverse");let nn=X.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Le.setValue(I,"boneTexture",nn.boneTexture,z))}X.isBatchedMesh&&(Le.setOptional(I,X,"batchingTexture"),Le.setValue(I,"batchingTexture",X._matricesTexture,z),Le.setOptional(I,X,"batchingIdTexture"),Le.setValue(I,"batchingIdTexture",X._indirectTexture,z),Le.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Le.setValue(I,"batchingColorTexture",X._colorsTexture,z));let Gi=J.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&Lt.update(X,J,Zn),(ds||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,Le.setValue(I,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=lv()),ds&&(Le.setValue(I,"toneMappingExposure",S.toneMappingExposure),qt.needsLights&&Ce(cn,zs),Pt&&Y.fog===!0&&Wt.refreshFogUniforms(cn,Pt),Wt.refreshMaterialUniforms(cn,Y,mt,Q,E.state.transmissionRenderTarget[T.id]),wr.upload(I,pe(qt),cn,z)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(wr.upload(I,pe(qt),cn,z),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Le.setValue(I,"center",X.center),Le.setValue(I,"modelViewMatrix",X.modelViewMatrix),Le.setValue(I,"normalMatrix",X.normalMatrix),Le.setValue(I,"modelMatrix",X.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let nn=Y.uniformsGroups;for(let Wi=0,ks=nn.length;Wi<ks;Wi++){let hu=nn[Wi];Ft.update(hu,Zn),Ft.bind(hu,Zn)}}return Zn}function Ce(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Cn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,H,J){let Y=b.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=H,b.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let J=b.get(T);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};let Gn=I.createFramebuffer();this.setRenderTarget=function(T,H=0,J=0){k=T,C=H,N=J;let Y=null,X=!1,Pt=!1;if(T){let Dt=b.get(T);if(Dt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(I.FRAMEBUFFER,Dt.__webglFramebuffer),D.copy(T.viewport),U.copy(T.scissor),O=T.scissorTest,Mt.viewport(D),Mt.scissor(U),Mt.setScissorTest(O),V=-1;return}else if(Dt.__webglFramebuffer===void 0)z.setupRenderTarget(T);else if(Dt.__hasExternalTextures)z.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let oe=T.depthTexture;if(Dt.__boundDepthTexture!==oe){if(oe!==null&&b.has(oe)&&(T.width!==oe.image.width||T.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Pt=!0);let Yt=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?Y=Yt[H][J]:Y=Yt[H],X=!0):T.samples>0&&z.useMultisampledRTT(T)===!1?Y=b.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[J]:Y=Yt,D.copy(T.viewport),U.copy(T.scissor),O=T.scissorTest}else D.copy(q).multiplyScalar(mt).floor(),U.copy($).multiplyScalar(mt).floor(),O=nt;if(J!==0&&(Y=Gn),Mt.bindFramebuffer(I.FRAMEBUFFER,Y)&&Mt.drawBuffers(T,Y),Mt.viewport(D),Mt.scissor(U),Mt.setScissorTest(O),X){let Dt=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,J)}else if(Pt){let Dt=H;for(let Xt=0;Xt<T.textures.length;Xt++){let Yt=b.get(T.textures[Xt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,J,Dt)}}else if(T!==null&&J!==0){let Dt=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,J)}V=-1},this.readRenderTargetPixels=function(T,H,J,Y,X,Pt,zt,Dt=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt){Mt.bindFramebuffer(I.FRAMEBUFFER,Xt);try{let Yt=T.textures[Dt],oe=Yt.format,de=Yt.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt),!$t.textureFormatReadable(oe)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(de)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&J>=0&&J<=T.height-X&&I.readPixels(H,J,Y,X,_t.convert(oe),_t.convert(de),Pt)}finally{let Yt=k!==null?b.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,H,J,Y,X,Pt,zt,Dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt)if(H>=0&&H<=T.width-Y&&J>=0&&J<=T.height-X){Mt.bindFramebuffer(I.FRAMEBUFFER,Xt);let Yt=T.textures[Dt],oe=Yt.format,de=Yt.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt),!$t.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,Pt.byteLength,I.STREAM_READ),I.readPixels(H,J,Y,X,_t.convert(oe),_t.convert(de),0);let Re=k!==null?b.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Re);let Ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cf(I,Ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pt),I.deleteBuffer(Zt),I.deleteSync(Ve),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,J=0){let Y=Math.pow(2,-J),X=Math.floor(T.image.width*Y),Pt=Math.floor(T.image.height*Y),zt=H!==null?H.x:0,Dt=H!==null?H.y:0;z.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,zt,Dt,X,Pt),Mt.unbindTexture()};let mi=I.createFramebuffer(),Dr=I.createFramebuffer();this.copyTextureToTexture=function(T,H,J=null,Y=null,X=0,Pt=0){let zt,Dt,Xt,Yt,oe,de,Zt,Re,Ve,He=T.isCompressedTexture?T.mipmaps[Pt]:T.image;if(J!==null)zt=J.max.x-J.min.x,Dt=J.max.y-J.min.y,Xt=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,oe=J.min.y,de=J.isBox3?J.min.z:0;else{let cn=Math.pow(2,-X);zt=Math.floor(He.width*cn),Dt=Math.floor(He.height*cn),T.isDataArrayTexture?Xt=He.depth:T.isData3DTexture?Xt=Math.floor(He.depth*cn):Xt=1,Yt=0,oe=0,de=0}Y!==null?(Zt=Y.x,Re=Y.y,Ve=Y.z):(Zt=0,Re=0,Ve=0);let Ie=_t.convert(H.format),fn=_t.convert(H.type),qt;H.isData3DTexture?(z.setTexture3D(H,0),qt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),qt=I.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),qt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let Rn=I.getParameter(I.UNPACK_ROW_LENGTH),Me=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zn=I.getParameter(I.UNPACK_SKIP_PIXELS),gi=I.getParameter(I.UNPACK_SKIP_ROWS),ds=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,He.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,He.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,de);let zs=T.isDataArrayTexture||T.isData3DTexture,Le=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let cn=b.get(T),Gi=b.get(H),nn=b.get(cn.__renderTarget),Wi=b.get(Gi.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,nn.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let ks=0;ks<Xt;ks++)zs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(T).__webglTexture,X,de+ks),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(H).__webglTexture,Pt,Ve+ks)),I.blitFramebuffer(Yt,oe,zt,Dt,Zt,Re,zt,Dt,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||b.has(T)){let cn=b.get(T),Gi=b.get(H);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,mi),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Dr);for(let nn=0;nn<Xt;nn++)zs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,X,de+nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,X),Le?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gi.__webglTexture,Pt,Ve+nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gi.__webglTexture,Pt),X!==0?I.blitFramebuffer(Yt,oe,zt,Dt,Zt,Re,zt,Dt,I.COLOR_BUFFER_BIT,I.NEAREST):Le?I.copyTexSubImage3D(qt,Pt,Zt,Re,Ve+nn,Yt,oe,zt,Dt):I.copyTexSubImage2D(qt,Pt,Zt,Re,Yt,oe,zt,Dt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Le?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(qt,Pt,Zt,Re,Ve,zt,Dt,Xt,Ie,fn,He.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(qt,Pt,Zt,Re,Ve,zt,Dt,Xt,Ie,He.data):I.texSubImage3D(qt,Pt,Zt,Re,Ve,zt,Dt,Xt,Ie,fn,He):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Pt,Zt,Re,zt,Dt,Ie,fn,He.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Pt,Zt,Re,He.width,He.height,Ie,He.data):I.texSubImage2D(I.TEXTURE_2D,Pt,Zt,Re,zt,Dt,Ie,fn,He);I.pixelStorei(I.UNPACK_ROW_LENGTH,Rn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zn),I.pixelStorei(I.UNPACK_SKIP_ROWS,gi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ds),Pt===0&&H.generateMipmaps&&I.generateMipmap(qt),Mt.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?z.setTextureCube(T,0):T.isData3DTexture?z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?z.setTexture2DArray(T,0):z.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){C=0,N=0,k=null,Mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var kn=Uint8Array,Cr=Uint16Array,cv=Int32Array,hd=new kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ud=new kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hv=new kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fd=function(i,t){for(var e=new Cr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new cv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},dd=fd(hd,2),pd=dd.b,uv=dd.r;pd[28]=258,uv[258]=28;var md=fd(ud,0),fv=md.b,rb=md.r,Nh=new Cr(32768);for(Se=0;Se<32768;++Se)zi=(Se&43690)>>1|(Se&21845)<<1,zi=(zi&52428)>>2|(zi&13107)<<2,zi=(zi&61680)>>4|(zi&3855)<<4,Nh[Se]=((zi&65280)>>8|(zi&255)<<8)>>1;var zi,Se,Ia=(function(i,t,e){for(var n=i.length,s=0,r=new Cr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Cr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Cr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Nh[f]>>l]=c}else for(o=new Cr(n),s=0;s<n;++s)i[s]&&(o[s]=Nh[a[i[s]-1]++]>>15-i[s]);return o}),Pa=new kn(288);for(Se=0;Se<144;++Se)Pa[Se]=8;var Se;for(Se=144;Se<256;++Se)Pa[Se]=9;var Se;for(Se=256;Se<280;++Se)Pa[Se]=7;var Se;for(Se=280;Se<288;++Se)Pa[Se]=8;var Se,gd=new kn(32);for(Se=0;Se<32;++Se)gd[Se]=5;var Se;var dv=Ia(Pa,9,1);var pv=Ia(gd,5,1),Fh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},li=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Uh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},mv=function(i){return(i+7)/8|0},gv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new kn(i.subarray(t,e))};var xv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ci=function(i,t,e){var n=new Error(t||xv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ci),!e)throw n;return n},_v=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,p=t.d,v=t.m,m=t.n;if(!s||h&&!d)return o?new kn(0):e.subarray(0,t.b||0);o&&(e=new kn(s*3));var g=function(Rt){var Ut=e.length;if(Rt>Ut){var Nt=new kn(Math.max(Ut*2,Rt));Nt.set(e),e=Nt}};do{if(!d){h=li(i,f,1);var y=li(i,f+1,3);if(f+=3,y)if(y==1)d=dv,p=pv,v=9,m=5;else if(y==2){var w=li(i,f,31)+257,A=li(i,f+10,15)+4,M=w+li(i,f+5,31)+1;f+=14;for(var S=new kn(M),P=new kn(19),C=0;C<A;++C)P[hv[C]]=li(i,f+C*3,7);f+=A*3;for(var N=Fh(P),k=(1<<N)-1,V=Ia(P,N,1),C=0;C<M;){var L=V[li(i,f,k)];f+=L&15;var _=L>>4;if(_<16)S[C++]=_;else{var D=0,U=0;for(_==16?(U=3+li(i,f,3),f+=2,D=S[C-1]):_==17?(U=3+li(i,f,7),f+=3):_==18&&(U=11+li(i,f,127),f+=7);U--;)S[C++]=D}}var O=S.subarray(0,w),G=S.subarray(w);v=Fh(O),m=Fh(G),d=Ia(O,v,1),p=Ia(G,m,1)}else ci(1);else{var _=mv(f)+4,x=i[_-4]|i[_-3]<<8,E=_+x;if(E>s){l&&ci(0);break}c&&g(u+x),e.set(i.subarray(_,Math.min(E,_+e.length-u)),u),t.b=u+=x,t.p=f=E*8,t.f=h;continue}if(f>a){l&&ci(0);break}}c&&g(u+131072);for(var Z=(1<<v)-1,it=(1<<m)-1,Q=f;;Q=f){var D=d[Uh(i,f)&Z],mt=D>>4;if(f+=D&15,f>a){l&&ci(0);break}if(D||ci(2),mt<256)e[u++]=mt;else if(mt==256){Q=f,d=null;break}else{var Ht=mt-254;if(mt>264){var C=mt-257,At=hd[C];Ht=li(i,f,(1<<At)-1)+pd[C],f+=At}var q=p[Uh(i,f)&it],$=q>>4;q||ci(3),f+=q&15;var G=fv[$];if($>3){var At=ud[$];G+=Uh(i,f)&(1<<At)-1,f+=At}if(f>a){l&&ci(0);break}c&&g(u+131072);var nt=u+Ht;if(u<G){var yt=r-G,St=Math.min(G,nt);for(yt+u<0&&ci(3);u<St;++u)e[u]=n[yt+u]}for(;u<nt;++u)e[u]=e[u-G]}}t.l=d,t.p=Q,t.b=u,t.f=h,d&&(h=1,t.m=v,t.d=p,t.n=m)}while(!h&&(c||u<e.length));return u!=e.length&&o?gv(e,0,u):e.subarray(0,u)};var vv=new kn(0);var yv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ci(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Mv=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function xd(i,t){var e=yv(i),n=i.length-e-8,s=Mv(i);return(n<0||s>n*1032)&&ci(6,"invalid gzip data"),_v(i.subarray(e,-8),{i:2},t&&t.out||new kn(s),t&&t.dictionary)}var bv=typeof TextDecoder!="undefined"&&new TextDecoder,Sv=0;try{bv.decode(vv,{stream:!0}),Sv=1}catch{}var wv={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array},Mn=(i,[t,e,n])=>new wv[n](i,t,e),Bh="./human/",zh="",wd=(i,t)=>{Bh=i,zh=t?"?v="+t:""};async function Ed(i,t=3){for(let e=1;;e++)try{let n=await fetch(Bh+i+zh);if(n.ok)return n;throw new Error(n.status+" "+i)}catch(n){if(e>=t)throw n;await new Promise(s=>setTimeout(s,400*e))}}var Ai=i=>Ed(i).then(t=>t.json());async function ki(i){let t=new Uint8Array(await(await Ed(i+".gz")).arrayBuffer()),e=t[0]===31&&t[1]===139?xd(t):t;return e.buffer.byteLength===e.byteLength?e.buffer:e.slice().buffer}function Td(i,t){for(let[e,n,,s]of Object.values(t)){if(s!=="planes"&&s!=="xyz")continue;let r=new Uint8Array(i,e,n*2),a=r.slice();if(s==="planes")for(let o=0;o<n;o++)r[o*2]=a[o],r[o*2+1]=a[n+o];else{let o=n/3;for(let l=0;l<3;l++)for(let c=0;c<o;c++){let h=l*o+c,f=(c*3+l)*2;r[f]=a[h],r[f+1]=a[n+h]}}}return i}function _d(i,t,e){let n=Mn(i,t[e+":g"]),s=new Uint32Array(n.length);for(let r=0,a=-1;r<n.length;r++)s[r]=a+=n[r];return{idx:s,d:Mn(i,t[e+":d"])}}var ut={ready:null,ok:!1};function Hn(){return ut.ready||(ut.ready=(async()=>{let[i,t,e,n,s,r,a,o,l,c,h,f,u]=await Promise.all([Ai("base.json"),ki("base.bin"),Ai("macros.json"),ki("macros.bin"),Ai("modifiers.json"),ki("modifiers.bin"),Ai("extra.json"),ki("extra.bin"),Ai("faces.json"),ki("faces.bin"),Ai("rig.json"),ki("skin.bin"),Ai("tex.json")]);[[t,i],[n,e],[r,s],[o,a],[c,l],[f,h]].forEach(([m,g])=>Td(m,g.layout));let d={},p=(m,g)=>Object.keys(g.layout).forEach(y=>{y.endsWith(":g")&&(d[y.slice(0,-2)]=_d(m,g.layout,y.slice(0,-2)))});p(n,e),p(r,s),p(o,a);let v={};return Object.keys(l.layout).forEach(m=>{m.endsWith(":g")&&(v[m.slice(0,-2)]=_d(c,l.layout,m.slice(0,-2)))}),Object.assign(ut,{N:i.vertexCount,quant:e.quant,T:d,FT:v,rig:h,tex:u,rest:Mn(t,i.layout.positions),src:Mn(t,i.layout.source),uv:Mn(t,i.layout.uv),idx:Mn(t,i.layout.indices),joints:Mn(f,h.layout.joints),weights:Mn(f,h.layout.weights),bones:h.bones,bi:Object.fromEntries(h.bones.map((m,g)=>[m.name,g])),ok:!0}),ut})(),ut.ready.catch(()=>{ut.ready=null})),ut.ready}var qn=(i,t,e)=>Math.max(t,Math.min(e,i)),vd=i=>((i||5.5)-5.5)/4.5,yd={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}},Ad=i=>i==="af"?"african":i==="ea"||i==="sea"||i==="pi"?"asian":"caucasian";function Md(i){return i<.5?[["min",1-i*2],["average",i*2]]:[["average",2-i*2],["max",i*2-1]]}function kh(i){let t=i.g,e=t.p,n=t.sex==="f",s=[],r=n?"female":"male",a=t.bulk||0,o=yd[t.eth]||yd.eu;for(let _ in o)s.push([`${_}-${r}-young`,o[_]]);let l=e.muscle||5,c=n?qn(.28+.055*l,.2,.84):qn(.1+.095*l,.12,1)-(e.build>8&&l<8?.18:0),h=n?0:qn((l-7)*.07,0,.21)+qn(a*.075,0,.5),f=qn(.5+vd(e.build)*(n?.34:.5),.05,1);for(let[_,x]of Md(c))for(let[E,w]of Md(f))x*w>.005&&s.push([`universal-${r}-young-${_}muscle-${E}weight`,x*w]);let u=f>.8?(f-.8)*2.6:f<.3?-(.3-f)*2.2:0;u&&!a&&s.push([`universal-${r}-young-averagemuscle-${u>0?"max":"min"}weight`,Math.abs(u)],[`universal-${r}-young-averagemuscle-averageweight`,-Math.abs(u)]);let d=1-qn((f-.72)/.28,0,1);s.push([`macrodetails/proportions/${r}-young-${c>.75?"max":"average"}muscle-averageweight-idealproportions`,((n?.5:.55)*d+.06)*qn(c*1.5,.2,1)]),n||(s.push(["torso/torso-vshape-incr",.25*d*qn(c,.3,1)+a*.05],["torso/torso-muscle-pectoral-incr",.18*c+a*.1],["torso/torso-muscle-dorsi-incr",a*.16]),f<.62&&s.push(["stomach/stomach-tone-incr",qn(c-.45,0,.55)])),f>.85&&c<.85&&s.push(["stomach/stomach-pregnant-incr",(f-.85)*3.2],["neck/neck-double-incr",(f-.85)*3]),h>.01&&s.push([`universal-${r}-young-maxmuscle-averageweight`,h],[`universal-${r}-young-averagemuscle-averageweight`,-h]);let p=(_,x,E,w=1)=>{let A=vd(e[_])*w,M=A<0?x:E;M&&Math.abs(A)>.02&&[].concat(M).forEach(S=>s.push([S,Math.abs(A)]))},v=_=>[_.replace("/","/l-"),_.replace("/","/r-")],m=.62;p("faceW","head/head-scale-horiz-decr","head/head-scale-horiz-incr",m),p("faceLen","head/head-scale-vert-decr","head/head-scale-vert-incr",m*.8),p("jaw",["chin/chin-width-decr","chin/chin-triangle"],["chin/chin-width-incr","head/head-square"],.55),p("eyeSize",v("eyes/eye-scale-decr"),v("eyes/eye-scale-incr"),m*.9),p("eyeSpace",v("eyes/eye-trans-in"),v("eyes/eye-trans-out"),m*.7),p("eyeTilt",v("eyes/eye-corner1-down"),v("eyes/eye-corner1-up"),m),p("eyeHeight",v("eyes/eye-trans-up"),v("eyes/eye-trans-down"),m*.5),p("noseSize","nose/nose-volume-decr","nose/nose-volume-incr",.8),p("noseSize","nose/nose-scale-depth-decr","nose/nose-scale-depth-incr",.4),p("noseWidth","nose/nose-scale-horiz-decr","nose/nose-scale-horiz-incr",.65),p("noseHeight","nose/nose-scale-vert-incr","nose/nose-scale-vert-decr",.5),p("mouthW","mouth/mouth-scale-horiz-decr","mouth/mouth-scale-horiz-incr",.7),p("lip",["mouth/mouth-upperlip-volume-decr","mouth/mouth-lowerlip-volume-decr"],["mouth/mouth-upperlip-volume-incr","mouth/mouth-lowerlip-volume-incr"],.6),p("mouthHeight","mouth/mouth-trans-up","mouth/mouth-trans-down",.5),p("smile","mouth/mouth-angles-down","mouth/mouth-angles-up",.6),p("earSize",v("ears/ear-scale-decr"),v("ears/ear-scale-incr"),.8),p("browTilt","eyebrows/eyebrows-angle-down","eyebrows/eyebrows-angle-up",.8),n||s.push(["eyebrows/eyebrows-angle-up",.25],["cheek/l-cheek-bones-incr",.35],["cheek/r-cheek-bones-incr",.35]);let g=t.age||30;g>42&&s.push(["head/head-age-incr",qn((g-42)/40,0,1)],["mouth/mouth-laugh-lines-in",qn((g-42)/40,0,.8)],...v("eyes/eye-bag-incr").map(_=>[_,qn((g-42)/45,0,.8)])),f<.35?s.push(["head/head-fat-decr",.5]):f>.8&&s.push(["head/head-fat-incr",(f-.8)*4]);let y={angry:[["browDownLeft",.9],["browDownRight",.9],["mouthPressLeft",.4],["mouthPressRight",.4]],stern:[["browDownLeft",.55],["browDownRight",.55]],snarl:[["browDownLeft",1],["browDownRight",1],["ey_eh_uh_04",.55],["cheekSquintLeft",.7],["cheekSquintRight",.7]],smirk:[["mouthSmileLeft",.6],["browDownRight",.3]],grin:[["mouthSmileLeft",.7],["mouthSmileRight",.7],["cheekSquintLeft",.5],["cheekSquintRight",.5]],sad:[["browInnerUp",.6],["mouthFrownLeft",.7],["mouthFrownRight",.7]],calm:[]}[t.expr]||[["browDownLeft",.4],["browDownRight",.4]];return{S:s,ex:y,mu:c,we:f,F:n}}function Hh(i){let t=i.p,e=(n,s,r)=>s*Math.pow(r/s,(n-1)/9);return{leg:e(t.legLen,.84,1.19),arm:t.armLen>=10?1.3:e(t.armLen,.86,1.16),head:e(t.headSize,.88,1.2),sh:e(t.shoulder,.88,1.16),neck:e(t.neck,.78,1.24)}}function Vh(i,t){let e=new Float32Array(ut.rest);for(let[n,s]of i){let r=ut.T[n];if(!r||!s)continue;let a=s*ut.quant,o=r.d;for(let l=0;l<r.idx.length;l++){let c=r.idx[l]*3;e[c]+=o[l*3]*a,e[c+1]+=o[l*3+1]*a,e[c+2]+=o[l*3+2]*a}}for(let[n,s]of t){let r=ut.FT[n];if(!r)continue;let a=s*ut.quant;for(let o=0;o<r.idx.length;o++){let l=r.idx[o]*3;for(let c=0;c<3;c++)e[l+c]+=r.d[o*3+c]*a}}return e}var bd=(i,t)=>{let e=[0,0,0];return t.forEach(n=>{for(let s=0;s<3;s++)e[s]+=i[n*3+s]/t.length}),e},Sd=(i,t)=>t.cube?bd(i,ut.rig.cubes[t.cube]):bd(i,t.mean);function Gh(i,t){let e=ut.bones,n=e.length,s=e.map(f=>Sd(i,f.head)),r=e.map(f=>Sd(i,f.tail)),a=[],o=[];e.forEach((f,u)=>{let d=f.name,p=[0,1,2].map(E=>r[u][E]-s[u][E]),v=Math.hypot(...p)||1,m=1,g=1,y=1;/^(thigh|calf)/.test(d)?m=t.leg:/^(upperarm|lowerarm)/.test(d)?m=t.arm:d==="neck_01"?m=t.neck:/^(head|eye_)/.test(d)?g=t.head:/^clavicle/.test(d)?m=t.sh:d==="spine_03"?y=1+(t.sh-1)*.6:d==="spine_02"&&(y=1+(t.sh-1)*.3);let _=p.map(E=>E/v),x=[];for(let E=0;E<3;E++)for(let w=0;w<3;w++)x.push((E===w?g:0)+(m-1)*_[E]*_[w]);if(x[0]*=y,o.push(x),f.parent<0)a.push(s[u].slice());else{let E=o[f.parent],w=[0,1,2].map(A=>s[u][A]-s[f.parent][A]);a.push([0,1,2].map(A=>a[f.parent][A]+E[A*3]*w[0]+E[A*3+1]*w[1]+E[A*3+2]*w[2]))}});let l=ut.joints,c=ut.weights,h=new Float32Array(i.length);for(let f=0;f<ut.N;f++){let u=i[f*3],d=i[f*3+1],p=i[f*3+2],v=0,m=0,g=0,y=0;for(let _=0;_<4;_++){let x=c[f*4+_];if(!x)continue;let E=l[f*4+_],w=s[E],A=o[E],M=a[E],S=u-w[0],P=d-w[1],C=p-w[2];y+=x,v+=x*(M[0]+A[0]*S+A[1]*P+A[2]*C),m+=x*(M[1]+A[3]*S+A[4]*P+A[5]*C),g+=x*(M[2]+A[6]*S+A[7]*P+A[8]*C)}y<.5?(h[f*3]=u,h[f*3+1]=d,h[f*3+2]=p):(h[f*3]=v/y,h[f*3+1]=m/y,h[f*3+2]=g/y)}return{P:h,heads:a}}var Ev=new xa,$l=new Map;function Ci(i,t=!0){let e=i+t;if($l.has(e))return $l.get(e);let n={t:null,p:null};return n.p=new Promise((s,r)=>{n.t=Ev.load(Bh+"tex/"+i+zh,a=>s(a),void 0,()=>r(new Error("tex "+i)))}),n.t.colorSpace=t?Ge:oi,n.t.flipY=!0,n.t.anisotropy=4,$l.set(e,n),n.p.catch(()=>$l.delete(e)),n}var Jl=new Map;function Cd(i){if(!Jl.has(i)){let t=(async()=>{let[e,n]=await Promise.all([Ai(`items/${i}.json`),ki(`items/${i}.bin`)]),s=e.layout;return Td(n,s),{id:i,info:e,source:Mn(n,s.source),uv:Mn(n,s.uv),idx:Mn(n,s.indices),refs:Mn(n,s.refs),w:Mn(n,s.weights),off:Mn(n,s.offsets),hides:Mn(n,s.delete)}})();Jl.set(i,t),t.catch(()=>Jl.delete(i))}return Jl.get(i)}function Da(i,t){let e=i.info.scale,n=(h,f)=>e[h]?Math.abs(t[e[h][0]*3+f]-t[e[h][1]*3+f])/e[h][2]:1,s=[n("x",0),n("y",1),n("z",2)],r=i.info.vertexCount,a=new Float32Array(r*3),o=i.refs,l=i.w,c=i.off;for(let h=0;h<r;h++)for(let f=0;f<3;f++)a[h*3+f]=l[h*3]*t[o[h*3]*3+f]+l[h*3+1]*t[o[h*3+1]*3+f]+l[h*3+2]*t[o[h*3+2]*3+f]+c[h*3+f]*s[f];return a}function Rd(i){if(i.skin)return i.skin;let t=i.info.vertexCount,e=new Uint16Array(t*4),n=new Float32Array(t*4);for(let s=0;s<t;s++){let r=new Map;for(let l=0;l<3;l++){let c=i.refs[s*3+l],h=Math.max(0,i.w[s*3+l]);for(let f=0;f<4;f++){let u=ut.weights[c*4+f]*h;u>0&&r.set(ut.joints[c*4+f],(r.get(ut.joints[c*4+f])||0)+u)}}let a=[...r].sort((l,c)=>c[1]-l[1]).slice(0,4),o=a.reduce((l,c)=>l+c[1],0)||1;a.forEach(([l,c],h)=>{e[s*4+h]=l,n[s*4+h]=c/o})}return i.skin={J:e,W:n}}function La(i,t,e,n,s,r,a){let o=n.length,l=new Float32Array(o*3),c=new Uint16Array(o*4),h=new Float32Array(o*4),f=a?new Float32Array(o*3):null;for(let m=0;m<o;m++){let g=n[m];for(let y=0;y<3;y++)l[m*3+y]=i[g*3+y],f&&(f[m*3+y]=a[g*3+y]);for(let y=0;y<4;y++)c[m*4+y]=t[g*4+y],h[m*4+y]=e[g*4+y]}let u=new De;u.setAttribute("position",new Ae(l,3)),u.setAttribute("uv",new Ae(s,2)),u.setAttribute("skinIndex",new Ae(c,4)),u.setAttribute("skinWeight",new Ae(h,4)),f&&u.setAttribute("aRest",new Ae(f,3));let d=i.length/3,p=new Float32Array(d*3);for(let m=0;m<r.length;m+=3){let g=n[r[m]]*3,y=n[r[m+1]]*3,_=n[r[m+2]]*3,x=i[y]-i[g],E=i[y+1]-i[g+1],w=i[y+2]-i[g+2],A=i[_]-i[g],M=i[_+1]-i[g+1],S=i[_+2]-i[g+2],P=E*S-w*M,C=w*A-x*S,N=x*M-E*A;for(let k of[g,y,_])p[k]+=P,p[k+1]+=C,p[k+2]+=N}let v=new Float32Array(o*3);for(let m=0;m<o;m++){let g=n[m]*3,y=Math.hypot(p[g],p[g+1],p[g+2])||1;v[m*3]=p[g]/y,v[m*3+1]=p[g+1]/y,v[m*3+2]=p[g+2]/y}return u.setAttribute("normal",new Ae(v,3)),u.setIndex(new Ae(r,1)),u}function Tv(){if(ut.adj)return ut.adj;let i=Array.from({length:ut.N},()=>new Set),t=ut.src,e=ut.idx;for(let n=0;n<e.length;n+=3){let s=t[e[n]],r=t[e[n+1]],a=t[e[n+2]];i[s].add(r).add(a),i[r].add(s).add(a),i[a].add(s).add(r)}return ut.adj=i.map(n=>[...n])}function Wh(i,t,e){let n=Tv(),s=new Float32Array(i),r=[];for(let o of new Set(ut.src))t(ut.rest[o*3],ut.rest[o*3+1],ut.rest[o*3+2])&&r.push(o);let a=new Float32Array(r.length*3);for(let o=0;o<e;o++)r.forEach((l,c)=>{let h=n[l];for(let f=0;f<3;f++){let u=0;for(let d of h)u+=s[d*3+f];a[c*3+f]=s[l*3+f]*.35+u/h.length*.65}}),r.forEach((l,c)=>{s[l*3]=a[c*3],s[l*3+1]=a[c*3+1],s[l*3+2]=a[c*3+2]});return s}var Oh=null;function Av(){if(Oh)return Oh;let i=ut.rest,t=ut.src,e=ut.idx,n=new Float32Array(ut.N);for(let l=0;l<e.length;l+=3){let c=t[e[l]]*3,h=t[e[l+1]]*3,f=t[e[l+2]]*3,u=Math.abs((i[h]-i[c])*(i[f+1]-i[c+1])-(i[f]-i[c])*(i[h+1]-i[c+1]));n[c/3]+=u,n[h/3]+=u,n[f/3]+=u}let s=[...new Set(t)].filter(l=>i[l*3+2]>.12&&Math.abs(i[l*3])<2&&i[l*3+1]>1.7&&i[l*3+1]<5.3),r=(l,c,h)=>{let f=Math.max(0,Math.min(1,(h-l)/(c-l)));return f*f*(3-2*f)},a=.4,o=[];for(let l of s){let c=i[l*3],h=i[l*3+1],f=i[l*3+2],u=r(1.72,1.3,Math.abs(c))*r(2.1,2.75,h)*r(5.2,4.2,h)*r(.2,.55,f);if(u<.004)continue;let d=0,p=0,v=0,m=0,g=0,y=0,_=[];for(let M of s){let S=i[M*3]-c,P=i[M*3+1]-h,C=S*S+P*P;if(C>a*a*7)continue;let N=n[M]*Math.exp(-C/(2*a*a));N<1e-7||(_.push([M,N,S,P]),d+=N,p+=N*S,v+=N*P,m+=N*S*S,g+=N*S*P,y+=N*P*P)}let x=m*y-g*g,E=g*v-p*y,w=p*g-m*v,A=d*x+p*E+v*w;o.push([l,u,Int32Array.from(_,M=>M[0]),Float32Array.from(_,M=>M[1]*(x+E*M[2]+w*M[3])/A)])}return Oh=o}function Xh(i,t=1){let e=i;for(let n=0;n<t;n++){let s=new Float32Array(e);for(let[r,a,o,l]of Av()){let c=0,h=0,f=0;for(let u=0;u<o.length;u++){let d=o[u]*3,p=l[u];c+=e[d]*p,h+=e[d+1]*p,f+=e[d+2]*p}s[r*3]+=(c-e[r*3])*a,s[r*3+1]+=(h-e[r*3+1])*a,s[r*3+2]+=(f-e[r*3+2])*a}e=s}return e}var qh=(i,t)=>t?Xh(i,2):i;var ln=(i=0,t=0,e=0)=>new F(i,t,e),Kl=()=>new ze,Fe={ready:null};function ui(){return Fe.ready||(Fe.ready=(async()=>{let[i,t]=await Promise.all([Ai("moves.json"),ki("moves.bin")]);Fe.bones=i.bones,Fe.par=i.parents,Fe.fps=i.fps,Fe.clips={};for(let e in i.clips){let n=i.clips[e];Fe.clips[e]=Object.assign({},n,{q:new Int16Array(t,n.q[0],n.q[1]),r:new Int16Array(t,n.r[0],n.r[1]),dur:(n.n-1)/i.fps})}for(let e in Fe.clips)Rv(Fe.clips[e],Cv[e]||(Fe.clips[e].e?.75:1.3));return Iv(),Fe})())}var Cv={guard:2.2,hurt:2.2,idle:3,limp:1.8,run:1};function Rv(i,t){let e=i.n,n=Math.ceil(t*2.5),s=[];for(let l=-n;l<=n;l++)s.push(Math.exp(-l*l/(2*t*t)));let r=l=>i.loop?(l%(e-1)+(e-1))%(e-1):i.pp?(l=(l%(2*e-2)+2*e-2)%(2*e-2),l>e-1?2*e-2-l:l):Math.max(0,Math.min(e-1,l)),a=new Float32Array(i.q.length),o=new Float32Array(i.r.length);for(let l=0;l<e;l++){for(let h=0;h<Vn;h++){let f=(l*Vn+h)*4,u=0,d=0,p=0,v=0;for(let g=-n;g<=n;g++){let y=(r(l+g)*Vn+h)*4,_=i.q[f]*i.q[y]+i.q[f+1]*i.q[y+1]+i.q[f+2]*i.q[y+2]+i.q[f+3]*i.q[y+3],x=_<0?-s[g+n]:s[g+n];u+=i.q[y]*x,d+=i.q[y+1]*x,p+=i.q[y+2]*x,v+=i.q[y+3]*x}let m=Math.hypot(u,d,p,v)||1;a[f]=u/m,a[f+1]=d/m,a[f+2]=p/m,a[f+3]=v/m}let c=0;for(let h=-n;h<=n;h++){let f=r(l+h)*4;c+=s[h+n];for(let u=0;u<4;u++)o[l*4+u]+=i.r[f+u]*s[h+n]}for(let h=0;h<4;h++)o[l*4+h]/=c}i.q=a,i.r=o}function Iv(){let i=Fe.clips.idle,t=hs(),e=i.n;for(let s=0;s<Vn;s++){let r=0,a=0,o=0,l=0;for(let c=0;c<e;c++){let h=(c*Vn+s)*4,f=i.q[s*4]*i.q[h]+i.q[s*4+1]*i.q[h+1]+i.q[s*4+2]*i.q[h+2]+i.q[s*4+3]*i.q[h+3],u=f<0?-1:1;r+=i.q[h]*u,a+=i.q[h+1]*u,o+=i.q[h+2]*u,l+=i.q[h+3]*u}t.q[s].set(r,a,o,l).normalize()}for(let s=0;s<4;s++){let r=0;for(let a=0;a<e;a++)r+=i.r[a*4+s];t.r[s]=r/e/4e3}t.r[0]=t.r[2]=0;let n=(s,r)=>{let a=t.q[Fe.bones.indexOf(s)];un.setFromEuler(Dd.set(r,0,0)),a.premultiply(un)};n("spine_01",-.03),n("spine_02",-.05),n("spine_03",-.05),n("neck_01",.05),n("head",.04),Rr.idle={_o:t},delete Fe.clips.idle}var Vn=22,Ze=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),un=Kl(),Ds=Kl(),Id=Kl(),Pd=ln(),Ps=ln(),Pv=ln(),Dv=new Qt,Dd=new Ue;function Ld(i,t,e){let n,s=i.n-1;n=t*Fe.fps,i.loop?n=(n%s+s)%s:i.pp?n=s*(1-Math.cos(Math.PI*n/s))/2:n=Math.max(0,Math.min(s,n));let r=Math.floor(n),a=n-r,o=Math.min(s,r+1);for(let l=0;l<Vn;l++){let c=(r*Vn+l)*4,h=(o*Vn+l)*4;un.set(i.q[c],i.q[c+1],i.q[c+2],i.q[c+3]).normalize(),Ds.set(i.q[h],i.q[h+1],i.q[h+2],i.q[h+3]).normalize(),e.q[l].slerpQuaternions(un,Ds,a)}for(let l=0;l<4;l++)e.r[l]=(i.r[r*4+l]*(1-a)+i.r[o*4+l]*a)/4e3;return e}var hs=()=>({q:Array.from({length:Vn},Kl),r:[0,1.1,0,0]}),Rr={};function Lv(i){let t=hs();return Fe.bones.forEach((e,n)=>{let s=i[e];s?t.q[n].setFromEuler(new Ue(s[0]*Math.PI/180,(s[1]||0)*Math.PI/180,(s[2]||0)*Math.PI/180,"YXZ")):t.q[n].identity()}),t.r=i.root||[0,1.1,0,0],t}var hi=class{constructor(t){this.f=t,this.cur=hs(),this.from=hs(),this.out=hs(),this.clip=null,this.t=0,this.speed=1,this.fade=0,this.ft=1,this.base=ln(),this.yaw=0,this.scale=1,this.spr={},["spine","neck","pelvis"].forEach(e=>this.spr[e]={p:ln(),v:ln()}),this.ik=[],this.look=null,this.lookW=0,this.rootK=1,this.off=ln(),this.offFrom=ln(),this.y=0,this.lie=0,this.tremble=0,this.roll=0,this.slump=0,this.idx=Fe.bones.map(e=>t.bone(e)),this.play("guard",{fade:0}),this.t=Math.random()*3}play(t,e={}){var r,a,o;let n=typeof t=="string"?Fe.clips[t]:null,s=n?null:typeof t=="string"?Rr[t]:t;if(!(!n&&!s)){for(let l=0;l<Vn;l++)this.from.q[l].copy(this.out.q[l]);for(let l=0;l<4;l++)this.from.r[l]=this.out.r[l];return this.offFrom.copy(this.off),this.clip=n,this.name=typeof t=="string"?t:"pose",this.pose=s?s._o||(s._o=Lv(s)):null,this.t=e.t||0,this.speed=(r=e.speed)!=null?r:1,this.fade=(a=e.fade)!=null?a:.18,this.ft=0,this.rootK=(o=e.root)!=null?o:1,this.end=e.end,this.onEnd=e.onEnd||null,this.hold=e.hold,this.t0=e.t||0,this}}hit(t,e=1,n=0){let s=this.spr,r=e;t==="head"?(s.neck.v.x-=9*r,s.neck.v.y+=n*9*r,s.neck.v.z+=n*3*r,s.spine.v.x-=4*r,s.spine.v.y+=n*4*r):t==="gut"?(s.spine.v.x+=9*r,s.neck.v.x+=5*r,s.pelvis.v.x-=2.5*r):t==="leg"?(s.pelvis.v.z+=(n||1)*4*r,s.spine.v.z-=(n||1)*3*r,s.spine.v.x+=2*r):(s.spine.v.x-=5*r,s.spine.v.y+=n*7*r,s.neck.v.x-=5*r)}update(t){var v,m,g,y;let e=this.f,n=this.out;if(this.clip){this.t+=t*this.speed,Ld(this.clip,this.t,this.cur);let _=(v=this.end)!=null?v:this.clip.dur;if(!this.clip.loop&&!this.clip.pp&&this.t>=_){this.end!=null&&(this.t=_);let x=this.onEnd;x&&(this.onEnd=null,x())}}else{this.t+=t;for(let _=0;_<Vn;_++)this.cur.q[_].copy(this.pose.q[_]);for(let _=0;_<4;_++)this.cur.r[_]=this.pose.r[_]}this.ft+=t;let s=this.fade>0?Ze(this.ft/this.fade):1;for(let _=0;_<Vn;_++)n.q[_].slerpQuaternions(this.from.q[_],this.cur.q[_],s);for(let _=0;_<4;_++)n.r[_]=this.from.r[_]+(this.cur.r[_]-this.from.r[_])*s;for(let _ in this.spr){let x=this.spr[_],E=_==="neck"?170:130,w=_==="neck"?15:13,A=Math.max(1,Math.ceil(t/.008)),M=t/A;for(let P=0;P<A;P++)x.v.addScaledVector(x.p,-E*M).multiplyScalar(Math.exp(-w*M)),x.p.addScaledVector(x.v,M);let S=_==="neck"?.75:.6;x.p.clampLength(0,S)}for(let _=0;_<Vn;_++)this.idx[_].quaternion.copy(n.q[_]);let r=(_,x,E)=>{let w=e.bone(_);un.setFromEuler(new Ue(x.p.x*E,x.p.y*E,x.p.z*E)),w.quaternion.premultiply(un)};r("spine_01",this.spr.spine,.35),r("spine_02",this.spr.spine,.35),r("spine_03",this.spr.spine,.35),r("neck_01",this.spr.neck,.5),r("head",this.spr.neck,.6),r("pelvis",this.spr.pelvis,.5),this.slump&&(un.setFromEuler(new Ue(this.slump*.35,0,0)),e.bone("spine_02").quaternion.premultiply(un),e.bone("neck_01").quaternion.premultiply(un));{this.bp=(this.bp||0)+t*(this.breath||(this.name==="idle"?1.5:2.2));let _=Math.sin(this.bp+.35*Math.sin(this.bp)),x=_*(this.name==="idle"?.017:.012*(this.breathA||1)),E=(w,A,M)=>{un.setFromEuler(Dd.set(A,0,M||0)),e.bone(w).quaternion.premultiply(un)};E("spine_02",-x*.5),E("spine_03",-x),E("neck_01",x*1.1),E("clavicle_l",0,x*1.5),E("clavicle_r",0,-x*1.5),E("upperarm_l",x*.6,-x*1.3),E("upperarm_r",x*.6,x*1.3)}if(this.tremble){let _=this.tremble;un.setFromEuler(new Ue(Math.sin(performance.now()/23)*.03*_,Math.sin(performance.now()/31)*.03*_,0)),e.bone("spine_01").quaternion.premultiply(un)}let a=e.leg,o=e.bone("pelvis"),l=e.bones[0];this.off.set(n.r[0]*a*this.rootK,0,n.r[2]*a*this.rootK);let c=l.userData.rest;l.position.copy(c);let h=o.userData.rest;o.position.set(h.x,h.y,h.z),e.root.position.copy(this.base),e.root.rotation.set(0,this.yaw,0),e.root.scale.setScalar(this.scale),e.body.position.set(0,0,0),e.root.updateMatrixWorld(!0);let f=this.scale/e.H,u=1e9,d=1/f,p=this.base.y;for(let _ of this.lowSet||Uv){let x=e.bone(_),E=(x.matrixWorld.elements[13]-p)*d,w=(g=(m=e.radius[_])!=null?m:Nv[_])!=null?g:.5;E-w<u&&(u=E-w)}if(l.position.y=c.y-u+(n.r[3]||0)*a+this.y,l.position.x=c.x+this.off.x,l.position.z=c.z+this.off.z,l.updateMatrixWorld(!0),this.look&&this.lookW>0){let _=e.bone("head");_.getWorldPosition(Pd),Ps.copy(this.look).sub(Pd),e.root.worldToLocal(Pv.copy(this.look)),_.parent.getWorldQuaternion(un).invert(),Ps.applyQuaternion(un);let x=Math.atan2(Ps.x,Ps.z),E=-Math.atan2(Ps.y,Math.hypot(Ps.x,Ps.z));Ds.setFromEuler(new Ue(Math.max(-.5,Math.min(.55,E)),Math.max(-1,Math.min(1,x)),0,"YXZ")),_.quaternion.slerp(Ds,this.lookW*.8),_.updateMatrixWorld(!0)}if(this.pose&&Fv.has(this.name)&&this.ft>.02)for(let _ of["l","r"]){if(e.stump.leg[_==="r"?0:1])continue;let x=e.bone("foot_"+_),E=x.getWorldPosition(ln()),w=this.base.y+((y=e.radius["foot_"+_])!=null?y:e.radius.foot_l)*f;E.y>w+.004*this.scale&&(E.y=w,this.solve({chain:["thigh_"+_,"calf_"+_,"foot_"+_],target:E,w:Math.min(1,this.ft/.12)}))}for(let _ of this.ik)_.w>0&&this.solve(_)}solve(t){let e=this.f,[n,s,r]=t.chain.map(A=>e.bone(A)),a=n.getWorldPosition(ln()),o=s.getWorldPosition(ln()),l=r.getWorldPosition(ln()),c=a.distanceTo(o),h=o.distanceTo(l),f=l.clone().lerp(t.target,t.w),u=f.clone().sub(a),d=Math.max(Math.abs(c-h)*1.01,Math.min((c+h)*.998,u.length()));u.normalize();let p=o.clone().sub(a),v=p.clone().addScaledVector(u,-p.dot(u));v.lengthSq()<1e-8&&v.set(0,-1,0).addScaledVector(u,u.y),v.normalize();let m=(c*c+d*d-h*h)/(2*c*d),g=Math.sqrt(Math.max(0,1-m*m)),y=a.clone().addScaledVector(u,c*m).addScaledVector(v,c*g),_=a.clone().addScaledVector(u,d),x=(A,M,S)=>{un.setFromUnitVectors(M.normalize(),S.normalize()),A.getWorldQuaternion(Ds),Ds.premultiply(un),A.parent.getWorldQuaternion(Id).invert(),A.quaternion.copy(Id.multiply(Ds)),A.updateMatrixWorld(!0)};x(n,o.clone().sub(a),y.clone().sub(a));let E=s.getWorldPosition(ln()),w=r.getWorldPosition(ln());x(s,w.sub(E),_.clone().sub(E))}wpos(t,e=ln()){return this.f.bone(t).getWorldPosition(e)}},Fv=new Set(["grab","butt0","butt1","ram0","ram1","fold","reel","drag","groin","dive"]),Uv=["foot_l","foot_r","ball_l","ball_r","pelvis","spine_03","head","calf_l","calf_r","hand_l","hand_r","lowerarm_l","lowerarm_r"],Nv={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};function Yh(i,t,e){let n=Fe.clips[t],s=i.f,r=hs();Ld(n,n.c,r);let a=i.idx.map(f=>f.quaternion.clone());i.idx.forEach((f,u)=>f.quaternion.copy(r.q[u]));let o=s.bone(e||n.e),l=new Qt,c=[];for(let f=o;f&&f!==s.body;f=f.parent)c.unshift(f);l.identity();for(let f of c){let u=f===s.bones[0]?ln(r.r[0]*s.leg,0,r.r[2]*s.leg):f.userData.rest;l.multiply(Dv.compose(u,f.quaternion,ln(1,1,1)))}i.idx.forEach((f,u)=>f.quaternion.copy(a[u]));let h=l.elements;return ln(h[12],h[13],h[14]).multiplyScalar(i.scale/s.H)}var Zh=new Map;function Ov(i,t=256){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new Ni(e);return n.wrapS=n.wrapT=Qi,n.anisotropy=4,n}var Ir=i=>()=>(i=i*16807%2147483647)/2147483647;function jl(i,t,e,n,s,r,a=.25){let o=Ir(r);for(let l=0;l<s;l++){let c=Math.floor(e+(n-e)*o());i.fillStyle=`rgba(${c},${c},${c},${a})`;let h=1+o()*3;i.fillRect(o()*t,o()*t,h,h)}}var Bv={mail(i,t,e){i.fillStyle=e?"#000":"#55585e",i.fillRect(0,0,t,t);let n=8,s=t/n;for(let r=-1;r<=n*2;r++)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2;i.lineWidth=s*.17;let c=i.createLinearGradient(o,l-s*.4,o,l+s*.4);e?(c.addColorStop(0,"#fff"),c.addColorStop(1,"#555")):(c.addColorStop(0,"#e4e6ea"),c.addColorStop(1,"#8b8e94")),i.strokeStyle=c,i.beginPath(),i.ellipse(o,l,s*.4,s*.34,0,0,7),i.stroke()}},scale(i,t,e){i.fillStyle=e?"#000":"#222",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=n*2;r>=-2;r--)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2,c=i.createLinearGradient(0,l,0,l+s);e?(c.addColorStop(0,"#222"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#999")):(c.addColorStop(0,"#777"),c.addColorStop(.75,"#fff"),c.addColorStop(1,"#aaa")),i.fillStyle=c,i.strokeStyle="#111",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-s*.49,l),i.lineTo(o-s*.49,l+s*.55),i.quadraticCurveTo(o-s*.4,l+s*.95,o,l+s),i.quadraticCurveTo(o+s*.4,l+s*.95,o+s*.49,l+s*.55),i.lineTo(o+s*.49,l),i.closePath(),i.fill(),i.stroke(),i.fillStyle=e?"#fff":"#ddd",i.beginPath(),i.arc(o,l+s*.62,s*.05,0,7),i.fill()}},leather(i,t,e){i.fillStyle=e?"#888":"#d8d8d8",i.fillRect(0,0,t,t),jl(i,t,e?30:90,255,9e3,7,.16);let n=Ir(5);i.lineCap="round";for(let s=0;s<70;s++){i.strokeStyle=e?"rgba(0,0,0,.35)":"rgba(40,25,15,.18)",i.lineWidth=.6+n()*1.6;let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}},quilt(i,t,e){i.fillStyle=e?"#000":"#c9c9c9",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=-1;r<=n;r++)for(let a=-1;a<=n;a++)for(let o of[0,.5]){let l=(a+.5+o)*s,c=(r+.5+o)*s,h=i.createRadialGradient(l,c,0,l,c,s*.5);h.addColorStop(0,"#fff"),h.addColorStop(1,e?"rgba(60,60,60,1)":"rgba(150,150,150,1)"),i.fillStyle=h,i.beginPath(),i.moveTo(l,c-s*.48),i.lineTo(l+s*.48,c),i.lineTo(l,c+s*.48),i.lineTo(l-s*.48,c),i.fill()}jl(i,t,90,255,4e3,3,.12)},cloth(i,t,e){i.fillStyle=e?"#777":"#ddd",i.fillRect(0,0,t,t);for(let n=0;n<t;n+=4)i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(255,255,255,.25)",i.fillRect(n,0,2,t),i.fillStyle=e?"rgba(0,0,0,.45)":"rgba(0,0,0,.12)",i.fillRect(0,n,t,2);jl(i,t,60,255,5e3,11,.14)},fur(i,t,e){i.fillStyle=e?"#444":"#8a8a8a",i.fillRect(0,0,t,t);let n=Ir(9);for(let s=0;s<5200;s++){let r=Math.floor(60+195*n());i.strokeStyle=`rgba(${r},${r},${r},.55)`,i.lineWidth=.8+n();let a=n()*t,o=n()*t;for(let[l,c]of[[0,0],[-t,0],[0,-t]])i.beginPath(),i.moveTo(a+l,o+c),i.quadraticCurveTo(a+l+(n()-.5)*8,o+c+9,a+l+(n()-.5)*14,o+c+14+n()*12),i.stroke()}},strand(i,t,e){i.fillStyle=e?"#666":"#7d7d7d",i.fillRect(0,0,t,t);let n=Ir(13);for(let s=0;s<900;s++){let r=Math.floor(40+215*n());i.strokeStyle=`rgba(${r},${r},${r},.4)`,i.lineWidth=.6+n()*1.4;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*10,t*.3,a+(n()-.5)*10,t*.7,a,t),i.stroke()}},metal(i,t,e){i.fillStyle=e?"#888":"#d5d5d5",i.fillRect(0,0,t,t),jl(i,t,e?60:120,255,7e3,21,.1);let n=Ir(77);for(let s=0;s<60;s++){i.strokeStyle=e?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)",i.lineWidth=.5+n();let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*60,a+(n()-.5)*60),i.stroke()}for(let s=0;s<14;s++){let r=n()*t,a=n()*t,o=8+n()*18,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,e?"rgba(0,0,0,.35)":"rgba(60,50,40,.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(r-o,a-o,o*2,o*2)}},wood(i,t,e){i.fillStyle=e?"#777":"#c8c8c8",i.fillRect(0,0,t,t);let n=Ir(31);for(let s=0;s<120;s++){let r=n()<.5?"0,0,0":"255,255,255";i.strokeStyle=`rgba(${r},${.08+n()*.22})`,i.lineWidth=.5+n()*2.5;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*18,t*.3,a+(n()-.5)*18,t*.6,a,t),i.stroke()}}};function Ls(i,t){let e=i+(t?"b":"");if(!Zh.has(e)){let n=Ov((s,r)=>Bv[i](s,r,t));t||(n.colorSpace=Ge),Zh.set(e,n)}return Zh.get(e)}function ye(i,t,e={}){var s,r,a;let n=e.metal||0;return new ce(Object.assign({map:Ls(i),bumpMap:Ls(i,!0),bumpScale:(s=e.bump)!=null?s:1.2,color:t,metalness:n,roughness:(r=e.rough)!=null?r:n?.38:.85,side:(a=e.side)!=null?a:Qn},{}))}var En=(i,t,e)=>new F(i,t,e),ot=(i,t,e,n,s)=>{let r=new ve(i,t);return e&&r.position.set(...e),n&&r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=!0,r},Be=(i="#8b9096",t=.35)=>ye("metal",i,{metal:.92,rough:t,bump:.6}),fi=(i="#7a5230")=>ye("wood",i,{rough:.75,bump:1}),us=(i="#4a3020")=>ye("leather",i,{rough:.8}),Kh=(i,t=28)=>new mr(i.map(e=>new vt(e[0],e[1])),t);function $h(i,t,e){let n=new Nn;i.forEach((o,l)=>{l===0?n.moveTo(o[0],o[1]):o.length===2?n.lineTo(o[0],o[1]):n.quadraticCurveTo(o[0],o[1],o[2],o[3])});let s=new ii(n,{depth:1,steps:1,bevelEnabled:!1,curveSegments:14}),r=s.attributes.position,a=0;for(let o=0;o<r.count;o++)a=Math.max(a,r.getX(o));for(let o=0;o<r.count;o++){let l=r.getX(o),c=1-Math.pow(Math.max(0,l)/a,1.5)*.93;r.setZ(o,(r.getZ(o)-.5)*t*c)}return s.computeVertexNormals(),s}function Jh(i,t,e,n=!0,s=0){let r=new we,a=new Xn([En(0,-i*.3,0),En(s*.4,0,0),En(s,i*.35,0),En(0,i*.7,0)]);if(r.add(ot(new si(a,18,t,10),e)),r.add(ot(new ue(t*1.25,10,8),e,[0,-i*.3,0])),n)for(let o=0;o<7;o++)r.add(ot(new Xe(t*1.08,t*.22,5,12),us("#3a2517"),[s*.2,-i*.12+o*t*1.1,0],[Math.PI/2+.12,0,0]));return r}function zv(i){let t=new we,e=new ce({color:"#cbb98f",roughness:.7}),n=new ce({color:"#120c08",roughness:1});return t.add(ot(new ue(i,14,12),e,[0,0,0],null,[.85,1,1.05])),t.add(ot(new Ne(i*.9,i*.55,i*.8),e,[0,-i*.85,i*.25])),[-1,1].forEach(s=>t.add(ot(new ue(i*.26,8,8),n,[s*i*.36,-i*.1,i*.86]))),t.add(ot(new ni(i*.13,i*.25,4),n,[0,-i*.42,i*.95])),t}function Ql(i){let t=new we;if(i==="club"){let e=fi("#7b5634");t.add(ot(Kh([[0,-1.5],[.2,-1.48],[.17,-1.2],[.2,0],[.3,2],[.5,4.4],[.55,5.4],[.42,5.95],[0,6.05]],16),e));let n=Be("#6d7177");for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=r/6*6.28+s*.5,o=.44+s*.025;t.add(ot(new ni(.085,.26,6),n,[Math.cos(a)*(o+.09),3.7+s*.55,Math.sin(a)*(o+.09)],[0,-a,-Math.PI/2]))}[3.35,5.62].forEach(s=>t.add(ot(new Xe(s>5?.53:.43,.055,6,18),n,[0,s,0],[Math.PI/2,0,0])))}else if(i==="axe"){t.add(Jh(6.4,.15,fi("#80593a")));let e=Be("#9aa0a6",.3);t.add(ot($h([[-.32,.34],[.35,.3],[.8,.62,1.75,1.05],[1.98,.1,1.7,-.95],[.95,-.5,.35,-.3],[-.32,-.34]],.36),e,[0,4,0])),t.add(ot(new be(.26,.26,.72,12),e,[0,4,0]))}else if(i==="vaxe"){t.add(Jh(7.4,.17,fi("#5d3b22"),!0,.12));let e=Be("#59616a",.34);t.add(ot($h([[-.3,.5],[.5,.42],[1.2,.55,2.3,1.55],[3.05,.2,2.35,-1.75],[1.9,-1,1.15,-.75],[.7,-.45,-.3,-.45]],.4),e,[0,4.7,0])),t.add(ot($h([[-.2,.3],[-.2,-.3],[.85,-.05],[.85,.05]],.3),e,[0,4.7,0],[0,Math.PI,0])),t.add(ot(new be(.3,.33,1.15,14),e,[0,4.65,0]));let n=new ce({color:"#b9c4c9",metalness:.8,roughness:.3});for(let r=0;r<5;r++)[-1,1].forEach(a=>{t.add(ot(new Ne(.03,.3,.02),n,[.85+r*.24,4.72-r*.1,a*(.15-r*.012)],[0,0,r%2?.5:-.35])),t.add(ot(new Ne(.03,.16,.02),n,[.92+r*.24,4.78-r*.1,a*(.15-r*.012)],[0,0,.9]))});[3.7,5.35].forEach(r=>t.add(ot(new Xe(.22,.06,6,16),Be("#3d4247"),[.05,r,0],[Math.PI/2,0,0])));let s=zv(.34);s.position.set(0,-2.55,0),t.add(s)}else if(i==="sword"){let e=Be("#c3c9cf",.2),n=new Nn;n.moveTo(-.27,0),n.lineTo(-.2,6.2),n.lineTo(0,7),n.lineTo(.2,6.2),n.lineTo(.27,0);let s=new ii(n,{depth:.03,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1});t.add(ot(s,e,[0,.75,-.015])),t.add(ot(new Ne(.13,5.4,.17),Be("#8d949b",.4),[0,3.5,0]));let r=Be("#8a6a36",.35);t.add(ot(new sa(.14,1.5,4,8),r,[0,.68,0],[0,0,Math.PI/2])),t.add(ot(new be(.13,.15,1.35,10),us("#2c1b10"),[0,-.02,0]));for(let a=0;a<6;a++)t.add(ot(new Xe(.145,.025,4,10),r,[0,-.5+a*.2,0],[Math.PI/2,.15,0]));t.add(ot(new ue(.27,12,10),r,[0,-.85,0],null,[1,.8,.7]))}else{t.add(Jh(8,.17,fi("#6d4a2b")));let e=Be("#666c73",.45);t.add(ot(new Ne(2.3,1.15,1.15,1,1,1),e,[0,5.2,0])),[-1,1].forEach(n=>t.add(ot(new be(.66,.74,.28,8),Be("#7d848b",.4),[n*1.2,5.2,0],[0,Math.PI/8,Math.PI/2]))),t.add(ot(new Ne(.5,1.3,1.3),Be("#4a4f55"),[0,5.2,0]))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t}var kv=(i,t,e={})=>{let n=new ue(1,32,18,0,6.2832,0,(e.cut||.5)*Math.PI);return ot(n,t,[i.c[0],i.c[1]+(e.dy||0),i.c[2]],null,[i.rx*(e.f||1.05),i.ry*(e.h||1.06),i.rz*(e.f||1.05)])};function Hv(i,t,e,n=1.06,s=.14){let r=new be(1,1,s,32,1,!0);return t.side=me,ot(r,t,[i.c[0],i.c[1]+e,i.c[2]],null,[i.rx*n,1,i.rz*n])}function Vv(i,t,e,n,s=14,r=1.07){for(let a=0;a<s;a++){let o=a/s*6.283;t.add(ot(new ue(.045,6,5),e,[i.c[0]+Math.cos(o)*i.rx*r,i.c[1]+n,i.c[2]+Math.sin(o)*i.rz*r]))}}function Gv(i,t,e=1){let n=new Xn([En(0,0,0),En(t*.55*e,.1*e,0),En(t*.98*e,.55*e,.05),En(t*1.02*e,1.25*e,.12)]),s=new si(n,22,.24*e,12),r=s.attributes.position;for(let a=0;a<=22;a++){let o=n.getPoint(a/22),l=1-Math.pow(a/22,1.4)*.94;for(let c=0;c<=12;c++){let h=a*13+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),ot(s,i)}var jh=(i,t,e,n,s=0)=>{let r=t/(i.rx*n);return En(i.c[0]+Math.sin(r)*(i.rx*n+s),i.c[1]+e,i.c[2]+Math.cos(r)*(i.rz*n+s))};function Fd(i,t,e,n){let s=[],r=[],a=d=>(s.push(d.x,d.y,d.z),s.length/3-1),o=[],l=[];for(let d=0;d<=i;d++)for(let p=0;p<=t;p++){let[v,m]=e(d/i,p/t);o.push(a(v)),l.push(a(v.clone().addScaledVector(m,-n)))}let c=(d,p,v,m)=>r.push(d,p,v,v,p,m),h=(d,p)=>d*(t+1)+p;for(let d=0;d<i;d++){for(let p=0;p<t;p++)c(o[h(d,p)],o[h(d+1,p)],o[h(d,p+1)],o[h(d+1,p+1)]),c(l[h(d,p)],l[h(d,p+1)],l[h(d+1,p)],l[h(d+1,p+1)]);for(let p of[0,t])c(o[h(d,p)],l[h(d,p)],o[h(d+1,p)],l[h(d+1,p)])}let f=new De;f.setAttribute("position",new ae(s,3)),f.setAttribute("uv",new ae(s.flatMap((d,p)=>p%3?[]:[s[p]*.8,s[p+1]*.8]),2)),f.setIndex(r);let u=f.toNonIndexed();return u.computeVertexNormals(),u}var Ud=(i,t,e)=>{let n=t/(i.rx*e);return En(Math.sin(n),0,Math.cos(n))};function Wv(i,t,e){let n=new we,s=e+.05;return[-1,1].forEach(r=>{n.add(ot(Fd(44,4,(a,o)=>{let l=a*6.2832,c=Math.cos(l),h=Math.sin(l),f=.27*c,u=.155*h*(1-.18*c),d=.43*c,p=h>0?.4*Math.pow(h,.55):.33*h,v=r*.405+(f+(d-f)*o)*r,m=-.36+u+(p-u)*o;return[jh(i,v,m,s,.05*Math.sin(o*Math.PI)),Ud(i,v,s)]},.06),t))}),n}function Xv(i,t,e){let n=e+.06;return ot(Fd(6,10,(s,r)=>{let a=.1+.05*Math.pow(r,1.6)+(r<.16?Math.pow((.16-r)/.16,2)*.16:0),o=(s*2-1)*a,l=.08-r*(1.06+.05*(1-Math.abs(s*2-1)));return[jh(i,o,l,n,.07*(1-Math.abs(s*2-1))+.1*Math.sin(Math.min(1,r*1.1)*1.7)),Ud(i,o,n)]},.07),t)}function qv(i,t,e,n){let s=new we;return[-1,1].forEach(r=>{let a=[];for(let h=0;h<=10;h++){let f=h/10;a.push(jh(i,r*(.05+f*.86),-.06+.12*Math.sin(f*2.5)-.1*f,e+.075,.02))}let o=new Xn(a),l=new si(o,22,.075,8),c=l.attributes.position;for(let h=0;h<=22;h++){let f=o.getPoint(h/22),u=1-Math.pow(h/22,3)*.75;for(let d=0;d<=8;d++){let p=h*9+d;c.setXYZ(p,f.x+(c.getX(p)-f.x)*u,f.y+(c.getY(p)-f.y)*u,f.z+(c.getZ(p)-f.z)*u)}}l.computeVertexNormals(),s.add(ot(l,t))}),s}function Nd(i,t,e){let n=new we,s=!["bowl","hood","bear","cap","flower","grass"].includes(i),r=s?Be(t,i==="steel"?.2:.36):i==="bowl"?fi(t):i==="bear"?ye("fur",t,{rough:1,bump:3}):us(t),a=Be(s?new Tt(t).multiplyScalar(.62).getStyle():"#6b5a3a",.42);if(i==="flower"){for(let c=0;c<16;c++){let h=c/16*6.283,f=["#f28cb1","#ffd84d","#ffffff","#c69cf2","#ff9a5c"][c%5],u=e.c[0]+Math.cos(h)*e.rx*1.05,d=e.c[2]+Math.sin(h)*e.rz*1.05,p=e.c[1]+.18;for(let v=0;v<5;v++)n.add(ot(new ue(.11,6,5),new ce({color:f,roughness:.8}),[u+Math.cos(v*1.256)*.12*Math.sin(h),p+Math.sin(v*1.256)*.12,d-Math.cos(v*1.256)*.12*Math.cos(h)]));n.add(ot(new ue(.08,6,5),new ce({color:"#e0a020"}),[u*1.02,p,d*1.02]))}return n.add(ot(new Xe(1,.07,6,30),new ce({color:"#4e7a2e"}),[e.c[0],e.c[1]+.18,e.c[2]],[Math.PI/2,0,0],[e.rx*1.03,e.rz*1.03,1])),n}if(r.side=me,i==="hood"||i==="bear"){let c=i==="bear"?1.14:1.07,h=new ue(1,36,24),f=h.attributes.position,u=[...h.index.array],d=[];for(let p=0;p<u.length;p+=3){let v=0,m=0,g=0;for(let y=0;y<3;y++)g+=f.getX(u[p+y])/3,v+=f.getY(u[p+y])/3,m+=f.getZ(u[p+y])/3;m>.12&&v<.3&&Math.abs(g)<.9||v<-.55||d.push(u[p],u[p+1],u[p+2])}if(h.setIndex(d),n.add(ot(h,r,e.c,null,[e.rx*c,e.ry*c*1.02,e.rz*c])),n.add(ot(new mr([[1,.1],[1.03,-.4],[1.14,-.95],[1.4,-1.3]].map(p=>new vt(...p)),30,.62,6.283-1.24),r,[e.c[0],e.c[1],e.c[2]-.12],null,[e.rx*c*.98,e.ry*.92,e.rz*c*.95])),i==="bear"){let p=ye("fur","#2e2118",{rough:1,bump:3});[-1,1].forEach(v=>{n.add(ot(new ue(.34,12,10),r,[e.c[0]+v*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]],null,[1,1,.55])),n.add(ot(new ue(.2,10,8),p,[e.c[0]+v*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]+.13],null,[1,1,.5]))}),n.add(ot(new ue(.55,16,12),r,[e.c[0],e.c[1]+e.ry*.72,e.c[2]+e.rz*.98],null,[.85,.55,.9])),n.add(ot(new ue(.17,10,8),new ce({color:"#0d0a08",roughness:.35}),[e.c[0],e.c[1]+e.ry*.78,e.c[2]+e.rz*1.42],null,[1.2,.8,.8]));for(let v=-2;v<=2;v++)v&&n.add(ot(new ni(.045,.22,6),new ce({color:"#e6dcc0"}),[e.c[0]+v*.13,e.c[1]+e.ry*.44,e.c[2]+e.rz*1.17],[Math.PI,0,0]))}return n}let o=1.075;n.add(kv(e,r,{f:o,h:1.1,cut:.5,dy:.02})),n.add(Hv(e,a,.06,o+.012,.2)),(s||i==="cap")&&Vv(e,n,Be("#c9b98a",.3),.06,16,o+.03);let l=(c,h,f,u,d=Math.PI)=>{let p=new Xe(1,.03,4,30,d),v=ot(p,u,[e.c[0],e.c[1]+.02,e.c[2]],[0,c,0]);return v.scale.set(e.rx*(o+.01),e.ry*1.11,e.rz*(o+.01)*1),v};if(["spangen","nasal","spect","horn","bowl","cap","steel"].includes(i)&&[0,Math.PI/2].forEach(c=>{let h=[];for(let u=0;u<=20;u++){let d=u/20*Math.PI;h.push(En(e.c[0]+Math.cos(d)*e.rx*(o+.012)*Math.cos(c),e.c[1]+.02+Math.sin(d)*e.ry*1.115,e.c[2]+Math.cos(d)*e.rz*(o+.012)*Math.sin(c)))}let f=new si(new Xn(h),30,.07,6);n.add(ot(f,a))}),["nasal","spect","horn","steel"].includes(i)){let c=Be(new Tt(t).multiplyScalar(i==="spect"?.78:.72).getStyle(),.42);c.side=me,n.add(Xv(e,c,o)),i==="spect"&&n.add(Wv(e,c,o)),(i==="spect"||i==="steel")&&n.add(qv(e,c,o,a))}if((i==="steel"||i==="dome"||i==="spangen")&&[-1,1].forEach(c=>{let h=new Nn;h.moveTo(-.42,0),h.lineTo(.42,0),h.quadraticCurveTo(.45,-.8,.12,-1.25),h.lineTo(-.25,-1.1),h.quadraticCurveTo(-.45,-.6,-.42,0);let f=new ii(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});n.add(ot(f,r,[e.c[0]+c*e.rx*1.06,e.c[1]-.02,e.c[2]+.25],[0,c*Math.PI/2,0],[c>0?-1:1,1,1]))}),i==="horn"){let c=new ce({color:"#d8c9a2",roughness:.5});[-1,1].forEach(h=>{let f=Gv(c,h,1.15);f.position.set(e.c[0]+h*e.rx*.95,e.c[1]+e.ry*.42,e.c[2]),n.add(f),n.add(ot(new be(.3,.33,.2,14),a,[e.c[0]+h*e.rx*1.02,e.c[1]+e.ry*.42,e.c[2]],[0,0,Math.PI/2]))})}return i==="dome"&&n.add(ot(new ni(.16,.5,12),a,[e.c[0],e.c[1]+e.ry*1.2,e.c[2]])),i==="steel"&&n.add(ot(new ue(.14,10,8),Be("#c9a14a",.25),[e.c[0],e.c[1]+e.ry*1.16,e.c[2]])),n}var Yv={1:["#0c0c0e",2.15,.12,.72,1.35,"cyl",.82],2:["#15151a",0,0,.95,1,"step"],3:["#101014",0,0,.95,.9,"wing"],4:["#b99b62",2.4,1.1,0,0,"cone"],5:["#c9ad72",1.75,.05,.85,.75,"dome"],6:["#14141a",0,0,.95,1.5,"cyl"],7:["#1a1a22",0,0,1.05,.7,"veil"],8:["#23262b",2,.55,.2,.5,"cone"],9:["#101014",0,0,.9,1.3,"fold"],10:["#c2a467",2.3,.95,0,0,"cone"],11:["#d8bf83",2.35,1.05,0,0,"cone"],12:["#c79a4a",2.7,-.25,.85,1.25,"cyl"],13:["#9c2424",0,0,.95,1.1,"taper"],14:["#e9e3d3",0,0,1.05,.5,"veil"],15:["#c8702a",0,0,1.2,.9,"turban"],16:["#5a4632",0,0,1.12,1,"fur"],17:["#23272f",0,0,1.45,.3,"beret"],18:["#6b4a2b",2.05,-.15,.92,1.05,"cyl"],19:["#3f5a38",1.5,0,.88,.95,"taper"],20:["#7a3b2a",0,0,1.08,1,"fur"],21:["#17171b",1.35,-.06,.98,.95,"dome"],22:["#c0407a",0,0,1.35,1.1,"turban"],23:["#2f5a3a",0,0,1,.6,"cyl"],24:["#8a7a4e",2,-.1,.95,.95,"dome"],25:["#22324a",1.2,.15,1.02,.55,"cyl"],26:["#1a1518",1.85,0,.95,.75,"cyl"],27:["#a33b3b",0,0,1.07,1,"knit"],28:["#f1efe8",0,0,1.1,.8,"veil"],29:["#141418",0,0,1,.75,"cyl"]};function Od(i,t){let e=Yv[i];if(!e)return null;let[n,s,r,a,o,l,c]=e,h=new we,f=l==="fur"?ye("fur",n,{rough:1,bump:3}):ye("cloth",n,{rough:.9,side:me});f.side=me,c&&(f.transparent=!0,f.opacity=c);let u=Math.max(t.rx,t.rz),d=t.c[1]+t.ry*.32,p=m=>(h.add(m),m),v=(m,g=36)=>ot(Kh(m,g),f,[t.c[0],d,t.c[2]-.02]);if(l==="cone")return p(v([[s*u,-r*u*.55],[s*u*.55,r*u*.15],[.12,r*u*.62+.55],[0,r*u*.64+.58]])),h;if(s&&p(v([[u*1,0],[u*s*.8,-Math.abs(r)*.3*Math.sign(r)],[u*s,-r*u*.5],[u*s,-r*u*.5-.04],[u*1,-.05]])),l==="cyl")p(v([[u*1.06,-.12],[u*a*1.14,o*.5],[u*a*1.08,o*1.05],[0,o*1.12]]));else if(l==="taper")p(v([[u*1.07,-.12],[u*.82,o],[0,o*1.05]]));else if(l==="dome"||l==="knit"||l==="fur")p(v([[u*1.1,-.35],[u*1.12,.1],[u*1,o*.75],[u*.62,o*1.2],[0,o*1.38]]));else if(l==="turban"){for(let m=0;m<5;m++)p(ot(new Xe(u*(1.03-m*.09),.27,10,30),f,[t.c[0],d-.05+m*.23,t.c[2]],[Math.PI/2+(m%2?.1:-.1),m%2?.09:-.09,0]));p(v([[u*.8,.7],[u*.4,1.25],[0,1.35]]))}else if(l==="beret")p(v([[u*1.02,-.1],[u*1.45,.12],[u*1.3,.4],[0,.52]])).rotation.z=.16;else if(l==="veil"){p(v([[u*1.1,-.2],[u*1.12,.2],[u*.95,.85],[u*.5,1.2],[0,1.28]]));let m=p(ot(new be(u*1.12,u*1.35,2.4,24,1,!0,Math.PI*.6,Math.PI*.8*1),f,[t.c[0],d-1.3,t.c[2]-.05]));m.rotation.y=0,i===14&&[0,.16].forEach(g=>p(ot(new Xe(u*1.12,.07,6,28),new ce({color:"#141414"}),[t.c[0],d+.28+g,t.c[2]],[Math.PI/2,0,0])))}else(l==="step"||l==="wing"||l==="fold")&&(p(v([[u*1.06,-.12],[u*1.04,o*.55],[0,o*.6]])),p(ot(Kh([[u*.9,0],[u*.82,o*.75],[0,o*.8]],30),f,[t.c[0],d+o*.35,t.c[2]-u*.22],null,[.95,1,.7])),l==="wing"&&[-1,1].forEach(m=>p(ot(new ue(1,16,8),f,[t.c[0]+m*u*1.65,d+.25,t.c[2]-u*.6],null,[.8,.3,.05]))));return[1,5,12,18,19,21,24,26].includes(i)&&p(ot(new be(u*a*1.15,u*a*1.17,.2,30,1,!0),ye("cloth",i===5?"#e9e2cf":i===12?"#a33020":"#241a12",{side:me}),[t.c[0],d+.16,t.c[2]-.02])),(i===1||i===4||i===5)&&[-1,1].forEach(m=>{let g=new Xn([En(m*t.rx*1.02,d,0),En(m*t.rx*.98,t.c[1]-t.ry*.6,.25),En(m*.35,t.c[1]-t.ry*1.12,.75)]);p(ot(new si(g,14,.035,5),new ce({color:i===5?"#e9e2cf":"#111"})))}),i===5&&[-1,1].forEach(m=>p(ot(new ue(.3,12,10),new ce({color:"#f3efe4",roughness:1}),[t.c[0]+m*u*.85,d+.35,t.c[2]+u*.4]))),i===6&&p(ot(new Ne(u*1.9,.9,.1),f,[t.c[0],d+o*1.1,t.c[2]+u*.1])),i===27&&p(ot(new ue(.36,12,10),ye("fur","#efe8dc",{bump:3}),[t.c[0],d+1.55,t.c[2]])),(i===13||i===29)&&p(ot(new be(.03,.09,.9,6),new ce({color:"#141414"}),[t.c[0]+u*.5,d+o*.7,t.c[2]],[0,0,.25])),i===16&&[-1,1].forEach(m=>p(ot(new ue(1,14,10),f,[t.c[0]+m*t.rx*1.12,d-.65,t.c[2]],null,[.2,.75,.5]))),h}var Hi=(i,t,e)=>new F(i,t,e),Bd=["#F6DCCB","#EFC9AE","#E5B48F","#D79F76","#C48560","#A96B47","#8A5336","#5E3624","#46291C","#362117"],Zv=i=>{let t=2166136261;for(let e of String(i))t^=e.charCodeAt(0),t=Math.imul(t,16777619);return(t>>>0)/4294967296},tu=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;function $v(i,t,e){let n=new gr({map:t.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new Tt("#ff9a7a").multiplyScalar(.35),specularIntensity:.55});return e!=="low"&&(n.bumpMap=t.map,n.bumpScale=2.2),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;
${tu}`).replace("#include <map_fragment>",`#include <map_fragment>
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
      if(uFem>.5){ float bt=4.32-ax*.1, bb=3.02; float br=smoothstep(bb-.012,bb+.012,r.y)*smoothstep(bt+.012,bt-.012,r.y)*step(ax,1.62); gCloth=max(gCloth,br); }
      float band=gCloth*step(wl-.22,r.y)*step(r.y,2.); vec3 uc=uUw*(.82+.3*vn(r*vec3(46.,46.,46.)))*(1.+band*.35); diffuseColor.rgb=mix(diffuseColor.rgb,uc,gCloth);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.32,uWet*.7);roughnessFactor=mix(roughnessFactor,.18,gBl);roughnessFactor=mix(roughnessFactor,.92,gCloth);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`)},n.customProgramCacheKey=()=>"skin4",n}function Fa(i,t,e={}){var l,c;let n=Ci(i),s=ut.tex[i]||[.1,.1,.1],r=.3*s[0]+.59*s[1]+.11*s[2],a=new ce({map:n.t,alphaTest:(l=e.cut)!=null?l:.42,side:me,roughness:(c=e.rough)!=null?c:.5,metalness:0});e.blend&&(a.alphaTest=.06,a.transparent=!0,a.depthWrite=!1);let o=new Tt(t);return a.userData.p=n.p,a.onBeforeCompile=h=>{h.uniforms.uH={value:o},h.uniforms.uL={value:Math.sqrt(Math.max(.002,r))},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uH;uniform float uL;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`)},a.customProgramCacheKey=()=>"hair2",a}var zd={m:{1:["short02","short01","short03"],2:["culturalibre_hair_05","cortu_short_messy_hair"],3:["long01","faydaen_hair_1"],4:["braid01"],5:["short04"],6:["short04"],8:["ponytail01"],9:["long01"],13:["short04"],14:["long01"],15:["ponytail01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]},f:{1:["bob02","short04"],2:["bob01","toigo_blunt_bob","bob02"],3:["long01","cortu_straight_bangs","faydaen_hair_1"],4:["braid01"],5:["ponytail01"],6:["short01"],8:["ponytail01"],9:["long01"],14:["long01"],15:["ponytail01"],18:["braid01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]}},Jv=[5,8,10,11,12,13,14,17,18],Kv=["eyebrow006","eyebrow001","eyebrow003","eyebrow010","eyebrow008"],kd={"#3A2415":"brown","#6A4420":"brown","#8A6A2F":"brownlight","#4E6E3E":"green","#4A7AA8":"blue","#7F8B94":"grey","#2A1A10":"brown"};function di(i,t,e=""){let n=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{n&&n.call(i,r,a),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+tu).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${t}) discard; }`+e)};let s=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>"cut"+t+e+s,i}function Vd(i,t,e,n){let s=ut.rest,r=new Float32Array(i.length),a=n.soft?n.fit?Xh(Wh(i,n.pick,n.soft)):Wh(i,n.pick,n.soft):i;for(let o of e){let l=o*3,c=typeof n.t=="function"?n.t(s[l],s[l+1],s[l+2]):n.t,h=0;n.soft&&(h=(a[l]-i[l])*t[l]+(a[l+1]-i[l+1])*t[l+1]+(a[l+2]-i[l+2])*t[l+2]);let f=c+Math.max(0,-h);for(let u=0;u<3;u++)r[l+u]=a[l+u]+t[l+u]*f}return r}function xn(i,t,e){let n=ut.rest,s=ut.src,r=ut.idx,a=new Map,o=[],l=[],c=[],h=ut.joints,f=ut.weights,u=new Uint8Array(ut.N);for(let m=0;m<s.length;m++){let g=s[m];u[g]||(u[g]=e.pick(n[g*3],n[g*3+1],n[g*3+2])?2:1)}for(let m=0;m<r.length;m+=3){let g=[s[r[m]],s[r[m+1]],s[r[m+2]]];g.some(y=>u[y]!==2)||g.forEach(y=>{a.has(y)||(a.set(y,o.length),o.push(y)),l.push(a.get(y))})}let d=Vd(i,t,o,e),p=e.tile||1;o.forEach(m=>{let g=n[m*3],y=n[m*3+1],_=n[m*3+2],x=Math.abs(g),E,w;if(x>1.72&&y>1.2){let A=((x-1.68)*1.45+(5.25-y)*1.76)/2.28,M=x-1.68-A*.636,S=5.25-y-A*.772;E=Math.atan2(_-.13,M*.77-S*.64),E=Math.abs(E)*.62,w=A}else if(y<.1){let A=1.1+(.49-y)*.118;E=Math.abs(Math.atan2(x-A,_-.2))*.95,w=y}else E=Math.abs(Math.atan2(g,_-.3))*1.45,w=y;c.push(E*p,w*p)});let v=La(d,h,f,Uint32Array.from(o),new Float32Array(c),Uint32Array.from(l),n);return v.userData.sh={o:e,S:Uint32Array.from(o),I:Uint32Array.from(l)},v}function Qh(i,t){return di(i,"false",`{ vec3 r=vR; float ax=abs(r.x), d=${t}; if(d>0.) discard; float w=fwidth(d)+.004; diffuseColor.rgb*=mix(1.,.62,smoothstep(-.115-w,-.115,d)*(1.-smoothstep(-.1,-.1+w,d)))*mix(1.,.8,smoothstep(-.03-w,-.03,d)); }`)}var bn=48,Fs=9;function Hd(i){let t=ut.rest,e=[...new Set(ut.src)],n=(h,f)=>{let u=0,d=0;for(let p of e)t[p*3+1]>h&&t[p*3+1]<f&&Math.abs(t[p*3])<2.2&&(u+=i[p*3+1],d++);return u/d},s=n(1.38,1.62),r=n(-2,-1.7),a=new Float32Array((bn+1)*Fs*3),o=e.filter(h=>Math.abs(t[h*3])<2.35&&t[h*3+1]<2&&t[h*3+1]>-2.2),l=0;o.forEach(h=>l+=i[h*3+2]/o.length);let c=new Float32Array(bn+1);for(let h=0;h<Fs;h++){let f=h/(Fs-1),u=s+(r-s)*f,d=o.filter(v=>Math.abs(i[v*3+1]-u)<.34),p=[];for(let v=0;v<=bn;v++){let m=v/bn*6.28318,g=Math.sin(m),y=Math.cos(m),_=0;for(let x of d){let E=i[x*3],w=i[x*3+2]-l,A=E*g+w*y-.55*Math.abs(E*y-w*g);A>_&&(_=A)}p.push(_)}for(let v=0;v<=bn;v++){let m=0;for(let x=-2;x<=2;x++)m+=p[(v+x+bn)%bn]/5;m=Math.max(m+.13,c[v]*(h?1.004:0)),c[v]=m;let g=v/bn*6.28318,y=1+f*f*.035*Math.sin(g*11+.6)+f*.03,_=(h*(bn+1)+v)*3;a[_]=Math.sin(g)*m*y,a[_+1]=u+(h===Fs-1?.05*Math.sin(g*7+1):0),a[_+2]=l+Math.cos(g)*m*y}}return a}function jv(i,t){let e=(bn+1)*Fs,n=new Uint16Array(e*4),s=new Float32Array(e*4),r=[],a=new Float32Array(e*2),o=Uint32Array.from({length:e},(f,u)=>u),l=ut.bi;for(let f=0;f<Fs;f++)for(let u=0;u<=bn;u++){let d=f*(bn+1)+u,p=f/(Fs-1),v=Math.sin(u/bn*6.28318),m=t?Math.min(1,Math.max(0,(p-.05)*3.2)):Math.min(.82,Math.max(0,(p-.12)*1.05)),g=.5+.5*Math.max(-1,Math.min(1,v*1.9));if(n.set([l.pelvis,l.thigh_l,l.thigh_r,0],d*4),s.set([1-m,m*g,m*(1-g),0],d*4),a[d*2]=u/bn*6,a[d*2+1]=-p*2.4,f&&u){let y=d-1,_=d-bn-1,x=_-1;r.push(x,y,_,_,y,d)}}let c=Uint32Array.from(r),h=La(Hd(i),n,s,o,a,c);return h.userData.re={f:Hd,S:o,I:c},h}function Gd(i){let t=new Float32Array(i.length),e=ut.src,n=ut.idx;for(let s=0;s<n.length;s+=3){let r=e[n[s]]*3,a=e[n[s+1]]*3,o=e[n[s+2]]*3,l=i[a]-i[r],c=i[a+1]-i[r+1],h=i[a+2]-i[r+2],f=i[o]-i[r],u=i[o+1]-i[r+1],d=i[o+2]-i[r+2],p=c*d-h*u,v=h*f-l*d,m=l*u-c*f;for(let g of[r,a,o])t[g]+=p,t[g+1]+=v,t[g+2]+=m}for(let s=0;s<t.length;s+=3){let r=Math.hypot(t[s],t[s+1],t[s+2])||1;t[s]/=r,t[s+1]/=r,t[s+2]/=r}return t}var Qv=i=>Object.keys(i.p).sort().map(t=>Math.round(i.p[t])).join(".")+"|"+[i.sex,i.eth,i.skin,i.hairStyle|0,i.beard|0,i.age|0].join(".");async function Vi(i,t={}){var za,Pr;await Hn();let e=i.g,n=e.sex==="f",s=t.q||"high",r=kh(i),a=Zv(Qv(e)),o=t.vis||{},l=Gh(Vh(r.S,t.expr||r.ex),Hh(e)),c=l.heads,h=qh(l.P,n),f=1e9,u=-1e9;for(let K of ut.src){let ct=h[K*3+1];ct<f&&(f=ct),ct>u&&(u=ct)}let d=new we,p=new we;d.add(p);let v=ut.bones.map((K,ct)=>{let st=new hr;st.name=K.name;let ht=K.parent<0?[0,0,0]:c[K.parent];return st.position.set(c[ct][0]-ht[0],c[ct][1]-ht[1],c[ct][2]-ht[2]),st.userData.rest=st.position.clone(),st});ut.bones.forEach((K,ct)=>{K.parent>=0&&v[K.parent].add(v[ct])}),p.add(v[0]),v[0].updateMatrixWorld(!0);let m=c.map(K=>new Qt().makeTranslation(-K[0],-K[1],-K[2])),g=new Qr(v,m),y="",_=[],x=K=>v[ut.bi[K]],E=[],w=(K,ct,st={})=>{let ht=new jr(K,ct);return ht.bind(g,new Qt),ht.frustumCulled=!1,ht.castShadow=st.cast!==!1,ht.receiveShadow=!0,st.order&&(ht.renderOrder=st.order),p.add(ht),E.push(ht),ht.userData.tag=y,ct.userData.p&&_.push(ct.userData.p),ht},A=Gd(h),M=[],S=i.outfit||{},P=o.top,C=o.bottom,N=[],k=async(K,ct,st={})=>{let ht=await Cd(K);if(st.hide!==!1&&M.push(ht.hides),K==="rehmanpolanski_viking_tunic"){let pe=[];for(let re of new Set(ut.src)){let ge=Math.abs(ut.rest[re*3]),Ce=ut.rest[re*3+1];ge>.95&&ge<2.9&&Ce>3.6&&Ce<5.7&&pe.push(re)}M.push(pe)}let Et=Rd(ht),Gt=Da(ht,h);st.push;let te=La(Gt,Et.J,Et.W,ht.source,ht.uv,ht.idx);if(st.rest){let pe=Da(ht,ut.rest),re=new Float32Array(ht.source.length*3);for(let ge=0;ge<ht.source.length;ge++)for(let Ce=0;Ce<3;Ce++)re[ge*3+Ce]=pe[ht.source[ge]*3+Ce];te.setAttribute("aRest",new Ae(re,3))}st.uvs&&te.setAttribute("uv",new Ae(V(ht,st.uvs),2));let Kt=w(te,ct(ht),st);return Kt.userData.it=ht,Kt},V=(K,ct)=>{let st=Da(K,ut.rest),ht=K.source.length,Et=new Float32Array(ht*2);for(let Gt=0;Gt<ht;Gt++){let te=K.source[Gt]*3,Kt=st[te],pe=st[te+1],re=st[te+2],ge=Math.abs(Kt),Ce,Cn;if(ge>1.8&&pe>1.8){let Gn=((ge-1.68)*1.45+(5.25-pe)*1.76)/2.28,mi=ge-1.68-Gn*.636,Dr=5.25-pe-Gn*.772;Ce=Math.abs(Math.atan2(re-.13,mi*.77-Dr*.64))*.8,Cn=Gn}else Ce=Math.abs(Math.atan2(Kt,re-.3))*1.6,Cn=pe;Et[Gt*2]=Ce*ct,Et[Gt*2+1]=Cn*ct}return Et},L=(K,ct,st={})=>{var Gt;let ht=Ci(K.info.texture),Et=new ce({map:ht.t,roughness:(Gt=st.rough)!=null?Gt:.9,metalness:0,side:me});if(s!=="low"&&(Et.bumpMap=ht.t,Et.bumpScale=2.5),ct){let te=ut.tex[K.info.texture],Kt=Math.max(.02,.3*te[0]+.59*te[1]+.11*te[2]),pe=new Tt(ct);Et.onBeforeCompile=re=>{re.uniforms.uC2={value:pe},re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uC2;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${Kt.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`)},Et.customProgramCacheKey=()=>"cloth"+Kt.toFixed(4)}return Et.userData.p=ht.p,Et},D=(K,ct,st)=>Math.abs(K)<1.62&&ct>.7&&ct<5.55&&!(ct>5&&Math.abs(K)<.75-(ct-5)*.2&&st>.2),U=(K,ct)=>{w(xn(h,A,{pick:(Gt,te,Kt)=>te>.7&&te<1.95&&Math.abs(Gt)<2,t:ct?.2:.17,tile:.5}),di(us(K),"r.y<1.08||r.y>1.5"));let st=ot(new Xe(.3,.07,8,20),Be("#b08a48",.3),null,null,[1,.8,1]),ht=x("spine_01"),Et=O(h,1.3);st.position.set(0,-0+(1.3-1.19),Et-c[ut.bi.spine_01][2]+.2),ht.add(st)},O=(K,ct)=>{let st=-9;for(let ht of ut.src)Math.abs(ut.rest[ht*3+1]-ct)<.16&&Math.abs(ut.rest[ht*3])<.25&&(st=Math.max(st,K[ht*3+2]));return st};if(P){let K=P.col,ct=P.tile;if(P.kind==="vest"){let st=ct==="fur";if(w(xn(h,A,{pick:(ht,Et,Gt)=>Math.abs(ht)<2.1&&Et>.3&&Et<5.9,t:st?.17:.12,tile:.45}),di(ye(ct,K,{rough:.9,bump:st?5:2,side:me}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${st?".2":".02"}&&r.y>${st?".0":"1.9"})||r.y<.82+n*${st?".5":".03"}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${st?".18":".02"}||r.y>5.62-ax*.12+n*.1`)),st)w(xn(h,A,{pick:(ht,Et,Gt)=>Et>4.2&&Et<6&&Math.abs(ht)<2.2,t:(ht,Et,Gt)=>.3+.12*Math.sin(ht*17+Gt*7)*Math.cos(Et*13),tile:.7}),di(ye("fur",K,{rough:1,bump:6,side:me}),"r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)"));else{for(let ht=0;ht<4;ht++){let Et=1.2+ht*.62}U("#2c1b10")}}else if(P.kind==="cloth"&&ct==="tunic")await k("rehmanpolanski_viking_tunic",st=>L(st,K));else if(await k("rehmanpolanski_viking_tunic",()=>ye(ct,K,{metal:P.metal?.6:0,rough:P.metal?.5:.85,bump:P.metal?2.4:2,side:me}),{uvs:ct==="mail"?.95:ct==="scale"?.62:.55}),P.kind!=="plate"&&U("#3a2416",P.metal),P.kind==="plate"){let st=Gt=>"#"+new Tt(K).lerp(new Tt("#dfe5ea"),.3).multiplyScalar(Gt).getHexString(),ht=(Gt,te)=>{let Kt=Be(st(Gt),te);return Kt.metalness=.62,Kt.envMapIntensity=2.2,Kt},Et=()=>ht(1,.34);w(xn(h,A,{pick:(Gt,te,Kt)=>Math.abs(Gt)<1.75&&te>1.6&&te<5.6,t:(Gt,te,Kt)=>.36+(Kt>0?.12*Math.exp(-Gt*Gt*3)*Math.exp(-Math.pow(te-3.9,2)):0),tile:.35}),di(Et(),"r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45")),w(xn(h,A,{pick:(Gt,te,Kt)=>Math.abs(Gt)<2.1&&te>.1&&te<2.6,t:(Gt,te)=>.33+.07*Math.abs(Math.sin(te*5.2)),tile:.35}),di(ht(.78,.38),"r.y<.55||r.y>2.12")),["l","r"].forEach((Gt,te)=>{let Kt=te?-1:1,pe=x("upperarm_"+Gt);[0,1,2].forEach(re=>{let ge=ot(new ue(1,24,12,0,6.3,0,1.35),re?ht(.85,.34):Et(),[Kt*(.02+re*.3),.02-re*.34,0],[0,0,-Kt*(.5+re*.14)],[.98-re*.1,.62,.98-re*.08]);ge.material.side=me,pe.add(ge)}),w(xn(h,A,{pick:(re,ge,Ce)=>re*Kt>3.25&&ge<3.4&&ge>2.3&&Math.abs(re)<4.25,t:.16,tile:.35}),Et())})}}P&&(P.kind==="cloth"||P.kind==="mail")&&["l","r"].forEach((K,ct)=>{let st=ct?-1:1;w(xn(h,A,{pick:(ht,Et,Gt)=>ht*st>3.25&&Et<3.4&&Math.abs(ht)<4.2&&Et>2.4,t:.075,tile:.5}),us(P.tier>5?"#3c2517":"#4a3222"))});let G=!1;if(C){let K=C.col;if(G=!0,C.kind==="loin"||C.kind==="grass"){G=!1;let ct=C.kind==="grass"?46:0,st=new we,ht=x("pelvis"),Et=c[ut.bi.pelvis];w(xn(h,A,{pick:(Kt,pe,re)=>pe>0&&pe<1.9&&Math.abs(Kt)<2.2,t:.13,tile:.6}),di(ye(ct?"cloth":"fur",K,{rough:1,bump:ct?1:4,side:me}),"r.y>1.36+n*.1||r.y<.45+n*.4"));let Gt=Kt=>{let pe=0,re=Math.sin(Kt),ge=Math.cos(Kt);for(let Ce of ut.src)if(Math.abs(ut.rest[Ce*3+1]-.8)<.2&&Math.abs(ut.rest[Ce*3])<2.1){let Cn=h[Ce*3]-Et[0],Gn=h[Ce*3+2]-Et[2],mi=Cn*re+Gn*ge;mi>pe&&Math.abs(Cn*ge-Gn*re)<.35&&(pe=mi)}return pe+.12},te=ye(ct?"leather":"fur",K,{rough:1,bump:ct?1:4,side:me});if(ct)for(let Kt=0;Kt<ct;Kt++){let pe=Kt/ct*6.283,re=Gt(pe),ge=2.1+.5*Math.sin(Kt*7.1),Ce=new Ke(.34,ge,1,3);st.add(ot(Ce,te,[Math.sin(pe)*(re+.04*(Kt%3)),.1-ge/2,Math.cos(pe)*(re+.04*(Kt%3))],[.05*(Kt%3),pe,.08*Math.sin(Kt*3)]))}else[0,Math.PI].forEach(Kt=>{let pe=new Ke(1.5,2.3,6,8),re=pe.attributes.position;for(let ge=0;ge<re.count;ge++){let Ce=re.getX(ge),Cn=re.getY(ge);re.setZ(ge,-Ce*Ce*.22+.06*Math.sin(Ce*6)),Cn<-1.1&&re.setY(ge,Cn+.22*Math.sin(Ce*5+1))}pe.computeVertexNormals(),st.add(ot(pe,te,[Math.sin(Kt)*Gt(Kt),-.95,Math.cos(Kt)*Gt(Kt)],[0,Kt,0]))});ht.add(st)}else C.tile==="pants"?await k("rehmanpolanski_viking_pants",ct=>L(ct,K)):w(xn(h,A,{pick:(ct,st,ht)=>st<1.9&&st>-7.4&&Math.abs(ct)<3,t:(ct,st)=>st>-.6?.13:.17,tile:C.tile==="mail"?.75:.5}),di(ye(C.tile,K,{metal:C.metal?.6:0,rough:C.metal?.5:.88,bump:2.4,side:me}),"r.y>1.4||r.y<-6.95")),C.greave&&(w(xn(h,A,{pick:(ct,st,ht)=>st<-3.6&&st>-7.4,t:.27,tile:.35}),di(Be(C.greave,.3),"r.y>-4.15||r.y<-7.0")),["l","r"].forEach(ct=>x("calf_"+ct).add(ot(new ue(.62,18,12),Be(C.greave,.28),[0,.05,.52],null,[1,1,.55]))))}{let K={"#E7DCCF":"#8a7a60","#D9D3CA":"#857a68","#1C1A1D":"#2b272c","#1E1E22":"#2a2a31"},ct=K[(e.uw||"").toUpperCase()]||e.uw||"#2a2a31",st=()=>ye("cloth",ct,{rough:.95,bump:2.2,side:me});if(!o.noU&&(!C||C.kind==="loin"||C.kind==="grass")&&w(xn(h,A,{pick:(ht,Et,Gt)=>Et<1.8&&Et>-3.1&&Math.abs(ht)<2.7,t:(ht,Et)=>.075+.05*Math.max(0,Math.min(1,(-Et-.6)/1.4)),tile:1.1,soft:18}),Qh(st(),n&&!C&&(!P||P.kind==="vest")?"max(r.y-1.4,-1.35-r.y)":"max(r.y-1.4,-2.0-r.y)")),!o.noU&&n&&(!P||P.kind==="vest")&&(w(xn(h,A,{pick:(ht,Et,Gt)=>Et>.7&&Et<6.1&&Math.abs(ht)<2.45,t:P?.05:.115,tile:1.1,soft:P?0:12,fit:1}),Qh(st(),"max(max(1.15-r.y,ax-(1.62-smoothstep(3.4,4.6,r.y)*.12+smoothstep(4.7,5.4,r.y)*.12)),(r.y-(r.z>.2?4.72:5.0)-pow(ax/.86,4.)*.62)*.9)")),!C)){let ht=jv(h,t.sit);w(ht,ye("cloth",ct,{rough:.95,bump:2.2,side:me})),P||w(xn(h,A,{pick:(Et,Gt,te)=>Gt>.7&&Gt<2.2&&Math.abs(Et)<2.2,t:.2,tile:.7,soft:20}),Qh(us("#4a3222"),"max(1.32-r.y,r.y-1.56)"))}}(o.boots||C&&C.kind==="pants"&&C.tier>=5||P&&P.tier>=6)&&await k("rehmanpolanski_viking_boots",K=>L(K,null)),o.fur&&w(xn(h,A,{pick:(K,ct,st)=>ct>3.9&&ct<6.1&&Math.abs(K)<2.6,t:(K,ct,st)=>.42+.16*Math.sin(K*21+st*9)*Math.cos(ct*17),tile:.7}),di(ye("fur",e.furC||"#6E6256",{rough:1,bump:6,side:me}),"r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)"));let Z=e.age||30,it=Z<38?"young":Z<58?"middleage":"old",Q=`skin_${it}_${Ad(e.eth)}_${n?"female":"male"}.webp`,mt=Ci(Q),Ht=ut.tex[Q],At=new Tt(Bd[(e.skin||3)-1]);_.push(mt.p);let q=new Tt(e.hairColor||"#2E1F14"),$=e.hairStyle|0,nt=!!o.helm,yt=!nt&&e.khat|0,St=nt||yt,Rt=new Tt(Math.pow(At.r/Ht[0],.72),Math.pow(At.g/Ht[1],.72),Math.pow(At.b/Ht[2],.72)),Ut=$===0,Nt={uTint:{value:Rt},uUw:{value:new Tt("#2a2622")},uHair:{value:q.clone().multiplyScalar(.8)},uFem:{value:n?1:0},uScalp:{value:Ut?Z<45?0:.12:$===21?.86:$===7?.8:.9},uScalpMode:{value:$===7?1:$===6?0:$===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][e.beard|0]||0},uTat:{value:e.tattoo|0},uScar:{value:e.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:Ci("mask_beard.webp",!1).t}};P&&n&&(Nt.uFem.value=1);let tt=$v(e,{map:mt.t,u:Nt},s);if(!o.noU){let K=[],ct=!C||C.kind==="loin"||C.kind==="grass",st=n&&(!P||P.kind==="vest");for(let ht of new Set(ut.src)){let Et=Math.abs(ut.rest[ht*3]),Gt=ut.rest[ht*3+1],te=ut.rest[ht*3+2];(ct&&Et<2.4&&Gt<1.12&&Gt>(n&&st&&!C?-1.05:-1.7)||st&&Et<1.62&&Gt>1.05&&Gt<(te>.2?4.62:4.85))&&K.push(ht)}K.length&&M.push(K)}let rt=ut.idx;if(M.length){let K=new Uint8Array(ut.N);M.forEach(st=>{for(let ht of st)K[ht]=1});let ct=[];for(let st=0;st<rt.length;st+=3)K[ut.src[rt[st]]]&&K[ut.src[rt[st+1]]]&&K[ut.src[rt[st+2]]]||ct.push(rt[st],rt[st+1],rt[st+2]);rt=Uint32Array.from(ct)}let lt=w(La(h,ut.joints,ut.weights,ut.src,ut.uv,rt,ut.rest),tt),bt=K=>`eye_${kd[(K||"").toUpperCase()]||kd[K]||"brown"}.webp`;await k("low-poly",K=>{let ct=Ci(bt(e.eyeColor)),st=new gr({map:ct.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06});return st.userData.p=ct.p,st},{cast:!1}),await k("eyelashes01",K=>Fa(K.info.texture,"#0d0906",{blend:!0}),{cast:!1,order:3}),await k("teeth_front",K=>{let ct=Ci(K.info.texture),st=new ce({map:ct.t,roughness:.35});return st.userData.p=ct.p,st},{cast:!1}),await k(Kv[Math.max(0,Math.min(4,Math.round(((e.p.brow||5)-1)/9*4)))],K=>Fa(K.info.texture,Z>66?"#a8a49c":q.clone().multiplyScalar(.62).getStyle(),{blend:!0}),{cast:!1,order:2});let I=0,Vt=9,wt=-9,$t=-9,Mt=ut.bi.head,R=c[Mt];for(let K of ut.src){let ct=ut.rest[K*3];ut.rest[K*3+1]>7.45&&($t=Math.max($t,h[K*3+1]),Math.abs(ct)<.8&&(I=Math.max(I,Math.abs(h[K*3])),Vt=Math.min(Vt,h[K*3+2]),wt=Math.max(wt,h[K*3+2])))}let b=0,z=0;for(let K of ut.src)Math.abs(ut.rest[K*3+1]-7.66)<.06&&(b+=h[K*3+1],z++);b/=z||1;let W={c:[0,b-R[1],(Vt+wt)/2-R[2]],rx:I,ry:$t-b,rz:(wt-Vt)/2},at=x("head");y="hair";let j=e.hairColor||"#2E1F14",Ct=new we;at.add(Ct);let xt=(n?zd.f:zd.m)[$],Wt=()=>new ce({map:Ls("fur"),bumpMap:Ls("fur",!0),bumpScale:2,color:q.clone().multiplyScalar(1.5),roughness:.5});if(!Ut&&$!==21&&$!==7&&$!==16&&xt&&!(St&&["afro01","cortu_strawberry_cloud_hair"].includes(xt[0]))&&!(St&&/^short|cortu_short|cultural/.test(xt[Math.floor(a*xt.length)]))){let K=xt[Math.floor(a*xt.length)];await k(K,ct=>St?di(Fa(ct.info.texture,j),"r.y>7.5"):Fa(ct.info.texture,j),{hide:!1,rest:St})}let Jt=!St,ft=()=>{let K=Wt();return K.map=Ls("strand"),K.bumpMap=Ls("strand",!0),K.bumpScale=3,K.onBeforeCompile=ct=>{ct.vertexShader=ct.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+tu).replace("#include <map_fragment>",`#include <map_fragment>
if(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;`)},K.customProgramCacheKey=()=>"slick",K};if(Jt&&Jv.includes($)||$===16&&Jt){$!==16&&!xt&&w(xn(h,A,{pick:(ht,Et,Gt)=>Et>6.3&&!(Math.abs(ht)>.74&&Et<7.56&&Et>6.7),t:.085,tile:1.2}),ft());let K=(ht,Et,Gt,te=1)=>Ct.add(ot(new ue(Gt,18,14),Wt(),[0,W.c[1]+W.ry*ht,W.c[2]+Et],null,[te,1,1])),ct=(ht,Et,Gt,te,Kt,pe=0,re=0)=>Ct.add(ot(new Xe(te,Kt,10,26),Wt(),[ht,W.c[1]+W.ry*Et,W.c[2]+Gt],[pe,re,0])),st=(ht,Et,Gt,te)=>Ct.add(ot(new Xe(te,.06,8,18),new ce({color:ht,roughness:.6}),[0,W.c[1]+W.ry*Et,W.c[2]+Gt],[Math.PI/2,0,0]));if(($===5||$===13||$===17)&&(Ct.add(ot(new be(.2,.26,.5,14),Wt(),[0,W.c[1]+W.ry*1.12,W.c[2]-.1])),K(1.42,-.1,$===17?.3:.38,1),st($===13?"#b3221c":"#2a1a10",1.1,-.1,.27),$===17&&w(xn(h,A,{pick:(ht,Et,Gt)=>Et>7.55&&Et<8.02,t:.13,tile:1.6}),ye("cloth","#141210",{side:me}))),($===8||$===12)&&(ct(0,1.45,-.35,.42,.15,.3,Math.PI/2),st("#c9a33a",1.08,-.25,.26)),$===10&&[-1,1].forEach(ht=>ct(ht*W.rx*.62,1.32,-.1,.36,.13,0,ht*.5)),$===11&&(K(.15,-W.rz*1.05,.5,1.25),Ct.add(ot(new be(.045,.045,1.9,8),Be("#c9a33a",.25),[0,W.c[1]+W.ry*.25,W.c[2]-W.rz*1.1],[0,0,1.3]))),$===12&&K(1,-.55,.52,1.3),$===14&&(K(1.12,-.25,.3),Ct.add(ot(new be(.34,.28,.36,14,1,!0),Be("#d5dade",.2),[0,W.c[1]+W.ry*1.12,W.c[2]-.25]))),$===16||$===18){let ht=new we;for(let Et=0;Et<15;Et++)ht.add(ot(new ue(.24-.007*Et,10,8),Wt(),[Et%2?.07:-.07,-Et*.26,-.1-Math.sin(Math.min(1,Et/4))*.25],null,[1,1.1,.8]));$===18&&ht.add(ot(new Ne(.6,.8,.08),new ce({color:"#b3221c",roughness:.7}),[0,-4,-.4])),ht.position.set(0,W.c[1]-W.ry*.35,W.c[2]-W.rz*.98),$===16&&Ct.add(ht)}}let pt=e.beard|0,Ot=K=>k(K,ct=>Fa(ct.info.texture,j,{cut:.35}),{hide:!1});if(pt===3&&await Ot("beard_short"),(pt===4||pt===7)&&await Ot("rehmanpolanski_beard_viking"),pt===6&&await Ot("beard_goatee"),(pt===5||pt===6||pt===4)&&await Ot("rehmanpolanski_moustache_viking"),nt)Ct.add(Nd(o.helm.style,o.helm.col,W));else if(yt){let K=Od(yt,W);K&&Ct.add(K)}y="";let Bt=null,Lt=i.weapon&&i.weapon.kind,se=(e.armOk||[1,1])[0]?"r":"l",B=c[ut.bi["hand_"+se]],_t=c[ut.bi["index_01_"+se]],gt=c[ut.bi["pinky_01_"+se]],Ft=Hi(_t[0]-gt[0],_t[1]-gt[1],_t[2]-gt[2]).normalize(),dt=Hi((_t[0]+gt[0])/2-B[0],(_t[1]+gt[1])/2-B[1],(_t[2]+gt[2])/2-B[2]),et=Hi().crossVectors(Ft,dt).normalize();if(Lt&&Lt!=="tank"){Bt=Ql(Lt),dt.addScaledVector(Ft,-dt.dot(Ft));let K=dt.clone().normalize(),ct=Hi().crossVectors(K,Ft).normalize();Bt.quaternion.setFromRotationMatrix(new Qt().makeBasis(K,Ft,ct)),Bt.position.copy(dt).multiplyScalar(.95).addScaledVector(et,se==="r"?.24:-.24),x("hand_"+se).add(Bt)}let kt=(K,ct)=>{let st=c[ut.bi["index_01_"+K]],ht=c[ut.bi["pinky_01_"+K]],Et=Hi(st[0]-ht[0],st[1]-ht[1],st[2]-ht[2]).normalize(),Gt=K==="l"?1:-1;["index","middle","ring","pinky"].forEach(Gn=>[1.25,1.75,1].forEach((mi,Dr)=>x(`${Gn}_0${Dr+1}_${K}`).quaternion.setFromAxisAngle(Et,-Gt*mi*ct)));let te=c[ut.bi["thumb_01_"+K]],Kt=c[ut.bi["thumb_02_"+K]],pe=Hi(Kt[0]-te[0],Kt[1]-te[1],Kt[2]-te[2]).normalize(),re=c[ut.bi["hand_"+K]],ge=Hi((st[0]+ht[0])/2-re[0],(st[1]+ht[1])/2-re[1],(st[2]+ht[2])/2-re[2]).normalize(),Ce=Hi().crossVectors(Et,ge).normalize().multiplyScalar(Gt),Cn=Hi().crossVectors(pe,Ce.clone().addScaledVector(ge,.6)).normalize();[.35,.55,.75].forEach((Gn,mi)=>x(`thumb_0${mi+1}_${K}`).quaternion.setFromAxisAngle(Cn,Gn*ct))};kt("l",(za=t.fist)!=null?za:1),kt("r",(Pr=t.fist)!=null?Pr:1);let ne=e.armOk||[!0,!0],Te=e.legOk||[!0,!0],_e={arm:[!ne[0],!ne[1]],leg:[!Te[0],!Te[1]]},Yn=()=>ye("cloth","#b7a487",{rough:1,bump:2}),An=[];["r","l"].forEach((K,ct)=>{if(_e.arm[ct]){let st=x("lowerarm_"+K);st.scale.setScalar(.001);let ht=ot(new ue(.46,14,12),Yn(),st.position.toArray(),null,[1,1.1,1]);x("upperarm_"+K).add(ht),An.push({arm:1,b:st,add:[ht]})}if(_e.leg[ct]){let st=x("calf_"+K),ht=c[ut.bi["calf_"+K]][1]-f;st.scale.setScalar(.001);let Et=x("thigh_"+K),Gt=Et.children.length;Et.add(ot(new be(.62,.5,1.1,16),us("#3a2517"),[st.position.x,st.position.y+.15,st.position.z]));let te=fi("#7b5634");Et.add(ot(new be(.3,.16,ht,12),te,[st.position.x,st.position.y-ht/2,st.position.z])),Et.add(ot(new be(.24,.26,.25,12),Be("#5a5f65"),[st.position.x,st.position.y-ht+.12,st.position.z])),An.push({arm:0,b:st,add:Et.children.slice(Gt)})}}),p.scale.setScalar(1/(u-f)),p.position.y=0;let Oa=Math.abs(c[ut.bi.thigh_l][1]-c[ut.bi.foot_l][1]);return await Promise.all(_.map(K=>K.catch(()=>null))),{extra:Ct,stumps:An,tintOf:K=>{let ct=new Tt(Bd[(K||3)-1]);return new Tt(Math.pow(ct.r/Ht[0],.72),Math.pow(ct.g/Ht[1],.72),Math.pow(ct.b/Ht[2],.72))},eyeTex:K=>Ci(bt(K)),root:d,body:p,bones:v,bone:x,boneIndex:K=>ut.bi[K],heads:c,skel:g,skin:lt,u:Nt,wpn:Bt,head:at,k:W,leg:Oa,ymin:f,ymax:u,H:u-f,F:n,stump:_e,meshes:E,h:i,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,c[ut.bi.foot_l][1]-f),ball_l:Math.max(.2,c[ut.bi.ball_l][1]-f)},dispose(){E.forEach(K=>{K.geometry.dispose(),K.material.dispose()}),g.dispose&&g.dispose(),p.traverse(K=>{K.isMesh&&!K.isSkinnedMesh&&(K.geometry.dispose(),K.material.dispose&&K.material.dispose())})}}}function eu(i,t){let e=kh({g:t}),n=Gh(Vh(e.S,e.ex),Hh(t)),s=n.heads,r=qh(n.P,t.sex==="f"),a=1e9,o=-1e9;for(let f of ut.src){let u=r[f*3+1];u<a&&(a=u),u>o&&(o=u)}let l=(f,u,d)=>{let p=u.length,v=f.length/3,m=new Float32Array(v*3),g=new Float32Array(p*3),y=new Float32Array(p*3);for(let _=0;_<d.length;_+=3){let x=u[d[_]]*3,E=u[d[_+1]]*3,w=u[d[_+2]]*3,A=f[E]-f[x],M=f[E+1]-f[x+1],S=f[E+2]-f[x+2],P=f[w]-f[x],C=f[w+1]-f[x+1],N=f[w+2]-f[x+2],k=M*N-S*C,V=S*P-A*N,L=A*C-M*P;m[x]+=k,m[x+1]+=V,m[x+2]+=L,m[E]+=k,m[E+1]+=V,m[E+2]+=L,m[w]+=k,m[w+1]+=V,m[w+2]+=L}for(let _=0;_<p;_++){let x=u[_]*3,E=Math.hypot(m[x],m[x+1],m[x+2])||1;for(let w=0;w<3;w++)g[_*3+w]=f[x+w],y[_*3+w]=m[x+w]/E}return{p:g,n:y}},c=Gd(r),h=[];return i.meshes.forEach(f=>{if(f===i.skin)h.push([f,l(r,ut.src,f.geometry.index.array)]);else if(f.userData.it&&f.userData.tag!=="hair"){let u=f.userData.it;h.push([f,l(Da(u,r),u.source,u.idx)])}else if(f.geometry.userData.sh){let u=f.geometry.userData.sh;h.push([f,l(Vd(r,c,u.S,u.o),u.S,u.I)])}else if(f.geometry.userData.re){let u=f.geometry.userData.re;h.push([f,l(u.f(r),u.S,u.I)])}}),{heads:s,parts:h,H:o-a,leg:Math.abs(s[ut.bi.thigh_l][1]-s[ut.bi.foot_l][1]),rf:Math.max(.4,s[ut.bi.foot_l][1]-a),rb:Math.max(.2,s[ut.bi.ball_l][1]-a)}}function tc(i,t,e,n){let s=1-n;t.parts.forEach(([o,l],c)=>{let h=e.parts[c][1],f=o.geometry.attributes.position,u=o.geometry.attributes.normal,d=f.array,p=u.array;if(n>=1)d.set(h.p),p.set(h.n);else for(let v=0;v<d.length;v++)d[v]=l.p[v]*s+h.p[v]*n,p[v]=l.n[v]*s+h.n[v]*n;f.needsUpdate=u.needsUpdate=!0});let r=(o,l)=>o*s+l*n,a=t.heads.map((o,l)=>[0,1,2].map(c=>r(o[c],e.heads[l][c])));ut.bones.forEach((o,l)=>{let c=o.parent<0?[0,0,0]:a[o.parent],h=i.bones[l];h.position.set(a[l][0]-c[0],a[l][1]-c[1],a[l][2]-c[2]),h.userData.rest.copy(h.position),i.skel.boneInverses[l].makeTranslation(-a[l][0],-a[l][1],-a[l][2])}),i.leg=r(t.leg,e.leg),i.H=r(t.H,e.H),i.body.scale.setScalar(1/i.H),i.radius.foot_l=r(t.rf,e.rf),i.radius.ball_l=r(t.rb,e.rb)}var Xd=i=>()=>(i=i*16807%2147483647)/2147483647,Wd={clear:["#5f86ad","#e8b98a","#ffdcb0",2.7,"#c9a184",.7],cloudy:["#67717c","#a7a8a6","#e6e2da",1.6,"#9aa0a4",.85],rain:["#4b5661","#7d878e","#ccd4da",1.25,"#7c868d",.8],storm:["#333c49","#5a636f","#c3d0e2",1.5,"#5a6470",1.05],snow:["#93a3b2","#d5dbe0","#f3f3f6",1.7,"#cfd6dc",1],heat:["#7fa3bf","#f3c27a","#ffd08a",3.3,"#e0b27a",.75],spring:["#79a9cf","#f1d3c2","#ffe9cf",2.7,"#dcc3b6",.85],dusk:["#29354e","#d0764a","#ffb072",2.4,"#8a5a48",.6]};function nu(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ni(s);return r.colorSpace=Ge,n&&(r.wrapS=r.wrapT=Qi,r.repeat.set(...n)),r.anisotropy=4,r}function ty(i){return nu(512,512,(t,e)=>{let n=Xd(17);t.fillStyle=i?"#b9bcbf":"#6d553d",t.fillRect(0,0,e,e);for(let s=0;s<900;s++){let r=n()*e,a=n()*e,o=6+n()*42,l=n()<.5;for(let[c,h]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]]){let f=t.createRadialGradient(r+c,a+h,0,r+c,a+h,o);f.addColorStop(0,l?i?"rgba(225,230,236,.22)":"rgba(140,112,80,.2)":i?"rgba(120,125,135,.14)":"rgba(48,34,22,.2)"),f.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=f,t.fillRect(r+c-o,a+h-o,o*2,o*2)}}for(let s=0;s<5200;s++){let r=n();t.fillStyle=r<.5?`rgba(35,25,17,${.15+n()*.3})`:`rgba(178,152,118,${.1+n()*.28})`;let a=.6+n()*2.2;t.fillRect(n()*e,n()*e,a,a*.8)}},[7,7])}function ey(i){let t=new on({transparent:!0,depthWrite:!1,blending:ya,side:me,uniforms:{t:{value:0},s:{value:Math.random()*9}},vertexShader:"varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;uniform float t,s;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((v.x-.5)*2.,v.y);float q=n(vec2(u.x*2.5+s,u.y*3.-t*2.6))*.6+n(vec2(u.x*6.,u.y*7.-t*5.+s))*.4;float w=(1.-u.y)*.62;float d=abs(u.x+(q-.5)*.7*u.y)/max(.02,w*sqrt(max(0.,u.y*4.)));float f=smoothstep(1.,.15,d)*smoothstep(1.,.35,u.y+q*.35)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.4,.22,.02),vec3(2.2,1.35,.4),f*f);gl_FragColor=vec4(c*f,f);}`}),e=new ve(new Ke(1,1),t);return e.scale.set(i,i*1.8,1),e.renderOrder=5,e}function qd(i,t,e,n="clear",s=null){let r=new we,a=Xd(4242),o=Wd[n]||Wd.clear,l=n==="snow",c=[],h={t:0};i.add(r),i.background=null,i.fog=new $r(new Tt(o[4]),t*5,t*34);let f=new ve(new ue(t*60,32,20),new on({side:je,depthWrite:!1,fog:!1,uniforms:{a:{value:new Tt(o[0])},b:{value:new Tt(o[1])},t:{value:0},k:{value:["cloudy","rain","storm","snow"].includes(n)?.85:.45}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float t,k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=max(0.,p.y);vec3 c=mix(b,a,pow(clamp(y*2.2,0.,1.),.6));vec2 q=p.xz/(y+.12)*1.1+t*.01;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;float cl=smoothstep(.72-k*.42,.95-k*.25,f)*smoothstep(.0,.16,y);c=mix(c,mix(a*.75,b*1.15+.05,f),cl*.8);c+=vec3(1.,.62,.3)*pow(max(0.,dot(p,normalize(vec3(-.55,.16,-.8)))),26.)*(1.-k)*.9;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));r.add(f);let u=new Sn(o[2],o[3]);u.position.set(-t*1.15,t*1.55,t*1.1),u.castShadow=e!=="low",u.shadow.mapSize.setScalar(e==="high"?2048:1024);let d=u.shadow.camera;d.left=d.bottom=-t*1.15,d.right=d.top=t*1.15,d.near=.1,d.far=t*6,u.shadow.bias=-8e-4,u.shadow.normalBias=.012*t,u.shadow.radius=3,r.add(u,u.target);let p=new Sn(n==="heat"||n==="clear"?"#ffb27a":"#a9c1e6",n==="storm"?.7:1.35);p.position.set(t,t*.7,-t*1.4),r.add(p),r.add(new Oi(new Tt(o[0]).lerp(new Tt("#fff"),.35),l?"#c8cdd3":"#5c4531",o[5]*1.35));let v=ty(l),m=new ce({map:v,bumpMap:v,bumpScale:3,roughness:["rain","storm"].includes(n)?.42:.96,metalness:0}),g=new Ke(t*70,t*70,1,1),y=g.attributes.uv;v.repeat.set(1,1);for(let L=0;L<y.count;L++)y.setXY(L,y.getX(L)*70*t/2.6,y.getY(L)*70*t/2.6);let _=new ve(g,m);_.rotation.x=-Math.PI/2,_.receiveShadow=!0,r.add(_);{let L=e==="low"?500:1500,D=new De;D.setAttribute("position",new ae([-.5,0,0,.5,0,0,.15,1,.2,-.4,0,.2,.45,0,-.3,-.35,.8,-.25],3)),D.computeVertexNormals();let U=new ts(D,new ce({color:l?"#c9cfd2":n==="spring"?"#6c8a3e":"#6a6b3a",roughness:1,side:me}),L),O=new Qt,G=new Ue,Z=new ze,it=new Tt,Q=0;for(;Q<L;){let mt=a()*6.283,Ht=t*(1.25+Math.pow(a(),1.6)*7),At=Math.sin(mt)*Ht;if(At>t*2.2)continue;let q=t*(.03+a()*.055);G.set((a()-.5)*.4,a()*6.28,(a()-.5)*.4),O.compose(new F(Math.cos(mt)*Ht,0,At),Z.setFromEuler(G),new F(t*.02,q,t*.02)),U.setMatrixAt(Q,O),U.setColorAt(Q,it.setScalar(.6+a()*.7)),Q++}U.receiveShadow=!0,r.add(U)}let x=ye("wood","#6a5b4a",{rough:.95,bump:3}),E=ye("wood","#4a3f34",{rough:.95,bump:3}),w=new ce({color:"#77736c",roughness:1});{let D=new be(1,1.1,1,7),U=new ni(1,1,7),O=new ts(D,x,64),G=new ts(U,x,64),Z=new Qt,it=new ze,Q=new F,mt=new F;for(let At=0;At<64;At++){let q=Math.PI+(At+.5)/64*Math.PI,$=Math.cos(q)*t*2.5,nt=Math.sin(q)*t*1.9-t*.15,yt=t*(.44+a()*.12),St=t*.052;it.setFromEuler(new Ue((a()-.5)*.08,a()*3,(a()-.5)*.08)),Z.compose(Q.set($,yt/2,nt),it,mt.set(St,yt,St)),O.setMatrixAt(At,Z),Z.compose(Q.set($,yt+St*.9,nt),it,mt.set(St,St*2,St)),G.setMatrixAt(At,Z)}O.castShadow=O.receiveShadow=!0,r.add(O,G);let Ht=["#7d2018","#23415e","#b28a35","#3d4a34","#6a5a48"];for(let At=0;At<9;At++){let q=Math.PI+(At+.8)/9.6*Math.PI,$=Math.cos(q)*t*2.41,nt=Math.sin(q)*t*1.8-t*.12,yt=new we,St=nu(128,128,Rt=>{if(Rt.fillStyle=Ht[At%5],Rt.fillRect(0,0,128,128),Rt.fillStyle="rgba(230,215,180,.85)",At%3===0)Rt.fillRect(56,0,16,128),Rt.fillRect(0,56,128,16);else if(At%3===1)for(let Ut=0;Ut<4;Ut++)Rt.beginPath(),Rt.moveTo(64,64),Rt.arc(64,64,92,Ut*1.571,Ut*1.571+.785),Rt.fill();Rt.strokeStyle="rgba(0,0,0,.35)";for(let Ut=0;Ut<7;Ut++)Rt.beginPath(),Rt.moveTo(Ut*20+6,0),Rt.lineTo(Ut*20+6,128),Rt.stroke()});yt.add(ot(new be(t*.15,t*.15,t*.02,24),[ye("metal","#5a5148",{metal:.7}),new ce({map:St,roughness:.85}),E])),yt.add(ot(new Xe(t*.15,t*.012,6,24),ye("metal","#6a6f75",{metal:.8}),null,[Math.PI/2,0,0])),yt.add(ot(new ue(t*.035,12,8),ye("metal","#8a8f95",{metal:.85}),[0,t*.012,0],null,[1,.8,1])),yt.position.set($,t*.34,nt),yt.rotation.set(Math.PI/2,0,0),yt.rotation.order="YXZ",yt.rotation.y=Math.atan2(-$,-nt),r.add(yt)}}[[-1.55,-.95],[1.55,-.95],[-2.35,.35],[2.35,.35]].forEach(([L,D],U)=>{let O=new we;O.position.set(L*t,0,D*t),O.add(ot(new be(t*.022,t*.03,t*.8,8),E,[0,t*.4,0])),O.add(ot(new be(t*.085,t*.045,t*.1,12,1,!0),ye("metal","#3c3f43",{metal:.8,side:me}),[0,t*.83,0]));let G=ey(t*.28);if(G.position.y=t*1.06,O.add(G),c.push(G),U<2){let Z=new va("#ff8a3c",t*t*2.1,t*4,2);Z.position.set(0,t*1.05,t*.1),O.add(Z),G.userData.l=Z,G.userData.i=Z.intensity}r.add(O)}),[[-2.05,-1.25],[2.1,-1.2],[.05,-2.05]].forEach(([L,D])=>{r.add(ot(new be(t*.015,t*.018,t*1.05,6),E,[L*t,t*.52,D*t],[0,0,.04]));let U=new ce({color:"#c9bb96",roughness:.8}),O=new we;O.add(ot(new ue(t*.055,14,12),U,null,null,[.85,1,1.05])),O.add(ot(new Ne(t*.05,t*.035,t*.05),U,[0,-t*.05,t*.015])),[-1,1].forEach(G=>O.add(ot(new ue(t*.016,8,6),new Fn({color:"#0c0806"}),[G*t*.021,-t*.004,t*.047]))),O.position.set(L*t,t*1.08,D*t),r.add(O)}),[[-4.6,-6.6,.45,1.15],[4.4,-7.4,-.4,1.25],[-9.2,-9.5,.6,1.2],[9.6,-10,-.7,1.2]].forEach(([L,D,U,O],G)=>{if(e==="low"&&G>1)return;let Z=new we,it=t*2.3*O,Q=t*1*O,mt=t*.62*O,Ht=ye("fur",l?"#d8dde2":"#6e5b3c",{rough:1,bump:6});Ht.map=Ht.map.clone(),Ht.map.repeat.set(4,3),Z.add(ot(new Ne(it,mt,Q),x,[0,mt/2,0]));let At=new Nn;At.moveTo(-Q*.72,0),At.quadraticCurveTo(-Q*.3,Q*.42,0,Q*.95),At.quadraticCurveTo(Q*.3,Q*.42,Q*.72,0);let q=new ii(At,{depth:it*1.08,bevelEnabled:!1,steps:1,curveSegments:8}),$=q.attributes.uv;for(let nt=0;nt<$.count;nt++)$.setXY(nt,$.getX(nt)/t/1.1,$.getY(nt)/t/1.1);Z.add(ot(q,Ht,[-it*.54,mt*.92,0],[0,Math.PI/2,0])),[-1,1].forEach(nt=>[-1,1].forEach(yt=>Z.add(ot(new Ne(t*.05,Q*1.45,t*.06),E,[nt*it*.55,mt+Q*.45,yt*Q*.26],[yt*-.72,0,0])))),Z.add(ot(new Ke(t*.34*O,mt*.8),new Fn({color:"#ff9a48"}),[0,mt*.4,Q*.505])),Z.add(ot(new Ke(t*.12,t*.12),new Fn({color:"#ffb05a"}),[it*.3,mt*.6,Q*.505])),Z.position.set(L*t,0,D*t),Z.rotation.y=U,r.add(Z)});let A=new ve(new Ke(t*80,t*22),new ce({color:new Tt(o[0]).multiplyScalar(.55),roughness:.18,metalness:.35}));A.rotation.x=-Math.PI/2,A.position.set(0,t*.02,-t*21),r.add(A);let M=(L,D,U)=>{let O=Math.sin(L*127.1+D*311.7+U*74.7)*43758.5453;return O-Math.floor(O)},S=(L,D,U)=>{let O=Math.floor(L),G=Math.floor(D),Z=L-O,it=D-G,Q=Z*Z*(3-2*Z),mt=it*it*(3-2*it);return(M(O,G,U)*(1-Q)+M(O+1,G,U)*Q)*(1-mt)+(M(O,G+1,U)*(1-Q)+M(O+1,G+1,U)*Q)*mt},P=(L,D,U)=>{let O=0,G=.5,Z=1;for(let it=0;it<5;it++){let Q=1-Math.abs(S(L,D,U+it*9)*2-1),mt=Q*Q*Z;O+=mt*G,Z=Math.min(1,mt*1.6),G*=.52,L=L*2.03+1.7,D=D*2.03+3.1}return O},C=nu(256,256,(L,D)=>{let U=L.createImageData(D,D);for(let O=0;O<D;O++)for(let G=0;G<D;G++){let Z=(q,$)=>P(q/32,$/32,5),it=G/D,Q=O/D,mt=(Z(G,O)*(1-it)+Z(G-D,O)*it)*(1-Q)+(Z(G,O-D)*(1-it)+Z(G-D,O-D)*it)*Q,Ht=Math.min(255,165+mt*130),At=(O*D+G)*4;U.data[At]=U.data[At+1]=U.data[At+2]=Ht,U.data[At+3]=255}L.putImageData(U,0,0)},[1,1]),N=(L,D,U,O,G)=>{let Z=e==="low"?70:130,it=e==="low"?24:44,Q=[],mt=[],Ht=[],At=new Tt("#33404f").lerp(new Tt(o[4]),.42),q=new Tt("#59606a").lerp(new Tt(o[4]),.42),$=new Tt("#eef2f6").lerp(new Tt(o[4]),.18),nt=[];for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=Z;Nt++){let tt=Nt/Z,rt=Ut/it,lt=Math.pow(Math.sin(tt*Math.PI),.75),bt=.52+.48*Math.pow(S(tt*4.5,G,G),1.2)+.16*(S(tt*13,G+4,G)-.5),I=P(tt*8+G+rt*1.2,rt*3.2,G),Vt=lt*U*Math.max(0,bt*Math.pow(1-rt,1.15)+(I-.42)*.95*(1-rt*.7)*Math.min(1,rt*5+.25));nt.push(Vt),Q.push((tt-.5)*O,Vt,rt*O*.34)}for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=Z;Nt++){let tt=Ut*(Z+1)+Nt,rt=nt[tt],lt=(nt[tt+(Nt<Z?1:0)]-nt[tt-(Nt>0?1:0)])/(2*O/Z),bt=(nt[tt+(Ut<it?Z+1:0)]-nt[tt-(Ut>0?Z+1:0)])/(2*O*.34/it),I=Math.hypot(lt,bt),Vt=hn.smoothstep(rt/U+(S(Nt*.35,Ut*.35,G)-.5)*.3-Math.max(0,I-1)*.17,.2,.31),wt=At.clone().lerp(q,hn.clamp(rt/U*1.6,0,1)).multiplyScalar(.85+.3*S(Nt*.8,Ut*.8,G+2)).lerp($,Vt);mt.push(wt.r,wt.g,wt.b)}for(let Ut=0;Ut<it;Ut++)for(let Nt=0;Nt<Z;Nt++){let tt=Ut*(Z+1)+Nt;Ht.push(tt,tt+Z+1,tt+1,tt+1,tt+Z+1,tt+Z+2)}let yt=[];for(let Ut=0;Ut<Q.length;Ut+=3)yt.push(Q[Ut]/(t*5),(Q[Ut+1]*1.1+Q[Ut+2]*.6)/(t*5));let St=new De;St.setAttribute("position",new ae(Q,3)),St.setAttribute("uv",new ae(yt,2)),St.setAttribute("color",new ae(mt,3)),St.setIndex(Ht),St.computeVertexNormals();let Rt=new ve(St,new ce({vertexColors:!0,map:C,bumpMap:C,bumpScale:t*1.2,roughness:1,fog:!1}));Rt.position.set(L*t,-t*.1,D*t),r.add(Rt)};N(-15,-37,t*13,t*34,3),N(14,-39,t*15,t*38,8),N(0,-46,t*10,t*50,21);{let L=e==="low"?60:150,D=new ni(1,1,7),U=new ts(D,new ce({color:l?"#a9b4b8":"#2f3f35",roughness:1}),L*3),O=new Qt,G=new ze,Z=0;for(let it=0;it<L;it++){let Q=a()<.5?-1:1,mt=Q*t*(4.5+a()*16),Ht=-t*(3+a()*12),At=t*(1.4+a()*1.8);for(let q=0;q<3;q++)O.compose(new F(mt,At*(.32+q*.24),Ht),G,new F(At*(.24-q*.06),At*.45,At*(.24-q*.06))),U.setMatrixAt(Z++,O)}r.add(U)}let k=[];if(s){let L=s.n,D=s.f,U=(O,G,Z,it,Q,mt)=>{let Ht=a()<.5,At=t*(1.02+a()*.16)*it,q={F:{value:0}},$=new ce({color:new Tt("#b3a292").multiplyScalar(Q),map:s.t,alphaTest:.45,roughness:1,side:me});e!=="low"&&($.alphaToCoverage=!0),$.onBeforeCompile=yt=>{yt.uniforms.uF=q.F,yt.uniforms.uC={value:new Pe(D,L,mt,Ht?1:0)},yt.fragmentShader=yt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uF;uniform vec4 uC;`).replace("#include <map_fragment>","{ float f=clamp(uF,0.,uC.x-1.001), a=floor(f), k=smoothstep(.15,.85,f-a); vec2 v=vec2(mix(vMapUv.x,1.-vMapUv.x,uC.w)*.985+.0075,vMapUv.y*.985+.0075); float y=(uC.y-1.-uC.z+v.y)/uC.y; vec4 c=mix(texture2D(map,vec2((a+v.x)/uC.x,y)),texture2D(map,vec2((a+1.+v.x)/uC.x,y)),k); diffuseColor*=c; }")},$.customProgramCacheKey=()=>"crowd2";let nt=new ve(new Ke(At*s.ar,At),$);nt.position.set(Math.cos(O)*t*G,At/2-t*.02+(it>1?t*.16:0),Math.sin(O)*t*Z-t*.2),nt.rotation.y=Math.atan2(-nt.position.x*.5,-nt.position.z+t*3)*.6,nt.userData={y:nt.position.y,p:a()*6.28,s:.75+a()*.5,F:q.F,x:0,next:a()*5,shout:0},r.add(nt),k.push(nt)};if(e!=="low")for(let O=0;O<12;O++)U(Math.PI+(O+.9)/13*Math.PI,3.55+a()*.2,3.3+a()*.3,1.06,.62,(O*5+3)%L);for(let O=0;O<14;O++)U(Math.PI+(O+.5)/14*Math.PI,3+a()*.22,2.7+a()*.3,1,1,(O*3+1)%L)}let V=0;return{g:r,sun:u,rim:p,ground:_,cheer(L){V=Math.max(V,L)},update(L,D){f.material.uniforms.t.value=L,c.forEach((U,O)=>{U.material.uniforms.t.value=L,U.userData.l&&(U.userData.l.intensity=U.userData.i*(.82+.18*Math.sin(L*11+O*4)+.1*Math.sin(L*23+O)))}),V=Math.max(0,V-D*.35),k.forEach(U=>{let O=U.userData,G=s.f-1.2;O.next-=D,O.next<0&&(O.next=2.5+Math.random()*6,O.shout=.7+Math.random()*.9),O.shout=Math.max(0,O.shout-D);let Z=Math.min(1,V*1.5),it=O.shout>0?1:0,Q=1.3+1.3*Math.sin(L*1.25*O.s+O.p),mt=G*(.72+.28*Math.sin(L*8.5*O.s+O.p)),Ht=Q+(mt-Q)*Math.max(Z,it*.85);O.x+=(Ht-O.x)*(1-Math.exp(-D*(Ht>O.x?9:4.5))),O.F.value=O.x,U.position.y=O.y+t*(.008*Math.sin(L*1.9*O.s+O.p)+Z*.075*Math.abs(Math.sin(L*6.5*O.s+O.p))),U.rotation.z=Math.sin(L*1.15*O.s+O.p)*(.022+Z*.03)})},dispose(){r.traverse(L=>{L.geometry&&L.geometry.dispose()}),i.remove(r)}}}function ec(i,{sky:t="#8fa3b8",hor:e="#e8b98a",gnd:n="#2a1d14",sun:s=3}={}){let r=new ti,a=new ue(10,24,16),o=[],l=a.attributes.position,c=new Tt(t),h=new Tt(e),f=new Tt(n);for(let m=0;m<l.count;m++){let g=l.getY(m)/10,y=g>0?h.clone().lerp(c,Math.pow(g,.5)):h.clone().multiplyScalar(.6).lerp(f,Math.min(1,-g*4));o.push(y.r,y.g,y.b)}a.setAttribute("color",new ae(o,3)),r.add(new ve(a,new Fn({vertexColors:!0,side:je})));let u=new ve(new ue(1.6,12,8),new Fn({color:new Tt("#ffe2b8").multiplyScalar(s*4)}));u.position.set(-5,6,5),r.add(u);let d=new ve(new Ne(.6,6,3),new Fn({color:new Tt("#9fc0e8").multiplyScalar(s)}));d.position.set(8,2,-3),r.add(d);let p=new Er(i),v=p.fromScene(r,.03).texture;return p.dispose(),v}var vn=null,Ns=null,su=null,Us=!0;var nc=null,iu=()=>{if(!vn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;vn=new i;let t=vn.createDynamicsCompressor();t.threshold.value=-14,Ns=vn.createGain(),Ns.gain.value=Us?.8:0,Ns.connect(t),t.connect(vn.destination),su=vn.createBuffer(1,vn.sampleRate*2,vn.sampleRate);let e=su.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}return vn.state==="suspended"&&vn.resume().catch(()=>{}),vn},Zd=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function _n(i,t,e,n,s,r,a,o){let l=vn.createBufferSource(),c=vn.createBiquadFilter(),h=vn.createGain();l.buffer=su,l.loop=!0,c.type=t,c.Q.value=s,c.frequency.setValueAtTime(e,i),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),i+r+o),Zd(h,i,r,a,o),l.connect(c),c.connect(h),h.connect(Ns),l.start(i,Math.random()),l.stop(i+r+o+.05)}function fs(i,t,e,n,s,r,a){let o=vn.createOscillator(),l=vn.createGain();o.type=t,o.frequency.setValueAtTime(e,i),o.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s+a),Zd(l,i,s,r,a),o.connect(l),l.connect(Ns),o.start(i),o.stop(i+s+a+.05)}var Yd={punch(i,t){fs(i,"sine",150,48,.002,.75*t,.13),_n(i,"bandpass",1500,380,.8,.001,.55*t,.07)},heavy(i,t){fs(i,"sine",120,34,.002,1*t,.26),_n(i,"lowpass",1800,160,.7,.001,.8*t,.16),_n(i+.012,"bandpass",2600,900,1.4,.001,.35*t,.06)},blade(i,t){_n(i,"highpass",2600,4200,.7,.002,.35*t,.12),[2140,3270,4710].forEach((e,n)=>fs(i,"triangle",e,e*.985,.002,.09*t/(n+1),.5)),_n(i+.02,"lowpass",1400,200,.8,.001,.7*t,.15)},bone(i){for(let t=0;t<4;t++)_n(i+t*.022,"bandpass",2100-t*260,900,5,.001,.8,.028)},whoosh(i,t){_n(i,"bandpass",420,1500,1.3,.08,.32*t,.13)},fall(i,t){fs(i,"sine",82,30,.003,.9*t,.3),_n(i,"lowpass",700,90,.6,.004,.7*t,.28)},step(i){_n(i,"lowpass",420,110,.8,.003,.22,.07)},splat(i){_n(i,"bandpass",900,260,1.2,.002,.5,.12)},thunder(i){_n(i,"lowpass",3e3,120,.5,.004,1,.4),_n(i+.12,"lowpass",420,46,.6,.05,.95,2.2)},cheer(i,t){_n(i,"bandpass",620,820,.8,.28,.26*t,1.5),_n(i,"bandpass",1250,1e3,1.1,.35,.14*t,1.3);for(let e=0;e<5;e++)fs(i+Math.random()*.3,"sawtooth",150+Math.random()*130,120+Math.random()*90,.18,.018*t,.9)},drum(i,t){fs(i,"sine",96,40,.002,.85*t,.42),_n(i,"lowpass",500,100,.7,.001,.3*t,.09)},horn(i){[98,147,196].forEach((t,e)=>{fs(i,"sawtooth",t*.96,t,.22,.085/(e+1),1.4)})},coin(i){[1320,1980].forEach((t,e)=>fs(i+e*.07,"triangle",t,t,.002,.16,.28))},tap(i){_n(i,"bandpass",1800,900,2,.001,.14,.03)}},qe={play(i,t=1){if(!(!Us||!Yd[i]))try{let e=iu();e&&Yd[i](e.currentTime+.005,t)}catch{}},unlock(){try{iu()}catch{}},set(i){Us=!!i,Ns&&(Ns.gain.value=Us?.8:0),Us||this.stopDrums()},get on(){return Us},drums(){if(!Us||nc||!iu())return;let i=0,t=[1,0,.45,0,.8,.35,.5,0];nc=setInterval(()=>{let e=t[i++%8];e&&document.visibilityState!=="hidden"&&this.play("drum",e*.42)},290)},stopDrums(){clearInterval(nc),nc=null}};var ie=(i=0,t=0,e=0)=>new F(i,t,e),Os=i=>i[Math.floor(Math.random()*i.length)],$e=(i,t)=>i+Math.random()*(t-i),ru=(i,t,e)=>Math.max(t,Math.min(e,i));Object.assign(Rr,{kneel:{thigh_l:[-8,0,4],thigh_r:[-8,0,-4],calf_l:[98,0,0],calf_r:[98,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[8],spine_02:[8],spine_03:[6],neck_01:[-12],head:[-14]},bow:{thigh_l:[-62,0,6],thigh_r:[-62,0,-6],calf_l:[140,0,0],calf_r:[140,0,0],foot_l:[30,0,0],foot_r:[30,0,0],spine_01:[22],spine_02:[20],spine_03:[16],neck_01:[8],head:[-8]},mount:{pelvis:[14],thigh_l:[-46,0,26],thigh_r:[-46,0,-26],calf_l:[118,0,0],calf_r:[118,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[8],head:[6]},groin:{pelvis:[18],thigh_l:[-52,0,2],thigh_r:[-44,0,-2],calf_l:[64,0,0],calf_r:[60,0,0],foot_l:[-26],foot_r:[-30],spine_01:[22],spine_02:[20],spine_03:[14],neck_01:[10],head:[-8]},grab:{pelvis:[4,-14],thigh_l:[-34,0,4],calf_l:[34],thigh_r:[22,0,-6],calf_r:[24],foot_r:[-30],spine_01:[6],spine_02:[4],spine_03:[2],neck_01:[2],head:[-4]},butt0:{pelvis:[-6,-8],thigh_l:[-30,0,4],calf_l:[34],thigh_r:[26,0,-6],calf_r:[18],foot_r:[-34],spine_01:[-12],spine_02:[-10],spine_03:[-8],neck_01:[-16],head:[-14]},butt1:{pelvis:[10,0],thigh_l:[-44,0,4],calf_l:[38],thigh_r:[30,0,-6],calf_r:[14],foot_r:[-40],spine_01:[18],spine_02:[14],spine_03:[10],neck_01:[26],head:[14]},ram0:{pelvis:[24,24],thigh_l:[-56,0,4],calf_l:[62],thigh_r:[18,0,-6],calf_r:[44],foot_r:[-44],spine_01:[14],spine_02:[10],spine_03:[6],neck_01:[-14],head:[-16]},ram1:{pelvis:[36,42],thigh_l:[-62,0,4],calf_l:[40],thigh_r:[36,0,-6],calf_r:[16],foot_r:[-50],spine_01:[16],spine_02:[10],spine_03:[6,10],neck_01:[-10,-18],head:[-16,-14]},dive:{pelvis:[62,0],thigh_l:[-52,0,6],calf_l:[60],thigh_r:[14,0,-6],calf_r:[24],foot_r:[-46],spine_01:[8],spine_02:[4],spine_03:[2],neck_01:[-22],head:[-22]},fold:{pelvis:[22],thigh_l:[-40,0,4],calf_l:[48],thigh_r:[8,0,-4],calf_r:[34],foot_r:[-34],spine_01:[24],spine_02:[20],spine_03:[14],neck_01:[8],head:[2]},drag:{pelvis:[16],thigh_l:[-38,0,5],calf_l:[42],thigh_r:[10,0,-5],calf_r:[28],foot_r:[-32],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[14],head:[6]},reel:{pelvis:[-10,-10],thigh_l:[-26,0,8],calf_l:[22],thigh_r:[26,0,-8],calf_r:[22],foot_r:[-36],spine_01:[-10],spine_02:[-10],spine_03:[-8],neck_01:[-18],head:[-14]}});var en=i=>["upperarm_"+i,"lowerarm_"+i,"hand_"+i],$d=i=>["thigh_"+i,"calf_"+i,"foot_"+i],Ua=null,ny=async()=>{if(Ua)return Ua;try{let i=await Ci("crowd.webp").p;i.minFilter=Je,i.generateMipmaps=!1,Ua={t:i,n:8,f:12,ar:168/202}}catch{Ua=null}return Ua},ic=class{constructor(t,e){this.cv=t,this.o=e,this.q=e.q||"high",this.now=0,this.ts=1,this.slow=0,this.queue=[],this.run=!1,this.dead=!1,this.shake=0,this.zoom=0,this.parts=[],this.focus=ie(),this.fx=[]}async init(){let t=this.o;if(await Promise.all([Hn(),ui()]),this.dead)return;let e=this.r=new Tr({canvas:this.cv,antialias:this.q!=="low",powerPreference:"high-performance"});e.shadowMap.enabled=this.q!=="low",e.shadowMap.type=Bi,e.toneMapping=ws,e.toneMappingExposure=1.08;let n=async(h,f,u)=>{let d=await Vi(h,{q:this.q,vis:f}),p=new hi(d);return p.scale=Math.max(.2,(h.cm||170)/100),p.h=h,p.side=u,p.yaw=u<0?Math.PI/2:-Math.PI/2,p.slowK=ru(Math.pow((h.cm||170)/175,-.22),.72,1.3),p.wk=h.weapon&&h.weapon.kind!=="tank"?h.weapon.kind:null,p.int=h.st&&h.st.int||50,p.brk={arm:[0,0],leg:[0,0]},p.dir=-u,d.root.traverse(v=>{v.isMesh&&(v.receiveShadow=!0)}),p},[s,r]=await Promise.all([n(t.me,t.visA,-1),n(t.foe,t.visB,1)]);if(this.dead)return;this.A=s,this.B=r,s.foe=r,r.foe=s;let a=Math.max(s.scale,r.scale),o=Math.min(s.scale,r.scale);this.big=a,this.RR=Math.max(1.6,a)*1.12;let l=this.s=new ti,c=await ny();return l.environment=ec(e,{sky:"#8fa3b8",hor:"#e0b690"}),l.environmentIntensity=.34,this.arena=qd(l,this.RR,this.q,t.weather||"clear",c),l.add(s.f.root,r.f.root),this.cam=new We(30,1,.05*a,this.RR*140),this.camP=ie(0,1,5),this.camT=ie(0,.8,0),this.gap0=(s.scale+r.scale)*.27+.05*a,this.home=[-this.gap0/2,this.gap0/2],s.home=this.home[0],r.home=this.home[1],[s,r].forEach(h=>{h.look=ie(),h.lookW=0,h.x0=h.side*this.RR*2.15,h.base.set(h.x0,0,0),h.vx=0,h.tx=null}),this.makeFx(),this.resize(),this.warm(),this.ok=!0,this}warm(){this.step(0);try{this.r.compile(this.s,this.cam)}catch{}this.render()}resize(){let t=this.cv.clientWidth||360,e=this.cv.clientHeight||420,n=Math.min(this.q==="high"?2:this.q==="mid"?1.5:1,window.devicePixelRatio||1);this.W===t&&this.Hh===e||(this.W=t,this.Hh=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}after(t,e){let n={t:this.now+t,fn:e};return this.queue.push(n),n}tween(t,e,n){this.fx.push({t:0,d:Math.max(.001,t),fn:e,done:n})}start(){this.run=!0;let t=performance.now(),e=n=>{if(!this.run||this.dead)return;if(this.raf=requestAnimationFrame(e),!this.cv.isConnected){this.dispose();return}let s=Math.min(.05,(n-t)/1e3);t=n,this.resize(),this.step(s),this.render()};this.raf=requestAnimationFrame(e)}step(t){if(!this.ok&&t)return;this.slow>0&&(this.slow-=t,this.slow<=0&&(this.ts=1));let e=t*this.ts*(this.rate||1);this.now+=e,this.real=(this.real||0)+t;for(let r=0;r<this.queue.length;r++)if(this.queue[r].t<=this.now){let a=this.queue.splice(r,1)[0];r--,a.fn()}for(let r=0;r<this.fx.length;r++){let a=this.fx[r];a.t+=e;let o=Math.min(1,a.t/a.d);a.fn(o),o>=1&&(this.fx.splice(r,1),r--,a.done&&a.done())}let{A:n,B:s}=this;[n,s].forEach(r=>{var o;let a=r.foe;if(r.tx!=null){let l=r.tx-r.base.x,c=(r.spd||2.4)*r.scale*.6*e;Math.abs(l)<=c?(r.base.x=r.tx,r.tx=null):r.base.x+=Math.sign(l)*c}r.lie||(a.wposH=null),r.look.copy(a.base).setY(a.scale*.85),r.lookT=(o=r.lookT)!=null?o:1,r.lookW+=(r.lookT-r.lookW)*Math.min(1,e*6)}),[n,s].forEach(r=>{r.onStep&&r.onStep(e),r.update(e)}),[n,s].forEach(r=>{r.post&&r.post(e)}),this.arena.update(this.real,t),this.particles(e),this.camera(t)}render(){this.r&&!this.dead&&this.r.render(this.s,this.cam)}camera(t){var f;let{A:e,B:n}=this,s=this.big,r=e.base.x+(e.off,0),a=n.base.x,o,l,c=s*1.12;if(this.mode==="run"){let u=Ze(this.now/this.introD),d=ie(hn.lerp(-this.RR*3.6,0,u),hn.lerp(this.RR*1.5,s*.72,u),hn.lerp(this.dist(s*1.4,this.RR*4.6)*.92,this.dist(s*1.14,this.gap0+s*.62),u));this.camP.copy(d),this.camT.set(0,hn.lerp(s*.42,s*.53,u),0)}else{let u=A=>A.gone?A.home:A.base.x+(A.lie&&!this.mt?A.side*A.scale*.55:0),d=u(e),p=u(n),v=this.fcx!=null?this.fcx:(d+p)/2,m=Math.max(this.gap0+s*.62,Math.min(this.RR*3.2,Math.abs(p-d)+s*.6)),g=1-.2*this.zoom,y=this.dist(s*1.14,m)*g,_=(this.orbit||0)+Math.sin(this.real*.23)*.1,x=ie(v+Math.sin(_)*y,s*(.66+(this.camH||0)),Math.cos(_)*y),E=ie(v,s*(((f=this.lowT)!=null?f:.53)-(this.lift||0)*y/s),0),w=1-Math.exp(-t*(this.camK||3.2));this.camP.lerp(x,w),this.camT.lerp(E,w),this.zoom=Math.max(0,this.zoom-t*.9)}this.shake=Math.max(0,this.shake-t*2.6);let h=this.shake*this.shake*s*.05;this.cam.position.set(this.camP.x+$e(-h,h),this.camP.y+$e(-h,h),this.camP.z),this.cam.lookAt(this.camT.x+$e(-h,h)*.5,this.camT.y+$e(-h,h)*.5,this.camT.z)}dist(t,e){let n=Math.tan(this.cam.fov*Math.PI/360);return Math.max(t/2/n,e/2/(n*this.cam.aspect))*1.06}project(t,e=1.05){let n=t.lie?t.wpos("spine_03").add(ie(0,t.scale*.25,0)):ie(t.wpos("head").x,Math.max(t.scale*.3,t.wpos("head").y+t.scale*.12),0);return n.project(this.cam),{x:(n.x+1)/2*this.W,y:(1-n.y)/2*this.Hh}}makeFx(){let t=this.q==="low"?160:420,e=new De;this.pn=t,this.pp=new Float32Array(t*3).fill(-99),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),e.setAttribute("position",new Ae(this.pp,3)),e.setAttribute("col",new Ae(this.pc,4)),e.setAttribute("sz",new Ae(this.ps,1));let n=new on({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*k/-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,c.a<.5?0.:.55,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}"});this.pm=n;let s=new ea(e,n);s.frustumCulled=!1,s.renderOrder=6,this.s.add(s),this.pts=s,this.pl=Array.from({length:t},()=>({l:0,v:ie()})),this.pi=0,this.decals=[];let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff";for(let o=0;o<26;o++){let l=$e(0,6.28),c=Math.pow(Math.random(),1.5)*46;a.beginPath(),a.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,$e(2,18)*(1-c/64),0,7),a.fill()}this.dt=new Ni(r),this.dm=new ce({color:"#3a0503",alphaMap:this.dt,transparent:!0,roughness:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}emit(t,e){var n,s;for(let r=0;r<e.n;r++){let a=this.pi=(this.pi+1)%this.pn,o=this.pl[a];o.m=o.l=$e(.6,1.2)*(e.life||.7),o.v.set($e(-1,1),$e(-1,1),$e(-1,1)).multiplyScalar(e.spread||1).add(e.v||ie()).multiplyScalar(this.big*.55),o.g=(n=e.g)!=null?n:9,o.kind=e.kind,o.a=(s=e.a)!=null?s:1,o.grow=e.grow||0,this.pp.set([t.x,t.y,t.z],a*3);let l=e.c,c=$e(.75,1.2);this.pc.set([l[0]*c,l[1]*c,l[2]*c,o.a],a*4),this.ps[a]=(e.s||.03)*$e(.5,1.5)*this.big}}blood(t,e,n=16){this.emit(t,{n:n*2,c:[.3,.012,.008],s:.011,v:ie(e*1.6,.9,.3),spread:1.1,kind:"b",life:.9}),this.emit(t,{n:Math.ceil(n/3),c:[.3,.02,.01],s:.13,v:ie(e*.7,.2,0),spread:.35,a:.3,g:1,life:.3})}dust(t,e=10,n=1){this.emit(ie(t,.03*this.big,0),{n:e,c:this.o.weather==="snow"?[.8,.83,.87]:[.42,.34,.25],s:.3*n,v:ie(0,.5,0),spread:.9,a:.2,g:-.1,life:1.1,grow:1.2})}decal(t,e,n){if(this.decals.length>26)return;let s=new ve(new Ke(1,1),this.dm);return s.rotation.set(-Math.PI/2,0,$e(0,6.28)),s.position.set(t,.003*this.big+this.decals.length*2e-4,e),s.scale.setScalar(n),s.receiveShadow=!0,this.s.add(s),this.decals.push(s),s}particles(t){this.pm.uniforms.k.value=this.Hh*Math.min(2,window.devicePixelRatio||1)/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n=0;n<this.pn;n++){let s=this.pl[n];if(s.l<=0)continue;s.l-=t,s.v.y-=s.g*t*this.big*.55;let r=n*3;this.pp[r]+=s.v.x*t,this.pp[r+1]+=s.v.y*t,this.pp[r+2]+=s.v.z*t,s.grow&&(this.ps[n]*=1+t*s.grow,s.v.multiplyScalar(1-t*1.5)),s.kind==="b"&&this.pp[r+1]<.004&&(Math.random()<.35&&this.decal(this.pp[r],this.pp[r+2],this.big*$e(.03,.09)),s.l=0),this.pc[n*4+3]=s.a*Math.min(1,s.l/s.m*2),s.l<=0&&(this.pp[r+1]=-99)}let e=this.pts.geometry.attributes;e.position.needsUpdate=e.col.needsUpdate=e.sz.needsUpdate=!0}stop(t=.07,e=.04){this.ts=e,this.slow=t}guard(t,e=.25){if(!(t.ko||t.beg||t.gone)&&(t.ik.length=0,t.slump=t.tired?.5:0,t.lowSet=null,t.y=0,t.lie=0,t.onStep=t.post=null,t.f.root.rotation.z=0,t.lookT=1,t.play(t.hurt?"hurt":"guard",{fade:e,speed:t.hurt?.8:.6}),t.breath=2.2,t.breathA=t.tired?3:1.2,t.wk&&!t.hurt&&!t.brk.arm[t.f.stump.arm[0]?1:0])){let n=t.f.stump.arm[0]?"l":"r",s={chain:en(n),target:ie(),w:0,g:1};t.ik=[s],t.onStep=r=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.1)*.008;s.target.set(a.x+t.dir*t.scale*(.15+o),a.y-t.scale*(.055-o),(n==="r"?1:-1)*t.dir*t.scale*.095),s.w=Math.min(.92,s.w+r*4)}}}toHome(t,e=2.6){t.tx=t.home,t.spd=e}intro(t){this.mode="run",this.introD=t;let{A:e,B:n}=this;[e,n].forEach(s=>{let r=s.int<=10;s.play("run",{fade:0,root:0,speed:r?1.25:s.slowK*1.05}),s.t=Math.random(),r&&(s.slump=1.5),s.lookT=.6;let a=s.side*this.gap0*1.05;this.tween(t,o=>{s.base.x=hn.lerp(s.x0,a,o);let l=Math.floor(this.now/.34);s.st0!==l&&(s.st0=l,qe.play("step"),this.dust(s.base.x,2,.6))})}),this.after(t,()=>{this.mode==="run"&&this.settle()})}settle(){this.mode=null,[this.A,this.B].forEach(t=>{t.name==="run"&&!t.busy&&this.guard(t,.2)})}sp(t,e){let n={head:"head",chest:"spine_03",gut:"spine_01",knee:"calf_l",groin:"pelvis"}[e]||"spine_03",s=t.wpos(n);return e==="head"&&(s.y+=t.scale*.045),e==="chest"&&(s.y+=t.scale*.03),s}strike(t,e,n,s={}){let r=t.foe,a=Fe.clips[e],o=(s.speed||1)*t.slowK,l=s.t0||0,c=(a.c-l)/o,h=s.end||a.e,f=/^hand/.test(h)?en(h.slice(-1)):$d(h.slice(-1)),u=Yh(t,e),d=r.scale*(n==="head"?.052:.07),p=t.wk&&s.weapon?t.scale*.2:t.scale*.018,v=this.sp(r,n),m=v.x-t.dir*(u.z+d+p);t.busy=!0,t.play(e,{fade:Math.min(.14,c*.5),t:l,speed:o});let g=t.base.x,y=s.miss?m-t.dir*t.scale*.06:m;t.tx=null,this.tween(c,w=>{t.base.x=hn.lerp(g,y,Ze(w))});let _={chain:f,target:v.clone(),w:0};s.weapon&&t.wk||t.ik.push(_);let x=.13/o;t.onStep=()=>{let w=t.t-a.c;if(s.miss)_.target.set(v.x+t.dir*t.scale*.1,v.y,0);else{let S=this.sp(r,n);_.target.set(S.x-t.dir*(d+t.scale*.012),S.y,S.z*.6)}let A=Math.abs(v.y-u.y)/t.scale,M=ru(.35+A*2,.45,1)*(s.miss?.5:1);_.w=w<0?Ze(1+w/(x*o*1.4))*M:Ze(1-w/.2)*M},this.after(c,()=>{s.onHit&&s.onHit(this.sp(r,n)),s.miss||this.stop(s.crit?.13:.06)});let E=Math.max(.15,(a.dur-a.c)/o-.12);return this.after(c+E,()=>{t.busy=!1,!t.ko&&!t.beg&&!t.gone&&(this.guard(t,.28),this.toHome(t))}),c}react(t,e,n,s,r={}){if(t.ko)return;let a=e==="head"?"head":e==="knee"?"leg":e==="gut"||e==="groin"?"gut":"chest";t.hit(a,n*(a==="head"?1.05:1),$e(-1,1));let o=t.scale*.1*n*ru(t.foe.scale/t.scale,.3,2.2);t.busy||n>1.15&&(t.busy=!0,t.ik.length=0,t.onStep=null,t.play(a==="gut"?"fold":"reel",{fade:.1}),this.after(.42,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.4)}));let l=t.base.x;t.tx=null,this.tween(.26,c=>{t.base.x=l+s*o*(1-Math.pow(1-c,2))},()=>{!t.ko&&!t.beg&&!t.gone&&!t.lie&&this.toHome(t,1.6)})}gore(t,e,n,s){var o;let r=t.f.u,a=Math.max(0,(o=t.hpf)!=null?o:1);t.wound=Math.min(1,(t.wound||0)+n/Math.max(60,t.h.maxhp||150)*.9+(s?.08:0)),e==="head"&&(r.uBloodF.value=Math.min(.72,r.uBloodF.value+.09+(s?.2:0))),r.uBlood.value=Math.min(.5,t.wound*.6),r.uDirt.value=Math.min(.7,r.uDirt.value+.015),r.uWet.value=Math.min(1,r.uWet.value+.05)}event(t,e){let{A:n,B:s}=this,r=t.by==="A"?n:t.by==="B"?s:null,a=t.target==="A"?n:t.target==="B"?s:null,o=()=>e&&e();if(this.mode==="run"&&t.kind!=="info"&&t.kind!=="weather"&&t.kind!=="charge"&&this.settle(),a&&t.dmg!=null){let c=a===n?this.o.me.maxhp:this.o.foe.maxhp;a.hpf=(a===n?t.hpA:t.hpB)/c}if(r&&a&&r!==a&&(["hit","crit","counter","miss"].includes(t.kind)||t.kind==="kill"&&t.move))return this.attack(t,r,a,o);switch(t.kind){case"info":case"weather":return o(),t.kind==="info"?.75:1.15;case"charge":return this.charge(t,r,a,o);case"gp":return this.pound(t,r,a,o);case"escape":return this.escape(t,r,a,o);case"hair":return this.hair(t,r,a,o);case"tangle":return this.tangle(t,r,a,o);case"sand":case"stone":return this.throwIt(t,r,a,o);case"self":return a.busy=!0,a.ik.length=0,a.onStep=null,a.lookT=0,a.tx=null,a.play("slip",{fade:.12,t:.28,speed:1.15,root:.5,end:1.25}),this.after(.62,()=>{o(),qe.play("fall",.8),this.shake=.6,this.dust(a.base.x,12),a.f.u.uDirt.value=Math.min(1,a.f.u.uDirt.value+.3),a.lie=1}),this.after(1.25,()=>this.rise(a)),2.5;case"stun":return o(),t.groin?this.groin(a,1.3):(a.play("hurt",{fade:.25}),a.hit("head",.5,$e(-1,1)),a.slump=.8,this.after(1,()=>this.guard(a,.3))),1.25;case"tired":return o(),a.tired=1,a.play("hurt",{fade:.3}),a.breath=9,a.breathA=5,this.after(1.25,()=>{a.tired=0,this.guard(a,.35)}),1.45;case"blind":return o(),this.eyes(a,1.1),1.25;case"env":return o(),a.hit("gut",.35),t.word==="덜덜"&&(a.tremble=1),this.after(.8,()=>a.tremble=0),t.word==="뚝"&&this.blood(a.wpos("spine_03"),a.side,6),.85;case"bolt":return o(),qe.play("thunder"),this.flash=1,a.tremble=3,a.busy=!0,a.play("reel",{fade:.06}),this.shake=1,this.emit(a.wpos("head"),{n:40,c:[1.6,1.7,2.2],s:.035,spread:2.4,life:.4}),a.f.u.uDirt.value=1,this.after(1.1,()=>{a.tremble=0,a.busy=!1,this.guard(a,.4)}),1.7;case"guts":return o(),a.play("hurt",{fade:.15}),a.hit("gut",1.1),this.zoom=1,this.after(.85,()=>{a.hit("chest",-.6),this.guard(a,.3)}),1.5;case"peace":return o(),[n,s].forEach(c=>{c.gone=!1,c.ik.length=0,c.busy=!0,c.play("idle",{fade:.5})}),t.broken?this.after(.8,()=>[n,s].forEach(c=>{c.yaw=c.side<0?-Math.PI/2:Math.PI/2,c.lookT=0,c.play("limp",{fade:.4,root:0}),c.tx=c.side*this.RR*2,c.spd=.8})):this.after(.6,()=>[n,s].forEach(c=>{c.ik.push({chain:en("r"),target:ie(),w:0});let h=c.ik[0];c.onStep=()=>{let f=c.foe.wpos("upperarm_l");h.target.copy(f),h.w=Math.min(.9,h.w+.03)},c.tx=c.side*(n.scale+s.scale)*.13,c.spd=1})),2.6;case"flee":return this.flee(r,o);case"kill":{if(this.mt){let c=a;return o(),c.ko=1,c.ik.length=0,c.tremble=0,c.play("fallback",{fade:.3,t:1.9}),this.after(.5,()=>this.dismount(!0)),this.pool(c),this.arena.cheer(1.2),1.8}return!r&&/벼락/.test(t.text||"")&&(this.flash=1,this.emit(a.wpos("head"),{n:50,c:[1.6,1.7,2.2],s:.035,spread:2.6,life:.4})),o(),this.die(a,a.side,.6),2.2}default:return o(),1}}attack(t,e,n,s){let r=t.kind==="kill",a=t.kind==="crit",o=t.kind==="miss",l=t.kind==="counter",c=t.weapon&&e.wk,h=c?"w":t.move||"punch",f=t.part||"",u={head:"head",kick:"chest",slam:"chest",bite:"chest",w:"chest",punch:Math.random()<.72?"head":"gut"}[h]||"chest";/턱|코|얼굴|이마/.test(f)?u="head":/명치/.test(f)?u="gut":/무릎|다리/.test(f)?u="knee":/낭심/.test(f)?u="groin":/팔|갈비/.test(f)&&(u="chest"),h==="w"&&Math.random()<.5&&(u="head"),n.scale<e.scale*.55&&(u==="gut"||u==="chest")&&(u="head"),n.scale>e.scale*1.9&&u==="head"&&(u="gut"),n.scale>e.scale*2.6&&(u="knee");let d=(a||r?1.45:.85)*(h==="slam"||h==="w"?1.2:1),p=a||r,v=E=>{if(s(),o){qe.play("whoosh",.8);return}if(qe.play(h==="w"?e.wk==="club"||e.wk==="maul"?"heavy":"blade":p||h==="slam"||h==="head"?"heavy":"punch",p?1:.75),(t.brk||/뼈|무릎/.test(f))&&qe.play("bone"),p&&qe.play("splat"),this.blood(E,e.dir,(p?26:9)*(h==="w"?1.5:1)),this.gore(n,u,t.dmg||10,a),this.shake=Math.max(this.shake,p?1:.45),p&&(this.zoom=1),t.brk&&this.breakLimb(n,t.brk),r){this.beggar(t)?this.beg(n):(this.stop(.5,.22),this.die(n,e.dir,d));return}if(t.groin){this.react(n,"gut",1,e.dir),this.after(.18,()=>this.groin(n,1.9));return}this.react(n,u,d,e.dir),this.arena.cheer(p?1:.25)};if(o&&this.after(.12,()=>this.dodge(n)),h==="head")return this.butt(e,n,v,o,p);if(h==="slam")return this.ram(e,n,v,o,p);if(h==="bite")return this.bite(e,n,v,o);let m,g={miss:o,crit:p,onHit:v,weapon:!!c},y=e.f.stump.arm,_=e.f.stump.leg;if(h==="w")m=Os(["chop","slash","slash2"]),g.end="hand_"+(y[0]?"l":"r"),g.speed=1.1,g.t0=m==="chop"?0:m==="slash"?.12:.05;else if(h==="kick")m=_[1]?"kickr":_[0]?"kickl":Os(["kickl","kickr"]),g.t0=.12,g.speed=1.12;else if(m=Os(l?["cross2","hookl"]:p?["hook","cross","cross2"]:["jab","jab","cross","cross2","hookl","combo"]),y[0]&&/cross|hook$|combo/.test(m)&&(m="jab"),y[1]&&/jab|hookl/.test(m)&&(m="cross2"),m==="hook"&&(g.t0=.22),m==="combo"&&!o){let E=Fe.clips.combo;this.after(E.c2/e.slowK,()=>{if(!e.busy||n.ko||n.beg)return;let w=this.sp(n,"head");this.blood(w,e.dir,6),n.hit("head",.7,$e(-1,1)),this.shake=.4,this.stop(.05)})}return this.strike(e,m,u,g)+(p?1.15:l?.75:.62)+(r?1.2:0)+(t.groin?1.2:0)}dodge(t){if(t.busy||t.ko||t.beg)return;t.busy=!0;let e=t.base.x;Math.random()<.45&&!t.f.stump.leg.some(n=>n)?t.play("duck",{fade:.12,t:.12,speed:1.7,end:1.1}):t.play("reel",{fade:.12}),this.tween(.3,n=>{t.base.x=e+t.side*t.scale*.13*Ze(n)}),this.after(.6,()=>{t.busy=!1,t.ko||(this.guard(t,.3),this.toHome(t))})}hold(t,e,n,s){t.ik=[{chain:en("l"),target:ie(),w:0,b:n},{chain:en("r"),target:ie(),w:0,b:s}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=r=>{t.ik.forEach(a=>{let o=e.wpos(a.b[0]);a.target.set(o.x-t.dir*e.scale*(a.b[2]||0),o.y+e.scale*(a.b[1]||0),o.z),a.w=Math.min(a.mx||1,a.w+r*7)})}}near(t,e,n,s){let r=t.base.x,a=e.base.x-t.dir*n;t.tx=null,this.tween(s,o=>t.base.x=hn.lerp(r,a,Ze(o)))}butt(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;return this.near(t,e,a*.29,.34),t.play("butt0",{fade:.3}),s||this.hold(t,e,["upperarm_r",.02],["upperarm_l",.02]),this.after(.42,()=>{t.play("butt1",{fade:.13}),this.near(t,e,a*(s?.26:.2),.12),this.after(.1,()=>{let o=this.sp(e,"head");n(o),s||this.stop(r?.13:.07),t.hit("head",.35)}),this.after(.42,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),r?1.75:1.35}ram(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;t.play("ram0",{fade:.2}),t.ik=[{chain:en("l"),target:ie(),w:.8},{chain:en("r"),target:ie(),w:.8}],t.onStep=()=>{let l=t.wpos("spine_03");t.ik[0].target.set(l.x+t.dir*t.scale*.13,l.y-t.scale*.05,-t.side*t.scale*-.03),t.ik[1].target.set(l.x+t.dir*t.scale*.12,l.y-t.scale*.09,t.side*t.scale*-.03)};let o=t.base.x;return this.tween(.22,l=>t.base.x=o+t.side*t.scale*.12*Ze(l),()=>{t.play("ram1",{fade:.13}),this.near(t,e,a*(s?.02:.2),.17),this.dust(t.base.x,5),this.after(.15,()=>{let l=this.sp(e,"chest");n(l),s||(this.stop(r?.13:.08),this.dust(e.base.x,6))}),this.after(.5,()=>{t.busy=!1,this.guard(t,.35),this.toHome(t)})}),r?1.8:1.4}bite(t,e,n,s){t.busy=!0;let r=(t.scale+e.scale)/2;return this.near(t,e,r*.24,.32),t.play("grab",{fade:.25}),s||this.hold(t,e,["upperarm_r",0],["upperarm_l",0]),this.after(.42,()=>{t.play("butt1",{fade:.2}),this.after(.14,()=>{if(n(this.sp(e,"chest").setY(this.sp(e,"head").y-e.scale*.09)),!s)for(let a=1;a<4;a++)this.after(a*.13,()=>{t.hit("head",.5,a%2?1:-1),e.hit("chest",.35,a%2?1:-1)})}),this.after(.75,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),1.6}groin(t,e){t.busy=!0,t.tx=null,t.play("groin",{fade:.16}),t.ik=[{chain:en("l"),target:ie(),w:0},{chain:en("r"),target:ie(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.lookT=0,t.tremble=.3,t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("pelvis");s.target.set(a.x+t.dir*t.scale*.1,a.y-t.scale*.02,(r?-1:1)*t.scale*.02*-t.side),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,t.tremble=0,!t.ko&&!t.beg&&this.guard(t,.4)})}eyes(t,e){t.busy=!0,t.play("hurt",{fade:.15}),t.lookT=0,t.ik=[{chain:en("l"),target:ie(),w:0},{chain:en("r"),target:ie(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("head");s.target.set(a.x+t.dir*t.scale*(.085+.008*Math.sin(this.now*22+r)),a.y+t.scale*(.03+.008*Math.sin(this.now*19)),(r?-1:1)*-t.side*t.scale*.03),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.3)})}rise(t){t.ko||(t.lie=1,t.play("getup",{fade:.35,t:.55,speed:2.6,root:.3,end:3.45}),this.after(1.05,()=>{t.busy=!1,t.lie=0,this.guard(t,.3),this.toHome(t)}))}charge(t,e,n,s){let r=Math.max(.05,(this.introD||0)-this.now);e.busy=!0;let a=()=>{this.mode==="run"&&(this.mode=null),n.name==="run"&&this.guard(n,.18);let c=(e.scale+n.scale)/2;if(t.move==="fly"&&!e.f.stump.leg.some(h=>h)){let h=Fe.clips.fly,f=1*e.slowK,u=0,d=(h.c-u)/f,p=Yh(e,"fly");p.z-=Fe.clips.fly.r[Math.round(h.c*30)*4+2]/4e3*e.f.leg*e.scale/e.f.H;let v=this.sp(n,n.scale>e.scale*1.5?"gut":"chest");e.play("fly",{fade:.12,t:u,speed:f,root:0}),e.lookT=.3;let m=e.base.x,g=v.x-e.dir*(p.z+n.scale*.06)+(t.hit?0:e.dir*e.scale*.25),y={chain:$d("r"),target:v.clone(),w:0};return t.hit&&(e.ik=[y]),e.onStep=()=>{let _=e.t-h.c;y.target.copy(this.sp(n,"chest")),y.w=_<0?Ze(1+_/.2)*.85:Ze(1-_/.15)*.85},this.tween(d,_=>e.base.x=hn.lerp(m,g,_)),t.hit||this.after(d-.2,()=>this.dodge(n)),this.after(d,()=>{s(),qe.play(t.hit?"heavy":"whoosh"),t.hit?(this.blood(v,e.dir,14),this.gore(n,"chest",t.dmg||12,1),this.shake=1,this.zoom=.8,this.stop(.16),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext)):this.crash(e,t)}),this.after(d+(h.dur-h.c)/f-.1,()=>{t.hit&&(e.busy=!1,this.guard(e,.3),this.toHome(e))}),d+(t.hit?1.95:2.4)}return t.move==="takedown"?(e.play("dive",{fade:.2}),this.near(e,n,c*.22,.28),e.ik=[{chain:en("l"),target:ie(),w:0},{chain:en("r"),target:ie(),w:0}],e.onStep=h=>e.ik.forEach((f,u)=>{let d=n.wpos("pelvis");f.target.set(d.x-e.dir*n.scale*.02,d.y+n.scale*.02,(u?1:-1)*e.dir*n.scale*.09),f.w=Math.min(1,f.w+h*6)}),this.after(.3,()=>{if(t.hit)this.shake=.9,qe.play("heavy",.8),this.mount(e,n),this.after(.42,s);else{s(),n.hit("gut",.6),e.hit("chest",.8);let h=e.base.x;this.tween(.35,f=>e.base.x=h+e.side*e.scale*.3*Ze(f)),this.after(.4,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}}),t.hit?1.35:1.4):(e.play("ram1",{fade:.18}),this.near(e,n,c*(t.hit?.2:-.35),.26),t.hit||this.after(.05,()=>this.dodge(n)),this.after(.24,()=>{s(),qe.play(t.hit?"heavy":"whoosh"),t.hit?(this.shake=1,this.zoom=.8,this.stop(.16),this.dust(n.base.x,14),this.gore(n,"chest",t.dmg||12,1),this.blood(this.sp(n,"head"),e.dir,8),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext),this.after(.45,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})):this.crash(e,t)}),t.hit?2.2:2.6)},o=0,l=Math.max(0,r-.32);return this.after(l,()=>{o=a()}),l+(t.move==="takedown"?1.4:t.hit?2.35:2.75)}crash(t,e){t.ik.length=0,t.onStep=null,t.lookT=0,t.play("slip",{fade:.12,t:.62,speed:1.1,root:.25,end:1.3}),t.lie=1,this.shake=.7,this.dust(t.base.x,14),t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.4);let n=t.base.x;this.after(.95,()=>{this.rise(t)})}down(t,e,n=!0){t.busy=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.tx=null;let s=t.base.x;t.play("fallback",{fade:.1,t:.12,speed:1.5,root:0,end:1.2}),this.tween(.55,r=>{t.base.x=s+e*t.scale*.42*(1-Math.pow(1-r,2)),t.y=Math.sin(r*Math.PI)*t.f.leg*.22},()=>{qe.play("fall",.8),this.dust(t.base.x+e*t.scale*.3,14),this.shake=Math.max(this.shake,.6),t.lie=1,t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.3)}),this.after(.85,()=>{!t.ko&&n&&this.rise(t)})}die(t,e,n=1){if(!t.ko){if(t.ko=1,t.busy=!0,t.ik.length=0,t.onStep=null,t.tremble=0,t.lookT=0,t.lookW*=.3,t.tx=null,t.slump=0,t.lie)t.play("fallback",{fade:.4,t:1.95});else if(t.kn){t.play("fallback",{fade:.28,t:.52,speed:.9,root:0});let s=t.base.x;this.tween(.5,r=>{t.base.x=s+e*t.scale*.16*r},()=>{t.lie=1,this.shake=.6,this.dust(t.base.x+e*t.scale*.25,10)})}else{let s=t.base.x,r=Math.random()<.3;t.play(r?"slip":"fallback",{fade:.12,t:r?.42:.1,speed:r?1:1.2,root:0}),this.tween(.62,a=>{t.base.x=s+e*t.scale*(.2+.22*n)*(1-Math.pow(1-a,2)),t.y=Math.sin(a*Math.PI)*t.f.leg*.13*n},()=>{t.lie=1,qe.play("fall"),this.shake=.8,this.dust(t.base.x+e*t.scale*.25,18)}),t.f.wpn&&this.dropWeapon(t,e),r&&this.after(1.25,()=>t.play("fallback",{fade:.8,t:1.95,root:0}))}this.after(.95,()=>this.pool(t)),this.arena.cheer(1.6),qe.play("cheer",1.1),this.tween(1.6,s=>{this.orbit=t.side*.34*Ze(s),this.lowT=.53-.14*Ze(s)})}}pool(t){let e=t.wpos("spine_03"),n=t.wpos("head"),s=this.decal(hn.lerp(e.x,n.x,.6),e.z+t.scale*.03,.01);s&&this.tween(4,r=>s.scale.setScalar(t.scale*.62*Math.sqrt(r)+.01)),t.f.u.uPale.value=.35}dropWeapon(t,e){let n=t.f.wpn;n.updateWorldMatrix(!0,!1),qe.play("blade",.25);let s=ie(),r=new ze,a=ie();n.matrixWorld.decompose(s,r,a),this.s.add(n),n.position.copy(s),n.quaternion.copy(r),n.scale.copy(a),t.f.wpn=null;let o=ie(e*$e(.4,1),2.1,$e(.2,.8)).multiplyScalar(t.scale*.7),l=ie(0,0,-e).normalize(),c=9.8*t.scale*.5,h=$e(6,10),f=!1,u=this.now;this.tween(2,()=>{let d=Math.min(.05,this.now-u);if(u=this.now,!f&&(o.y-=c*d,n.position.addScaledVector(o,d),n.quaternion.premultiply(new ze().setFromAxisAngle(l,h*d)),n.position.y<t.scale*.02))if(n.position.y=t.scale*.02,o.y<-1*t.scale*.4)o.y*=-.28,o.x*=.5,o.z*=.5,h*=.4;else{f=!0;let p=ie(0,1,0).applyQuaternion(n.quaternion);p.y=0,p.normalize(),n.quaternion.setFromRotationMatrix(new Qt().makeBasis(ie().crossVectors(p,ie(0,1,0)).normalize(),p,ie(0,-1,0).multiplyScalar(-1)))}})}breakLimb(t,e){let n=e.i?"l":"r";t.brk[e.t][e.i]=1;let s=(e.t==="arm"?"lowerarm_":"calf_")+n,r=t.f.bone(s),a=t.post;t.limp=(t.limp||[]).concat([[e.t,n]]),t._lu||(t._lu=t.update,t.update=o=>{if(t._lu.call(t,o),!t.ko){for(let[l,c]of t.limp)if(l==="arm"){let h=t.f.bone("upperarm_"+c),f=t.f.bone("lowerarm_"+c),u=Math.sin(this.now*3)*.08;h.quaternion.slerp(new ze().setFromEuler(new Ue(u,0,(c==="l"?-1:1)*.62)),.85),f.quaternion.slerp(new ze().setFromEuler(new Ue(.5,0,(c==="l"?1:-1)*.5)),.85),h.updateMatrixWorld(!0)}}}),e.t==="leg"&&(t.hurt=1)}mount(t,e){this.mt={a:t,t:e};let n=e.scale;e.busy=t.busy=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.lie=1;let s=e.base.x;e.play("fallback",{fade:.12,t:.2,speed:1.9,root:0,end:1.25}),this.tween(.4,r=>e.base.x=s+t.dir*n*.2*Ze(r),()=>{this.dust(e.base.x+t.dir*n*.3,14),this.shake=.8}),this.after(.25,()=>{t.ik.length=0,t.onStep=null,t.play("mount",{fade:.25}),t.lowSet=["foot_l","foot_r","calf_l","calf_r","ball_l","ball_r"];let r=t.base.x;this.tween(.28,a=>{let o=e.wpos("pelvis").x;t.base.x=hn.lerp(r,o+t.dir*t.scale*.02,Ze(a))}),t.lookT=0}),this.after(.55,()=>{this.mt&&(e.ik=[{chain:en("l"),target:ie(),w:0},{chain:en("r"),target:ie(),w:0}],e.onStep=r=>e.ik.forEach((a,o)=>{let l=e.wpos("head");a.target.set(l.x-t.dir*n*-.02,l.y+n*(.1+.012*Math.sin(this.now*13+o*2)),(o?-1:1)*n*.05),a.w=Math.min(.95,a.w+r*5)}),t.ik=[{chain:en("l"),target:ie(),w:.8},{chain:en("r"),target:ie(),w:.8}],t.gs=0,t.onStep=()=>{let r=t.wpos("spine_03"),a=e.wpos("head");t.ik.forEach((o,l)=>{var d,p;let c=this.now-((p=(d=t.gt)==null?void 0:d[l])!=null?p:-9),h=ie(r.x+t.dir*t.scale*.1,r.y+t.scale*.13,(l?1:-1)*t.scale*.1*t.dir),f=ie(a.x-t.dir*0,a.y+n*.06,a.z),u=c<0?0:c<.16?Ze(c/.16):c<.42?1-Ze((c-.16)/.26):0;o.target.lerpVectors(h,f,u)})})}),this.fcx=e.base.x,this.lowT=.36}pound(t,e,n,s){if(!this.mt)return s(),.6;let r=2;e.gt=e.gt||[];for(let a=0;a<r;a++)this.after(a*.3,()=>{e.gs^=1,e.gt[e.gs]=this.now,e.hit("gut",.35,e.gs?1:-1),this.after(.15,()=>{a===0&&s(),qe.play("punch",.85);let o=n.wpos("head").add(ie(0,n.scale*.05,0));this.blood(o,e.dir,9),n.hit("head",.7,e.gs?1:-1),this.gore(n,"head",(t.dmg||10)/r,0),this.shake=.55,this.stop(.045),this.arena.cheer(.5)})});return .78}dismount(){let t=this.mt;if(!t)return;this.mt=null,this.fcx=null,this.lowT=void 0;let{a:e,t:n}=t;e.ik.length=0,e.onStep=null,e.lowSet=null,e.busy=!1,this.guard(e,.45);let s=n.wpos("pelvis").x;e.tx=s+e.side*(e.scale+n.scale)*.3,e.spd=2.5,e.home=e.tx}escape(t,e,n,s){if(s(),!this.mt)return 1;let r=e,a=n;return r.ik.length=0,r.onStep=null,this.shake=.5,a.home=a===this.A?this.home[0]:this.home[1],r.home=r===this.A?this.home[0]:this.home[1],this.dismount(),a.home=a===this.A?this.home[0]:this.home[1],this.toHome(a,3),this.rise(r),1.35}hair(t,e,n,s){s(),this.tg={a:e,t:n},e.busy=n.busy=!0;let r=(e.scale+n.scale)/2;this.near(e,n,r*.43,.3),e.play("grab",{fade:.25}),this.hold(e,n,["head",.05,.02],["head",.07,-.01]),n.play("drag",{fade:.3}),n.lookT=0,this.after(.35,()=>{this.hold(n,e,["lowerarm_r",0],["lowerarm_l",0]),n.ik.forEach(o=>o.mx=.75),this.shake=.5});let a=e.base.x;return 1.35}tangle(t,e,n,s){this.tg||this.hair(t,e,n,()=>{});let r=Os([-1,1]),{A:a,B:o}=this,l=a.base.x,c=o.base.x;this.tween(.4,f=>{let u=Math.sin(f*Math.PI)*r*.07*this.big;a.base.x=l+u,o.base.x=c+u}),this.after(.16,()=>{s(),qe.play("punch",.6),e.hit("gut",.5,r),n.hit("head",1,r),this.blood(this.sp(n,"head"),e.dir,5),this.gore(n,"head",t.dmg||5,0),this.shake=.4}),clearTimeout(0);let h=this.tgId=(this.tgId||0)+1;return this.after(1.05,()=>{this.tgId===h&&this.untangle()}),.95}untangle(){this.tg&&(this.tg=null,[this.A,this.B].forEach(t=>{t.busy=!1,!t.ko&&!t.beg&&(this.guard(t,.3),this.toHome(t))}))}throwIt(t,e,n,s){e.busy=!0;let r=t.kind==="sand",a=Fe.clips.throwr;return e.ik.length=0,e.play("duck",{fade:.2,t:.25,speed:1.6,end:.75}),this.after(.42,()=>{r&&this.dust(e.base.x+e.dir*e.scale*.12,5,.7),e.play("throwr",{fade:.16,t:.1,speed:1.25})}),this.after(.42+(a.c-.1)/1.25,()=>{let o=e.wpos("hand_r"),l=this.sp(n,"head");if(t.hit||(l.x+=e.dir*n.scale*.3,l.y+=n.scale*.12,this.dodge(n)),r)this.emit(o,{n:60,c:[.55,.43,.28],s:.02,v:l.clone().sub(o).multiplyScalar(2.6/(this.big*.55)).add(ie(0,.6,0)),spread:.38,g:4,life:.5}),this.emit(o,{n:10,c:[.5,.4,.28],s:.16,v:l.clone().sub(o).multiplyScalar(2/(this.big*.55)),spread:.25,g:1,life:.6,a:.3}),this.after(.32,()=>{s(),t.hit&&(n.hit("head",.8),this.eyes(n,1))});else{let c=new ve(new ra(e.scale*.028),new ce({color:"#77736b",roughness:1}));c.castShadow=!0,this.s.add(c),this.tween(.26,h=>{c.position.lerpVectors(o,l,h),c.position.y+=Math.sin(h*Math.PI)*e.scale*.07,c.rotation.x+=.4},()=>{if(s(),t.hit){this.blood(l,e.dir,14),this.gore(n,"head",t.dmg||8,1),this.react(n,"head",t.stun?1.4:.9,e.dir),this.shake=.5,this.stop(.06);let h=ie(-e.dir*.6*e.scale,.5*e.scale,.3*e.scale),u=this.now;this.tween(1.2,()=>{let d=this.now-u;u=this.now,h.y-=6*e.scale*d,c.position.addScaledVector(h,d),c.position.y<e.scale*.02&&(c.position.y=e.scale*.02,h.set(0,0,0))})}})}}),this.after(1.35,()=>{e.busy=!1,this.guard(e,.3)}),1.95}flee(t,e){this.mt&&this.dismount(),e(),t.gone=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.busy=!0;let n=t.yaw,s=n+Math.PI;this.tween(.3,a=>t.yaw=hn.lerp(n,s,Ze(a))),t.play("run",{fade:.2,root:0,speed:1.2*t.slowK}),t.tx=t.side*this.RR*6,t.spd=6.4,this.fcx=0;let r=t.foe;return this.after(.5,()=>{r.play("cheer",{fade:.3,t:.1}),r.lookT=1,this.arena.cheer(1.2)}),2.4}beggar(t){let e=this.o.mercy;return e&&t.target===(e===!0?"B":e)}beg(t){if(t.ko)return;t.beg=1,t.busy=!0,t.tx=null,t.ik.length=0,t.onStep=null,this.mt&&this.dismount(),t.play("reel",{fade:.1}),this.after(.35,()=>{t.play("kneel",{fade:.45}),t.kn=1,this.after(.4,()=>this.dust(t.base.x,6)),t.tremble=0,t.lookT=1,t.ik=[{chain:en("l"),target:ie(),w:0},{chain:en("r"),target:ie(),w:0}],t.wk&&t.f.wpn&&this.dropWeapon(t,t.side),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.6)*.02;s.target.set(a.x+t.dir*t.scale*(.2+o),a.y+t.scale*(.07+o),(r?-1:1)*-t.side*t.scale*.016),s.w=Math.min(1,s.w+n*3)})});let e=t.foe;this.after(1,()=>{e.busy||(e.tx=t.base.x-e.dir*(e.scale+t.scale)*.27,e.spd=1.1),this.camH=.05,this.zoom=0})}mercy(t,e){let n=this.A.beg?this.A:this.B,s=n.foe;if(!n.beg){e&&e();return}if(n.tremble=0,t){n.beg=0,n.ik.length=0,n.onStep=null,s.play("idle",{fade:.4}),n.play("bow",{fade:.4}),this.after(1.1,()=>{this.flee(n,()=>{}),e&&e()});return}s.ik.length=0;let r=s.wk?"chop":"hook";this.strike(s,r,"head",{weapon:!!s.wk,crit:!0,onHit:a=>{n.beg=0,this.blood(a,s.dir,50),this.gore(n,"head",80,1),this.shake=1.2,this.stop(.6,.2),this.die(n,s.dir,.5),e&&e()}})}cut(t=[]){this.queue.length=0,this.fx.length=0,this.mode=null,this.mt=this.tg=null,this.fcx=null,this.lowT=void 0,this.ts=1,this.slow=0,[this.A,this.B].forEach(e=>{e.ko=e.beg=0,e.busy=!1,e.gone=!1,e.ik.length=0,e.onStep=e.post=null,e.tx=null,e.lowSet=null,e.tremble=0,e.tired=0,e.slump=0,e.lie=0,e.kn=0,e.y=0,e.yaw=e.side<0?Math.PI/2:-Math.PI/2,e.home=e===this.A?this.home[0]:this.home[1],e.base.set(e.home,0,0)}),t.forEach(e=>{let n=e.target==="A"?this.A:e.target==="B"?this.B:null;n&&(e.brk&&this.breakLimb(n,e.brk),e.dmg&&e.hpA!=null&&(n.hpf=n===this.A?e.hpA/this.o.me.maxhp:e.hpB/this.o.foe.maxhp,this.gore(n,e.part==="턱"||/얼굴|코|이마/.test(e.part||"")?"head":"chest",e.dmg,e.kind==="crit")))}),[this.A,this.B].forEach(e=>this.guard(e,0)),this.camP.set(0,this.big*.66,this.dist(this.big*1.14,this.gap0+this.big*.75))}win(t){let e=t==="A"?this.A:this.B;if(e.ko||e.gone)return;e.busy=!0,e.ik.length=0,e.onStep=null,e.slump=0,e.lookT=0,this.arena.cheer(2),qe.play("cheer",1.3),qe.play("horn");let n=e.yaw,s=e.side<0?.5:-.5;this.after(.35,()=>{this.tween(.7,r=>e.yaw=hn.lerp(n,s,Ze(r))),e.play(Os(["flex","cheer"]),{fade:.4,t:.2,onEnd:()=>e.play("idle",{fade:.6})}),this.camK=1.6,this.fcx=e.base.x*.55+(e.foe.lie?e.foe.base.x*.45:0)})}dispose(){if(!this.dead){this.dead=!0,this.run=!1,cancelAnimationFrame(this.raf);try{[this.A,this.B].forEach(t=>t&&t.f.dispose()),this.arena&&this.arena.dispose(),this.s&&this.s.environment&&this.s.environment.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss())}catch{}}}};var Jd=(i,t,e)=>JSON.stringify([e==="low"?1:0,i.g,i.outfit||{},i.weapon&&i.weapon.kind,!!t]),sc=class{constructor(){this.views=new Set,this.cache=new Map,this.busy=!1,this.last=0}init(){if(this.r)return;let t=this.r=new Tr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0});t.outputColorSpace=Ge,t.toneMapping=ws,t.toneMappingExposure=1.16,t.shadowMap.enabled=!0,t.shadowMap.type=Bi;let e=this.s=new ti;e.environment=ec(t,{sky:"#7f93ab",hor:"#e2b48a"}),e.environmentIntensity=.42;let n=this.k=new Sn("#ffe9d0",2.7);n.position.set(-1.7,2.5,1.9),n.castShadow=!0,n.shadow.mapSize.setScalar(1024),Object.assign(n.shadow.camera,{left:-.8,right:.8,top:1.35,bottom:-.2,near:.1,far:7}),n.shadow.bias=-8e-4,n.shadow.normalBias=.006,n.shadow.radius=3;let s=new Sn("#ff8f4a",1.9);s.position.set(1.8,1.3,-1.7);let r=new Sn("#8fb4e8",1.1);r.position.set(-2,1,-2),e.add(n,s,r,new Oi("#c6d0de","#5a4230",1.05));let a=new ve(new Ke(4,4),new ma({opacity:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,e.add(a),this.floor=a,this.c=new We(22,1,.05,30)}async fighter(t,e,n,s){let r=Jd(t,e,s);if(this.cache.has(r)){let o=this.cache.get(r);return this.cache.delete(r),this.cache.set(r,o),o}let a=(async()=>{await Promise.all([Hn(),ui()]);let o=await Vi(t,{q:s||"high",vis:n}),l=new hi(o);return l.scale=1,l.play("idle",{fade:0}),l.lookW=0,e&&(o.u.uPale.value=.8,o.u.uDirt.value=.5),l})();for(this.cache.set(r,a),a.catch(()=>this.cache.delete(r));this.cache.size>4;){let o=this.cache.keys().next().value,l=this.cache.get(o);this.cache.delete(o),Promise.resolve(l).then(c=>{[...this.views].some(h=>h.a===c)||c.f.dispose()}).catch(()=>{})}return a}mount(t,e){let n=Object.assign({cv:t,yaw:e.mode==="bust"||e.mode==="thumb"?.28:.35,t:0},e);if(t._s=n,this.views.add(n),e.mode==="idle"||e.mode==="birth"){let s=null,r=0,a=0;t.style.touchAction="pan-y",t.addEventListener("pointerdown",l=>{s=l.clientX,r=n.yaw,a=0}),t.addEventListener("pointermove",l=>{if(s==null)return;let c=l.clientX-s;a=Math.max(a,Math.abs(c)),n.yaw=r+c*.012});let o=()=>{s!=null&&a<6&&n.a&&e.mode==="idle"&&(n.a.play("flex",{fade:.25,t:.15,speed:1.1,onEnd:()=>n.a&&n.a.play("idle",{fade:.5})}),n.onShout&&n.onShout()),s=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",()=>{s=null}),t.addEventListener("pointerleave",()=>{s=null})}if(e.mode==="thumb"&&window.IntersectionObserver){n.wait=!0;let s=new IntersectionObserver(r=>{r.some(a=>a.isIntersecting)&&(n.wait=!1,s.disconnect())},{rootMargin:"150px"});s.observe(t)}return!n.wait&&e.mode!=="thumb"&&this.load(n),n}async load(t){if(!t.loading){t.loading=!0;try{t.a=await this.fighter(t.h,t.dead,t.vis,t.mode==="thumb"?"low":"high"),t.cv.classList.add("ready"),t.onReady&&t.onReady()}catch(e){console.warn("전사 그리기 실패",e),t.failed=!0,t.onFail&&t.onFail(e)}}}warm(t){let e=document.createElement("canvas");this.draw({cv:e,stage:t.tick?t:Object.assign({tick(){},kick:0,h:1},t),w:64,hh:96,yaw:.3,mode:"roll"},performance.now(),.001)}roll(t,e){let n={cv:t,stage:e,a:e.a,h:e.d.h,yaw:.3,mode:"roll"};return t._s=n,t.classList.add("ready"),this.views.add(n),n}adopt(t,e){this.cache.set(Jd(t,!1),Promise.resolve(e))}draw(t,e,n){this.init(),t.stage&&(t.stage.tick(n),t.a=t.stage.actor);let s=t.cv,r=Math.min(t.stage?1.6:2,window.devicePixelRatio||1),a=Math.max(2,Math.round((t.w||s.clientWidth)*(t.w?1:r))),o=Math.max(2,Math.round((t.hh||s.clientHeight)*(t.w?1:r)));if(a<8||o<8)return!1;let l=t.a,c=t.mode==="bust"||t.mode==="thumb";(this.W!==a||this.Hh!==o)&&(this.r.setSize(a,o,!1),this.W=a,this.Hh=o),(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),l.yaw=t.yaw,l.base.set(0,0,0),l.scale=t.stage?t.stage.h*(1+.02*t.stage.kick):1,l.cu!==e?(l.update(n),l.cu=e):(l.f.root.rotation.y=t.yaw,l.f.root.updateMatrixWorld(!0));let h=this.c;if(h.aspect=a/o,c){let u=l.wpos("head"),d=t.mode==="thumb";h.fov=16;let p=(d?1.02:1.55)*Math.max(1,.8/h.aspect);h.position.set(u.x*.6,u.y+.02,p),h.lookAt(u.x*.75,u.y-(d?0:.055),0),this.floor.visible=!1}else{h.fov=20;let u=1.24,d=u/2/Math.tan(h.fov*Math.PI/360)*Math.max(1,.62/u/h.aspect);if(h.position.set(0,.62,d),h.lookAt(0,.53,0),this.floor.visible=!0,t.stage&&t.stage.zoom>.002){let p=t.stage.zoom,v=l.wpos("head"),m=v.y+.03*l.scale,g=Math.max(.7,.44/h.aspect)*l.scale;h.position.set(v.x*p,.62+(m-.62)*p,d+(g-d)*p),h.lookAt(v.x*p,.53+(m-.53)*p,0)}}h.updateProjectionMatrix(),this.s.add(l.f.root),this.r.render(this.s,h),this.s.remove(l.f.root);let f=s.getContext("2d");return f.clearRect(0,0,a,o),f.drawImage(this.r.domElement,0,0),t.drawn=!0,!0}tick(t){if(this.paused)return;let e=Math.min(.06,(t-this.last)/1e3),n=!1;for(let a of this.views)a.stage&&(n=!0);let s=Math.min(.16,(t-this.last)/1e3);if(e<(n?.012:.028))return;this.last=t;let r=0;for(let a of this.views){if(!a.cv.isConnected){this.views.delete(a);continue}if(a.failed||a.wait)continue;if(!a.a){a.mode==="thumb"&&!a.loading&&!this.busy&&(this.busy=!0,this.load(a).finally(()=>{this.busy=!1}));continue}if(a.mode==="thumb"){!a.drawn&&r++<1&&this.draw(a,t,.001)&&(a.a=null,this.views.delete(a));continue}if(a.static&&a.drawn)continue;let o=a.cv.getBoundingClientRect();o.bottom<-40||o.top>innerHeight+40||this.draw(a,t,a.stage?s:e)}}async bust(t,e,n,s){let r=await this.fighter(t,!1,s,"high"),a=document.createElement("canvas");return this.draw({cv:a,a:r,w:e,hh:n,yaw:.28,mode:"bust"},performance.now(),.001),a}async thumb(t,e,n){await Promise.all([Hn(),ui()]);let s=await Vi(t,{q:"low",vis:n});try{let r=new hi(s);if(r.scale=1,r.play("idle",{fade:0}),r.lookW=0,e&&(s.u.uPale.value=.8,s.u.uDirt.value=.5),this.paused)return null;let a=document.createElement("canvas");return this.draw({cv:a,a:r,w:132,hh:154,yaw:.28,mode:"thumb"},performance.now(),.001),a.toDataURL("image/webp",.88)}finally{s.dispose()}}free(){this.paused=!0;for(let[,t]of this.cache)Promise.resolve(t).then(e=>e.f.dispose()).catch(()=>{});this.cache.clear(),this.views.clear(),this.r&&(this.r.dispose(),this.r.forceContextLoss(),this.r=null,this.s=null,this.W=0)}resume(){this.paused=!1}};var Na=()=>new Promise(i=>setTimeout(i,12)),iy=i=>i*i*(3-2*i),au=.15,sy=.38;async function Kd(i,t){await Promise.all([Hn(),ui()]),await Na();let e=async r=>{let a=await Vi(r,{q:"high",vis:{}});await Na();let o=new hi(a);return o.scale=1,o.lookW=0,o.play("idle",{fade:0}),o},n=new ou(i);n.a=await e(i.h);for(let r of i.hairs)n.hair.push(await e(r));let s=n.a.f;n.k0=eu(s,i.g0),await Na();for(let r of i.steps)if(r.geo)for(let a of[...r.cands,r.fin])a.k=eu(s,a.g),await Na();return i.steps.forEach(r=>r.cands.concat(r.fin).forEach(a=>{a.g.eyeColor&&r.eye&&(a.tex=s.eyeTex(a.g.eyeColor).t)})),t&&!t.paused&&(n.reset(),t.warm(n),await Na(),n.hair.forEach(r=>t.warm({actor:r,zoom:1}))),n.reset(),n}var ou=class{constructor(t){this.d=t,this.hair=[],this.zoom=0,this.zt=0,this.h=.8,this.ht=.8,this.kick=0,this.i=-1,this.done=!1}get actor(){return this.show||this.a}reset(){let t=this.a.f,e=t.u;this.fin={tint:e.uTint.value.clone(),scalp:e.uScalp.value,stub:e.uStub.value,tat:e.uTat.value,scar:e.uScar.value,eye:t.meshes.find(n=>n.userData.it&&n.userData.it.id==="low-poly")},this.saved?this.fin=this.saved:(this.saved=this.fin,this.fin.eyeMap=this.fin.eye&&this.fin.eye.material.map),this.ka=this.kb=this.k0,this.t=1,tc(t,this.k0,this.k0,1),e.uTat.value=0,e.uScar.value=0,e.uScalp.value=0,e.uStub.value=0,e.uPale.value=1,e.uTint.value.setRGB(.95,.95,.97),this.hairOn(!1),t.stumps.forEach(n=>this.stump(n,!1))}hairOn(t){let e=this.a.f;e.meshes.forEach(n=>{n.userData.tag==="hair"&&(n.visible=t)}),e.extra.visible=t}stump(t,e){t.b.scale.setScalar(e?.001:1),t.add.forEach(n=>n.visible=e)}play(t){this.cb=t,this.run=!0,this.wait=.5}to(t){let e=this.a.f,n=e.u,s=this.s;t.k&&(this.ka=this.kb,this.kb=t.k,this.t=0),s.skin&&(n.uPale.value=0,this.tf=n.uTint.value.clone(),this.tt=e.tintOf(t.g.skin),this.tk=0),t.tex&&this.fin.eye&&(this.fin.eye.material.map=t.tex),s.tall&&(this.ht=t.tall)}next(){this.i++;let t=this.s=this.d.steps[this.i];if(!t){this.end();return}this.j=0,this.zt=t.cam,this.cb.step(this.i,t),this.lead=Math.abs(this.zoom-this.zt)>.3?.34:.05,this.c=null}lock(){let t=this.a.f,e=t.u,n=this.s,s=this.fin;this.show=null,n.skin&&(this.tt=s.tint),n.key==="body"&&(e.uTat.value=s.tat),n.key==="face"&&(e.uScar.value=s.scar),n.key==="arm"&&t.stumps.forEach(r=>r.arm&&this.stump(r,!0)),n.key==="leg"&&t.stumps.forEach(r=>!r.arm&&this.stump(r,!0)),n.eye&&s.eye&&(s.eye.material.map=s.eyeMap),n.hair&&(this.hairOn(!0),e.uScalp.value=s.scalp,e.uStub.value=s.stub),this.kick=1,this.hold=sy,this.cb.lock(this.i,n)}end(){this.run=!1,this.done=!0,this.a.f.u.uTint.value.copy(this.fin.tint),this.zt=0,this.ht=1,this.cb.done()}finish(){let t=this.a.f,e=t.u,n=this.fin,s=this.d.steps.filter(r=>r.geo).pop();this.show=null,this.tk=1,this.tt=null,tc(t,s.fin.k,s.fin.k,1),this.ka=this.kb=s.fin.k,this.t=1,e.uPale.value=0,e.uTint.value.copy(n.tint),e.uTat.value=n.tat,e.uScar.value=n.scar,e.uScalp.value=n.scalp,e.uStub.value=n.stub,n.eye&&(n.eye.material.map=n.eyeMap),this.hairOn(!0),t.stumps.forEach(r=>this.stump(r,!0)),this.run=!1,this.done=!0,this.zt=0,this.ht=1,this.h=1}tick(t){if(this.zoom+=(this.zt-this.zoom)*(1-Math.exp(-t*6)),this.h+=(this.ht-this.h)*(1-Math.exp(-t*9)),this.kick=Math.max(0,this.kick-t*3.2),this.t<1&&(this.t=Math.min(1,this.t+t/au),tc(this.a.f,this.ka,this.kb,iy(this.t))),this.tt&&this.tk<1&&(this.tk=Math.min(1,this.tk+t/au),this.a.f.u.uTint.value.lerpColors(this.tf,this.tt,this.tk)),!this.run)return;if(this.wait>0){this.wait-=t,this.wait<=0&&this.next();return}if(this.lead>0){this.lead-=t,this.lead<=0&&(this.nextC=0);return}if(this.hold>0){this.hold-=t,this.hold<=0&&this.next();return}if(this.nextC-=t,this.nextC>0)return;let e=this.s;if(this.last){this.last=!1,this.lock();return}let n=this.j<e.cands.length?e.cands[this.j]:e.fin;e.hair&&n!==e.fin&&this.hair.length?this.show=this.hair[this.j%this.hair.length]:this.to(n),this.cb.spin(n.txt,n===e.fin),this.last=n===e.fin,this.j++,this.nextC=e.hair&&n===e.fin?.01:au+(this.last?0:.05)}dispose(t){this.hair.forEach(e=>e.f.dispose()),this.hair=[],t||this.a.f.dispose()}};var pi=(i=0,t=0,e=0)=>new F(i,t,e),lu=Math.PI/180,ry=["#e0a83a","#b9c3cc","#b8703a"],ay=["#7d1712","#23354f","#3d4a26"],Tn=.285;function oy(i,t){let e=hs(),n=Rr.idle._o;e.q.forEach((a,o)=>a.copy(n.q[o]));let s=(a,o,l=0,c=0)=>e.q[Fe.bones.indexOf(a)].setFromEuler(new Ue(o*lu,l*lu,c*lu,"YXZ")),r=t?1:15;return s("pelvis",-7),s("spine_01",2),s("spine_02",4),s("spine_03",4,[0,5,-5][i]),s("neck_01",3),s("head",2,[0,7,-7][i],[0,-2,2][i]),s("thigh_l",-80,r),s("thigh_r",-80,-r),s("calf_l",86),s("calf_r",86),s("foot_l",1),s("foot_r",1),e.r=[0,1,0,0],{_o:e}}function ly(i){let t=new we,e=Be(ry[i],.3),n=fi(["#4a2a16","#3c2a1e","#4b3019"][i]),s=fi("#2a180d"),r=new ce({color:ay[i],roughness:.92}),a=ye("fur",["#5b4634","#6d655c","#4c3a28"][i],{rough:1,bump:3}),o=(f,u,d,p,v,m)=>t.add(ot(new Ne(f,u,d),v,p,m)),l=[1.12,1,.96][i];o(.46,.05,.27,[0,Tn-.035,-.085],n),o(.42,Tn-.06,.22,[0,(Tn-.06)/2,-.09],s),o(.47,.03,.3,[0,.015,-.08],n),o(.4,.018,.25,[0,Tn-.003,-.082],a),o(.45,.014,.012,[0,Tn-.036,.052],e),o(.44,.01,.01,[0,.034,.07],e);let c=new Nn;c.moveTo(-.2,Tn-.05),c.lineTo(-.2,l-.2),c.quadraticCurveTo(-.17,l-.05,0,l),c.quadraticCurveTo(.17,l-.05,.2,l-.2),c.lineTo(.2,Tn-.05);let h=(f,u,d,p)=>{let v=new Nn(c.getPoints(18).map(m=>new vt(m.x*f,Tn+(m.y-Tn)*(f+(1-f)*.45))));t.add(ot(new ii(v,{depth:u,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),p,[0,0,d]))};return h(1.06,.022,-.236,e),h(1,.034,-.226,n),h(.76,.012,-.19,r),[-1,1].forEach(f=>{let u=f*.222;t.add(ot(new be(.021,.027,l-.1,12),n,[u,(l-.1)/2,-.2])),[.12,Tn+.12,l-.2].forEach(v=>t.add(ot(new Xe(.026,.007,8,18),e,[u,v,-.2],[Math.PI/2,0,0])));let d=new Xn([pi(u,l-.11,-.2),pi(u+f*.012,l-.05,-.2),pi(u+f*.045,l-.01,-.185),pi(u+f*.08,l-.03,-.165),pi(u+f*.07,l-.068,-.155),pi(u+f*.045,l-.055,-.155)]);t.add(ot(new si(d,26,.015,9),e)),t.add(ot(new ue(.018,12,10),e,[u+f*.045,l-.055,-.155]));let p=Tn+.155;o(.052,.03,.33,[f*.226,p,-.045],n),t.add(ot(new be(.03,.03,.056,18),n,[f*.226,p-.004,.12],[0,0,Math.PI/2])),t.add(ot(new be(.018,.018,.06,16),e,[f*.226,p-.004,.12],[0,0,Math.PI/2])),o(.036,.19,.036,[f*.226,Tn+.055,.03],s),[.1,0,-.1].forEach(v=>t.add(ot(new ue(.008,8,6),e,[f*.253,p,v])))}),i===0&&(t.add(ot(new be(.062,.062,.018,28),n,[0,l-.035,-.172],[Math.PI/2,0,0])),t.add(ot(new Xe(.062,.009,8,30),e,[0,l-.035,-.168])),t.add(ot(new ue(.022,16,10),e,[0,l-.035,-.166]))),t}async function jd(i,t,e,n){await Promise.all([Hn(),ui()]),i.init();let s=i.r,r=new ti;r.environment=i.s.environment,r.environmentIntensity=.5;let a=[],o=new Sn("#ffe3bd",3);o.position.set(-1.6,3,2.6),o.castShadow=!0,o.shadow.mapSize.setScalar(2048),Object.assign(o.shadow.camera,{left:-1.3,right:1.3,top:1.6,bottom:-.6,near:.1,far:8}),o.shadow.bias=-6e-4,o.shadow.normalBias=.008,o.shadow.radius=3;let l=new Sn("#ff8a3c",2.2);l.position.set(2.4,1.6,-1.6);let c=new Sn("#ff9a50",1.6);c.position.set(-2.6,1.4,-1.4),r.add(o,l,c,new Oi("#d8c6ae","#4a3020",.9));let h=[0,-.62,.62],f=[.2,.1,.03],u=[.1,-.04,-.04],d=ye("leather","#6b625a",{rough:1,bump:3}),p=(x,E,w,A,M)=>{r.add(ot(new Ne(A,E+.25,M),d,[x,(E-.25)/2,w]))};for(let x=0;x<3;x++){p(h[x],f[x],u[x]+.1,.6,.84),x===0&&p(0,f[0]*.5,u[0]+.24,.6,.84);let E=ly(x);E.position.set(h[x],f[x],u[x]),r.add(E)}for(let x=0;x<Math.min(3,t.length);x++){let{h:E,vis:w,dead:A}=t[x];try{let M=await Vi(E,{q:"high",vis:w,sit:1,fist:.45});a.push(M);let S=new hi(M);S.lookW=0,S.scale=1,A&&(M.u.uPale.value=.8,M.u.uDirt.value=.5);let P=oy(x,M.F);S.base.set(h[x],f[x],u[x]),S.play(P,{fade:0}),S.update(.001);let C=S.wpos("pelvis").y-f[x]-.058,N=S.wpos("pelvis").z-u[x];S.y=0,S.base.set(h[x],f[x]+Tn-C,u[x]-.075-N);let k=f[x]+Tn+.2;["l","r"].forEach((D,U)=>{if(M.stump.arm[D==="r"?0:1])return;let O=D==="l"?1:-1;S.ik.push({chain:["upperarm_"+D,"lowerarm_"+D,"hand_"+D],target:pi(h[x]+O*.222,k,u[x]+.055),w:1})}),S.play(P,{fade:0}),S.update(.001),S.update(.001),["l","r"].forEach(D=>{if(M.stump.arm[D==="r"?0:1])return;let U=Rt=>pi(...M.heads[M.boneIndex(Rt+"_"+D)]),O=U("hand"),G=U("index_01"),Z=U("pinky_01"),it=G.clone().add(Z).multiplyScalar(.5).sub(O).normalize(),Q=G.clone().sub(Z);Q.addScaledVector(it,-Q.dot(it)).normalize();let mt=(Rt,Ut)=>new Qt().makeBasis(Rt,Ut,pi().crossVectors(Rt,Ut)),Ht=D==="l"?-1:1,At=pi(0,-.3,1).normalize(),q=mt(it,Q),$=mt(At,pi(Ht,0,0)),nt=new ze().setFromRotationMatrix($.multiply(q.invert())),yt=M.bone("hand_"+D),St=yt.parent.getWorldQuaternion(new ze).invert();yt.quaternion.copy(St.multiply(nt)),yt.updateMatrixWorld(!0)});let V=Math.min(...["foot_l","foot_r"].map(D=>S.wpos(D).y))-M.radius.foot_l/M.H;if(V>f[x]+.03){let D=(S.wpos("foot_l").z+S.wpos("foot_r").z)/2;r.add(ot(new Ne(.3,V-f[x],.24),fi("#3a2415"),[h[x],(V+f[x])/2,D+.05]))}let L=E.weapon&&E.weapon.kind;if(M.wpn){M.wpn.visible=!1;let D=Ql(L),U=new Ln().setFromObject(D),O=.055,G=new we;D.scale.setScalar(O),D.position.y=-U.min.y*O,L==="sword"&&(D.rotation.x=Math.PI,D.position.y=U.max.y*O),G.add(D);let Z=x===1?-1:1;G.position.set(h[x]+Z*.272,f[x],u[x]+.2),G.rotation.set(-.13,-Math.PI/2+Z*.35,0,"YXZ"),x===0&&(G.position.z+=.02),r.add(G)}r.add(M.root)}catch(M){console.warn("왕좌 그리기 실패",M)}}let v=new We(17,e/n,.1,30),m=1.62,g=2.08,y=Math.max(m,g/(e/n))/2/Math.tan(17*Math.PI/360);v.position.set(0,1.02,y),v.lookAt(0,.62,0),s.setSize(e,n,!1),i.W=i.Hh=0,s.render(r,v);let _=document.createElement("canvas");return _.width=e,_.height=n,_.getContext("2d").drawImage(s.domElement,0,0),r.traverse(x=>{x.isMesh&&!a.some(E=>E.meshes.includes(x))&&x.geometry.dispose()}),a.forEach(x=>x.dispose()),o.shadow.map&&o.shadow.map.dispose(),_}var Qd=document.currentScript,cy=Qd?Qd.src:"",rc=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(cy);wd((rc&&rc[1]||"./")+"human/",rc&&rc[2]);var cu=!1;try{let i=document.createElement("canvas"),t=i.getContext("webgl2");cu=!!t;let e=t&&t.getExtension("WEBGL_lose_context");e&&e.loseContext()}catch{}var Bs=new sc;window.BDE={ok:cu,Battle:ic,Sound:qe,studio:Bs,vis:()=>({}),load:()=>Promise.all([Hn(),ui()]),mount:(i,t)=>Bs.mount(i,Object.assign({vis:window.BDE.vis(t.h)},t)),bust:(i,t,e)=>Bs.bust(i,t,e,window.BDE.vis(i)),prepBirth:i=>Kd(i,Bs),thumb:(i,t)=>Bs.thumb(i,t,window.BDE.vis(i)),thrones:(i,t,e)=>jd(Bs,i.map(n=>({h:n.h,dead:n.dead,vis:window.BDE.vis(n.h)})),t,e),tick:i=>{if(cu)try{Bs.tick(i)}catch(t){console.error(t)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
