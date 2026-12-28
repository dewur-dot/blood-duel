(()=>{var Vu=0,Wc=1,Gu=2;var Pi=1,Wu=2,mr=3,Yn=0,Ke=1,me=2,di=0,ps=1,ga=2,Xc=3,qc=4,Xu=5;var Xi=100,qu=101,Yu=102,Zu=103,$u=104,Ju=200,Ku=201,ju=202,Qu=203,fo=204,po=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,mo=0,go=1,xo=2,ms=3,_o=4,vo=5,yo=6,Mo=7,Yc=0,hf=1,uf=2,Kn=0,Zc=1,$c=2,Jc=3,vs=4,Kc=5,jc=6,Qc=7,Ic="attached",ff="detached",th=300,ji=301,ys=302,Ko=303,jo=304,xa=306,qi=1e3,oi=1001,bo=1002,sn=1003,df=1004;var _a=1005;var $e=1006,Qo=1007;var Qi=1008;var Sn=1009,eh=1010,nh=1011,gr=1012,tl=1013,jn=1014,Fn=1015,pi=1016,el=1017,nl=1018,xr=1020,ih=35902,sh=35899,rh=1021,ah=1022,Un=1023,li=1026,ts=1027,il=1028,sl=1029,Ms=1030,rl=1031;var al=1033,va=33776,ya=33777,Ma=33778,ba=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,gl=37490,xl=37491,_l=37808,vl=37809,yl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,El=37815,Tl=37816,Al=37817,Cl=37818,Rl=37819,Il=37820,Pl=37821,Dl=36492,Ll=36494,Fl=36495,Ul=36283,Nl=36284,Ol=36285,Bl=36286;var kr=2300,So=2301,ho=2302,Pc=2303,Dc=2400,Lc=2401,Fc=2402;var pf=3200;var oh=0,mf=1,Qn="",Ve="srgb",gs="srgb-linear",Hr="linear",be="srgb";var fs=7680;var Uc=519,gf=512,xf=513,_f=514,zl=515,vf=516,yf=517,kl=518,Mf=519,Nc=35044;var lh="300 es",qn=2e3,js=2001;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Qs("canvas");return i.style.display="block",i}var ou={},tr=null;function ch(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Sf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Sf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vr(...i){let t=i.join(" ");t in ou||(ou[t]=!0,jt(...i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[mo]:go,[xo]:yo,[_o]:Mo,[ms]:vo,[go]:mo,[yo]:xo,[Mo]:_o,[vo]:ms},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Nr=Math.PI/180,er=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qd(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function tp(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function ep(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rp(i,t){return i+Math.random()*(t-i)}function ap(i){return i*(.5-Math.random())}function op(i){i!==void 0&&(lu=i);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(i){return i*Nr}function cp(i){return i*er}function hp(i){return(i&i-1)===0&&i!==0}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:Nr,RAD2DEG:er,generateUUID:es,clamp:ce,euclideanModulo:hh,mapLinear:jd,inverseLerp:Qd,lerp:Or,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:ap,seededRandom:op,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:fp,setQuaternionFromProperEuler:dp,normalize:yn,denormalize:Js},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),x=Math.sin(v);g=Math.sin(g*v)/x,o=Math.sin(o*v)/x,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new L,cu=new Ge,le=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],x=s[4],y=s[7],E=s[2],S=s[5],A=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*x+l*S,r[6]=a*g+o*y+l*A,r[1]=c*_+h*v+f*E,r[4]=c*m+h*x+f*S,r[7]=c*g+h*y+f*A,r[2]=u*_+d*v+p*E,r[5]=u*m+d*x+p*S,r[8]=u*g+d*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new le,hu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:be,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var xe=pp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=Qs("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var gp=0,ac=new L,mn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=$e,a=Qi,o=Un,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=es(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=th;mn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(d+1)/2,E=(g+1)/2,S=(h+u)/4,A=(f+_)/4,M=(p+m)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=A/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new mn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ee=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Bi.crossVectors(n,Cn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Bi.crossVectors(n,Cn)),Bi.normalize(),Oa.crossVectors(Cn,Bi),s[0]=Bi.x,s[4]=Oa.x,s[8]=Cn.x,s[1]=Bi.y,s[5]=Oa.y,s[9]=Cn.y,s[2]=Bi.z,s[6]=Oa.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],x=n[7],y=n[11],E=n[15],S=s[0],A=s[4],M=s[8],w=s[12],P=s[1],C=s[5],N=s[9],k=s[13],V=s[2],D=s[6],U=s[10],F=s[14],z=s[3],W=s[7],K=s[11],it=s[15];return r[0]=a*S+o*P+l*V+c*z,r[4]=a*A+o*C+l*D+c*W,r[8]=a*M+o*N+l*U+c*K,r[12]=a*w+o*k+l*F+c*it,r[1]=h*S+f*P+u*V+d*z,r[5]=h*A+f*C+u*D+d*W,r[9]=h*M+f*N+u*U+d*K,r[13]=h*w+f*k+u*F+d*it,r[2]=p*S+_*P+m*V+g*z,r[6]=p*A+_*C+m*D+g*W,r[10]=p*M+_*N+m*U+g*K,r[14]=p*w+_*k+m*F+g*it,r[3]=v*S+x*P+y*V+E*z,r[7]=v*A+x*C+y*D+E*W,r[11]=v*M+x*N+y*U+E*K,r[15]=v*w+x*k+y*F+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*u,x=o*d-c*f,y=o*u-l*f,E=a*d-c*h,S=a*u-l*h,A=a*f-o*h;return e*(_*v-m*x+g*y)-n*(p*v-m*E+g*S)+s*(p*x-_*E+g*A)-r*(p*y-_*S+m*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,x=e*l-s*a,y=e*c-r*a,E=n*l-s*o,S=n*c-r*o,A=s*c-r*l,M=h*_-f*p,w=h*m-u*p,P=h*g-d*p,C=f*m-u*_,N=f*g-d*_,k=u*g-d*m,V=v*k-x*N+y*C+E*P-S*w+A*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/V;return t[0]=(o*k-l*N+c*C)*D,t[1]=(s*N-n*k-r*C)*D,t[2]=(_*A-m*S+g*E)*D,t[3]=(u*S-f*A-d*E)*D,t[4]=(l*P-a*k-c*w)*D,t[5]=(e*k-s*P+r*w)*D,t[6]=(m*y-p*A-g*x)*D,t[7]=(h*A-u*y+d*x)*D,t[8]=(a*N-o*P+c*M)*D,t[9]=(n*P-e*N-r*M)*D,t[10]=(p*S-_*y+g*v)*D,t[11]=(f*y-h*S-d*v)*D,t[12]=(o*w-a*C-l*M)*D,t[13]=(e*C-n*w+s*M)*D,t[14]=(_*x-p*E-m*v)*D,t[15]=(h*E-f*x+u*v)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=l*c,x=l*h,y=l*f,E=n.x,S=n.y,A=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+y)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+x)*A,s[9]=(m-v)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new L,Gn=new ee,xp=new L(0,0,0),_p=new L(1,1,1),Bi=new L,Oa=new L,Cn=new L,fu=new ee,du=new Ge,Ne=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ne.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,pu=new L,Bs=new Ge,yi=new ee,Ba=new L,Rr=new L,yp=new L,Mp=new Ge,mu=new L(1,0,0),gu=new L(0,1,0),xu=new L(0,0,1),_u={type:"added"},bp={type:"removed"},zs={type:"childadded",child:null},oc={type:"childremoved",child:null},rn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Ne,n=new Ge,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new le}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Rr,Ba,this.up):yi.lookAt(Ba,Rr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(yi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new L(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},za={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=hh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return xe.workingToColorSpace(pn.copy(this),t),Math.round(ce(pn.r*255,0,255))*65536+Math.round(ce(pn.g*255,0,255))*256+Math.round(ce(pn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ve){xe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(za);let n=Or(zi.h,za.h,e),s=Or(zi.s,za.s,e),r=Or(zi.l,za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Tt;Tt.NAMES=Tf;var Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ai=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ne,this.environmentIntensity=1,this.environmentRotation=new Ne,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new L,Mi=new L,cc=new L,bi=new L,ks=new L,Hs=new L,vu=new L,hc=new L,uc=new L,fc=new L,dc=new Re,pc=new Re,mc=new Re,Wi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),Mi.subVectors(n,e),cc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(Mi),l=Wn.dot(cc),c=Mi.dot(Mi),h=Mi.dot(cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),Mi.subVectors(t,e),Wn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Wn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Hs.subVectors(r,n),hc.subVectors(t,n);let l=ks.dot(hc),c=Hs.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=ks.dot(uc),f=Hs.dot(uc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);fc.subVectors(t,r);let d=ks.dot(fc),p=Hs.dot(fc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Hs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return vu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(vu,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Ha.subVectors(this.max,Ir),Vs.subVectors(t.a,Ir),Gs.subVectors(t.b,Ir),Ws.subVectors(t.c,Ir),ki.subVectors(Gs,Vs),Hi.subVectors(Ws,Gs),ls.subVectors(Vs,Ws);let e=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];return!gc(e,Vs,Gs,Ws,Ha)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,Vs,Gs,Ws,Ha))?!1:(Va.crossVectors(ki,Hi),e=[Va.x,Va.y,Va.z],gc(e,Vs,Gs,Ws,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,ka=new Zn,Vs=new L,Gs=new L,Ws=new L,ki=new L,Hi=new L,ls=new L,Ir=new L,Ha=new L,Va=new L,cs=new L;function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new L,Ga=new vt,wp=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Js(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}};var qr=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=new Zn,Pr=new L,xc=new L,$n=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(xc)),this.expandByPoint(Pr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tp=0,zn=new ee,_c=new rn,Xs=new L,Rn=new Zn,Dr=new Zn,nn=new L,Ie=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Rn.min,Dr.min),Rn.expandByPoint(nn),nn.addVectors(Rn.max,Dr.max),Rn.expandByPoint(nn)):(Rn.expandByPoint(Dr.min),Rn.expandByPoint(Dr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),nn.add(Xs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new L,l[M]=new L;let c=new L,h=new L,f=new L,u=new vt,d=new vt,p=new vt,_=new L,m=new L;function g(M,w,P){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,P),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[M].add(_),o[w].add(_),o[P].add(_),l[M].add(m),l[w].add(m),l[P].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,w=v.length;M<w;++M){let P=v[M],C=P.start,N=P.count;for(let k=C,V=C+N;k<V;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let x=new L,y=new L,E=new L,S=new L;function A(M){E.fromBufferAttribute(s,M),S.copy(E);let w=o[M];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(l[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,C)}for(let M=0,w=v.length;M<w;++M){let P=v[M],C=P.start,N=P.count;for(let k=C,V=C+N;k<V;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ee(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ap=0,ci=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=es(),this.name="",this.type="Material",this.blending=ps,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new L,vc=new L,Wa=new L,Vi=new L,yc=new L,Xa=new L,Mc=new L,sr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Vi.dot(this.direction),l=-Vi.dot(Wa),c=Vi.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vc).addScaledVector(Wa,u),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){yc.subVectors(e,t),Xa.subVectors(n,t),Mc.crossVectors(yc,Xa);let a=this.direction.dot(Mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,t);let l=o*this.direction.dot(Xa.crossVectors(Vi,Xa));if(l<0)return null;let c=o*this.direction.dot(yc.cross(Vi));if(c<0||l+c>a)return null;let h=-o*Vi.dot(Mc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new ee,hs=new sr,qa=new $n,Mu=new L,Ya=new L,Za=new L,$a=new L,bc=new L,Ja=new L,bu=new L,Ka=new L,ve=class extends rn{constructor(t=new Ie,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(bc.fromBufferAttribute(f,t),a?Ja.addScaledVector(bc,h):Ja.addScaledVector(bc.sub(e),h))}e.add(Ja)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(qa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(qa,Mu)===null||hs.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=x;y<E;y+=3){let S=o.getX(y),A=o.getX(y+1),M=o.getX(y+2);s=ja(this,g,t,n,c,h,f,S,A,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=ja(this,a,t,n,c,h,f,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=x;y<E;y+=3){let S=y,A=y+1,M=y+2;s=ja(this,g,t,n,c,h,f,S,A,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,x=m+1,y=m+2;s=ja(this,a,t,n,c,h,f,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yn,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ya),i.getVertexPosition(l,Za),i.getVertexPosition(c,$a);let h=Cp(i,t,e,n,Ya,Za,$a,bu);if(h){let f=new L;Wi.getBarycoord(bu,Ya,Za,$a,f),s&&(h.uv=Wi.getInterpolatedAttribute(s,o,l,c,f,new vt)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,o,l,c,f,new vt)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Wi.getNormal(Ya,Za,$a,u.normal),h.face=u,h.barycoord=f}return h}var Su=new L,wu=new Re,Eu=new Re,Rp=new L,Tu=new ee,Qa=new L,Sc=new $n,Au=new ee,wc=new sr,Zr=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ic,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(s),t.ray.intersectsSphere(Sc)!==!1&&(Au.copy(s).invert(),wc.copy(t.ray).applyMatrix4(Au),!(this.boundingBox!==null&&wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,t),Eu.fromBufferAttribute(s.attributes.skinWeight,t),Su.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Eu.getComponent(r);if(a!==0){let o=wu.getComponent(r);Tu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Rp.copy(Su).applyMatrix4(Tu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},rr=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cu=new ee,Ip=new ee,$r=class i{constructor(t=[],e=[]){this.uuid=es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ip;Cu.multiplyMatrices(o,e[r]),Cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ar(e,t,t,Un,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(jt("Skeleton: No bone found with UUID:",r),a=new rr),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Jr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new ee,Ru=new ee,to=[],Iu=new Zn,Pp=new ee,Lr=new ve,Fr=new $n,Yi=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Iu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Fr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Ru.multiplyMatrices(n,qs),Lr.matrixWorld=Ru,Lr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,il,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ec=new L,Dp=new L,Lp=new le,ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new $n,Fp=new vt(.5,.5),eo=new L,or=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],x=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-v).normalize(),s[1].setComponents(c+a,d+h,g+p,E+v).normalize(),s[2].setComponents(c+o,d+f,g+_,E+x).normalize(),s[3].setComponents(c-o,d-f,g-_,E-x).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,E-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,E-y).normalize(),e===qn)s[5].setComponents(c+l,d+u,g+m,E+y).normalize();else if(e===js)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=Fp.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ao=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new ee,Oc=new sr,no=new $n,io=new L,Kr=class extends rn{constructor(t=new Ie,e=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Pu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(Pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);io.fromBufferAttribute(f,m),Du(io,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)io.fromBufferAttribute(f,p),Du(io,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Du(i,t,e,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<e){let l=new L;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends mn{constructor(t=[],e=ji,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends mn{constructor(t,e,n=jn,s,r,a,o=sn,l=sn,c,h=li,f=1){if(h!==li&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Co=class extends Zi{constructor(t,e=jn,n=ji,s,r,a=sn,o=sn,l,c=li){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function p(_,m,g,v,x,y,E,S,A,M,w){let P=y/A,C=E/M,N=y/2,k=E/2,V=S/2,D=A+1,U=M+1,F=0,z=0,W=new L;for(let K=0;K<U;K++){let it=K*C-k;for(let et=0;et<D;et++){let xt=et*P-N;W[_]=xt*v,W[m]=it*x,W[g]=V,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(et/A),f.push(1-K/M),F+=1}}for(let K=0;K<M;K++)for(let it=0;it<A;it++){let et=u+it+D*K,xt=u+it+D*(K+1),Wt=u+(it+1)+D*(K+1),Ct=u+(it+1)+D*K;l.push(et,xt,Ct),l.push(xt,Wt,Ct),z+=6}o.addGroup(d,z,w),d+=z,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ta=class i extends Ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,_=s+1,m=new L,g=new L;for(let v=0;v<=p;v++){let x=0,y=0,E=0,S=0;if(v<=n){let w=v/n,P=w*Math.PI/2;y=-h-t*Math.cos(P),E=t*Math.sin(P),S=-t*Math.cos(P),x=w*f}else if(v<=n+r){let w=(v-n)/r;y=-h+w*e,E=t,S=0,x=f+w*u}else{let w=(v-n-r)/n,P=w*Math.PI/2;y=h+t*Math.sin(P),E=t*Math.cos(P),S=t*Math.sin(P),x=f+u+w*f}let A=Math.max(0,Math.min(1,x/d)),M=0;v===0?M=.5/s:v===p&&(M=-.5/s);for(let w=0;w<=s;w++){let P=w/s,C=P*Math.PI*2,N=Math.sin(C),k=Math.cos(C);g.x=-E*k,g.y=y,g.z=E*N,o.push(g.x,g.y,g.z),m.set(-E*k,S,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+M,A)}if(v>0){let w=(v-1)*_;for(let P=0;P<s;P++){let C=w+P,N=w+P+1,k=v*_+P,V=v*_+P+1;a.push(C,N,k),a.push(N,V,k)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Le=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function v(){let y=new L,E=new L,S=0,A=(e-t)/n;for(let M=0;M<=r;M++){let w=[],P=M/r,C=P*(e-t)+t;for(let N=0;N<=s;N++){let k=N/s,V=k*l+o,D=Math.sin(V),U=Math.cos(V);E.x=C*D,E.y=-P*n+m,E.z=C*U,f.push(E.x,E.y,E.z),y.set(D,A,U).normalize(),u.push(y.x,y.y,y.z),d.push(k,1-P),w.push(p++)}_.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let P=_[w][M],C=_[w+1][M],N=_[w+1][M+1],k=_[w][M+1];(t>0||w!==0)&&(h.push(P,C,k),S+=3),(e>0||w!==r-1)&&(h.push(C,N,k),S+=3)}c.addGroup(g,S,0),g+=S}function x(y){let E=p,S=new vt,A=new L,M=0,w=y===!0?t:e,P=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let V=N/s*l+o,D=Math.cos(V),U=Math.sin(V);A.x=w*U,A.y=m*P,A.z=w*D,f.push(A.x,A.y,A.z),u.push(0,P,0),S.x=D*.5+.5,S.y=U*.5*P+.5,d.push(S.x,S.y),p++}for(let N=0;N<s;N++){let k=E+N,V=C+N;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jn=class i extends Le{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new L,y=new L,E=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],y),d(e[S+2],E),l(x,y,E,v)}function l(v,x,y,E){let S=E+1,A=[];for(let M=0;M<=S;M++){A[M]=[];let w=v.clone().lerp(y,M/S),P=x.clone().lerp(y,M/S),C=S-M;for(let N=0;N<=C;N++)N===0&&M===S?A[M][N]=w:A[M][N]=w.clone().lerp(P,N/C)}for(let M=0;M<S;M++)for(let w=0;w<2*(S-M)-1;w++){let P=Math.floor(w/2);w%2===0?(u(A[M][P+1]),u(A[M+1][P]),u(A[M][P])):(u(A[M][P+1]),u(A[M+1][P+1]),u(A[M+1][P]))}}function c(v){let x=new L;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(y,1-E)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let x=a[v+0],y=a[v+2],E=a[v+4],S=Math.max(x,y,E),A=Math.min(x,y,E);S>.9&&A<.1&&(x<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,x){let y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){let v=new L,x=new L,y=new L,E=new L,S=new vt,A=new vt,M=new vt;for(let w=0,P=0;w<r.length;w+=9,P+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(a[P+0],a[P+1]),A.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),E.copy(v).add(x).add(y).divideScalar(3);let C=m(E);_(S,P+0,v,C),_(A,P+2,x,C),_(M,P+4,y,C)}}function _(v,x,y,E){E<0&&v.x===1&&(a[x]=v.x-1),y.x===0&&y.z===0&&(a[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ea=class i extends Ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ee;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Io=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var so=new L,Tc=new uh,Ac=new uh,Cc=new uh,hi=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Tc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),Ac.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),Cc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ac.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Tc.calc(l),Ac.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Up(i,t){let e=1-i;return e*e*t}function Np(i,t){return 2*(1-i)*i*t}function Op(i,t){return i*i*t}function Br(i,t,e,n){return Up(i,t)+Np(i,e)+Op(i,n)}function Bp(i,t){let e=1-i;return e*e*e*t}function zp(i,t){let e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Bp(i,t)+zp(i,e)+kp(i,n)+Hp(i,s)}var na=class extends Dn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Dn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Dn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Dn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y),Br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Lu(o,l.x,c.x,h.x,f.x),Lu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:hi,CubicBezierCurve:na,CubicBezierCurve3:Po,EllipseCurve:lr,LineCurve:ia,LineCurve3:Do,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),Fo=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lo[s.type]().fromJSON(s))}return this}},oa=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ui=class extends oa{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oa().fromJSON(s))}return this}};function Vp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Yp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return la(r,a,e,o,l,c,0),a}function Af(i,t,e,n,s){let r;if(s===sm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fu(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(ha(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wp(i,n,s,r):Gp(i)){t.push(l.i,i.i,c.i),ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xp(xs(i),t),la(i,t,e,n,s,r,2)):a===2&&qp(i,t,e,n,s,r):la(xs(i),t,e,n,s,r,1);break}}}function Gp(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ur(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),g=Bc(d,p,t,e,n),v=Bc(_,m,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ur(o,h,l,f,c,u,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ur(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ur(o,h,l,f,c,u,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ur(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&Rf(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function qp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let l=If(a,o);a=xs(a,a.next),l=xs(l,l.next),la(a,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Af(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tm(c))}s.sort(Zp);for(let r=0;r<s.length;r++)e=$p(s[r],e);return e}function Zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $p(i,t){let e=Jp(i,t);if(!e)return t;let n=If(e,i);return xs(n,n.next),xs(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Kp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Kp(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function jp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nm(i,t)&&(ca(i,t)&&ca(t,i)&&im(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||cr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function Rf(i,t,e,n){let s=ao(Oe(i,t,e)),r=ao(Oe(i,t,n)),a=ao(Oe(e,n,i)),o=ao(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||o===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function nm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function im(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fu(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kc=class{static triangulate(t,e,n=2){return Vp(t,e,n)}},ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Nu(n,t);let a=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nu(n,e[l]);let o=kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ri=class i extends Ie{constructor(t=new ui([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:rm,x,y=!1,E,S,A,M;if(g){x=g.getSpacedPoints(h),y=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,Q),S=new L,A=new L,M=new L}u||(m=0,d=0,p=0,_=0);let w=o.extractPoints(c),P=w.shape,C=w.holes;if(!ds.isClockWise(P)){P=P.reverse();for(let Q=0,rt=C.length;Q<rt;Q++){let ot=C[Q];ds.isClockWise(ot)&&(C[Q]=ot.reverse())}}function k(Q){let ot=10000000000000001e-36,bt=Q[0];for(let I=1;I<=Q.length;I++){let Ht=I%Q.length,St=Q[Ht],$t=St.x-bt.x,yt=St.y-bt.y,R=$t*$t+yt*yt,b=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(bt.x),Math.abs(bt.y)),B=ot*b*b;if(R<=B){Q.splice(Ht,1),I--;continue}bt=St}}k(P),C.forEach(k);let V=C.length,D=P;for(let Q=0;Q<V;Q++){let rt=C[Q];P=P.concat(rt)}function U(Q,rt,ot){return rt||te("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(rt,ot)}let F=P.length;function z(Q,rt,ot){let bt,I,Ht,St=Q.x-rt.x,$t=Q.y-rt.y,yt=ot.x-Q.x,R=ot.y-Q.y,b=St*St+$t*$t,B=St*R-$t*yt;if(Math.abs(B)>Number.EPSILON){let G=Math.sqrt(b),at=Math.sqrt(yt*yt+R*R),j=rt.x-$t/G,At=rt.y+St/G,gt=ot.x-R/at,Gt=ot.y+yt/at,Jt=((gt-j)*R-(Gt-At)*yt)/(St*R-$t*yt);bt=j+St*Jt-Q.x,I=At+$t*Jt-Q.y;let ut=bt*bt+I*I;if(ut<=2)return new vt(bt,I);Ht=Math.sqrt(ut/2)}else{let G=!1;St>Number.EPSILON?yt>Number.EPSILON&&(G=!0):St<-Number.EPSILON?yt<-Number.EPSILON&&(G=!0):Math.sign($t)===Math.sign(R)&&(G=!0),G?(bt=-$t,I=St,Ht=Math.sqrt(b)):(bt=St,I=$t,Ht=Math.sqrt(b/2))}return new vt(bt/Ht,I/Ht)}let W=[];for(let Q=0,rt=D.length,ot=rt-1,bt=Q+1;Q<rt;Q++,ot++,bt++)ot===rt&&(ot=0),bt===rt&&(bt=0),W[Q]=z(D[Q],D[ot],D[bt]);let K=[],it,et=W.concat();for(let Q=0,rt=V;Q<rt;Q++){let ot=C[Q];it=[];for(let bt=0,I=ot.length,Ht=I-1,St=bt+1;bt<I;bt++,Ht++,St++)Ht===I&&(Ht=0),St===I&&(St=0),it[bt]=z(ot[bt],ot[Ht],ot[St]);K.push(it),et=et.concat(it)}let xt;if(m===0)xt=ds.triangulateShape(D,C);else{let Q=[],rt=[];for(let ot=0;ot<m;ot++){let bt=ot/m,I=d*Math.cos(bt*Math.PI/2),Ht=p*Math.sin(bt*Math.PI/2)+_;for(let St=0,$t=D.length;St<$t;St++){let yt=U(D[St],W[St],Ht);Mt(yt.x,yt.y,-I),bt===0&&Q.push(yt)}for(let St=0,$t=V;St<$t;St++){let yt=C[St];it=K[St];let R=[];for(let b=0,B=yt.length;b<B;b++){let G=U(yt[b],it[b],Ht);Mt(G.x,G.y,-I),bt===0&&R.push(G)}bt===0&&rt.push(R)}}xt=ds.triangulateShape(Q,rt)}let Wt=xt.length,Ct=p+_;for(let Q=0;Q<F;Q++){let rt=u?U(P[Q],et[Q],Ct):P[Q];y?(A.copy(E.normals[0]).multiplyScalar(rt.x),S.copy(E.binormals[0]).multiplyScalar(rt.y),M.copy(x[0]).add(A).add(S),Mt(M.x,M.y,M.z)):Mt(rt.x,rt.y,0)}for(let Q=1;Q<=h;Q++)for(let rt=0;rt<F;rt++){let ot=u?U(P[rt],et[rt],Ct):P[rt];y?(A.copy(E.normals[Q]).multiplyScalar(ot.x),S.copy(E.binormals[Q]).multiplyScalar(ot.y),M.copy(x[Q]).add(A).add(S),Mt(M.x,M.y,M.z)):Mt(ot.x,ot.y,f/h*Q)}for(let Q=m-1;Q>=0;Q--){let rt=Q/m,ot=d*Math.cos(rt*Math.PI/2),bt=p*Math.sin(rt*Math.PI/2)+_;for(let I=0,Ht=D.length;I<Ht;I++){let St=U(D[I],W[I],bt);Mt(St.x,St.y,f+ot)}for(let I=0,Ht=C.length;I<Ht;I++){let St=C[I];it=K[I];for(let $t=0,yt=St.length;$t<yt;$t++){let R=U(St[$t],it[$t],bt);y?Mt(R.x,R.y+x[h-1].y,x[h-1].x+ot):Mt(R.x,R.y,f+ot)}}}Y(),$();function Y(){let Q=s.length/3;if(u){let rt=0,ot=F*rt;for(let bt=0;bt<Wt;bt++){let I=xt[bt];Et(I[2]+ot,I[1]+ot,I[0]+ot)}rt=h+m*2,ot=F*rt;for(let bt=0;bt<Wt;bt++){let I=xt[bt];Et(I[0]+ot,I[1]+ot,I[2]+ot)}}else{for(let rt=0;rt<Wt;rt++){let ot=xt[rt];Et(ot[2],ot[1],ot[0])}for(let rt=0;rt<Wt;rt++){let ot=xt[rt];Et(ot[0]+F*h,ot[1]+F*h,ot[2]+F*h)}}n.addGroup(Q,s.length/3-Q,0)}function $(){let Q=s.length/3,rt=0;nt(D,rt),rt+=D.length;for(let ot=0,bt=C.length;ot<bt;ot++){let I=C[ot];nt(I,rt),rt+=I.length}n.addGroup(Q,s.length/3-Q,1)}function nt(Q,rt){let ot=Q.length;for(;--ot>=0;){let bt=ot,I=ot-1;I<0&&(I=Q.length-1);for(let Ht=0,St=h+m*2;Ht<St;Ht++){let $t=F*Ht,yt=F*(Ht+1),R=rt+bt+$t,b=rt+I+$t,B=rt+I+yt,G=rt+bt+yt;Ft(R,b,B,G)}}}function Mt(Q,rt,ot){l.push(Q),l.push(rt),l.push(ot)}function Et(Q,rt,ot){Ut(Q),Ut(rt),Ut(ot);let bt=s.length/3,I=v.generateTopUV(n,s,bt-3,bt-2,bt-1);Nt(I[0]),Nt(I[1]),Nt(I[2])}function Ft(Q,rt,ot,bt){Ut(Q),Ut(rt),Ut(bt),Ut(rt),Ut(ot),Ut(bt);let I=s.length/3,Ht=v.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);Nt(Ht[0]),Nt(Ht[1]),Nt(Ht[3]),Nt(Ht[1]),Nt(Ht[2]),Nt(Ht[3])}function Ut(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Nt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lo[s.type]().fromJSON(s)),new i(n,t.options)}},rm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(u,1-p),new vt(_,1-g)]:[new vt(o,1-l),new vt(h,1-f),new vt(d,1-p),new vt(m,1-g)]}};function am(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class i extends Ie{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,u=new vt,d=new L,p=new L,_=new L,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let x=n+v*h*s,y=Math.sin(x),E=Math.cos(x);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*E,a.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let A=l[3*S+0]*y,M=l[3*S+1],w=l[3*S+0]*E;c.push(A,M,w)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let y=x+v*t.length,E=y,S=y+t.length,A=y+t.length+1,M=y+1;r.push(E,S,M),r.push(A,M,S)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Je=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let x=0;x<c;x++){let y=x*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;d.push(x,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pe=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],x=g/n,y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let S=E/e;f.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(S+y,1-x),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let x=h[g][v+1],y=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(x,y,S),(g!==n-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,x=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,x,y)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ii=class i extends Ie{constructor(t=new ra(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new vt,h=new L,f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),g()}function m(x){h=t.getPointAt(x/e,h);let y=a.normals[x],E=a.binormals[x];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,M=Math.sin(A),w=-Math.cos(A);l.x=w*y.x+M*E.x,l.y=w*y.y+M*E.y,l.z=w*y.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let E=(s+1)*(x-1)+(y-1),S=(s+1)*x+(y-1),A=(s+1)*x+y,M=(s+1)*(x-1)+y;p.push(E,S,M),p.push(S,A,M)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ua=class extends ci{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Tt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Pf={clone:bs,merge:gn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uo=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},he=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ur=class extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var No=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,o=2*e-n;break;case Fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,l=2*n-e;break;case Fc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,x=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+x*a[l+E]+y*a[f+E];return r}},zo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ko=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let _=(n-e)/(s-e),m=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*_;return r}let d=o*2,p=t-1;for(let _=0;_!==o;++_){let m=a[c+_],g=a[l+_],v=p*d+_*2,x=u[v],y=u[v+1],E=t*d+_*2,S=f[E],A=f[E+1],M=(n-e)/(s-e),w,P,C,N,k;for(let V=0;V<8;V++){w=M*M,P=w*M,C=1-M,N=C*C,k=N*C;let U=k*e+3*N*M*x+3*C*w*S+P*s-n;if(Math.abs(U)<1e-10)break;let F=3*N*(x-e)+6*C*M*(S-x)+3*w*(s-S);if(Math.abs(F)<1e-10)break;M=M-U/F,M=Math.max(0,Math.min(1,M))}r[_]=k*m+3*N*M*y+3*C*w*A+P*g}return r}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=So;var Ji=class extends Ln{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="color";var Go=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Wo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Ln{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var uo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ou(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ou(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ou(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new qo,fr=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,Yo=class extends fr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=uo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ys.get(a);f===void 0&&(f=[],Ys.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Qs("img");function l(){h(),e&&e(this);let f=Ys.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),uo.remove(`image:${t}`);let u=Ys.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),uo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var da=class extends fr{constructor(t){super(t)}load(t,e,n,s){let r=new mn,a=new Yo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},dr=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_s=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rc=new ee,Bu=new L,zu=new L,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===js||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new L,co=new Ge,ri=new L,pa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(lo,co,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new L,ku=new vt,Hu=new vt,Ze=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Hu),e.subVectors(Hu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hc=class extends Zo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pr=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Zo{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fi=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,$s=1,$o=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Zs,$s,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Zs,$s,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Zs,$s,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Zs,$s,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Zs,$s,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Zs,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jo=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var dh="\\[\\]\\.:\\/",hm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",um="[^"+dh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",ph),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),gm=new RegExp("^"+fm+dm+pm+mm+"$"),xm=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Gc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);function mh(i,t,e,n){let s=_m(n);switch(e){case rh:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Ll:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(i){switch(i){case Sn:case eh:return{byteLength:1,components:1};case gr:case nh:case pi:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case jn:case tl:case Fn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ym(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Rm,batching_vertex:Im,begin_vertex:Pm,beginnormal_vertex:Dm,bsdfs:Lm,iridescence_fragment:Fm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:km,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Gm,common:Wm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:$m,emissivemap_pars_fragment:Jm,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Qm,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:y0,lights_fragment_maps:M0,lights_fragment_end:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:I0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:F0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:$0,premultiplied_alpha_fragment:J0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:ag,skinning_pars_vertex:og,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:_g,worldpos_vertex:vg,background_vert:yg,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Eg,depth_vert:Tg,depth_frag:Ag,distance_vert:Cg,distance_frag:Rg,equirect_vert:Ig,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Fg,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:kg,meshnormal_frag:Hg,meshphong_vert:Vg,meshphong_frag:Gg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:$g,shadow_vert:Jg,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Qg},Rt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},gi={basic:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:gn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:gn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:gn([Rt.points,Rt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:gn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:gn([Rt.common,Rt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:gn([Rt.sprite,Rt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:gn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:gn([Rt.lights,Rt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};gi.physical={uniforms:gn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Hl={r:0,b:0,g:0},Ss=new Ne,tx=new ee;function ex(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){let y=v.backgroundBlurriness>0;x=t.get(x,y)}return x}function p(v){let x=!1,y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,x){let y=d(x);y&&(y.isCubeTexture||y.mapping===xa)?(c===void 0&&(c=new ve(new ke(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:bs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ss.copy(x.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(Ss)),c.material.toneMapped=xe.getTransfer(y.colorSpace)!==be,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ve(new Je(2,2),new on({name:"BackgroundMaterial",uniforms:bs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xe.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Hl,fh(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,x,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function nx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,N,k,V,D){let U=!1,F=f(C,V,k,N);r!==F&&(r=F,c(r.object)),U=d(C,V,k,D),U&&p(C,V,k,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(C,N,k,V),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,N,k,V){let D=V.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let F=C.isInstancedMesh===!0?C.id:0,z=U[F];z===void 0&&(z={},U[F]=z);let W=z[k.id];W===void 0&&(W={},z[k.id]=W);let K=W[D];return K===void 0&&(K=u(l()),W[D]=K),K}function u(C){let N=[],k=[],V=[];for(let D=0;D<e;D++)N[D]=0,k[D]=0,V[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:V,object:C,attributes:{},index:null}}function d(C,N,k,V){let D=r.attributes,U=N.attributes,F=0,z=k.getAttributes();for(let W in z)if(z[W].location>=0){let it=D[W],et=U[W];if(et===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),it===void 0||it.attribute!==et||et&&it.data!==et.data)return!0;F++}return r.attributesNum!==F||r.index!==V}function p(C,N,k,V){let D={},U=N.attributes,F=0,z=k.getAttributes();for(let W in z)if(z[W].location>=0){let it=U[W];it===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let et={};et.attribute=it,it&&it.data&&(et.data=it.data),D[W]=et,F++}r.attributes=D,r.attributesNum=F,r.index=V}function _(){let C=r.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let k=r.newAttributes,V=r.enabledAttributes,D=r.attributeDivisors;k[C]=1,V[C]===0&&(i.enableVertexAttribArray(C),V[C]=1),D[C]!==N&&(i.vertexAttribDivisor(C,N),D[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let k=0,V=N.length;k<V;k++)N[k]!==C[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function x(C,N,k,V,D,U,F){F===!0?i.vertexAttribIPointer(C,N,k,D,U):i.vertexAttribPointer(C,N,k,V,D,U)}function y(C,N,k,V){_();let D=V.attributes,U=k.getAttributes(),F=N.defaultAttributeValues;for(let z in U){let W=U[z];if(W.location>=0){let K=D[z];if(K===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let it=K.normalized,et=K.itemSize,xt=t.get(K);if(xt===void 0)continue;let Wt=xt.buffer,Ct=xt.type,Y=xt.bytesPerElement,$=Ct===i.INT||Ct===i.UNSIGNED_INT||K.gpuType===tl;if(K.isInterleavedBufferAttribute){let nt=K.data,Mt=nt.stride,Et=K.offset;if(nt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft,nt.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Ft=0;Ft<W.locationSize;Ft++)x(W.location+Ft,et/W.locationSize,Ct,it,Mt*Y,(Et+et/W.locationSize*Ft)*Y,$)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt,K.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let nt=0;nt<W.locationSize;nt++)x(W.location+nt,et/W.locationSize,Ct,it,et*Y,et/W.locationSize*nt*Y,$)}}else if(F!==void 0){let it=F[z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}v()}function E(){w();for(let C in n){let N=n[C];for(let k in N){let V=N[k];for(let D in V){let U=V[D];for(let F in U)h(U[F].object),delete U[F];delete V[D]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let k in N){let V=N[k];for(let D in V){let U=V[D];for(let F in U)h(U[F].object),delete U[F];delete V[D]}}delete n[C.id]}function A(C){for(let N in n){let k=n[N];for(let V in k){let D=k[V];if(D[C.id]===void 0)continue;let U=D[C.id];for(let F in U)h(U[F].object),delete U[F];delete D[C.id]}}}function M(C){for(let N in n){let k=n[N],V=C.isInstancedMesh===!0?C.id:0,D=k[V];if(D!==void 0){for(let U in D){let F=D[U];for(let z in F)h(F[z].object),delete F[z];delete D[U]}delete k[V],Object.keys(k).length===0&&delete n[N]}}}function w(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function ix(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*u[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let M=A===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!M)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:S}}function rx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ai,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,x,d);for(let E=0;E!==x;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,y=d;x!==_;++x,y+=4)a.copy(f[x]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var ns=4,Lf=[.125,.215,.35,.446,.526,.582],Es=20,ax=256,Sa=new pr,Ff=new Tt,gh=null,xh=0,_h=0,vh=!1,ox=new L,yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ox}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(gh,xh,_h),this._renderer.xr.enabled=vh,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:pi,format:Un,colorSpace:gs,depthBuffer:!1},s=Uf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=lx(r)),this._blurMaterial=hx(r,t,e),this._ggxMaterial=cx(r,t,e)}return s}_compileMaterial(t){let e=new ve(new Ie,t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s,r){let l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Ff),f.toneMapping=Kn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ve(new ke,new Pn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,g=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,g=!0):(m.color.copy(Ff),g=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let E=this._cubeSize;_r(s,y*E,x>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(_,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ji||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,_=this._sizeLods[n],m=3*_*(n>p-ns?n-p+ns:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,_r(r,m,g,3*_,2*_),s.setRenderTarget(r),s.render(o,Sa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,_r(t,m,g,3*_,2*_),s.setRenderTarget(t),s.render(o,Sa)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&te("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):Es;m>Es&&jt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let g=[],v=0;for(let A=0;A<Es;++A){let M=A/_,w=Math.exp(-M*M/2);g.push(w),A===0?v+=w:A<m&&(v+=2*w)}for(let A=0;A<g.length;A++)g[A]=g[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let y=this._sizeLods[s],E=3*y*(s>x-ns?s-x+ns:0),S=4*(this._cubeSize-y);_r(e,E,S,3*y,2*y),l.setRenderTarget(e),l.render(f,Sa)}};function lx(i){let t=[],e=[],n=[],s=i,r=i-ns+1+Lf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ns?l=Lf[a-i+ns-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,_=3,m=2,g=1,v=new Float32Array(_*p*d),x=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,M=S>2?0:-1,w=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];v.set(w,_*p*S),x.set(u,m*p*S);let P=[S,S,S,S,S,S];y.set(P,g*p*S)}let E=new Ie;E.setAttribute("position",new Ee(v,_)),E.setAttribute("uv",new Ee(x,m)),E.setAttribute("faceIndex",new Ee(y,g)),n.push(new ve(E,null)),s>ns&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Uf(i,t,e){let n=new In(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cx(i,t,e){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ax,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function hx(i,t,e){let n=new Float32Array(Es),s=new L(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Nf(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Of(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}var Gl=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:di});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=$e),new $o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ko||d===jo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Gl(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,p=d===Ko||d===jo,_=d===ji||d===ys;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new yr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new yr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ko?u.mapping=ji:d===jo&&(u.mapping=ys),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,_=0;if(p===void 0)return;if(d!==null){let v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){let E=v[x+0],S=v[x+1],A=v[x+2];u.push(E,S,S,A,A,E)}}else{let v=p.array;_=p.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let E=x+0,S=x+1,A=x+2;u.push(E,S,S,A,A,E)}}let m=new(p.count>=65535?Yr:qr)(u,1);m.version=_;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function px(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function f(u,d,p,_){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*_[v];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*f),A=new Gr(S,y,E,f);A.type=Fn,A.needsUpdate=!0;let M=x*4;for(let P=0;P<f;P++){let C=m[P],N=g[P],k=v[P],V=y*E*4*P;for(let D=0;D<C.count;D++){let U=D*M;d===!0&&(s.fromBufferAttribute(C,D),S[V+U+0]=s.x,S[V+U+1]=s.y,S[V+U+2]=s.z,S[V+U+3]=0),p===!0&&(s.fromBufferAttribute(N,D),S[V+U+4]=s.x,S[V+U+5]=s.y,S[V+U+6]=s.z,S[V+U+7]=0),_===!0&&(s.fromBufferAttribute(k,D),S[V+U+8]=s.x,S[V+U+9]=s.y,S[V+U+10]=s.z,S[V+U+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new vt(y,E)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[Zc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function vx(i,t,e,n,s){let r=new In(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new In(t,e,{type:pi,depthBuffer:!1,stencilBuffer:!1}),o=new Ie;o.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ae([0,2,0,0,2,0],2));let l=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ve(o,l),h=new pr(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,_=null,m=[],g=!1;this.setSize=function(v,x){r.setSize(v,x),a.setSize(v,x);for(let y=0;y<m.length;y++){let E=m[y];E.setSize&&E.setSize(v,x)}},this.setEffects=function(v){m=v,g=m.length>0&&m[0].isRenderPass===!0;let x=r.width,y=r.height;for(let E=0;E<m.length;E++){let S=m[E];S.setSize&&S.setSize(x,y)}},this.begin=function(v,x){if(d||v.toneMapping===Kn&&m.length===0)return!1;if(_=x,x!==null){let y=x.width,E=x.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return g===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=Kn,!0},this.hasRenderPass=function(){return g},this.end=function(v,x){v.toneMapping=p,d=!0;let y=r,E=a;for(let S=0;S<m.length;S++){let A=m[S];if(A.enabled!==!1&&(A.render(v,E,y,x),A.needsSwap!==!1)){let M=y;y=E,E=M}}if(f!==v.outputColorSpace||u!==v.toneMapping){f=v.outputColorSpace,u=v.toneMapping,l.defines={},xe.getTransfer(f)===be&&(l.defines.SRGB_TRANSFER="");let S=_x[u];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(_),v.render(c,h),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var nd=new mn,bh=new Zi(1,1),id=new Gr,sd=new To,rd=new jr,Bf=[],zf=[],kf=new Float32Array(16),Hf=new Float32Array(9),Vf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),Qe(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),Qe(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),Qe(e,n)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=e.isReversedDepthBuffer()?kl:zl,r=bh):r=nd,e.setTexture2D(t||r,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rd,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function zx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Dx;case 36295:return Lx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function kx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Wx(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xx(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qx(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function Zx(i,t){i.uniform2iv(this.addr,t)}function $x(i,t){i.uniform3iv(this.addr,t)}function Jx(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function jx(i,t){i.uniform2uiv(this.addr,t)}function Qx(i,t){i.uniform3uiv(this.addr,t)}function t_(i,t){i.uniform4uiv(this.addr,t)}function e_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bh:a=nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||rd,r[a])}function s_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function r_(i){switch(i){case 5126:return kx;case 35664:return Hx;case 35665:return Vx;case 35666:return Gx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r_(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function a_(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gf(e,c===void 0?new Sh(o,i,t):new wh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Eh(o),Gf(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);a_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o_=37297,l_=0;function c_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new le;function h_(i){xe._getMatrix(Xf,xe.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(t),o)}else return r}function u_(i,t){let e=h_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var f_={[Zc]:"Linear",[$c]:"Reinhard",[Jc]:"Cineon",[vs]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[Kc]:"Custom"};function d_(i,t){let e=f_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new L;function p_(){xe.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function g_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(__,y_)}var v_=new Map;function y_(i,t){let e=ue[t];if(e===void 0){let n=v_.get(t);if(n!==void 0)e=ue[n],jt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Th(e)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(M_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var S_={[Pi]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function w_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[ji]:"ENVMAP_TYPE_CUBE",[ys]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"};function T_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":E_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var A_={[ys]:"ENVMAP_MODE_REFRACTION"};function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=w_(e),c=T_(e),h=C_(e),f=I_(e),u=P_(e),d=m_(e),p=g_(r),_=s.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(m=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ue.tonemapping_pars_fragment:"",e.toneMapping!==Kn?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),p_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Th(a),a=Yf(a,e),a=Zf(a,e),o=Th(o),o=Yf(o,e),o=Zf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+m+a,y=v+g+o,E=Wf(s,s.VERTEX_SHADER,x),S=Wf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(S)||"",D=N.trim(),U=k.trim(),F=V.trim(),z=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,S);else{let K=qf(s,E,"vertex"),it=qf(s,S,"fragment");te("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+K+`
`+it)}else D!==""?jt("WebGLProgram: Program Info Log:",D):(U===""||F==="")&&(W=!1);W&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:g}})}s.deleteShader(E),s.deleteShader(S),M=new vr(s,_),w=x_(s,_)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,o_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var L_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function F_(i,t,e,n,s,r){let a=new Wr,o=new Ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,w,P,C,N){let k=C.fog,V=N.geometry,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=t.get(M.envMap||D,U),z=F&&F.mapping===xa?F.image.height:null,W=d[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&jt("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=K!==void 0?K.length:0,et=0;V.morphAttributes.position!==void 0&&(et=1),V.morphAttributes.normal!==void 0&&(et=2),V.morphAttributes.color!==void 0&&(et=3);let xt,Wt,Ct,Y;if(W){let _e=gi[W];xt=_e.vertexShader,Wt=_e.fragmentShader}else xt=M.vertexShader,Wt=M.fragmentShader,o.update(M),Ct=o.getVertexShaderID(M),Y=o.getFragmentShaderID(M);let $=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Mt=N.isInstancedMesh===!0,Et=N.isBatchedMesh===!0,Ft=!!M.map,Ut=!!M.matcap,Nt=!!F,Q=!!M.aoMap,rt=!!M.lightMap,ot=!!M.bumpMap,bt=!!M.normalMap,I=!!M.displacementMap,Ht=!!M.emissiveMap,St=!!M.metalnessMap,$t=!!M.roughnessMap,yt=M.anisotropy>0,R=M.clearcoat>0,b=M.dispersion>0,B=M.iridescence>0,G=M.sheen>0,at=M.transmission>0,j=yt&&!!M.anisotropyMap,At=R&&!!M.clearcoatMap,gt=R&&!!M.clearcoatNormalMap,Gt=R&&!!M.clearcoatRoughnessMap,Jt=B&&!!M.iridescenceMap,ut=B&&!!M.iridescenceThicknessMap,pt=G&&!!M.sheenColorMap,Ot=G&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,Dt=!!M.specularColorMap,se=!!M.specularIntensityMap,O=at&&!!M.transmissionMap,_t=at&&!!M.thicknessMap,mt=!!M.gradientMap,Lt=!!M.alphaMap,ft=M.alphaTest>0,tt=!!M.alphaHash,kt=!!M.extensions,ne=Kn;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ne=i.toneMapping);let we={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:Wt,defines:M.defines,customVertexShaderID:Ct,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Et,batchingColor:Et&&N._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&N.instanceColor!==null,instancingMorph:Mt&&N.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:gs,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:Ut,envMap:Nt,envMapMode:Nt&&F.mapping,envMapCubeUVHeight:z,aoMap:Q,lightMap:rt,bumpMap:ot,normalMap:bt,displacementMap:I,emissiveMap:Ht,normalMapObjectSpace:bt&&M.normalMapType===mf,normalMapTangentSpace:bt&&M.normalMapType===oh,metalnessMap:St,roughnessMap:$t,anisotropy:yt,anisotropyMap:j,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:gt,clearcoatRoughnessMap:Gt,dispersion:b,iridescence:B,iridescenceMap:Jt,iridescenceThicknessMap:ut,sheen:G,sheenColorMap:pt,sheenRoughnessMap:Ot,specularMap:Bt,specularColorMap:Dt,specularIntensityMap:se,transmission:at,transmissionMap:O,thicknessMap:_t,gradientMap:mt,opaque:M.transparent===!1&&M.blending===ps&&M.alphaToCoverage===!1,alphaMap:Lt,alphaTest:ft,alphaHash:tt,combine:M.combine,mapUv:Ft&&p(M.map.channel),aoMapUv:Q&&p(M.aoMap.channel),lightMapUv:rt&&p(M.lightMap.channel),bumpMapUv:ot&&p(M.bumpMap.channel),normalMapUv:bt&&p(M.normalMap.channel),displacementMapUv:I&&p(M.displacementMap.channel),emissiveMapUv:Ht&&p(M.emissiveMap.channel),metalnessMapUv:St&&p(M.metalnessMap.channel),roughnessMapUv:$t&&p(M.roughnessMap.channel),anisotropyMapUv:j&&p(M.anisotropyMap.channel),clearcoatMapUv:At&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(M.sheenRoughnessMap.channel),specularMapUv:Bt&&p(M.specularMap.channel),specularColorMapUv:Dt&&p(M.specularColorMap.channel),specularIntensityMapUv:se&&p(M.specularIntensityMap.channel),transmissionMapUv:O&&p(M.transmissionMap.channel),thicknessMapUv:_t&&p(M.thicknessMap.channel),alphaMapUv:Lt&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||yt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ft||Lt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===be,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===me,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)w.push(P),w.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function g(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let w=d[M.type],P;if(w){let C=gi[w];P=Pf.clone(C.uniforms)}else P=M.uniforms;return P}function y(M,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new D_(i,w,M,s),c.push(P),h.set(w,P)),P}function E(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:x,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:A}}function U_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||N_),n.length>1&&n.sort(d||Kf),s.length>1&&s.sort(d||Kf)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function O_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Tt};break;case"SpotLight":e={position:new L,direction:new L,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new B_,e=z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ee,a=new ee;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,x=0,y=0,E=0,S=0,A=0;c.sort(H_);for(let w=0,P=c.length;w<P;w++){let C=c[w],N=C.color,k=C.intensity,V=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ms?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*k,f+=N.g*k,u+=N.b*k;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],k);A++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,z=e.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=U,d++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(N).multiplyScalar(k),U.distance=V,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[_]=U;let F=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,F.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=F.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=D,y++}_++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(N).multiplyScalar(k),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let F=C.shadow,z=e.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=C.shadow.matrix,x++}n.point[p]=U,p++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(k),U.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[g]=U,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==_||M.rectAreaLength!==m||M.hemiLength!==g||M.numDirectionalShadows!==v||M.numPointShadows!==x||M.numSpotShadows!==y||M.numSpotMaps!==E||M.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,M.directionalLength=d,M.pointLength=p,M.spotLength=_,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=v,M.numPointShadows=x,M.numSpotShadows=y,M.numSpotMaps=E,M.numLightProbes=A,n.version=k_++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let x=c[g];if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Qf(i){let t=new V_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qf(i),t.set(s,[o])):r>=a.length?(o=new Qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Y_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],td=new ee,wa=new L,Mh=new L;function Z_(i,t,e){let n=new or,s=new vt,r=new vt,a=new Re,o=new No,l=new Oo,c={},h=e.maxTextureSize,f={[Yn]:Ke,[Ke]:Yn,[me]:me},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pi;let g=this.type;this.render=function(S,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Pi);let w=i.getRenderTarget(),P=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&A.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(D=>D.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,D=S.length;V<D;V++){let U=S[V],F=U.shadow;if(F===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||k===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===mr){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new In(s.x,s.y,{format:Ms,type:pi,minFilter:$e,magFilter:$e,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Zi(s.x,s.y,Fn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn}else U.isPointLight?(F.map=new Gl(s.x),F.map.depthTexture=new Co(s.x,jn)):(F.map=new In(s.x,s.y),F.map.depthTexture=new Zi(s.x,s.y,jn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=li,this.type===Pi?(F.map.depthTexture.compareFunction=W?kl:zl,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn);F.camera.updateProjectionMatrix()}let K=F.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<K;it++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,it),i.clear();else{it===0&&(i.setRenderTarget(F.map),i.clear());let et=F.getViewport(it);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),N.viewport(a)}if(U.isPointLight){let et=F.camera,xt=F.matrix,Wt=U.distance||et.far;Wt!==et.far&&(et.far=Wt,et.updateProjectionMatrix()),wa.setFromMatrixPosition(U.matrixWorld),et.position.copy(wa),Mh.copy(et.position),Mh.add(q_[it]),et.up.copy(Y_[it]),et.lookAt(Mh),et.updateMatrixWorld(),xt.makeTranslation(-wa.x,-wa.y,-wa.z),td.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),F._frustum.setFromProjectionMatrix(td,et.coordinateSystem,et.reversedDepth)}else F.updateMatrices(U);n=F.getFrustum(),y(A,M,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===mr&&v(F,M),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,P,C)};function v(S,A){let M=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new In(s.x,s.y,{format:Ms,type:pi})),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,M,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,M,d,_,null)}function x(S,A,M,w){let P=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)P=C;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=P.uuid,k=A.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let D=V[k];D===void 0&&(D=P.clone(),V[k]=D,A.addEventListener("dispose",E)),P=D}if(P.visible=A.visible,P.wireframe=A.wireframe,w===mr?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:f[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=M}return P}function y(S,A,M,w,P){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===mr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let k=t.update(S),V=S.material;if(Array.isArray(V)){let D=k.groups;for(let U=0,F=D.length;U<F;U++){let z=D[U],W=V[z.materialIndex];if(W&&W.visible){let K=x(S,W,w,P);S.onBeforeShadow(i,S,A,M,k,K,z),i.renderBufferDirect(M,null,k,K,S,z),S.onAfterShadow(i,S,A,M,k,K,z)}}}else if(V.visible){let D=x(S,V,w,P);S.onBeforeShadow(i,S,A,M,k,D,null),i.renderBufferDirect(M,null,k,D,S,null),S.onAfterShadow(i,S,A,M,k,D,null)}}let N=S.children;for(let k=0,V=N.length;k<V;k++)y(N[k],A,M,w,P)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let w=c[M],P=S.target.uuid;P in w&&(w[P].dispose(),delete w[P])}}}function $_(i,t){function e(){let O=!1,_t=new Re,mt=null,Lt=new Re(0,0,0,0);return{setMask:function(ft){mt!==ft&&!O&&(i.colorMask(ft,ft,ft,ft),mt=ft)},setLocked:function(ft){O=ft},setClear:function(ft,tt,kt,ne,we){we===!0&&(ft*=ne,tt*=ne,kt*=ne),_t.set(ft,tt,kt,ne),Lt.equals(_t)===!1&&(i.clearColor(ft,tt,kt,ne),Lt.copy(_t))},reset:function(){O=!1,mt=null,Lt.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,mt=null,Lt=null,ft=null;return{setReversed:function(tt){if(_t!==tt){let kt=t.get("EXT_clip_control");tt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),_t=tt;let ne=ft;ft=null,this.setClear(ne)}},getReversed:function(){return _t},setTest:function(tt){tt?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(tt){mt!==tt&&!O&&(i.depthMask(tt),mt=tt)},setFunc:function(tt){if(_t&&(tt=Ef[tt]),Lt!==tt){switch(tt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=tt}},setLocked:function(tt){O=tt},setClear:function(tt){ft!==tt&&(ft=tt,_t&&(tt=1-tt),i.clearDepth(tt))},reset:function(){O=!1,mt=null,Lt=null,ft=null,_t=!1}}}function s(){let O=!1,_t=null,mt=null,Lt=null,ft=null,tt=null,kt=null,ne=null,we=null;return{setTest:function(_e){O||(_e?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!O&&(i.stencilMask(_e),_t=_e)},setFunc:function(_e,Hn,En){(mt!==_e||Lt!==Hn||ft!==En)&&(i.stencilFunc(_e,Hn,En),mt=_e,Lt=Hn,ft=En)},setOp:function(_e,Hn,En){(tt!==_e||kt!==Hn||ne!==En)&&(i.stencilOp(_e,Hn,En),tt=_e,kt=Hn,ne=En)},setLocked:function(_e){O=_e},setClear:function(_e){we!==_e&&(i.clearStencil(_e),we=_e)},reset:function(){O=!1,_t=null,mt=null,Lt=null,ft=null,tt=null,kt=null,ne=null,we=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,_=!1,m=null,g=null,v=null,x=null,y=null,E=null,S=null,A=new Tt(0,0,0),M=0,w=!1,P=null,C=null,N=null,k=null,V=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=F>=2);let W=null,K={},it=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),xt=new Re().fromArray(it),Wt=new Re().fromArray(et);function Ct(O,_t,mt,Lt){let ft=new Uint8Array(4),tt=i.createTexture();i.bindTexture(O,tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<mt;kt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(_t+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return tt}let Y={};Y[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(ms),ot(!1),bt(Wc),$(i.CULL_FACE),Q(di);function $(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function nt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Mt(O,_t){return f[O]!==_t?(i.bindFramebuffer(O,_t),f[O]=_t,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Et(O,_t){let mt=d,Lt=!1;if(O){mt=u.get(_t),mt===void 0&&(mt=[],u.set(_t,mt));let ft=O.textures;if(mt.length!==ft.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,kt=ft.length;tt<kt;tt++)mt[tt]=i.COLOR_ATTACHMENT0+tt;mt.length=ft.length,Lt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(mt)}function Ft(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let Ut={[Xi]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};Ut[Zu]=i.MIN,Ut[$u]=i.MAX;let Nt={[Ju]:i.ZERO,[Ku]:i.ONE,[ju]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(O,_t,mt,Lt,ft,tt,kt,ne,we,_e){if(O===di){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),O!==Xu){if(O!==m||_e!==w){if((g!==Xi||y!==Xi)&&(i.blendEquation(i.FUNC_ADD),g=Xi,y=Xi),_e)switch(O){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",O);break}else switch(O){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",O);break}v=null,x=null,E=null,S=null,A.set(0,0,0),M=0,m=O,w=_e}return}ft=ft||_t,tt=tt||mt,kt=kt||Lt,(_t!==g||ft!==y)&&(i.blendEquationSeparate(Ut[_t],Ut[ft]),g=_t,y=ft),(mt!==v||Lt!==x||tt!==E||kt!==S)&&(i.blendFuncSeparate(Nt[mt],Nt[Lt],Nt[tt],Nt[kt]),v=mt,x=Lt,E=tt,S=kt),(ne.equals(A)===!1||we!==M)&&(i.blendColor(ne.r,ne.g,ne.b,we),A.copy(ne),M=we),m=O,w=!1}function rt(O,_t){O.side===me?nt(i.CULL_FACE):$(i.CULL_FACE);let mt=O.side===Ke;_t&&(mt=!mt),ot(mt),O.blending===ps&&O.transparent===!1?Q(di):Q(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Lt=O.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function bt(O){O!==Vu?($(i.CULL_FACE),O!==C&&(O===Wc?i.cullFace(i.BACK):O===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),C=O}function I(O){O!==N&&(U&&i.lineWidth(O),N=O)}function Ht(O,_t,mt){O?($(i.POLYGON_OFFSET_FILL),(k!==_t||V!==mt)&&(k=_t,V=mt,a.getReversed()&&(_t=-_t),i.polygonOffset(_t,mt))):nt(i.POLYGON_OFFSET_FILL)}function St(O){O?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function $t(O){O===void 0&&(O=i.TEXTURE0+D-1),W!==O&&(i.activeTexture(O),W=O)}function yt(O,_t,mt){mt===void 0&&(W===null?mt=i.TEXTURE0+D-1:mt=W);let Lt=K[mt];Lt===void 0&&(Lt={type:void 0,texture:void 0},K[mt]=Lt),(Lt.type!==O||Lt.texture!==_t)&&(W!==mt&&(i.activeTexture(mt),W=mt),i.bindTexture(O,_t||Y[O]),Lt.type=O,Lt.texture=_t)}function R(){let O=K[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function G(){try{i.texSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function at(){try{i.texSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function gt(){try{i.texStorage2D(...arguments)}catch(O){te("WebGLState:",O)}}function Gt(){try{i.texStorage3D(...arguments)}catch(O){te("WebGLState:",O)}}function Jt(){try{i.texImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function ut(){try{i.texImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function pt(O){xt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function Ot(O){Wt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Wt.copy(O))}function Bt(O,_t){let mt=c.get(_t);mt===void 0&&(mt=new WeakMap,c.set(_t,mt));let Lt=mt.get(O);Lt===void 0&&(Lt=i.getUniformBlockIndex(_t,O.name),mt.set(O,Lt))}function Dt(O,_t){let Lt=c.get(_t).get(O);l.get(_t)!==Lt&&(i.uniformBlockBinding(_t,Lt,O.__bindingPointIndex),l.set(_t,Lt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,K={},f={},u=new WeakMap,d=[],p=null,_=!1,m=null,g=null,v=null,x=null,y=null,E=null,S=null,A=new Tt(0,0,0),M=0,w=!1,P=null,C=null,N=null,k=null,V=null,xt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:nt,bindFramebuffer:Mt,drawBuffers:Et,useProgram:Ft,setBlending:Q,setMaterial:rt,setFlipSided:ot,setCullFace:bt,setLineWidth:I,setPolygonOffset:Ht,setScissorTest:St,activeTexture:$t,bindTexture:yt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Jt,texImage3D:ut,updateUBOMapping:Bt,uniformBlockBinding:Dt,texStorage2D:gt,texStorage3D:Gt,texSubImage2D:G,texSubImage3D:at,compressedTexSubImage2D:j,compressedTexSubImage3D:At,scissor:pt,viewport:Ot,reset:se}}function J_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Qs("canvas")}function _(R,b,B){let G=1,at=yt(R);if((at.width>B||at.height>B)&&(G=B/Math.max(at.width,at.height)),G<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let j=Math.floor(G*at.width),At=Math.floor(G*at.height);f===void 0&&(f=p(j,At));let gt=b?p(j,At):f;return gt.width=j,gt.height=At,gt.getContext("2d").drawImage(R,0,0,j,At),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+j+"x"+At+")."),gt}else return"data"in R&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,b,B,G,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),b===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let At=at?Hr:xe.getTransfer(G);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=At===be?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(R,b){let B;return R?b===null||b===jn||b===xr?B=i.DEPTH24_STENCIL8:b===Fn?B=i.DEPTH32F_STENCIL8:b===gr&&(B=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===xr?B=i.DEPTH_COMPONENT24:b===Fn?B=i.DEPTH_COMPONENT32F:b===gr&&(B=i.DEPTH_COMPONENT16),B}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==$e?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),M(b),b.isVideoTexture&&h.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),P(b)}function M(R){let b=n.get(R);if(b.__webglInit===void 0)return;let B=R.source,G=u.get(B);if(G){let at=G[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(R),Object.keys(G).length===0&&u.delete(B)}n.remove(R)}function w(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let B=R.source,G=u.get(B);delete G[b.__cacheKey],a.memory.textures--}function P(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let at=0;at<b.__webglFramebuffer[G].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[G][at]);else i.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)i.deleteFramebuffer(b.__webglFramebuffer[G]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=R.textures;for(let G=0,at=B.length;G<at;G++){let j=n.get(B[G]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[G])}n.remove(R)}let C=0;function N(){C=0}function k(){let R=C;return R>=s.maxTextures&&jt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function D(R,b){let B=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let G=R.image;if(G===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,b);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function U(R,b){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,b);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function F(R,b){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function z(R,b){let B=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&B.__version!==R.version){$(B,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let W={[qi]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},K={[sn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},it={[gf]:i.NEVER,[Mf]:i.ALWAYS,[xf]:i.LESS,[zl]:i.LEQUAL,[_f]:i.EQUAL,[kl]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function et(R,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===$e||b.magFilter===Qo||b.magFilter===_a||b.magFilter===Qi||b.minFilter===$e||b.minFilter===Qo||b.minFilter===_a||b.minFilter===Qi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,it[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==_a&&b.minFilter!==Qi||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xt(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let G=b.source,at=u.get(G);at===void 0&&(at={},u.set(G,at));let j=V(b);if(j!==R.__cacheKey){at[j]===void 0&&(at[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),at[j].usedTimes++;let At=at[R.__cacheKey];At!==void 0&&(at[R.__cacheKey].usedTimes--,At.usedTimes===0&&w(b)),R.__cacheKey=j,R.__webglTexture=at[j].texture}return B}function Wt(R,b,B){return Math.floor(Math.floor(R/B)/b)}function Ct(R,b,B,G){let j=R.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,G,b.data);else{j.sort((ut,pt)=>ut.start-pt.start);let At=0;for(let ut=1;ut<j.length;ut++){let pt=j[At],Ot=j[ut],Bt=pt.start+pt.count,Dt=Wt(Ot.start,b.width,4),se=Wt(pt.start,b.width,4);Ot.start<=Bt+1&&Dt===se&&Wt(Ot.start+Ot.count-1,b.width,4)===Dt?pt.count=Math.max(pt.count,Ot.start+Ot.count-pt.start):(++At,j[At]=Ot)}j.length=At+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Gt=i.getParameter(i.UNPACK_SKIP_PIXELS),Jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ut=0,pt=j.length;ut<pt;ut++){let Ot=j[ut],Bt=Math.floor(Ot.start/4),Dt=Math.ceil(Ot.count/4),se=Bt%b.width,O=Math.floor(Bt/b.width),_t=Dt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,se,O,_t,mt,B,G,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function Y(R,b,B){let G=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=i.TEXTURE_3D);let at=xt(R,b),j=b.source;e.bindTexture(G,R.__webglTexture,i.TEXTURE0+B);let At=n.get(j);if(j.version!==At.__version||at===!0){e.activeTexture(i.TEXTURE0+B);let gt=xe.getPrimaries(xe.workingColorSpace),Gt=b.colorSpace===Qn?null:xe.getPrimaries(b.colorSpace),Jt=b.colorSpace===Qn||gt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ut=_(b.image,!1,s.maxTextureSize);ut=$t(b,ut);let pt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Bt=x(b.internalFormat,pt,Ot,b.colorSpace,b.isVideoTexture);et(G,b);let Dt,se=b.mipmaps,O=b.isVideoTexture!==!0,_t=At.__version===void 0||at===!0,mt=j.dataReady,Lt=E(b,ut);if(b.isDepthTexture)Bt=y(b.format===ts,b.type),_t&&(O?e.texStorage2D(i.TEXTURE_2D,1,Bt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,pt,Ot,null));else if(b.isDataTexture)if(se.length>0){O&&_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Bt,se[0].width,se[0].height);for(let ft=0,tt=se.length;ft<tt;ft++)Dt=se[ft],O?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,pt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,ft,Bt,Dt.width,Dt.height,0,pt,Ot,Dt.data);b.generateMipmaps=!1}else O?(_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Bt,ut.width,ut.height),mt&&Ct(b,ut,pt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,pt,Ot,ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Bt,se[0].width,se[0].height,ut.depth);for(let ft=0,tt=se.length;ft<tt;ft++)if(Dt=se[ft],b.format!==Un)if(pt!==null)if(O){if(mt)if(b.layerUpdates.size>0){let kt=mh(Dt.width,Dt.height,b.format,b.type);for(let ne of b.layerUpdates){let we=Dt.data.subarray(ne*kt/Dt.data.BYTES_PER_ELEMENT,(ne+1)*kt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,ne,Dt.width,Dt.height,1,pt,we)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Dt.width,Dt.height,ut.depth,pt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Bt,Dt.width,Dt.height,ut.depth,0,Dt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Dt.width,Dt.height,ut.depth,pt,Ot,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Bt,Dt.width,Dt.height,ut.depth,0,pt,Ot,Dt.data)}else{O&&_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Bt,se[0].width,se[0].height);for(let ft=0,tt=se.length;ft<tt;ft++)Dt=se[ft],b.format!==Un?pt!==null?O?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,pt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Bt,Dt.width,Dt.height,0,Dt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,pt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,ft,Bt,Dt.width,Dt.height,0,pt,Ot,Dt.data)}else if(b.isDataArrayTexture)if(O){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Bt,ut.width,ut.height,ut.depth),mt)if(b.layerUpdates.size>0){let ft=mh(ut.width,ut.height,b.format,b.type);for(let tt of b.layerUpdates){let kt=ut.data.subarray(tt*ft/ut.data.BYTES_PER_ELEMENT,(tt+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ut.width,ut.height,1,pt,Ot,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,pt,Ot,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ut.width,ut.height,ut.depth,0,pt,Ot,ut.data);else if(b.isData3DTexture)O?(_t&&e.texStorage3D(i.TEXTURE_3D,Lt,Bt,ut.width,ut.height,ut.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,pt,Ot,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ut.width,ut.height,ut.depth,0,pt,Ot,ut.data);else if(b.isFramebufferTexture){if(_t)if(O)e.texStorage2D(i.TEXTURE_2D,Lt,Bt,ut.width,ut.height);else{let ft=ut.width,tt=ut.height;for(let kt=0;kt<Lt;kt++)e.texImage2D(i.TEXTURE_2D,kt,Bt,ft,tt,0,pt,Ot,null),ft>>=1,tt>>=1}}else if(se.length>0){if(O&&_t){let ft=yt(se[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Bt,ft.width,ft.height)}for(let ft=0,tt=se.length;ft<tt;ft++)Dt=se[ft],O?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,pt,Ot,Dt):e.texImage2D(i.TEXTURE_2D,ft,Bt,pt,Ot,Dt);b.generateMipmaps=!1}else if(O){if(_t){let ft=yt(ut);e.texStorage2D(i.TEXTURE_2D,Lt,Bt,ft.width,ft.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ot,ut)}else e.texImage2D(i.TEXTURE_2D,0,Bt,pt,Ot,ut);m(b)&&g(G),At.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,B){if(b.image.length!==6)return;let G=xt(R,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let j=n.get(at);if(at.version!==j.__version||G===!0){e.activeTexture(i.TEXTURE0+B);let At=xe.getPrimaries(xe.workingColorSpace),gt=b.colorSpace===Qn?null:xe.getPrimaries(b.colorSpace),Gt=b.colorSpace===Qn||At===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let tt=0;tt<6;tt++)!Jt&&!ut?pt[tt]=_(b.image[tt],!0,s.maxCubemapSize):pt[tt]=ut?b.image[tt].image:b.image[tt],pt[tt]=$t(b,pt[tt]);let Ot=pt[0],Bt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),se=x(b.internalFormat,Bt,Dt,b.colorSpace),O=b.isVideoTexture!==!0,_t=j.__version===void 0||G===!0,mt=at.dataReady,Lt=E(b,Ot);et(i.TEXTURE_CUBE_MAP,b);let ft;if(Jt){O&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,se,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){ft=pt[tt].mipmaps;for(let kt=0;kt<ft.length;kt++){let ne=ft[kt];b.format!==Un?Bt!==null?O?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt,0,0,ne.width,ne.height,Bt,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt,se,ne.width,ne.height,0,ne.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt,0,0,ne.width,ne.height,Bt,Dt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt,se,ne.width,ne.height,0,Bt,Dt,ne.data)}}}else{if(ft=b.mipmaps,O&&_t){ft.length>0&&Lt++;let tt=yt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,se,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ut){O?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,pt[tt].width,pt[tt].height,Bt,Dt,pt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,se,pt[tt].width,pt[tt].height,0,Bt,Dt,pt[tt].data);for(let kt=0;kt<ft.length;kt++){let we=ft[kt].image[tt].image;O?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt+1,0,0,we.width,we.height,Bt,Dt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt+1,se,we.width,we.height,0,Bt,Dt,we.data)}}else{O?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Bt,Dt,pt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,se,Bt,Dt,pt[tt]);for(let kt=0;kt<ft.length;kt++){let ne=ft[kt];O?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt+1,0,0,Bt,Dt,ne.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt+1,se,Bt,Dt,ne.image[tt])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),j.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,B,G,at,j){let At=r.convert(B.format,B.colorSpace),gt=r.convert(B.type),Gt=x(B.internalFormat,At,gt,B.colorSpace),Jt=n.get(b),ut=n.get(B);if(ut.__renderTarget=b,!Jt.__hasExternalTextures){let pt=Math.max(1,b.width>>j),Ot=Math.max(1,b.height>>j);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,j,Gt,pt,Ot,b.depth,0,At,gt,null):e.texImage2D(at,j,Gt,pt,Ot,0,At,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,at,ut.__webglTexture,0,I(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,at,ut.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let G=b.depthTexture,at=G&&G.isDepthTexture?G.type:null,j=y(b.stencilBuffer,at),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),j,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let G=b.textures;for(let at=0;at<G.length;at++){let j=G[at],At=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),Gt=x(j.internalFormat,At,gt,j.colorSpace);Ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(b),Gt,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(b),Gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,b,B){let G=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);if(at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G){if(at.__webglInit===void 0&&(at.__webglInit=!0,b.depthTexture.addEventListener("dispose",S)),at.__webglTexture===void 0){at.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),et(i.TEXTURE_CUBE_MAP,b.depthTexture);let Jt=r.convert(b.depthTexture.format),ut=r.convert(b.depthTexture.type),pt;b.depthTexture.format===li?pt=i.DEPTH_COMPONENT24:b.depthTexture.format===ts&&(pt=i.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,pt,b.width,b.height,0,Jt,ut,null)}}else D(b.depthTexture,0);let j=at.__webglTexture,At=I(b),gt=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Gt=b.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===li)Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,gt,j,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,gt,j,0);else if(b.depthTexture.format===ts)Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,gt,j,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,gt,j,0);else throw new Error("Unknown depthTexture format")}function Ft(R){let b=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",at)};G.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=G}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let G=0;G<6;G++)Et(b.__webglFramebuffer[G],R,G);else{let G=R.texture.mipmaps;G&&G.length>0?Et(b.__webglFramebuffer[0],R,0):Et(b.__webglFramebuffer,R,0)}else if(B){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=i.createRenderbuffer(),Mt(b.__webglDepthbuffer[G],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}else{let G=R.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Mt(b.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,b,B){let G=n.get(R);b!==void 0&&nt(G.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ft(R)}function Nt(R){let b=R.texture,B=n.get(R),G=n.get(b);R.addEventListener("dispose",A);let at=R.textures,j=R.isWebGLCubeRenderTarget===!0,At=at.length>1;if(At||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=b.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let Gt=0;Gt<b.mipmaps.length;Gt++)B.__webglFramebuffer[gt][Gt]=i.createFramebuffer()}else B.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)B.__webglFramebuffer[gt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(At)for(let gt=0,Gt=at.length;gt<Gt;gt++){let Jt=n.get(at[gt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ht(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let Gt=at[gt];B.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);let Jt=r.convert(Gt.format,Gt.colorSpace),ut=r.convert(Gt.type),pt=x(Gt.internalFormat,Jt,ut,Gt.colorSpace,R.isXRRenderTarget===!0),Ot=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),et(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)nt(B.__webglFramebuffer[gt][Gt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt);else nt(B.__webglFramebuffer[gt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let gt=0,Gt=at.length;gt<Gt;gt++){let Jt=at[gt],ut=n.get(Jt),pt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,ut.__webglTexture),et(pt,Jt),nt(B.__webglFramebuffer,R,Jt,i.COLOR_ATTACHMENT0+gt,pt,0),m(Jt)&&g(pt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,G.__webglTexture),et(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)nt(B.__webglFramebuffer[Gt],R,b,i.COLOR_ATTACHMENT0,gt,Gt);else nt(B.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,gt,0);m(b)&&g(gt),e.unbindTexture()}R.depthBuffer&&Ft(R)}function Q(R){let b=R.textures;for(let B=0,G=b.length;B<G;B++){let at=b[B];if(m(at)){let j=v(R),At=n.get(at).__webglTexture;e.bindTexture(j,At),g(j),e.unbindTexture()}}}let rt=[],ot=[];function bt(R){if(R.samples>0){if(Ht(R)===!1){let b=R.textures,B=R.width,G=R.height,at=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),gt=b.length>1;if(gt)for(let Jt=0;Jt<b.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Gt=R.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Jt]);let ut=n.get(b[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,B,G,0,0,B,G,at,i.NEAREST),l===!0&&(rt.length=0,ot.length=0,rt.push(i.COLOR_ATTACHMENT0+Jt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(j),ot.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Jt=0;Jt<b.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Jt]);let ut=n.get(b[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function Ht(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function $t(R,b){let B=R.colorSpace,G=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==gs&&B!==Qn&&(xe.getTransfer(B)===be?(G!==Un||at!==Sn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",B)),b}function yt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ht,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function K_(i,t){function e(n,s=Qn){let r,a=xe.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Un)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===ba)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Ll||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Nl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new Rh,g={},v=e.getContextAttributes(),x=null,y=null,E=[],S=[],A=new vt,M=null,w=new Ze;w.viewport=new Re;let P=new Ze;P.viewport=new Re;let C=[w,P],N=new Jo,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=E[Y];return $===void 0&&($=new ir,E[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=E[Y];return $===void 0&&($=new ir,E[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=E[Y];return $===void 0&&($=new ir,E[Y]=$),$.getHandSpace()};function D(Y){let $=S.indexOf(Y.inputSource);if($===-1)return;let nt=E[$];nt!==void 0&&(nt.update(Y.inputSource,Y.frame,c||a),nt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",F);for(let Y=0;Y<E.length;Y++){let $=S[Y];$!==null&&(S[Y]=null,E[Y].disconnect($))}k=null,V=null,m.reset();for(let Y in g)delete g[Y];t.setRenderTarget(x),d=null,u=null,f=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Mt=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?ts:li,Mt=v.stencil?xr:jn);let Ft={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new In(u.textureWidth,u.textureHeight,{format:Un,type:Sn,depthTexture:new Zi(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new In(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Y){for(let $=0;$<Y.removed.length;$++){let nt=Y.removed[$],Mt=S.indexOf(nt);Mt>=0&&(S[Mt]=null,E[Mt].disconnect(nt))}for(let $=0;$<Y.added.length;$++){let nt=Y.added[$],Mt=S.indexOf(nt);if(Mt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=S.length){S.push(nt),Mt=Ft;break}else if(S[Ft]===null){S[Ft]=nt,Mt=Ft;break}if(Mt===-1)break}let Et=E[Mt];Et&&Et.connect(nt)}}let z=new L,W=new L;function K(Y,$,nt){z.setFromMatrixPosition($.matrixWorld),W.setFromMatrixPosition(nt.matrixWorld);let Mt=z.distanceTo(W),Et=$.projectionMatrix.elements,Ft=nt.projectionMatrix.elements,Ut=Et[14]/(Et[10]-1),Nt=Et[14]/(Et[10]+1),Q=(Et[9]+1)/Et[5],rt=(Et[9]-1)/Et[5],ot=(Et[8]-1)/Et[0],bt=(Ft[8]+1)/Ft[0],I=Ut*ot,Ht=Ut*bt,St=Mt/(-ot+bt),$t=St*-ot;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX($t),Y.translateZ(St),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let yt=Ut+St,R=Nt+St,b=I-$t,B=Ht+(Mt-$t),G=Q*Nt/R*yt,at=rt*Nt/R*yt;Y.projectionMatrix.makePerspective(b,B,G,at,yt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function it(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,nt=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),N.near=P.near=w.near=$,N.far=P.far=w.far=nt,(k!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,w.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Mt=Y.parent,Et=N.cameras;it(N,Mt);for(let Ft=0;Ft<Et.length;Ft++)it(Et[Ft],Mt);Et.length===2?K(N,w,P):N.projectionMatrix.copy(w.projectionMatrix),et(Y,N,Mt)};function et(Y,$,nt){nt===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(nt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let xt=null;function Wt(Y,$){if(h=$.getViewerPose(c||a),p=$,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Mt=!1;nt.length!==N.cameras.length&&(N.cameras.length=0,Mt=!0);for(let Nt=0;Nt<nt.length;Nt++){let Q=nt[Nt],rt=null;if(d!==null)rt=d.getViewport(Q);else{let bt=f.getViewSubImage(u,Q);rt=bt.viewport,Nt===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let ot=C[Nt];ot===void 0&&(ot=new Ze,ot.layers.enable(Nt),ot.viewport=new Re,C[Nt]=ot),ot.matrix.fromArray(Q.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Q.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),Nt===0&&(N.matrix.copy(ot.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Mt===!0&&N.cameras.push(ot)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Nt=f.getDepthInformation(nt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<nt.length;Nt++){let Q=nt[Nt].camera;if(Q){let rt=g[Q];rt||(rt=new Qr,g[Q]=rt);let ot=f.getCameraImage(Q);rt.sourceTexture=ot}}}}for(let nt=0;nt<E.length;nt++){let Mt=S[nt],Et=E[nt];Mt!==null&&Et!==void 0&&Et.update(Mt,$,c||a)}xt&&xt(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let Ct=new ed;Ct.setAnimationLoop(Wt),this.setAnimationLoop=function(Y){xt=Y},this.dispose=function(){}}},ws=new Ne,tv=new ee;function ev(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,x,y){g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(ws)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function h(v){let x=f();v.__bindingPointIndex=x;let y=i.createBuffer(),E=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,A=y.length;S<A;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,P=M.length;w<P;w++){let C=M[w];if(d(C,S,w,E)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],V=0;for(let D=0;D<k.length;D++){let U=k[D],F=_(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+V,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,V),V+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,y,E){let S=v.value,A=x+"_"+y;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let M=E[A];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return E[A]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function p(v){let x=v.uniforms,y=0,E=16;for(let A=0,M=x.length;A<M;A++){let w=Array.isArray(x[A])?x[A]:[x[A]];for(let P=0,C=w.length;P<C;P++){let N=w[P],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,D=k.length;V<D;V++){let U=k[V],F=_(U),z=y%E,W=z%F.boundary,K=z+W;y+=W,K!==0&&E-K<F.storage&&(y+=E-K),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=F.storage}}}let S=y%E;return S>0&&(y+=E-S),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):jt("WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function sv(){return mi===null&&(mi=new ar(iv,16,16,Ms,pi),mi.name="DFG_LUT",mi.minFilter=$e,mi.magFilter=$e,mi.wrapS=oi,mi.wrapT=oi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Mr=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([al,rl,sl]),g=new Set([Sn,jn,gr,xr,el,nl]),v=new Uint32Array(4),x=new Int32Array(4),y=null,E=null,S=[],A=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1;this._outputColorSpace=Ve;let C=0,N=0,k=null,V=-1,D=null,U=new Re,F=new Re,z=null,W=new Tt(0),K=0,it=e.width,et=e.height,xt=1,Wt=null,Ct=null,Y=new Re(0,0,it,et),$=new Re(0,0,it,et),nt=!1,Mt=new or,Et=!1,Ft=!1,Ut=new ee,Nt=new L,Q=new Re,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function bt(){return k===null?xt:1}let I=n;function Ht(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",we,!1),I===null){let H="webgl2";if(I=Ht(H,T),I===null)throw Ht(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw te("WebGLRenderer: "+T.message),T}let St,$t,yt,R,b,B,G,at,j,At,gt,Gt,Jt,ut,pt,Ot,Bt,Dt,se,O,_t,mt,Lt;function ft(){St=new fx(I),St.init(),_t=new K_(I,St),$t=new sx(I,St,t,_t),yt=new $_(I,St),$t.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),R=new mx(I),b=new U_,B=new J_(I,St,yt,b,$t,_t,R),G=new ux(w),at=new ym(I),mt=new nx(I,at),j=new dx(I,at,R,mt),At=new xx(I,j,at,mt,R),Dt=new gx(I,$t,B),pt=new rx(b),gt=new F_(w,G,St,$t,mt,pt),Gt=new ev(w,b),Jt=new O_,ut=new G_(St),Bt=new ex(w,G,yt,At,p,l),Ot=new Z_(w,At,$t),Lt=new nv(I,R,$t,yt),se=new ix(I,St,R),O=new px(I,St,R),R.programs=gt.programs,w.capabilities=$t,w.extensions=St,w.properties=b,w.renderLists=Jt,w.shadowMap=Ot,w.state=yt,w.info=R}ft(),_!==Sn&&(M=new vx(_,e.width,e.height,s,r));let tt=new Ih(w,I);this.xr=tt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T!==void 0&&(xt=T,this.setSize(it,et,!1))},this.getSize=function(T){return T.set(it,et)},this.setSize=function(T,H,Z=!0){if(tt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,et=H,e.width=Math.floor(T*xt),e.height=Math.floor(H*xt),Z===!0&&(e.style.width=T+"px",e.style.height=H+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(it*xt,et*xt).floor()},this.setDrawingBufferSize=function(T,H,Z){it=T,et=H,xt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(_===Sn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(Y)},this.setViewport=function(T,H,Z,q){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,H,Z,q),yt.viewport(U.copy(Y).multiplyScalar(xt).round())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,H,Z,q){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,H,Z,q),yt.scissor(F.copy($).multiplyScalar(xt).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){yt.setScissorTest(nt=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Z=!0){let q=0;if(T){let X=!1;if(k!==null){let It=k.texture.format;X=m.has(It)}if(X){let It=k.texture.type,zt=g.has(It),Pt=Bt.getClearColor(),Xt=Bt.getClearAlpha(),Yt=Pt.r,oe=Pt.g,fe=Pt.b;zt?(v[0]=Yt,v[1]=oe,v[2]=fe,v[3]=Xt,I.clearBufferuiv(I.COLOR,0,v)):(x[0]=Yt,x[1]=oe,x[2]=fe,x[3]=Xt,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}H&&(q|=I.DEPTH_BUFFER_BIT),Z&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",we,!1),Bt.dispose(),Jt.dispose(),ut.dispose(),b.dispose(),G.dispose(),At.dispose(),mt.dispose(),Lt.dispose(),gt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Ar),tt.removeEventListener("sessionend",J),lt.stop()};function kt(T){T.preventDefault(),ch("WebGLRenderer: Context Lost."),P=!0}function ne(){ch("WebGLRenderer: Context Restored."),P=!1;let T=R.autoReset,H=Ot.enabled,Z=Ot.autoUpdate,q=Ot.needsUpdate,X=Ot.type;ft(),R.autoReset=T,Ot.enabled=H,Ot.autoUpdate=Z,Ot.needsUpdate=q,Ot.type=X}function we(T){te("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let H=T.target;H.removeEventListener("dispose",_e),Hn(H)}function Hn(T){En(T),b.remove(T)}function En(T){let H=b.get(T).programs;H!==void 0&&(H.forEach(function(Z){gt.releaseProgram(Z)}),T.isShaderMaterial&&gt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Z,q,X,It){H===null&&(H=rt);let zt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=ge(T,H,Z,q,X);yt.setMaterial(q,zt);let Xt=Z.index,Yt=1;if(q.wireframe===!0){if(Xt=j.getWireframeAttribute(Z),Xt===void 0)return;Yt=2}let oe=Z.drawRange,fe=Z.attributes.position,Zt=oe.start*Yt,Ae=(oe.start+oe.count)*Yt;It!==null&&(Zt=Math.max(Zt,It.start*Yt),Ae=Math.min(Ae,(It.start+It.count)*Yt)),Xt!==null?(Zt=Math.max(Zt,0),Ae=Math.min(Ae,Xt.count)):fe!=null&&(Zt=Math.max(Zt,0),Ae=Math.min(Ae,fe.count));let He=Ae-Zt;if(He<0||He===1/0)return;mt.setup(X,q,Pt,Z,Xt);let ze,Ce=se;if(Xt!==null&&(ze=at.get(Xt),Ce=O,Ce.setIndex(ze)),X.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*bt()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(X.isLine){let fn=q.linewidth;fn===void 0&&(fn=1),yt.setLineWidth(fn*bt()),X.isLineSegments?Ce.setMode(I.LINES):X.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else X.isPoints?Ce.setMode(I.POINTS):X.isSprite&&Ce.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let fn=X._multiDrawStarts,qt=X._multiDrawCounts,An=X._multiDrawCount,ye=Xt?at.get(Xt).bytesPerElement:1,Vn=b.get(q).currentProgram.getUniforms();for(let si=0;si<An;si++)Vn.setValue(I,"_gl_DrawID",si),Ce.render(fn[si]/ye,qt[si])}else if(X.isInstancedMesh)Ce.renderInstances(Zt,He,X.count);else if(Z.isInstancedBufferGeometry){let fn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,qt=Math.min(Z.instanceCount,fn);Ce.renderInstances(Zt,He,qt)}else Ce.render(Zt,He)};function Fa(T,H,Z){T.transparent===!0&&T.side===me&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,Kt(T,H,Z),T.side=Yn,T.needsUpdate=!0,Kt(T,H,Z),T.side=me):Kt(T,H,Z)}this.compile=function(T,H,Z=null){Z===null&&(Z=T),E=ut.get(Z),E.init(H),A.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let It=X.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let Pt=It[zt];Fa(Pt,Z,X),q.add(Pt)}else Fa(It,Z,X),q.add(It)}),E=A.pop(),q},this.compileAsync=function(T,H,Z=null){let q=this.compile(T,H,Z);return new Promise(X=>{function It(){if(q.forEach(function(zt){b.get(zt).currentProgram.isReady()&&q.delete(zt)}),q.size===0){X(T);return}setTimeout(It,10)}St.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ua=null;function Na(T){Ua&&Ua(T)}function Ar(){lt.stop()}function J(){lt.start()}let lt=new ed;lt.setAnimationLoop(Na),typeof self!="undefined"&&lt.setContext(self),this.setAnimationLoop=function(T){Ua=T,tt.setAnimationLoop(T),T===null?lt.stop():lt.start()},tt.addEventListener("sessionstart",Ar),tt.addEventListener("sessionend",J),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let Z=tt.enabled===!0&&tt.isPresenting===!0,q=M!==null&&(k===null||Z)&&M.begin(w,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(H),H=tt.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,H,k),E=ut.get(T,A.length),E.init(H),A.push(E),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Mt.setFromProjectionMatrix(Ut,qn,H.reversedDepth),Ft=this.localClippingEnabled,Et=pt.init(this.clippingPlanes,Ft),y=Jt.get(T,S.length),y.init(),S.push(y),tt.enabled===!0&&tt.isPresenting===!0){let zt=w.xr.getDepthSensingMesh();zt!==null&&st(zt,H,-1/0,w.sortObjects)}st(T,H,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(Wt,Ct),ot=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ot&&Bt.addToRenderList(y,T),this.info.render.frame++,Et===!0&&pt.beginShadows();let X=E.state.shadowsArray;if(Ot.render(X,T,H),Et===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&M.hasRenderPass())===!1){let zt=y.opaque,Pt=y.transmissive;if(E.setupLights(),H.isArrayCamera){let Xt=H.cameras;if(Pt.length>0)for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let fe=Xt[Yt];wt(zt,Pt,T,fe)}ot&&Bt.render(T);for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let fe=Xt[Yt];ct(y,T,fe,fe.viewport)}}else Pt.length>0&&wt(zt,Pt,T,H),ot&&Bt.render(T),ct(y,T,H)}k!==null&&N===0&&(B.updateMultisampleRenderTarget(k),B.updateRenderTargetMipmap(k)),q&&M.end(w),T.isScene===!0&&T.onAfterRender(w,T,H),mt.resetDefaultState(),V=-1,D=null,A.pop(),A.length>0?(E=A[A.length-1],Et===!0&&pt.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function st(T,H,Z,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Mt.intersectsSprite(T)){q&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let zt=At.update(T),Pt=T.material;Pt.visible&&y.push(T,zt,Pt,Z,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Mt.intersectsObject(T))){let zt=At.update(T),Pt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Q.copy(zt.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Pt)){let Xt=zt.groups;for(let Yt=0,oe=Xt.length;Yt<oe;Yt++){let fe=Xt[Yt],Zt=Pt[fe.materialIndex];Zt&&Zt.visible&&y.push(T,zt,Zt,Z,Q.z,fe)}}else Pt.visible&&y.push(T,zt,Pt,Z,Q.z,null)}}let It=T.children;for(let zt=0,Pt=It.length;zt<Pt;zt++)st(It[zt],H,Z,q)}function ct(T,H,Z,q){let{opaque:X,transmissive:It,transparent:zt}=T;E.setupLightsView(Z),Et===!0&&pt.setGlobalState(w.clippingPlanes,Z),q&&yt.viewport(U.copy(q)),X.length>0&&Vt(X,H,Z),It.length>0&&Vt(It,H,Z),zt.length>0&&Vt(zt,H,Z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function wt(T,H,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Zt=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:Zt?pi:Sn,minFilter:Qi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let It=E.state.transmissionRenderTarget[q.id],zt=q.viewport||U;It.setSize(zt.z*w.transmissionResolutionScale,zt.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),Xt=w.getActiveCubeFace(),Yt=w.getActiveMipmapLevel();w.setRenderTarget(It),w.getClearColor(W),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),ot&&Bt.render(Z);let oe=w.toneMapping;w.toneMapping=Kn;let fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Et===!0&&pt.setGlobalState(w.clippingPlanes,q),Vt(T,Z,q),B.updateMultisampleRenderTarget(It),B.updateRenderTargetMipmap(It),St.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ae=0,He=H.length;Ae<He;Ae++){let ze=H[Ae],{object:Ce,geometry:fn,material:qt,group:An}=ze;if(qt.side===me&&Ce.layers.test(q.layers)){let ye=qt.side;qt.side=Ke,qt.needsUpdate=!0,Qt(Ce,Z,q,fn,qt,An),qt.side=ye,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(B.updateMultisampleRenderTarget(It),B.updateRenderTargetMipmap(It))}w.setRenderTarget(Pt,Xt,Yt),w.setClearColor(W,K),fe!==void 0&&(q.viewport=fe),w.toneMapping=oe}function Vt(T,H,Z){let q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,It=T.length;X<It;X++){let zt=T[X],{object:Pt,geometry:Xt,group:Yt}=zt,oe=zt.material;oe.allowOverride===!0&&q!==null&&(oe=q),Pt.layers.test(Z.layers)&&Qt(Pt,H,Z,Xt,oe,Yt)}}function Qt(T,H,Z,q,X,It){T.onBeforeRender(w,H,Z,q,X,It),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,H,Z,q,T,It),X.transparent===!0&&X.side===me&&X.forceSinglePass===!1?(X.side=Ke,X.needsUpdate=!0,w.renderBufferDirect(Z,H,q,X,T,It),X.side=Yn,X.needsUpdate=!0,w.renderBufferDirect(Z,H,q,X,T,It),X.side=me):w.renderBufferDirect(Z,H,q,X,T,It),T.onAfterRender(w,H,Z,q,X,It)}function Kt(T,H,Z){H.isScene!==!0&&(H=rt);let q=b.get(T),X=E.state.lights,It=E.state.shadowsArray,zt=X.state.version,Pt=gt.getParameters(T,X.state,It,H,Z),Xt=gt.getProgramCacheKey(Pt),Yt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=G.get(T.envMap||q.environment,oe),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",_e),Yt=new Map,q.programs=Yt);let fe=Yt.get(Xt);if(fe!==void 0){if(q.currentProgram===fe&&q.lightsStateVersion===zt)return re(T,Pt),fe}else Pt.uniforms=gt.getUniforms(T),T.onBeforeCompile(Pt,w),fe=gt.acquireProgram(Pt,Xt),Yt.set(Xt,fe),q.uniforms=Pt.uniforms;let Zt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),re(T,Pt),q.needsLights=Tn(T),q.lightsStateVersion=zt,q.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=fe,q.uniformsList=null,fe}function de(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function re(T,H){let Z=b.get(T);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function ge(T,H,Z,q,X){H.isScene!==!0&&(H=rt),B.resetTextureUnits();let It=H.fog,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,Pt=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:gs,Xt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Yt=G.get(q.envMap||zt,Xt),oe=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,fe=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Zt=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,He=!!Z.morphAttributes.color,ze=Kn;q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=w.toneMapping);let Ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,fn=Ce!==void 0?Ce.length:0,qt=b.get(q),An=E.state.lights;if(Et===!0&&(Ft===!0||T!==D)){let en=T===D&&q.id===V;pt.setState(q,T,en)}let ye=!1;q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==An.state.version||qt.outputColorSpace!==Pt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Yt||q.fog===!0&&qt.fog!==It||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==pt.numPlanes||qt.numIntersection!==pt.numIntersection)||qt.vertexAlphas!==oe||qt.vertexTangents!==fe||qt.morphTargets!==Zt||qt.morphNormals!==Ae||qt.morphColors!==He||qt.toneMapping!==ze||qt.morphTargetsCount!==fn)&&(ye=!0):(ye=!0,qt.__version=q.version);let Vn=qt.currentProgram;ye===!0&&(Vn=Kt(q,H,X));let si=!1,os=!1,Fs=!1,Pe=Vn.getUniforms(),cn=qt.uniforms;if(yt.useProgram(Vn.program)&&(si=!0,os=!0,Fs=!0),q.id!==V&&(V=q.id,os=!0),si||D!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Pe.setValue(I,"projectionMatrix",T.projectionMatrix),Pe.setValue(I,"viewMatrix",T.matrixWorldInverse);let Oi=Pe.map.cameraPosition;Oi!==void 0&&Oi.setValue(I,Nt.setFromMatrixPosition(T.matrixWorld)),$t.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),D!==T&&(D=T,os=!0,Fs=!0)}if(qt.needsLights&&(An.state.directionalShadowMap.length>0&&Pe.setValue(I,"directionalShadowMap",An.state.directionalShadowMap,B),An.state.spotShadowMap.length>0&&Pe.setValue(I,"spotShadowMap",An.state.spotShadowMap,B),An.state.pointShadowMap.length>0&&Pe.setValue(I,"pointShadowMap",An.state.pointShadowMap,B)),X.isSkinnedMesh){Pe.setOptional(I,X,"bindMatrix"),Pe.setOptional(I,X,"bindMatrixInverse");let en=X.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Pe.setValue(I,"boneTexture",en.boneTexture,B))}X.isBatchedMesh&&(Pe.setOptional(I,X,"batchingTexture"),Pe.setValue(I,"batchingTexture",X._matricesTexture,B),Pe.setOptional(I,X,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",X._indirectTexture,B),Pe.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",X._colorsTexture,B));let Ni=Z.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Dt.update(X,Z,Vn),(os||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,Pe.setValue(I,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=sv()),os&&(Pe.setValue(I,"toneMappingExposure",w.toneMappingExposure),qt.needsLights&&Te(cn,Fs),It&&q.fog===!0&&Gt.refreshFogUniforms(cn,It),Gt.refreshMaterialUniforms(cn,q,xt,et,E.state.transmissionRenderTarget[T.id]),vr.upload(I,de(qt),cn,B)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(vr.upload(I,de(qt),cn,B),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pe.setValue(I,"center",X.center),Pe.setValue(I,"modelViewMatrix",X.modelViewMatrix),Pe.setValue(I,"normalMatrix",X.normalMatrix),Pe.setValue(I,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let en=q.uniformsGroups;for(let Oi=0,Us=en.length;Oi<Us;Oi++){let au=en[Oi];Lt.update(au,Vn),Lt.bind(au,Vn)}}return Vn}function Te(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Tn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,H,Z){let q=b.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=H,b.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Z=b.get(T);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let Bn=I.createFramebuffer();this.setRenderTarget=function(T,H=0,Z=0){k=T,C=H,N=Z;let q=null,X=!1,It=!1;if(T){let Pt=b.get(T);if(Pt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(I.FRAMEBUFFER,Pt.__webglFramebuffer),U.copy(T.viewport),F.copy(T.scissor),z=T.scissorTest,yt.viewport(U),yt.scissor(F),yt.setScissorTest(z),V=-1;return}else if(Pt.__webglFramebuffer===void 0)B.setupRenderTarget(T);else if(Pt.__hasExternalTextures)B.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let oe=T.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&b.has(oe)&&(T.width!==oe.image.width||T.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);let Yt=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?q=Yt[H][Z]:q=Yt[H],X=!0):T.samples>0&&B.useMultisampledRTT(T)===!1?q=b.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[Z]:q=Yt,U.copy(T.viewport),F.copy(T.scissor),z=T.scissorTest}else U.copy(Y).multiplyScalar(xt).floor(),F.copy($).multiplyScalar(xt).floor(),z=nt;if(Z!==0&&(q=Bn),yt.bindFramebuffer(I.FRAMEBUFFER,q)&&yt.drawBuffers(T,q),yt.viewport(U),yt.scissor(F),yt.setScissorTest(z),X){let Pt=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,Z)}else if(It){let Pt=H;for(let Xt=0;Xt<T.textures.length;Xt++){let Yt=b.get(T.textures[Xt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,Z,Pt)}}else if(T!==null&&Z!==0){let Pt=b.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,Z)}V=-1},this.readRenderTargetPixels=function(T,H,Z,q,X,It,zt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt){yt.bindFramebuffer(I.FRAMEBUFFER,Xt);try{let Yt=T.textures[Pt],oe=Yt.format,fe=Yt.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),!$t.textureFormatReadable(oe)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(fe)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&Z>=0&&Z<=T.height-X&&I.readPixels(H,Z,q,X,_t.convert(oe),_t.convert(fe),It)}finally{let Yt=k!==null?b.get(k).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Z,q,X,It,zt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt)if(H>=0&&H<=T.width-q&&Z>=0&&Z<=T.height-X){yt.bindFramebuffer(I.FRAMEBUFFER,Xt);let Yt=T.textures[Pt],oe=Yt.format,fe=Yt.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),!$t.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,It.byteLength,I.STREAM_READ),I.readPixels(H,Z,q,X,_t.convert(oe),_t.convert(fe),0);let Ae=k!==null?b.get(k).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Ae);let He=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await wf(I,He,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,It),I.deleteBuffer(Zt),I.deleteSync(He),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Z=0){let q=Math.pow(2,-Z),X=Math.floor(T.image.width*q),It=Math.floor(T.image.height*q),zt=H!==null?H.x:0,Pt=H!==null?H.y:0;B.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,zt,Pt,X,It),yt.unbindTexture()};let ii=I.createFramebuffer(),Cr=I.createFramebuffer();this.copyTextureToTexture=function(T,H,Z=null,q=null,X=0,It=0){let zt,Pt,Xt,Yt,oe,fe,Zt,Ae,He,ze=T.isCompressedTexture?T.mipmaps[It]:T.image;if(Z!==null)zt=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Xt=Z.isBox3?Z.max.z-Z.min.z:1,Yt=Z.min.x,oe=Z.min.y,fe=Z.isBox3?Z.min.z:0;else{let cn=Math.pow(2,-X);zt=Math.floor(ze.width*cn),Pt=Math.floor(ze.height*cn),T.isDataArrayTexture?Xt=ze.depth:T.isData3DTexture?Xt=Math.floor(ze.depth*cn):Xt=1,Yt=0,oe=0,fe=0}q!==null?(Zt=q.x,Ae=q.y,He=q.z):(Zt=0,Ae=0,He=0);let Ce=_t.convert(H.format),fn=_t.convert(H.type),qt;H.isData3DTexture?(B.setTexture3D(H,0),qt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(B.setTexture2DArray(H,0),qt=I.TEXTURE_2D_ARRAY):(B.setTexture2D(H,0),qt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let An=I.getParameter(I.UNPACK_ROW_LENGTH),ye=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vn=I.getParameter(I.UNPACK_SKIP_PIXELS),si=I.getParameter(I.UNPACK_SKIP_ROWS),os=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,fe);let Fs=T.isDataArrayTexture||T.isData3DTexture,Pe=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let cn=b.get(T),Ni=b.get(H),en=b.get(cn.__renderTarget),Oi=b.get(Ni.__renderTarget);yt.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Us=0;Us<Xt;Us++)Fs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(T).__webglTexture,X,fe+Us),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,b.get(H).__webglTexture,It,He+Us)),I.blitFramebuffer(Yt,oe,zt,Pt,Zt,Ae,zt,Pt,I.DEPTH_BUFFER_BIT,I.NEAREST);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||b.has(T)){let cn=b.get(T),Ni=b.get(H);yt.bindFramebuffer(I.READ_FRAMEBUFFER,ii),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Cr);for(let en=0;en<Xt;en++)Fs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,X,fe+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,X),Pe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ni.__webglTexture,It,He+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ni.__webglTexture,It),X!==0?I.blitFramebuffer(Yt,oe,zt,Pt,Zt,Ae,zt,Pt,I.COLOR_BUFFER_BIT,I.NEAREST):Pe?I.copyTexSubImage3D(qt,It,Zt,Ae,He+en,Yt,oe,zt,Pt):I.copyTexSubImage2D(qt,It,Zt,Ae,Yt,oe,zt,Pt);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pe?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(qt,It,Zt,Ae,He,zt,Pt,Xt,Ce,fn,ze.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(qt,It,Zt,Ae,He,zt,Pt,Xt,Ce,ze.data):I.texSubImage3D(qt,It,Zt,Ae,He,zt,Pt,Xt,Ce,fn,ze):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,It,Zt,Ae,zt,Pt,Ce,fn,ze.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,It,Zt,Ae,ze.width,ze.height,Ce,ze.data):I.texSubImage2D(I.TEXTURE_2D,It,Zt,Ae,zt,Pt,Ce,fn,ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,An),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vn),I.pixelStorei(I.UNPACK_SKIP_ROWS,si),I.pixelStorei(I.UNPACK_SKIP_IMAGES,os),It===0&&H.generateMipmaps&&I.generateMipmap(qt),yt.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&B.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?B.setTextureCube(T,0):T.isData3DTexture?B.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?B.setTexture2DArray(T,0):B.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){C=0,N=0,k=null,yt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Nn=Uint8Array,Sr=Uint16Array,rv=Int32Array,ad=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),od=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),av=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ld=function(i,t){for(var e=new Sr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new rv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},cd=ld(ad,2),hd=cd.b,ov=cd.r;hd[28]=258,ov[258]=28;var ud=ld(od,0),lv=ud.b,KM=ud.r,Lh=new Sr(32768);for(Me=0;Me<32768;++Me)Li=(Me&43690)>>1|(Me&21845)<<1,Li=(Li&52428)>>2|(Li&13107)<<2,Li=(Li&61680)>>4|(Li&3855)<<4,Lh[Me]=((Li&65280)>>8|(Li&255)<<8)>>1;var Li,Me,Ta=(function(i,t,e){for(var n=i.length,s=0,r=new Sr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Sr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Sr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Lh[f]>>l]=c}else for(o=new Sr(n),s=0;s<n;++s)i[s]&&(o[s]=Lh[a[i[s]-1]++]>>15-i[s]);return o}),Aa=new Nn(288);for(Me=0;Me<144;++Me)Aa[Me]=8;var Me;for(Me=144;Me<256;++Me)Aa[Me]=9;var Me;for(Me=256;Me<280;++Me)Aa[Me]=7;var Me;for(Me=280;Me<288;++Me)Aa[Me]=8;var Me,fd=new Nn(32);for(Me=0;Me<32;++Me)fd[Me]=5;var Me;var cv=Ta(Aa,9,1);var hv=Ta(fd,5,1),Ph=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ti=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Dh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},uv=function(i){return(i+7)/8|0},fv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Nn(i.subarray(t,e))};var dv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ei=function(i,t,e){var n=new Error(t||dv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ei),!e)throw n;return n},pv=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,p=t.d,_=t.m,m=t.n;if(!s||h&&!d)return o?new Nn(0):e.subarray(0,t.b||0);o&&(e=new Nn(s*3));var g=function(Ft){var Ut=e.length;if(Ft>Ut){var Nt=new Nn(Math.max(Ut*2,Ft));Nt.set(e),e=Nt}};do{if(!d){h=ti(i,f,1);var v=ti(i,f+1,3);if(f+=3,v)if(v==1)d=cv,p=hv,_=9,m=5;else if(v==2){var S=ti(i,f,31)+257,A=ti(i,f+10,15)+4,M=S+ti(i,f+5,31)+1;f+=14;for(var w=new Nn(M),P=new Nn(19),C=0;C<A;++C)P[av[C]]=ti(i,f+C*3,7);f+=A*3;for(var N=Ph(P),k=(1<<N)-1,V=Ta(P,N,1),C=0;C<M;){var D=V[ti(i,f,k)];f+=D&15;var x=D>>4;if(x<16)w[C++]=x;else{var U=0,F=0;for(x==16?(F=3+ti(i,f,3),f+=2,U=w[C-1]):x==17?(F=3+ti(i,f,7),f+=3):x==18&&(F=11+ti(i,f,127),f+=7);F--;)w[C++]=U}}var z=w.subarray(0,S),W=w.subarray(S);_=Ph(z),m=Ph(W),d=Ta(z,_,1),p=Ta(W,m,1)}else ei(1);else{var x=uv(f)+4,y=i[x-4]|i[x-3]<<8,E=x+y;if(E>s){l&&ei(0);break}c&&g(u+y),e.set(i.subarray(x,Math.min(E,x+e.length-u)),u),t.b=u+=y,t.p=f=E*8,t.f=h;continue}if(f>a){l&&ei(0);break}}c&&g(u+131072);for(var K=(1<<_)-1,it=(1<<m)-1,et=f;;et=f){var U=d[Dh(i,f)&K],xt=U>>4;if(f+=U&15,f>a){l&&ei(0);break}if(U||ei(2),xt<256)e[u++]=xt;else if(xt==256){et=f,d=null;break}else{var Wt=xt-254;if(xt>264){var C=xt-257,Ct=ad[C];Wt=ti(i,f,(1<<Ct)-1)+hd[C],f+=Ct}var Y=p[Dh(i,f)&it],$=Y>>4;Y||ei(3),f+=Y&15;var W=lv[$];if($>3){var Ct=od[$];W+=Dh(i,f)&(1<<Ct)-1,f+=Ct}if(f>a){l&&ei(0);break}c&&g(u+131072);var nt=u+Wt;if(u<W){var Mt=r-W,Et=Math.min(W,nt);for(Mt+u<0&&ei(3);u<Et;++u)e[u]=n[Mt+u]}for(;u<nt;++u)e[u]=e[u-W]}}t.l=d,t.p=et,t.b=u,t.f=h,d&&(h=1,t.m=_,t.d=p,t.n=m)}while(!h&&(c||u<e.length));return u!=e.length&&o?fv(e,0,u):e.subarray(0,u)};var mv=new Nn(0);var gv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ei(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},xv=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function dd(i,t){var e=gv(i),n=i.length-e-8,s=xv(i);return(n<0||s>n*1032)&&ei(6,"invalid gzip data"),pv(i.subarray(e,-8),{i:2},t&&t.out||new Nn(s),t&&t.dictionary)}var _v=typeof TextDecoder!="undefined"&&new TextDecoder,vv=0;try{_v.decode(mv,{stream:!0}),vv=1}catch{}var yv={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array},Mn=(i,[t,e,n])=>new yv[n](i,t,e),Uh="./human/",Nh="",yd=(i,t)=>{Uh=i,Nh=t?"?v="+t:""};async function Md(i,t=3){for(let e=1;;e++)try{let n=await fetch(Uh+i+Nh);if(n.ok)return n;throw new Error(n.status+" "+i)}catch(n){if(e>=t)throw n;await new Promise(s=>setTimeout(s,400*e))}}var xi=i=>Md(i).then(t=>t.json());async function Fi(i){let t=new Uint8Array(await(await Md(i+".gz")).arrayBuffer()),e=t[0]===31&&t[1]===139?dd(t):t;return e.buffer.byteLength===e.byteLength?e.buffer:e.slice().buffer}function bd(i,t){for(let[e,n,,s]of Object.values(t)){if(s!=="planes"&&s!=="xyz")continue;let r=new Uint8Array(i,e,n*2),a=r.slice();if(s==="planes")for(let o=0;o<n;o++)r[o*2]=a[o],r[o*2+1]=a[n+o];else{let o=n/3;for(let l=0;l<3;l++)for(let c=0;c<o;c++){let h=l*o+c,f=(c*3+l)*2;r[f]=a[h],r[f+1]=a[n+h]}}}return i}function pd(i,t,e){let n=Mn(i,t[e+":g"]),s=new Uint32Array(n.length);for(let r=0,a=-1;r<n.length;r++)s[r]=a+=n[r];return{idx:s,d:Mn(i,t[e+":d"])}}var ht={ready:null,ok:!1};function _i(){return ht.ready||(ht.ready=(async()=>{let[i,t,e,n,s,r,a,o,l,c,h,f,u]=await Promise.all([xi("base.json"),Fi("base.bin"),xi("macros.json"),Fi("macros.bin"),xi("modifiers.json"),Fi("modifiers.bin"),xi("extra.json"),Fi("extra.bin"),xi("faces.json"),Fi("faces.bin"),xi("rig.json"),Fi("skin.bin"),xi("tex.json")]);[[t,i],[n,e],[r,s],[o,a],[c,l],[f,h]].forEach(([m,g])=>bd(m,g.layout));let d={},p=(m,g)=>Object.keys(g.layout).forEach(v=>{v.endsWith(":g")&&(d[v.slice(0,-2)]=pd(m,g.layout,v.slice(0,-2)))});p(n,e),p(r,s),p(o,a);let _={};return Object.keys(l.layout).forEach(m=>{m.endsWith(":g")&&(_[m.slice(0,-2)]=pd(c,l.layout,m.slice(0,-2)))}),Object.assign(ht,{N:i.vertexCount,quant:e.quant,T:d,FT:_,rig:h,tex:u,rest:Mn(t,i.layout.positions),src:Mn(t,i.layout.source),uv:Mn(t,i.layout.uv),idx:Mn(t,i.layout.indices),joints:Mn(f,h.layout.joints),weights:Mn(f,h.layout.weights),bones:h.bones,bi:Object.fromEntries(h.bones.map((m,g)=>[m.name,g])),ok:!0}),ht})(),ht.ready.catch(()=>{ht.ready=null})),ht.ready}var kn=(i,t,e)=>Math.max(t,Math.min(e,i)),md=i=>((i||5.5)-5.5)/4.5,gd={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}},Sd=i=>i==="af"?"african":i==="ea"||i==="sea"||i==="pi"?"asian":"caucasian";function xd(i){return i<.5?[["min",1-i*2],["average",i*2]]:[["average",2-i*2],["max",i*2-1]]}function Oh(i){let t=i.g,e=t.p,n=t.sex==="f",s=[],r=n?"female":"male",a=t.bulk||0,o=gd[t.eth]||gd.eu;for(let x in o)s.push([`${x}-${r}-young`,o[x]]);let l=e.muscle||5,c=n?kn(.28+.055*l,.2,.84):kn(.1+.095*l,.12,1)-(e.build>8&&l<8?.18:0),h=n?0:kn((l-7)*.07,0,.21)+kn(a*.075,0,.5),f=kn(.5+md(e.build)*(n?.34:.5),.05,1);for(let[x,y]of xd(c))for(let[E,S]of xd(f))y*S>.005&&s.push([`universal-${r}-young-${x}muscle-${E}weight`,y*S]);let u=f>.8?(f-.8)*2.6:f<.3?-(.3-f)*2.2:0;u&&!a&&s.push([`universal-${r}-young-averagemuscle-${u>0?"max":"min"}weight`,Math.abs(u)],[`universal-${r}-young-averagemuscle-averageweight`,-Math.abs(u)]);let d=1-kn((f-.72)/.28,0,1);s.push([`macrodetails/proportions/${r}-young-${c>.75?"max":"average"}muscle-averageweight-idealproportions`,((n?.5:.55)*d+.06)*kn(c*1.5,.2,1)]),n||(s.push(["torso/torso-vshape-incr",.25*d*kn(c,.3,1)+a*.05],["torso/torso-muscle-pectoral-incr",.18*c+a*.1],["torso/torso-muscle-dorsi-incr",a*.16]),f<.62&&s.push(["stomach/stomach-tone-incr",kn(c-.45,0,.55)])),f>.85&&c<.85&&s.push(["stomach/stomach-pregnant-incr",(f-.85)*3.2],["neck/neck-double-incr",(f-.85)*3]),h>.01&&s.push([`universal-${r}-young-maxmuscle-averageweight`,h],[`universal-${r}-young-averagemuscle-averageweight`,-h]);let p=(x,y,E,S=1)=>{let A=md(e[x])*S,M=A<0?y:E;M&&Math.abs(A)>.02&&[].concat(M).forEach(w=>s.push([w,Math.abs(A)]))},_=x=>[x.replace("/","/l-"),x.replace("/","/r-")],m=.62;p("faceW","head/head-scale-horiz-decr","head/head-scale-horiz-incr",m),p("faceLen","head/head-scale-vert-decr","head/head-scale-vert-incr",m*.8),p("jaw",["chin/chin-width-decr","chin/chin-triangle"],["chin/chin-width-incr","head/head-square"],.55),p("eyeSize",_("eyes/eye-scale-decr"),_("eyes/eye-scale-incr"),m*.9),p("eyeSpace",_("eyes/eye-trans-in"),_("eyes/eye-trans-out"),m*.7),p("eyeTilt",_("eyes/eye-corner1-down"),_("eyes/eye-corner1-up"),m),p("eyeHeight",_("eyes/eye-trans-up"),_("eyes/eye-trans-down"),m*.5),p("noseSize","nose/nose-volume-decr","nose/nose-volume-incr",.8),p("noseSize","nose/nose-scale-depth-decr","nose/nose-scale-depth-incr",.4),p("noseWidth","nose/nose-scale-horiz-decr","nose/nose-scale-horiz-incr",.65),p("noseHeight","nose/nose-scale-vert-incr","nose/nose-scale-vert-decr",.5),p("mouthW","mouth/mouth-scale-horiz-decr","mouth/mouth-scale-horiz-incr",.7),p("lip",["mouth/mouth-upperlip-volume-decr","mouth/mouth-lowerlip-volume-decr"],["mouth/mouth-upperlip-volume-incr","mouth/mouth-lowerlip-volume-incr"],.6),p("mouthHeight","mouth/mouth-trans-up","mouth/mouth-trans-down",.5),p("smile","mouth/mouth-angles-down","mouth/mouth-angles-up",.6),p("earSize",_("ears/ear-scale-decr"),_("ears/ear-scale-incr"),.8),p("browTilt","eyebrows/eyebrows-angle-down","eyebrows/eyebrows-angle-up",.8),n||s.push(["eyebrows/eyebrows-angle-up",.25],["cheek/l-cheek-bones-incr",.35],["cheek/r-cheek-bones-incr",.35]);let g=t.age||30;g>42&&s.push(["head/head-age-incr",kn((g-42)/40,0,1)],["mouth/mouth-laugh-lines-in",kn((g-42)/40,0,.8)],..._("eyes/eye-bag-incr").map(x=>[x,kn((g-42)/45,0,.8)])),f<.35?s.push(["head/head-fat-decr",.5]):f>.8&&s.push(["head/head-fat-incr",(f-.8)*4]);let v={angry:[["browDownLeft",.9],["browDownRight",.9],["mouthPressLeft",.4],["mouthPressRight",.4]],stern:[["browDownLeft",.55],["browDownRight",.55]],snarl:[["browDownLeft",1],["browDownRight",1],["ey_eh_uh_04",.55],["cheekSquintLeft",.7],["cheekSquintRight",.7]],smirk:[["mouthSmileLeft",.6],["browDownRight",.3]],grin:[["mouthSmileLeft",.7],["mouthSmileRight",.7],["cheekSquintLeft",.5],["cheekSquintRight",.5]],sad:[["browInnerUp",.6],["mouthFrownLeft",.7],["mouthFrownRight",.7]],calm:[]}[t.expr]||[["browDownLeft",.4],["browDownRight",.4]];return{S:s,ex:v,mu:c,we:f,F:n}}function Bh(i){let t=i.p,e=(n,s,r)=>s*Math.pow(r/s,(n-1)/9);return{leg:e(t.legLen,.84,1.19),arm:t.armLen>=10?1.3:e(t.armLen,.86,1.16),head:e(t.headSize,.88,1.2),sh:e(t.shoulder,.88,1.16),neck:e(t.neck,.78,1.24)}}function zh(i,t){let e=new Float32Array(ht.rest);for(let[n,s]of i){let r=ht.T[n];if(!r||!s)continue;let a=s*ht.quant,o=r.d;for(let l=0;l<r.idx.length;l++){let c=r.idx[l]*3;e[c]+=o[l*3]*a,e[c+1]+=o[l*3+1]*a,e[c+2]+=o[l*3+2]*a}}for(let[n,s]of t){let r=ht.FT[n];if(!r)continue;let a=s*ht.quant;for(let o=0;o<r.idx.length;o++){let l=r.idx[o]*3;for(let c=0;c<3;c++)e[l+c]+=r.d[o*3+c]*a}}return e}var _d=(i,t)=>{let e=[0,0,0];return t.forEach(n=>{for(let s=0;s<3;s++)e[s]+=i[n*3+s]/t.length}),e},vd=(i,t)=>t.cube?_d(i,ht.rig.cubes[t.cube]):_d(i,t.mean);function kh(i,t){let e=ht.bones,n=e.length,s=e.map(f=>vd(i,f.head)),r=e.map(f=>vd(i,f.tail)),a=[],o=[];e.forEach((f,u)=>{let d=f.name,p=[0,1,2].map(E=>r[u][E]-s[u][E]),_=Math.hypot(...p)||1,m=1,g=1,v=1;/^(thigh|calf)/.test(d)?m=t.leg:/^(upperarm|lowerarm)/.test(d)?m=t.arm:d==="neck_01"?m=t.neck:/^(head|eye_)/.test(d)?g=t.head:/^clavicle/.test(d)?m=t.sh:d==="spine_03"?v=1+(t.sh-1)*.6:d==="spine_02"&&(v=1+(t.sh-1)*.3);let x=p.map(E=>E/_),y=[];for(let E=0;E<3;E++)for(let S=0;S<3;S++)y.push((E===S?g:0)+(m-1)*x[E]*x[S]);if(y[0]*=v,o.push(y),f.parent<0)a.push(s[u].slice());else{let E=o[f.parent],S=[0,1,2].map(A=>s[u][A]-s[f.parent][A]);a.push([0,1,2].map(A=>a[f.parent][A]+E[A*3]*S[0]+E[A*3+1]*S[1]+E[A*3+2]*S[2]))}});let l=ht.joints,c=ht.weights,h=new Float32Array(i.length);for(let f=0;f<ht.N;f++){let u=i[f*3],d=i[f*3+1],p=i[f*3+2],_=0,m=0,g=0,v=0;for(let x=0;x<4;x++){let y=c[f*4+x];if(!y)continue;let E=l[f*4+x],S=s[E],A=o[E],M=a[E],w=u-S[0],P=d-S[1],C=p-S[2];v+=y,_+=y*(M[0]+A[0]*w+A[1]*P+A[2]*C),m+=y*(M[1]+A[3]*w+A[4]*P+A[5]*C),g+=y*(M[2]+A[6]*w+A[7]*P+A[8]*C)}v<.5?(h[f*3]=u,h[f*3+1]=d,h[f*3+2]=p):(h[f*3]=_/v,h[f*3+1]=m/v,h[f*3+2]=g/v)}return{P:h,heads:a}}var Mv=new da,ql=new Map;function vi(i,t=!0){let e=i+t;if(ql.has(e))return ql.get(e);let n={t:null,p:null};return n.p=new Promise((s,r)=>{n.t=Mv.load(Uh+"tex/"+i+Nh,a=>s(a),void 0,()=>r(new Error("tex "+i)))}),n.t.colorSpace=t?Ve:Qn,n.t.flipY=!0,n.t.anisotropy=4,ql.set(e,n),n.p.catch(()=>ql.delete(e)),n}var Yl=new Map;function wd(i){if(!Yl.has(i)){let t=(async()=>{let[e,n]=await Promise.all([xi(`items/${i}.json`),Fi(`items/${i}.bin`)]),s=e.layout;return bd(n,s),{id:i,info:e,source:Mn(n,s.source),uv:Mn(n,s.uv),idx:Mn(n,s.indices),refs:Mn(n,s.refs),w:Mn(n,s.weights),off:Mn(n,s.offsets),hides:Mn(n,s.delete)}})();Yl.set(i,t),t.catch(()=>Yl.delete(i))}return Yl.get(i)}function Ca(i,t){let e=i.info.scale,n=(h,f)=>e[h]?Math.abs(t[e[h][0]*3+f]-t[e[h][1]*3+f])/e[h][2]:1,s=[n("x",0),n("y",1),n("z",2)],r=i.info.vertexCount,a=new Float32Array(r*3),o=i.refs,l=i.w,c=i.off;for(let h=0;h<r;h++)for(let f=0;f<3;f++)a[h*3+f]=l[h*3]*t[o[h*3]*3+f]+l[h*3+1]*t[o[h*3+1]*3+f]+l[h*3+2]*t[o[h*3+2]*3+f]+c[h*3+f]*s[f];return a}function Ed(i){if(i.skin)return i.skin;let t=i.info.vertexCount,e=new Uint16Array(t*4),n=new Float32Array(t*4);for(let s=0;s<t;s++){let r=new Map;for(let l=0;l<3;l++){let c=i.refs[s*3+l],h=Math.max(0,i.w[s*3+l]);for(let f=0;f<4;f++){let u=ht.weights[c*4+f]*h;u>0&&r.set(ht.joints[c*4+f],(r.get(ht.joints[c*4+f])||0)+u)}}let a=[...r].sort((l,c)=>c[1]-l[1]).slice(0,4),o=a.reduce((l,c)=>l+c[1],0)||1;a.forEach(([l,c],h)=>{e[s*4+h]=l,n[s*4+h]=c/o})}return i.skin={J:e,W:n}}function Ra(i,t,e,n,s,r,a){let o=n.length,l=new Float32Array(o*3),c=new Uint16Array(o*4),h=new Float32Array(o*4),f=a?new Float32Array(o*3):null;for(let m=0;m<o;m++){let g=n[m];for(let v=0;v<3;v++)l[m*3+v]=i[g*3+v],f&&(f[m*3+v]=a[g*3+v]);for(let v=0;v<4;v++)c[m*4+v]=t[g*4+v],h[m*4+v]=e[g*4+v]}let u=new Ie;u.setAttribute("position",new Ee(l,3)),u.setAttribute("uv",new Ee(s,2)),u.setAttribute("skinIndex",new Ee(c,4)),u.setAttribute("skinWeight",new Ee(h,4)),f&&u.setAttribute("aRest",new Ee(f,3));let d=i.length/3,p=new Float32Array(d*3);for(let m=0;m<r.length;m+=3){let g=n[r[m]]*3,v=n[r[m+1]]*3,x=n[r[m+2]]*3,y=i[v]-i[g],E=i[v+1]-i[g+1],S=i[v+2]-i[g+2],A=i[x]-i[g],M=i[x+1]-i[g+1],w=i[x+2]-i[g+2],P=E*w-S*M,C=S*A-y*w,N=y*M-E*A;for(let k of[g,v,x])p[k]+=P,p[k+1]+=C,p[k+2]+=N}let _=new Float32Array(o*3);for(let m=0;m<o;m++){let g=n[m]*3,v=Math.hypot(p[g],p[g+1],p[g+2])||1;_[m*3]=p[g]/v,_[m*3+1]=p[g+1]/v,_[m*3+2]=p[g+2]/v}return u.setAttribute("normal",new Ee(_,3)),u.setIndex(new Ee(r,1)),u}function bv(){if(ht.adj)return ht.adj;let i=Array.from({length:ht.N},()=>new Set),t=ht.src,e=ht.idx;for(let n=0;n<e.length;n+=3){let s=t[e[n]],r=t[e[n+1]],a=t[e[n+2]];i[s].add(r).add(a),i[r].add(s).add(a),i[a].add(s).add(r)}return ht.adj=i.map(n=>[...n])}function Hh(i,t,e){let n=bv(),s=new Float32Array(i),r=[];for(let o of new Set(ht.src))t(ht.rest[o*3],ht.rest[o*3+1],ht.rest[o*3+2])&&r.push(o);let a=new Float32Array(r.length*3);for(let o=0;o<e;o++)r.forEach((l,c)=>{let h=n[l];for(let f=0;f<3;f++){let u=0;for(let d of h)u+=s[d*3+f];a[c*3+f]=s[l*3+f]*.35+u/h.length*.65}}),r.forEach((l,c)=>{s[l*3]=a[c*3],s[l*3+1]=a[c*3+1],s[l*3+2]=a[c*3+2]});return s}var Fh=null;function Sv(){if(Fh)return Fh;let i=ht.rest,t=ht.src,e=ht.idx,n=new Float32Array(ht.N);for(let l=0;l<e.length;l+=3){let c=t[e[l]]*3,h=t[e[l+1]]*3,f=t[e[l+2]]*3,u=Math.abs((i[h]-i[c])*(i[f+1]-i[c+1])-(i[f]-i[c])*(i[h+1]-i[c+1]));n[c/3]+=u,n[h/3]+=u,n[f/3]+=u}let s=[...new Set(t)].filter(l=>i[l*3+2]>.12&&Math.abs(i[l*3])<2&&i[l*3+1]>1.7&&i[l*3+1]<5.3),r=(l,c,h)=>{let f=Math.max(0,Math.min(1,(h-l)/(c-l)));return f*f*(3-2*f)},a=.4,o=[];for(let l of s){let c=i[l*3],h=i[l*3+1],f=i[l*3+2],u=r(1.72,1.3,Math.abs(c))*r(2.1,2.75,h)*r(5.2,4.2,h)*r(.2,.55,f);if(u<.004)continue;let d=0,p=0,_=0,m=0,g=0,v=0,x=[];for(let M of s){let w=i[M*3]-c,P=i[M*3+1]-h,C=w*w+P*P;if(C>a*a*7)continue;let N=n[M]*Math.exp(-C/(2*a*a));N<1e-7||(x.push([M,N,w,P]),d+=N,p+=N*w,_+=N*P,m+=N*w*w,g+=N*w*P,v+=N*P*P)}let y=m*v-g*g,E=g*_-p*v,S=p*g-m*_,A=d*y+p*E+_*S;o.push([l,u,Int32Array.from(x,M=>M[0]),Float32Array.from(x,M=>M[1]*(y+E*M[2]+S*M[3])/A)])}return Fh=o}function Vh(i,t=1){let e=i;for(let n=0;n<t;n++){let s=new Float32Array(e);for(let[r,a,o,l]of Sv()){let c=0,h=0,f=0;for(let u=0;u<o.length;u++){let d=o[u]*3,p=l[u];c+=e[d]*p,h+=e[d+1]*p,f+=e[d+2]*p}s[r*3]+=(c-e[r*3])*a,s[r*3+1]+=(h-e[r*3+1])*a,s[r*3+2]+=(f-e[r*3+2])*a}e=s}return e}var Gh=(i,t)=>t?Vh(i,2):i;var ln=(i=0,t=0,e=0)=>new L(i,t,e),Zl=()=>new Ge,Ue={ready:null};function ss(){return Ue.ready||(Ue.ready=(async()=>{let[i,t]=await Promise.all([xi("moves.json"),Fi("moves.bin")]);Ue.bones=i.bones,Ue.par=i.parents,Ue.fps=i.fps,Ue.clips={};for(let e in i.clips){let n=i.clips[e];Ue.clips[e]=Object.assign({},n,{q:new Int16Array(t,n.q[0],n.q[1]),r:new Int16Array(t,n.r[0],n.r[1]),dur:(n.n-1)/i.fps})}for(let e in Ue.clips)Ev(Ue.clips[e],wv[e]||(Ue.clips[e].e?.75:1.3));return Tv(),Ue})())}var wv={guard:2.2,hurt:2.2,idle:3,limp:1.8,run:1};function Ev(i,t){let e=i.n,n=Math.ceil(t*2.5),s=[];for(let l=-n;l<=n;l++)s.push(Math.exp(-l*l/(2*t*t)));let r=l=>i.loop?(l%(e-1)+(e-1))%(e-1):i.pp?(l=(l%(2*e-2)+2*e-2)%(2*e-2),l>e-1?2*e-2-l:l):Math.max(0,Math.min(e-1,l)),a=new Float32Array(i.q.length),o=new Float32Array(i.r.length);for(let l=0;l<e;l++){for(let h=0;h<On;h++){let f=(l*On+h)*4,u=0,d=0,p=0,_=0;for(let g=-n;g<=n;g++){let v=(r(l+g)*On+h)*4,x=i.q[f]*i.q[v]+i.q[f+1]*i.q[v+1]+i.q[f+2]*i.q[v+2]+i.q[f+3]*i.q[v+3],y=x<0?-s[g+n]:s[g+n];u+=i.q[v]*y,d+=i.q[v+1]*y,p+=i.q[v+2]*y,_+=i.q[v+3]*y}let m=Math.hypot(u,d,p,_)||1;a[f]=u/m,a[f+1]=d/m,a[f+2]=p/m,a[f+3]=_/m}let c=0;for(let h=-n;h<=n;h++){let f=r(l+h)*4;c+=s[h+n];for(let u=0;u<4;u++)o[l*4+u]+=i.r[f+u]*s[h+n]}for(let h=0;h<4;h++)o[l*4+h]/=c}i.q=a,i.r=o}function Tv(){let i=Ue.clips.idle,t=wr(),e=i.n;for(let s=0;s<On;s++){let r=0,a=0,o=0,l=0;for(let c=0;c<e;c++){let h=(c*On+s)*4,f=i.q[s*4]*i.q[h]+i.q[s*4+1]*i.q[h+1]+i.q[s*4+2]*i.q[h+2]+i.q[s*4+3]*i.q[h+3],u=f<0?-1:1;r+=i.q[h]*u,a+=i.q[h+1]*u,o+=i.q[h+2]*u,l+=i.q[h+3]*u}t.q[s].set(r,a,o,l).normalize()}for(let s=0;s<4;s++){let r=0;for(let a=0;a<e;a++)r+=i.r[a*4+s];t.r[s]=r/e/4e3}t.r[0]=t.r[2]=0;let n=(s,r)=>{let a=t.q[Ue.bones.indexOf(s)];un.setFromEuler(Cd.set(r,0,0)),a.premultiply(un)};n("spine_01",-.03),n("spine_02",-.05),n("spine_03",-.05),n("neck_01",.05),n("head",.04),$l.idle={_o:t},delete Ue.clips.idle}var On=22,qe=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),un=Zl(),As=Zl(),Td=Zl(),Ad=ln(),Ts=ln(),Av=ln(),Cv=new ee,Cd=new Ne;function Rd(i,t,e){let n,s=i.n-1;n=t*Ue.fps,i.loop?n=(n%s+s)%s:i.pp?n=s*(1-Math.cos(Math.PI*n/s))/2:n=Math.max(0,Math.min(s,n));let r=Math.floor(n),a=n-r,o=Math.min(s,r+1);for(let l=0;l<On;l++){let c=(r*On+l)*4,h=(o*On+l)*4;un.set(i.q[c],i.q[c+1],i.q[c+2],i.q[c+3]).normalize(),As.set(i.q[h],i.q[h+1],i.q[h+2],i.q[h+3]).normalize(),e.q[l].slerpQuaternions(un,As,a)}for(let l=0;l<4;l++)e.r[l]=(i.r[r*4+l]*(1-a)+i.r[o*4+l]*a)/4e3;return e}var wr=()=>({q:Array.from({length:On},Zl),r:[0,1.1,0,0]}),$l={};function Rv(i){let t=wr();return Ue.bones.forEach((e,n)=>{let s=i[e];s?t.q[n].setFromEuler(new Ne(s[0]*Math.PI/180,(s[1]||0)*Math.PI/180,(s[2]||0)*Math.PI/180,"YXZ")):t.q[n].identity()}),t.r=i.root||[0,1.1,0,0],t}var is=class{constructor(t){this.f=t,this.cur=wr(),this.from=wr(),this.out=wr(),this.clip=null,this.t=0,this.speed=1,this.fade=0,this.ft=1,this.base=ln(),this.yaw=0,this.scale=1,this.spr={},["spine","neck","pelvis"].forEach(e=>this.spr[e]={p:ln(),v:ln()}),this.ik=[],this.look=null,this.lookW=0,this.rootK=1,this.off=ln(),this.offFrom=ln(),this.y=0,this.lie=0,this.tremble=0,this.roll=0,this.slump=0,this.idx=Ue.bones.map(e=>t.bone(e)),this.play("guard",{fade:0}),this.t=Math.random()*3}play(t,e={}){var r,a,o;let n=typeof t=="string"?Ue.clips[t]:null,s=n?null:typeof t=="string"?$l[t]:t;if(!(!n&&!s)){for(let l=0;l<On;l++)this.from.q[l].copy(this.out.q[l]);for(let l=0;l<4;l++)this.from.r[l]=this.out.r[l];return this.offFrom.copy(this.off),this.clip=n,this.name=typeof t=="string"?t:"pose",this.pose=s?s._o||(s._o=Rv(s)):null,this.t=e.t||0,this.speed=(r=e.speed)!=null?r:1,this.fade=(a=e.fade)!=null?a:.18,this.ft=0,this.rootK=(o=e.root)!=null?o:1,this.end=e.end,this.onEnd=e.onEnd||null,this.hold=e.hold,this.t0=e.t||0,this}}hit(t,e=1,n=0){let s=this.spr,r=e;t==="head"?(s.neck.v.x-=9*r,s.neck.v.y+=n*9*r,s.neck.v.z+=n*3*r,s.spine.v.x-=4*r,s.spine.v.y+=n*4*r):t==="gut"?(s.spine.v.x+=9*r,s.neck.v.x+=5*r,s.pelvis.v.x-=2.5*r):t==="leg"?(s.pelvis.v.z+=(n||1)*4*r,s.spine.v.z-=(n||1)*3*r,s.spine.v.x+=2*r):(s.spine.v.x-=5*r,s.spine.v.y+=n*7*r,s.neck.v.x-=5*r)}update(t){var _,m,g,v;let e=this.f,n=this.out;if(this.clip){this.t+=t*this.speed,Rd(this.clip,this.t,this.cur);let x=(_=this.end)!=null?_:this.clip.dur;if(!this.clip.loop&&!this.clip.pp&&this.t>=x){this.end!=null&&(this.t=x);let y=this.onEnd;y&&(this.onEnd=null,y())}}else{this.t+=t;for(let x=0;x<On;x++)this.cur.q[x].copy(this.pose.q[x]);for(let x=0;x<4;x++)this.cur.r[x]=this.pose.r[x]}this.ft+=t;let s=this.fade>0?qe(this.ft/this.fade):1;for(let x=0;x<On;x++)n.q[x].slerpQuaternions(this.from.q[x],this.cur.q[x],s);for(let x=0;x<4;x++)n.r[x]=this.from.r[x]+(this.cur.r[x]-this.from.r[x])*s;for(let x in this.spr){let y=this.spr[x],E=x==="neck"?170:130,S=x==="neck"?15:13,A=Math.max(1,Math.ceil(t/.008)),M=t/A;for(let P=0;P<A;P++)y.v.addScaledVector(y.p,-E*M).multiplyScalar(Math.exp(-S*M)),y.p.addScaledVector(y.v,M);let w=x==="neck"?.75:.6;y.p.clampLength(0,w)}for(let x=0;x<On;x++)this.idx[x].quaternion.copy(n.q[x]);let r=(x,y,E)=>{let S=e.bone(x);un.setFromEuler(new Ne(y.p.x*E,y.p.y*E,y.p.z*E)),S.quaternion.premultiply(un)};r("spine_01",this.spr.spine,.35),r("spine_02",this.spr.spine,.35),r("spine_03",this.spr.spine,.35),r("neck_01",this.spr.neck,.5),r("head",this.spr.neck,.6),r("pelvis",this.spr.pelvis,.5),this.slump&&(un.setFromEuler(new Ne(this.slump*.35,0,0)),e.bone("spine_02").quaternion.premultiply(un),e.bone("neck_01").quaternion.premultiply(un));{this.bp=(this.bp||0)+t*(this.breath||(this.name==="idle"?1.5:2.2));let x=Math.sin(this.bp+.35*Math.sin(this.bp)),y=x*(this.name==="idle"?.017:.012*(this.breathA||1)),E=(S,A,M)=>{un.setFromEuler(Cd.set(A,0,M||0)),e.bone(S).quaternion.premultiply(un)};E("spine_02",-y*.5),E("spine_03",-y),E("neck_01",y*1.1),E("clavicle_l",0,y*1.5),E("clavicle_r",0,-y*1.5),E("upperarm_l",y*.6,-y*1.3),E("upperarm_r",y*.6,y*1.3)}if(this.tremble){let x=this.tremble;un.setFromEuler(new Ne(Math.sin(performance.now()/23)*.03*x,Math.sin(performance.now()/31)*.03*x,0)),e.bone("spine_01").quaternion.premultiply(un)}let a=e.leg,o=e.bone("pelvis"),l=e.bones[0];this.off.set(n.r[0]*a*this.rootK,0,n.r[2]*a*this.rootK);let c=l.userData.rest;l.position.copy(c);let h=o.userData.rest;o.position.set(h.x,h.y,h.z),e.root.position.copy(this.base),e.root.rotation.set(0,this.yaw,0),e.root.scale.setScalar(this.scale),e.body.position.set(0,0,0),e.root.updateMatrixWorld(!0);let f=this.scale/e.H,u=1e9,d=1/f,p=this.base.y;for(let x of this.lowSet||Pv){let y=e.bone(x),E=(y.matrixWorld.elements[13]-p)*d,S=(g=(m=e.radius[x])!=null?m:Dv[x])!=null?g:.5;E-S<u&&(u=E-S)}if(l.position.y=c.y-u+(n.r[3]||0)*a+this.y,l.position.x=c.x+this.off.x,l.position.z=c.z+this.off.z,l.updateMatrixWorld(!0),this.look&&this.lookW>0){let x=e.bone("head");x.getWorldPosition(Ad),Ts.copy(this.look).sub(Ad),e.root.worldToLocal(Av.copy(this.look)),x.parent.getWorldQuaternion(un).invert(),Ts.applyQuaternion(un);let y=Math.atan2(Ts.x,Ts.z),E=-Math.atan2(Ts.y,Math.hypot(Ts.x,Ts.z));As.setFromEuler(new Ne(Math.max(-.5,Math.min(.55,E)),Math.max(-1,Math.min(1,y)),0,"YXZ")),x.quaternion.slerp(As,this.lookW*.8),x.updateMatrixWorld(!0)}if(this.pose&&Iv.has(this.name)&&this.ft>.02)for(let x of["l","r"]){if(e.stump.leg[x==="r"?0:1])continue;let y=e.bone("foot_"+x),E=y.getWorldPosition(ln()),S=this.base.y+((v=e.radius["foot_"+x])!=null?v:e.radius.foot_l)*f;E.y>S+.004*this.scale&&(E.y=S,this.solve({chain:["thigh_"+x,"calf_"+x,"foot_"+x],target:E,w:Math.min(1,this.ft/.12)}))}for(let x of this.ik)x.w>0&&this.solve(x)}solve(t){let e=this.f,[n,s,r]=t.chain.map(A=>e.bone(A)),a=n.getWorldPosition(ln()),o=s.getWorldPosition(ln()),l=r.getWorldPosition(ln()),c=a.distanceTo(o),h=o.distanceTo(l),f=l.clone().lerp(t.target,t.w),u=f.clone().sub(a),d=Math.max(Math.abs(c-h)*1.01,Math.min((c+h)*.998,u.length()));u.normalize();let p=o.clone().sub(a),_=p.clone().addScaledVector(u,-p.dot(u));_.lengthSq()<1e-8&&_.set(0,-1,0).addScaledVector(u,u.y),_.normalize();let m=(c*c+d*d-h*h)/(2*c*d),g=Math.sqrt(Math.max(0,1-m*m)),v=a.clone().addScaledVector(u,c*m).addScaledVector(_,c*g),x=a.clone().addScaledVector(u,d),y=(A,M,w)=>{un.setFromUnitVectors(M.normalize(),w.normalize()),A.getWorldQuaternion(As),As.premultiply(un),A.parent.getWorldQuaternion(Td).invert(),A.quaternion.copy(Td.multiply(As)),A.updateMatrixWorld(!0)};y(n,o.clone().sub(a),v.clone().sub(a));let E=s.getWorldPosition(ln()),S=r.getWorldPosition(ln());y(s,S.sub(E),x.clone().sub(E))}wpos(t,e=ln()){return this.f.bone(t).getWorldPosition(e)}},Iv=new Set(["grab","butt0","butt1","ram0","ram1","fold","reel","drag","groin","dive"]),Pv=["foot_l","foot_r","ball_l","ball_r","pelvis","spine_03","head","calf_l","calf_r","hand_l","hand_r","lowerarm_l","lowerarm_r"],Dv={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};function Wh(i,t,e){let n=Ue.clips[t],s=i.f,r=wr();Rd(n,n.c,r);let a=i.idx.map(f=>f.quaternion.clone());i.idx.forEach((f,u)=>f.quaternion.copy(r.q[u]));let o=s.bone(e||n.e),l=new ee,c=[];for(let f=o;f&&f!==s.body;f=f.parent)c.unshift(f);l.identity();for(let f of c){let u=f===s.bones[0]?ln(r.r[0]*s.leg,0,r.r[2]*s.leg):f.userData.rest;l.multiply(Cv.compose(u,f.quaternion,ln(1,1,1)))}i.idx.forEach((f,u)=>f.quaternion.copy(a[u]));let h=l.elements;return ln(h[12],h[13],h[14]).multiplyScalar(i.scale/s.H)}var Xh=new Map;function Lv(i,t=256){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new Ci(e);return n.wrapS=n.wrapT=qi,n.anisotropy=4,n}var Er=i=>()=>(i=i*16807%2147483647)/2147483647;function Jl(i,t,e,n,s,r,a=.25){let o=Er(r);for(let l=0;l<s;l++){let c=Math.floor(e+(n-e)*o());i.fillStyle=`rgba(${c},${c},${c},${a})`;let h=1+o()*3;i.fillRect(o()*t,o()*t,h,h)}}var Fv={mail(i,t,e){i.fillStyle=e?"#000":"#55585e",i.fillRect(0,0,t,t);let n=8,s=t/n;for(let r=-1;r<=n*2;r++)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2;i.lineWidth=s*.17;let c=i.createLinearGradient(o,l-s*.4,o,l+s*.4);e?(c.addColorStop(0,"#fff"),c.addColorStop(1,"#555")):(c.addColorStop(0,"#e4e6ea"),c.addColorStop(1,"#8b8e94")),i.strokeStyle=c,i.beginPath(),i.ellipse(o,l,s*.4,s*.34,0,0,7),i.stroke()}},scale(i,t,e){i.fillStyle=e?"#000":"#222",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=n*2;r>=-2;r--)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2,c=i.createLinearGradient(0,l,0,l+s);e?(c.addColorStop(0,"#222"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#999")):(c.addColorStop(0,"#777"),c.addColorStop(.75,"#fff"),c.addColorStop(1,"#aaa")),i.fillStyle=c,i.strokeStyle="#111",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-s*.49,l),i.lineTo(o-s*.49,l+s*.55),i.quadraticCurveTo(o-s*.4,l+s*.95,o,l+s),i.quadraticCurveTo(o+s*.4,l+s*.95,o+s*.49,l+s*.55),i.lineTo(o+s*.49,l),i.closePath(),i.fill(),i.stroke(),i.fillStyle=e?"#fff":"#ddd",i.beginPath(),i.arc(o,l+s*.62,s*.05,0,7),i.fill()}},leather(i,t,e){i.fillStyle=e?"#888":"#d8d8d8",i.fillRect(0,0,t,t),Jl(i,t,e?30:90,255,9e3,7,.16);let n=Er(5);i.lineCap="round";for(let s=0;s<70;s++){i.strokeStyle=e?"rgba(0,0,0,.35)":"rgba(40,25,15,.18)",i.lineWidth=.6+n()*1.6;let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}},quilt(i,t,e){i.fillStyle=e?"#000":"#c9c9c9",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=-1;r<=n;r++)for(let a=-1;a<=n;a++)for(let o of[0,.5]){let l=(a+.5+o)*s,c=(r+.5+o)*s,h=i.createRadialGradient(l,c,0,l,c,s*.5);h.addColorStop(0,"#fff"),h.addColorStop(1,e?"rgba(60,60,60,1)":"rgba(150,150,150,1)"),i.fillStyle=h,i.beginPath(),i.moveTo(l,c-s*.48),i.lineTo(l+s*.48,c),i.lineTo(l,c+s*.48),i.lineTo(l-s*.48,c),i.fill()}Jl(i,t,90,255,4e3,3,.12)},cloth(i,t,e){i.fillStyle=e?"#777":"#ddd",i.fillRect(0,0,t,t);for(let n=0;n<t;n+=4)i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(255,255,255,.25)",i.fillRect(n,0,2,t),i.fillStyle=e?"rgba(0,0,0,.45)":"rgba(0,0,0,.12)",i.fillRect(0,n,t,2);Jl(i,t,60,255,5e3,11,.14)},fur(i,t,e){i.fillStyle=e?"#444":"#8a8a8a",i.fillRect(0,0,t,t);let n=Er(9);for(let s=0;s<5200;s++){let r=Math.floor(60+195*n());i.strokeStyle=`rgba(${r},${r},${r},.55)`,i.lineWidth=.8+n();let a=n()*t,o=n()*t;for(let[l,c]of[[0,0],[-t,0],[0,-t]])i.beginPath(),i.moveTo(a+l,o+c),i.quadraticCurveTo(a+l+(n()-.5)*8,o+c+9,a+l+(n()-.5)*14,o+c+14+n()*12),i.stroke()}},strand(i,t,e){i.fillStyle=e?"#666":"#7d7d7d",i.fillRect(0,0,t,t);let n=Er(13);for(let s=0;s<900;s++){let r=Math.floor(40+215*n());i.strokeStyle=`rgba(${r},${r},${r},.4)`,i.lineWidth=.6+n()*1.4;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*10,t*.3,a+(n()-.5)*10,t*.7,a,t),i.stroke()}},metal(i,t,e){i.fillStyle=e?"#888":"#d5d5d5",i.fillRect(0,0,t,t),Jl(i,t,e?60:120,255,7e3,21,.1);let n=Er(77);for(let s=0;s<60;s++){i.strokeStyle=e?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)",i.lineWidth=.5+n();let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*60,a+(n()-.5)*60),i.stroke()}for(let s=0;s<14;s++){let r=n()*t,a=n()*t,o=8+n()*18,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,e?"rgba(0,0,0,.35)":"rgba(60,50,40,.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(r-o,a-o,o*2,o*2)}},wood(i,t,e){i.fillStyle=e?"#777":"#c8c8c8",i.fillRect(0,0,t,t);let n=Er(31);for(let s=0;s<120;s++){let r=n()<.5?"0,0,0":"255,255,255";i.strokeStyle=`rgba(${r},${.08+n()*.22})`,i.lineWidth=.5+n()*2.5;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*18,t*.3,a+(n()-.5)*18,t*.6,a,t),i.stroke()}}};function Cs(i,t){let e=i+(t?"b":"");if(!Xh.has(e)){let n=Lv((s,r)=>Fv[i](s,r,t));t||(n.colorSpace=Ve),Xh.set(e,n)}return Xh.get(e)}function Se(i,t,e={}){var s,r,a;let n=e.metal||0;return new he(Object.assign({map:Cs(i),bumpMap:Cs(i,!0),bumpScale:(s=e.bump)!=null?s:1.2,color:t,metalness:n,roughness:(r=e.rough)!=null?r:n?.38:.85,side:(a=e.side)!=null?a:Yn},{}))}var wn=(i,t,e)=>new L(i,t,e),dt=(i,t,e,n,s)=>{let r=new ve(i,t);return e&&r.position.set(...e),n&&r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=!0,r},Be=(i="#8b9096",t=.35)=>Se("metal",i,{metal:.92,rough:t,bump:.6}),Rs=(i="#7a5230")=>Se("wood",i,{rough:.75,bump:1}),rs=(i="#4a3020")=>Se("leather",i,{rough:.8}),Zh=(i,t=28)=>new hr(i.map(e=>new vt(e[0],e[1])),t);function qh(i,t,e){let n=new ui;i.forEach((o,l)=>{l===0?n.moveTo(o[0],o[1]):o.length===2?n.lineTo(o[0],o[1]):n.quadraticCurveTo(o[0],o[1],o[2],o[3])});let s=new Ri(n,{depth:1,steps:1,bevelEnabled:!1,curveSegments:14}),r=s.attributes.position,a=0;for(let o=0;o<r.count;o++)a=Math.max(a,r.getX(o));for(let o=0;o<r.count;o++){let l=r.getX(o),c=1-Math.pow(Math.max(0,l)/a,1.5)*.93;r.setZ(o,(r.getZ(o)-.5)*t*c)}return s.computeVertexNormals(),s}function Yh(i,t,e,n=!0,s=0){let r=new De,a=new hi([wn(0,-i*.3,0),wn(s*.4,0,0),wn(s,i*.35,0),wn(0,i*.7,0)]);if(r.add(dt(new Ii(a,18,t,10),e)),r.add(dt(new pe(t*1.25,10,8),e,[0,-i*.3,0])),n)for(let o=0;o<7;o++)r.add(dt(new an(t*1.08,t*.22,5,12),rs("#3a2517"),[s*.2,-i*.12+o*t*1.1,0],[Math.PI/2+.12,0,0]));return r}function Uv(i){let t=new De,e=new he({color:"#cbb98f",roughness:.7}),n=new he({color:"#120c08",roughness:1});return t.add(dt(new pe(i,14,12),e,[0,0,0],null,[.85,1,1.05])),t.add(dt(new ke(i*.9,i*.55,i*.8),e,[0,-i*.85,i*.25])),[-1,1].forEach(s=>t.add(dt(new pe(i*.26,8,8),n,[s*i*.36,-i*.1,i*.86]))),t.add(dt(new Jn(i*.13,i*.25,4),n,[0,-i*.42,i*.95])),t}function Id(i){let t=new De;if(i==="club"){let e=Rs("#7b5634");t.add(dt(Zh([[0,-1.5],[.2,-1.48],[.17,-1.2],[.2,0],[.3,2],[.5,4.4],[.55,5.4],[.42,5.95],[0,6.05]],16),e));let n=Be("#6d7177");for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=r/6*6.28+s*.5,o=.44+s*.025;t.add(dt(new Jn(.085,.26,6),n,[Math.cos(a)*(o+.09),3.7+s*.55,Math.sin(a)*(o+.09)],[0,-a,-Math.PI/2]))}[3.35,5.62].forEach(s=>t.add(dt(new an(s>5?.53:.43,.055,6,18),n,[0,s,0],[Math.PI/2,0,0])))}else if(i==="axe"){t.add(Yh(6.4,.15,Rs("#80593a")));let e=Be("#9aa0a6",.3);t.add(dt(qh([[-.32,.34],[.35,.3],[.8,.62,1.75,1.05],[1.98,.1,1.7,-.95],[.95,-.5,.35,-.3],[-.32,-.34]],.36),e,[0,4,0])),t.add(dt(new Le(.26,.26,.72,12),e,[0,4,0]))}else if(i==="vaxe"){t.add(Yh(7.4,.17,Rs("#5d3b22"),!0,.12));let e=Be("#59616a",.34);t.add(dt(qh([[-.3,.5],[.5,.42],[1.2,.55,2.3,1.55],[3.05,.2,2.35,-1.75],[1.9,-1,1.15,-.75],[.7,-.45,-.3,-.45]],.4),e,[0,4.7,0])),t.add(dt(qh([[-.2,.3],[-.2,-.3],[.85,-.05],[.85,.05]],.3),e,[0,4.7,0],[0,Math.PI,0])),t.add(dt(new Le(.3,.33,1.15,14),e,[0,4.65,0]));let n=new he({color:"#b9c4c9",metalness:.8,roughness:.3});for(let r=0;r<5;r++)[-1,1].forEach(a=>{t.add(dt(new ke(.03,.3,.02),n,[.85+r*.24,4.72-r*.1,a*(.15-r*.012)],[0,0,r%2?.5:-.35])),t.add(dt(new ke(.03,.16,.02),n,[.92+r*.24,4.78-r*.1,a*(.15-r*.012)],[0,0,.9]))});[3.7,5.35].forEach(r=>t.add(dt(new an(.22,.06,6,16),Be("#3d4247"),[.05,r,0],[Math.PI/2,0,0])));let s=Uv(.34);s.position.set(0,-2.55,0),t.add(s)}else if(i==="sword"){let e=Be("#c3c9cf",.2),n=new ui;n.moveTo(-.27,0),n.lineTo(-.2,6.2),n.lineTo(0,7),n.lineTo(.2,6.2),n.lineTo(.27,0);let s=new Ri(n,{depth:.03,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1});t.add(dt(s,e,[0,.75,-.015])),t.add(dt(new ke(.13,5.4,.17),Be("#8d949b",.4),[0,3.5,0]));let r=Be("#8a6a36",.35);t.add(dt(new ta(.14,1.5,4,8),r,[0,.68,0],[0,0,Math.PI/2])),t.add(dt(new Le(.13,.15,1.35,10),rs("#2c1b10"),[0,-.02,0]));for(let a=0;a<6;a++)t.add(dt(new an(.145,.025,4,10),r,[0,-.5+a*.2,0],[Math.PI/2,.15,0]));t.add(dt(new pe(.27,12,10),r,[0,-.85,0],null,[1,.8,.7]))}else{t.add(Yh(8,.17,Rs("#6d4a2b")));let e=Be("#666c73",.45);t.add(dt(new ke(2.3,1.15,1.15,1,1,1),e,[0,5.2,0])),[-1,1].forEach(n=>t.add(dt(new Le(.66,.74,.28,8),Be("#7d848b",.4),[n*1.2,5.2,0],[0,Math.PI/8,Math.PI/2]))),t.add(dt(new ke(.5,1.3,1.3),Be("#4a4f55"),[0,5.2,0]))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t}var Nv=(i,t,e={})=>{let n=new pe(1,32,18,0,6.2832,0,(e.cut||.5)*Math.PI);return dt(n,t,[i.c[0],i.c[1]+(e.dy||0),i.c[2]],null,[i.rx*(e.f||1.05),i.ry*(e.h||1.06),i.rz*(e.f||1.05)])};function Ov(i,t,e,n=1.06,s=.14){let r=new Le(1,1,s,32,1,!0);return t.side=me,dt(r,t,[i.c[0],i.c[1]+e,i.c[2]],null,[i.rx*n,1,i.rz*n])}function Bv(i,t,e,n,s=14,r=1.07){for(let a=0;a<s;a++){let o=a/s*6.283;t.add(dt(new pe(.045,6,5),e,[i.c[0]+Math.cos(o)*i.rx*r,i.c[1]+n,i.c[2]+Math.sin(o)*i.rz*r]))}}function zv(i,t,e=1){let n=new hi([wn(0,0,0),wn(t*.55*e,.1*e,0),wn(t*.98*e,.55*e,.05),wn(t*1.02*e,1.25*e,.12)]),s=new Ii(n,22,.24*e,12),r=s.attributes.position;for(let a=0;a<=22;a++){let o=n.getPoint(a/22),l=1-Math.pow(a/22,1.4)*.94;for(let c=0;c<=12;c++){let h=a*13+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),dt(s,i)}var $h=(i,t,e,n,s=0)=>{let r=t/(i.rx*n);return wn(i.c[0]+Math.sin(r)*(i.rx*n+s),i.c[1]+e,i.c[2]+Math.cos(r)*(i.rz*n+s))};function Pd(i,t,e,n){let s=[],r=[],a=d=>(s.push(d.x,d.y,d.z),s.length/3-1),o=[],l=[];for(let d=0;d<=i;d++)for(let p=0;p<=t;p++){let[_,m]=e(d/i,p/t);o.push(a(_)),l.push(a(_.clone().addScaledVector(m,-n)))}let c=(d,p,_,m)=>r.push(d,p,_,_,p,m),h=(d,p)=>d*(t+1)+p;for(let d=0;d<i;d++){for(let p=0;p<t;p++)c(o[h(d,p)],o[h(d+1,p)],o[h(d,p+1)],o[h(d+1,p+1)]),c(l[h(d,p)],l[h(d,p+1)],l[h(d+1,p)],l[h(d+1,p+1)]);for(let p of[0,t])c(o[h(d,p)],l[h(d,p)],o[h(d+1,p)],l[h(d+1,p)])}let f=new Ie;f.setAttribute("position",new ae(s,3)),f.setAttribute("uv",new ae(s.flatMap((d,p)=>p%3?[]:[s[p]*.8,s[p+1]*.8]),2)),f.setIndex(r);let u=f.toNonIndexed();return u.computeVertexNormals(),u}var Dd=(i,t,e)=>{let n=t/(i.rx*e);return wn(Math.sin(n),0,Math.cos(n))};function kv(i,t,e){let n=new De,s=e+.05;return[-1,1].forEach(r=>{n.add(dt(Pd(44,4,(a,o)=>{let l=a*6.2832,c=Math.cos(l),h=Math.sin(l),f=.27*c,u=.155*h*(1-.18*c),d=.43*c,p=h>0?.4*Math.pow(h,.55):.33*h,_=r*.405+(f+(d-f)*o)*r,m=-.36+u+(p-u)*o;return[$h(i,_,m,s,.05*Math.sin(o*Math.PI)),Dd(i,_,s)]},.06),t))}),n}function Hv(i,t,e){let n=e+.06;return dt(Pd(6,10,(s,r)=>{let a=.1+.05*Math.pow(r,1.6)+(r<.16?Math.pow((.16-r)/.16,2)*.16:0),o=(s*2-1)*a,l=.08-r*(1.06+.05*(1-Math.abs(s*2-1)));return[$h(i,o,l,n,.07*(1-Math.abs(s*2-1))+.1*Math.sin(Math.min(1,r*1.1)*1.7)),Dd(i,o,n)]},.07),t)}function Vv(i,t,e,n){let s=new De;return[-1,1].forEach(r=>{let a=[];for(let h=0;h<=10;h++){let f=h/10;a.push($h(i,r*(.05+f*.86),-.06+.12*Math.sin(f*2.5)-.1*f,e+.075,.02))}let o=new hi(a),l=new Ii(o,22,.075,8),c=l.attributes.position;for(let h=0;h<=22;h++){let f=o.getPoint(h/22),u=1-Math.pow(h/22,3)*.75;for(let d=0;d<=8;d++){let p=h*9+d;c.setXYZ(p,f.x+(c.getX(p)-f.x)*u,f.y+(c.getY(p)-f.y)*u,f.z+(c.getZ(p)-f.z)*u)}}l.computeVertexNormals(),s.add(dt(l,t))}),s}function Ld(i,t,e){let n=new De,s=!["bowl","hood","bear","cap","flower","grass"].includes(i),r=s?Be(t,i==="steel"?.2:.36):i==="bowl"?Rs(t):i==="bear"?Se("fur",t,{rough:1,bump:3}):rs(t),a=Be(s?new Tt(t).multiplyScalar(.62).getStyle():"#6b5a3a",.42);if(i==="flower"){for(let c=0;c<16;c++){let h=c/16*6.283,f=["#f28cb1","#ffd84d","#ffffff","#c69cf2","#ff9a5c"][c%5],u=e.c[0]+Math.cos(h)*e.rx*1.05,d=e.c[2]+Math.sin(h)*e.rz*1.05,p=e.c[1]+.18;for(let _=0;_<5;_++)n.add(dt(new pe(.11,6,5),new he({color:f,roughness:.8}),[u+Math.cos(_*1.256)*.12*Math.sin(h),p+Math.sin(_*1.256)*.12,d-Math.cos(_*1.256)*.12*Math.cos(h)]));n.add(dt(new pe(.08,6,5),new he({color:"#e0a020"}),[u*1.02,p,d*1.02]))}return n.add(dt(new an(1,.07,6,30),new he({color:"#4e7a2e"}),[e.c[0],e.c[1]+.18,e.c[2]],[Math.PI/2,0,0],[e.rx*1.03,e.rz*1.03,1])),n}if(r.side=me,i==="hood"||i==="bear"){let c=i==="bear"?1.14:1.07,h=new pe(1,36,24),f=h.attributes.position,u=[...h.index.array],d=[];for(let p=0;p<u.length;p+=3){let _=0,m=0,g=0;for(let v=0;v<3;v++)g+=f.getX(u[p+v])/3,_+=f.getY(u[p+v])/3,m+=f.getZ(u[p+v])/3;m>.12&&_<.3&&Math.abs(g)<.9||_<-.55||d.push(u[p],u[p+1],u[p+2])}if(h.setIndex(d),n.add(dt(h,r,e.c,null,[e.rx*c,e.ry*c*1.02,e.rz*c])),n.add(dt(new hr([[1,.1],[1.03,-.4],[1.14,-.95],[1.4,-1.3]].map(p=>new vt(...p)),30,.62,6.283-1.24),r,[e.c[0],e.c[1],e.c[2]-.12],null,[e.rx*c*.98,e.ry*.92,e.rz*c*.95])),i==="bear"){let p=Se("fur","#2e2118",{rough:1,bump:3});[-1,1].forEach(_=>{n.add(dt(new pe(.34,12,10),r,[e.c[0]+_*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]],null,[1,1,.55])),n.add(dt(new pe(.2,10,8),p,[e.c[0]+_*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]+.13],null,[1,1,.5]))}),n.add(dt(new pe(.55,16,12),r,[e.c[0],e.c[1]+e.ry*.72,e.c[2]+e.rz*.98],null,[.85,.55,.9])),n.add(dt(new pe(.17,10,8),new he({color:"#0d0a08",roughness:.35}),[e.c[0],e.c[1]+e.ry*.78,e.c[2]+e.rz*1.42],null,[1.2,.8,.8]));for(let _=-2;_<=2;_++)_&&n.add(dt(new Jn(.045,.22,6),new he({color:"#e6dcc0"}),[e.c[0]+_*.13,e.c[1]+e.ry*.44,e.c[2]+e.rz*1.17],[Math.PI,0,0]))}return n}let o=1.075;n.add(Nv(e,r,{f:o,h:1.1,cut:.5,dy:.02})),n.add(Ov(e,a,.06,o+.012,.2)),(s||i==="cap")&&Bv(e,n,Be("#c9b98a",.3),.06,16,o+.03);let l=(c,h,f,u,d=Math.PI)=>{let p=new an(1,.03,4,30,d),_=dt(p,u,[e.c[0],e.c[1]+.02,e.c[2]],[0,c,0]);return _.scale.set(e.rx*(o+.01),e.ry*1.11,e.rz*(o+.01)*1),_};if(["spangen","nasal","spect","horn","bowl","cap","steel"].includes(i)&&[0,Math.PI/2].forEach(c=>{let h=[];for(let u=0;u<=20;u++){let d=u/20*Math.PI;h.push(wn(e.c[0]+Math.cos(d)*e.rx*(o+.012)*Math.cos(c),e.c[1]+.02+Math.sin(d)*e.ry*1.115,e.c[2]+Math.cos(d)*e.rz*(o+.012)*Math.sin(c)))}let f=new Ii(new hi(h),30,.07,6);n.add(dt(f,a))}),["nasal","spect","horn","steel"].includes(i)){let c=Be(new Tt(t).multiplyScalar(i==="spect"?.78:.72).getStyle(),.42);c.side=me,n.add(Hv(e,c,o)),i==="spect"&&n.add(kv(e,c,o)),(i==="spect"||i==="steel")&&n.add(Vv(e,c,o,a))}if((i==="steel"||i==="dome"||i==="spangen")&&[-1,1].forEach(c=>{let h=new ui;h.moveTo(-.42,0),h.lineTo(.42,0),h.quadraticCurveTo(.45,-.8,.12,-1.25),h.lineTo(-.25,-1.1),h.quadraticCurveTo(-.45,-.6,-.42,0);let f=new Ri(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});n.add(dt(f,r,[e.c[0]+c*e.rx*1.06,e.c[1]-.02,e.c[2]+.25],[0,c*Math.PI/2,0],[c>0?-1:1,1,1]))}),i==="horn"){let c=new he({color:"#d8c9a2",roughness:.5});[-1,1].forEach(h=>{let f=zv(c,h,1.15);f.position.set(e.c[0]+h*e.rx*.95,e.c[1]+e.ry*.42,e.c[2]),n.add(f),n.add(dt(new Le(.3,.33,.2,14),a,[e.c[0]+h*e.rx*1.02,e.c[1]+e.ry*.42,e.c[2]],[0,0,Math.PI/2]))})}return i==="dome"&&n.add(dt(new Jn(.16,.5,12),a,[e.c[0],e.c[1]+e.ry*1.2,e.c[2]])),i==="steel"&&n.add(dt(new pe(.14,10,8),Be("#c9a14a",.25),[e.c[0],e.c[1]+e.ry*1.16,e.c[2]])),n}var Gv={1:["#0c0c0e",2.15,.12,.72,1.35,"cyl",.82],2:["#15151a",0,0,.95,1,"step"],3:["#101014",0,0,.95,.9,"wing"],4:["#b99b62",2.4,1.1,0,0,"cone"],5:["#c9ad72",1.75,.05,.85,.75,"dome"],6:["#14141a",0,0,.95,1.5,"cyl"],7:["#1a1a22",0,0,1.05,.7,"veil"],8:["#23262b",2,.55,.2,.5,"cone"],9:["#101014",0,0,.9,1.3,"fold"],10:["#c2a467",2.3,.95,0,0,"cone"],11:["#d8bf83",2.35,1.05,0,0,"cone"],12:["#c79a4a",2.7,-.25,.85,1.25,"cyl"],13:["#9c2424",0,0,.95,1.1,"taper"],14:["#e9e3d3",0,0,1.05,.5,"veil"],15:["#c8702a",0,0,1.2,.9,"turban"],16:["#5a4632",0,0,1.12,1,"fur"],17:["#23272f",0,0,1.45,.3,"beret"],18:["#6b4a2b",2.05,-.15,.92,1.05,"cyl"],19:["#3f5a38",1.5,0,.88,.95,"taper"],20:["#7a3b2a",0,0,1.08,1,"fur"],21:["#17171b",1.35,-.06,.98,.95,"dome"],22:["#c0407a",0,0,1.35,1.1,"turban"],23:["#2f5a3a",0,0,1,.6,"cyl"],24:["#8a7a4e",2,-.1,.95,.95,"dome"],25:["#22324a",1.2,.15,1.02,.55,"cyl"],26:["#1a1518",1.85,0,.95,.75,"cyl"],27:["#a33b3b",0,0,1.07,1,"knit"],28:["#f1efe8",0,0,1.1,.8,"veil"],29:["#141418",0,0,1,.75,"cyl"]};function Fd(i,t){let e=Gv[i];if(!e)return null;let[n,s,r,a,o,l,c]=e,h=new De,f=l==="fur"?Se("fur",n,{rough:1,bump:3}):Se("cloth",n,{rough:.9,side:me});f.side=me,c&&(f.transparent=!0,f.opacity=c);let u=Math.max(t.rx,t.rz),d=t.c[1]+t.ry*.32,p=m=>(h.add(m),m),_=(m,g=36)=>dt(Zh(m,g),f,[t.c[0],d,t.c[2]-.02]);if(l==="cone")return p(_([[s*u,-r*u*.55],[s*u*.55,r*u*.15],[.12,r*u*.62+.55],[0,r*u*.64+.58]])),h;if(s&&p(_([[u*1,0],[u*s*.8,-Math.abs(r)*.3*Math.sign(r)],[u*s,-r*u*.5],[u*s,-r*u*.5-.04],[u*1,-.05]])),l==="cyl")p(_([[u*1.06,-.12],[u*a*1.14,o*.5],[u*a*1.08,o*1.05],[0,o*1.12]]));else if(l==="taper")p(_([[u*1.07,-.12],[u*.82,o],[0,o*1.05]]));else if(l==="dome"||l==="knit"||l==="fur")p(_([[u*1.1,-.35],[u*1.12,.1],[u*1,o*.75],[u*.62,o*1.2],[0,o*1.38]]));else if(l==="turban"){for(let m=0;m<5;m++)p(dt(new an(u*(1.03-m*.09),.27,10,30),f,[t.c[0],d-.05+m*.23,t.c[2]],[Math.PI/2+(m%2?.1:-.1),m%2?.09:-.09,0]));p(_([[u*.8,.7],[u*.4,1.25],[0,1.35]]))}else if(l==="beret")p(_([[u*1.02,-.1],[u*1.45,.12],[u*1.3,.4],[0,.52]])).rotation.z=.16;else if(l==="veil"){p(_([[u*1.1,-.2],[u*1.12,.2],[u*.95,.85],[u*.5,1.2],[0,1.28]]));let m=p(dt(new Le(u*1.12,u*1.35,2.4,24,1,!0,Math.PI*.6,Math.PI*.8*1),f,[t.c[0],d-1.3,t.c[2]-.05]));m.rotation.y=0,i===14&&[0,.16].forEach(g=>p(dt(new an(u*1.12,.07,6,28),new he({color:"#141414"}),[t.c[0],d+.28+g,t.c[2]],[Math.PI/2,0,0])))}else(l==="step"||l==="wing"||l==="fold")&&(p(_([[u*1.06,-.12],[u*1.04,o*.55],[0,o*.6]])),p(dt(Zh([[u*.9,0],[u*.82,o*.75],[0,o*.8]],30),f,[t.c[0],d+o*.35,t.c[2]-u*.22],null,[.95,1,.7])),l==="wing"&&[-1,1].forEach(m=>p(dt(new pe(1,16,8),f,[t.c[0]+m*u*1.65,d+.25,t.c[2]-u*.6],null,[.8,.3,.05]))));return[1,5,12,18,19,21,24,26].includes(i)&&p(dt(new Le(u*a*1.15,u*a*1.17,.2,30,1,!0),Se("cloth",i===5?"#e9e2cf":i===12?"#a33020":"#241a12",{side:me}),[t.c[0],d+.16,t.c[2]-.02])),(i===1||i===4||i===5)&&[-1,1].forEach(m=>{let g=new hi([wn(m*t.rx*1.02,d,0),wn(m*t.rx*.98,t.c[1]-t.ry*.6,.25),wn(m*.35,t.c[1]-t.ry*1.12,.75)]);p(dt(new Ii(g,14,.035,5),new he({color:i===5?"#e9e2cf":"#111"})))}),i===5&&[-1,1].forEach(m=>p(dt(new pe(.3,12,10),new he({color:"#f3efe4",roughness:1}),[t.c[0]+m*u*.85,d+.35,t.c[2]+u*.4]))),i===6&&p(dt(new ke(u*1.9,.9,.1),f,[t.c[0],d+o*1.1,t.c[2]+u*.1])),i===27&&p(dt(new pe(.36,12,10),Se("fur","#efe8dc",{bump:3}),[t.c[0],d+1.55,t.c[2]])),(i===13||i===29)&&p(dt(new Le(.03,.09,.9,6),new he({color:"#141414"}),[t.c[0]+u*.5,d+o*.7,t.c[2]],[0,0,.25])),i===16&&[-1,1].forEach(m=>p(dt(new pe(1,14,10),f,[t.c[0]+m*t.rx*1.12,d-.65,t.c[2]],null,[.2,.75,.5]))),h}var Ui=(i,t,e)=>new L(i,t,e),Ud=["#F6DCCB","#EFC9AE","#E5B48F","#D79F76","#C48560","#A96B47","#8A5336","#5E3624","#46291C","#362117"],Wv=i=>{let t=2166136261;for(let e of String(i))t^=e.charCodeAt(0),t=Math.imul(t,16777619);return(t>>>0)/4294967296},Kh=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;function Xv(i,t,e){let n=new ur({map:t.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new Tt("#ff9a7a").multiplyScalar(.35),specularIntensity:.55});return e!=="low"&&(n.bumpMap=t.map,n.bumpScale=2.2),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;
${Kh}`).replace("#include <map_fragment>",`#include <map_fragment>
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
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`)},n.customProgramCacheKey=()=>"skin4",n}function Ia(i,t,e={}){var l,c;let n=vi(i),s=ht.tex[i]||[.1,.1,.1],r=.3*s[0]+.59*s[1]+.11*s[2],a=new he({map:n.t,alphaTest:(l=e.cut)!=null?l:.42,side:me,roughness:(c=e.rough)!=null?c:.5,metalness:0});e.blend&&(a.alphaTest=.06,a.transparent=!0,a.depthWrite=!1);let o=new Tt(t);return a.userData.p=n.p,a.onBeforeCompile=h=>{h.uniforms.uH={value:o},h.uniforms.uL={value:Math.sqrt(Math.max(.002,r))},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uH;uniform float uL;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`)},a.customProgramCacheKey=()=>"hair2",a}var Nd={m:{1:["short02","short01","short03"],2:["culturalibre_hair_05","cortu_short_messy_hair"],3:["long01","faydaen_hair_1"],4:["braid01"],5:["short04"],6:["short04"],8:["ponytail01"],9:["long01"],13:["short04"],14:["long01"],15:["ponytail01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]},f:{1:["bob02","short04"],2:["bob01","toigo_blunt_bob","bob02"],3:["long01","cortu_straight_bangs","faydaen_hair_1"],4:["braid01"],5:["ponytail01"],6:["short01"],8:["ponytail01"],9:["long01"],14:["long01"],15:["ponytail01"],18:["braid01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]}},qv=[5,8,10,11,12,13,14,17,18],Yv=["eyebrow006","eyebrow001","eyebrow003","eyebrow010","eyebrow008"],Od={"#3A2415":"brown","#6A4420":"brown","#8A6A2F":"brownlight","#4E6E3E":"green","#4A7AA8":"blue","#7F8B94":"grey","#2A1A10":"brown"};function ni(i,t,e=""){let n=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{n&&n.call(i,r,a),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Kh).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${t}) discard; }`+e)};let s=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>"cut"+t+e+s,i}function zd(i,t,e,n){let s=ht.rest,r=new Float32Array(i.length),a=n.soft?n.fit?Vh(Hh(i,n.pick,n.soft)):Hh(i,n.pick,n.soft):i;for(let o of e){let l=o*3,c=typeof n.t=="function"?n.t(s[l],s[l+1],s[l+2]):n.t,h=0;n.soft&&(h=(a[l]-i[l])*t[l]+(a[l+1]-i[l+1])*t[l+1]+(a[l+2]-i[l+2])*t[l+2]);let f=c+Math.max(0,-h);for(let u=0;u<3;u++)r[l+u]=a[l+u]+t[l+u]*f}return r}function xn(i,t,e){let n=ht.rest,s=ht.src,r=ht.idx,a=new Map,o=[],l=[],c=[],h=ht.joints,f=ht.weights,u=new Uint8Array(ht.N);for(let m=0;m<s.length;m++){let g=s[m];u[g]||(u[g]=e.pick(n[g*3],n[g*3+1],n[g*3+2])?2:1)}for(let m=0;m<r.length;m+=3){let g=[s[r[m]],s[r[m+1]],s[r[m+2]]];g.some(v=>u[v]!==2)||g.forEach(v=>{a.has(v)||(a.set(v,o.length),o.push(v)),l.push(a.get(v))})}let d=zd(i,t,o,e),p=e.tile||1;o.forEach(m=>{let g=n[m*3],v=n[m*3+1],x=n[m*3+2],y=Math.abs(g),E,S;if(y>1.72&&v>1.2){let A=((y-1.68)*1.45+(5.25-v)*1.76)/2.28,M=y-1.68-A*.636,w=5.25-v-A*.772;E=Math.atan2(x-.13,M*.77-w*.64),E=Math.abs(E)*.62,S=A}else if(v<.1){let A=1.1+(.49-v)*.118;E=Math.abs(Math.atan2(y-A,x-.2))*.95,S=v}else E=Math.abs(Math.atan2(g,x-.3))*1.45,S=v;c.push(E*p,S*p)});let _=Ra(d,h,f,Uint32Array.from(o),new Float32Array(c),Uint32Array.from(l),n);return _.userData.sh={o:e,S:Uint32Array.from(o),I:Uint32Array.from(l)},_}function Jh(i,t){return ni(i,"false",`{ vec3 r=vR; float ax=abs(r.x), d=${t}; if(d>0.) discard; float w=fwidth(d)+.004; diffuseColor.rgb*=mix(1.,.62,smoothstep(-.115-w,-.115,d)*(1.-smoothstep(-.1,-.1+w,d)))*mix(1.,.8,smoothstep(-.03-w,-.03,d)); }`)}var bn=48,Is=9;function Bd(i){let t=ht.rest,e=[...new Set(ht.src)],n=(h,f)=>{let u=0,d=0;for(let p of e)t[p*3+1]>h&&t[p*3+1]<f&&Math.abs(t[p*3])<2.2&&(u+=i[p*3+1],d++);return u/d},s=n(1.38,1.62),r=n(-2,-1.7),a=new Float32Array((bn+1)*Is*3),o=e.filter(h=>Math.abs(t[h*3])<2.35&&t[h*3+1]<2&&t[h*3+1]>-2.2),l=0;o.forEach(h=>l+=i[h*3+2]/o.length);let c=new Float32Array(bn+1);for(let h=0;h<Is;h++){let f=h/(Is-1),u=s+(r-s)*f,d=o.filter(_=>Math.abs(i[_*3+1]-u)<.34),p=[];for(let _=0;_<=bn;_++){let m=_/bn*6.28318,g=Math.sin(m),v=Math.cos(m),x=0;for(let y of d){let E=i[y*3],S=i[y*3+2]-l,A=E*g+S*v-.55*Math.abs(E*v-S*g);A>x&&(x=A)}p.push(x)}for(let _=0;_<=bn;_++){let m=0;for(let y=-2;y<=2;y++)m+=p[(_+y+bn)%bn]/5;m=Math.max(m+.13,c[_]*(h?1.004:0)),c[_]=m;let g=_/bn*6.28318,v=1+f*f*.035*Math.sin(g*11+.6)+f*.03,x=(h*(bn+1)+_)*3;a[x]=Math.sin(g)*m*v,a[x+1]=u+(h===Is-1?.05*Math.sin(g*7+1):0),a[x+2]=l+Math.cos(g)*m*v}}return a}function Zv(i){let t=(bn+1)*Is,e=new Uint16Array(t*4),n=new Float32Array(t*4),s=[],r=new Float32Array(t*2),a=Uint32Array.from({length:t},(h,f)=>f),o=ht.bi;for(let h=0;h<Is;h++)for(let f=0;f<=bn;f++){let u=h*(bn+1)+f,d=h/(Is-1),p=Math.sin(f/bn*6.28318),_=Math.min(.82,Math.max(0,(d-.12)*1.05)),m=.5+.5*Math.max(-1,Math.min(1,p*1.9));if(e.set([o.pelvis,o.thigh_l,o.thigh_r,0],u*4),n.set([1-_,_*m,_*(1-m),0],u*4),r[u*2]=f/bn*6,r[u*2+1]=-d*2.4,h&&f){let g=u-1,v=u-bn-1,x=v-1;s.push(x,g,v,v,g,u)}}let l=Uint32Array.from(s),c=Ra(Bd(i),e,n,a,r,l);return c.userData.re={f:Bd,S:a,I:l},c}function kd(i){let t=new Float32Array(i.length),e=ht.src,n=ht.idx;for(let s=0;s<n.length;s+=3){let r=e[n[s]]*3,a=e[n[s+1]]*3,o=e[n[s+2]]*3,l=i[a]-i[r],c=i[a+1]-i[r+1],h=i[a+2]-i[r+2],f=i[o]-i[r],u=i[o+1]-i[r+1],d=i[o+2]-i[r+2],p=c*d-h*u,_=h*f-l*d,m=l*u-c*f;for(let g of[r,a,o])t[g]+=p,t[g+1]+=_,t[g+2]+=m}for(let s=0;s<t.length;s+=3){let r=Math.hypot(t[s],t[s+1],t[s+2])||1;t[s]/=r,t[s+1]/=r,t[s+2]/=r}return t}var $v=i=>Object.keys(i.p).sort().map(t=>Math.round(i.p[t])).join(".")+"|"+[i.sex,i.eth,i.skin,i.hairStyle|0,i.beard|0,i.age|0].join(".");async function Tr(i,t={}){var Na,Ar;await _i();let e=i.g,n=e.sex==="f",s=t.q||"high",r=Oh(i),a=Wv($v(e)),o=t.vis||{},l=kh(zh(r.S,t.expr||r.ex),Bh(e)),c=l.heads,h=Gh(l.P,n),f=1e9,u=-1e9;for(let J of ht.src){let lt=h[J*3+1];lt<f&&(f=lt),lt>u&&(u=lt)}let d=new De,p=new De;d.add(p);let _=ht.bones.map((J,lt)=>{let st=new rr;st.name=J.name;let ct=J.parent<0?[0,0,0]:c[J.parent];return st.position.set(c[lt][0]-ct[0],c[lt][1]-ct[1],c[lt][2]-ct[2]),st.userData.rest=st.position.clone(),st});ht.bones.forEach((J,lt)=>{J.parent>=0&&_[J.parent].add(_[lt])}),p.add(_[0]),_[0].updateMatrixWorld(!0);let m=c.map(J=>new ee().makeTranslation(-J[0],-J[1],-J[2])),g=new $r(_,m),v="",x=[],y=J=>_[ht.bi[J]],E=[],S=(J,lt,st={})=>{let ct=new Zr(J,lt);return ct.bind(g,new ee),ct.frustumCulled=!1,ct.castShadow=st.cast!==!1,ct.receiveShadow=!0,st.order&&(ct.renderOrder=st.order),p.add(ct),E.push(ct),ct.userData.tag=v,lt.userData.p&&x.push(lt.userData.p),ct},A=kd(h),M=[],w=i.outfit||{},P=o.top,C=o.bottom,N=[],k=async(J,lt,st={})=>{let ct=await wd(J);if(st.hide!==!1&&M.push(ct.hides),J==="rehmanpolanski_viking_tunic"){let de=[];for(let re of new Set(ht.src)){let ge=Math.abs(ht.rest[re*3]),Te=ht.rest[re*3+1];ge>.95&&ge<2.9&&Te>3.6&&Te<5.7&&de.push(re)}M.push(de)}let wt=Ed(ct),Vt=Ca(ct,h);st.push;let Qt=Ra(Vt,wt.J,wt.W,ct.source,ct.uv,ct.idx);if(st.rest){let de=Ca(ct,ht.rest),re=new Float32Array(ct.source.length*3);for(let ge=0;ge<ct.source.length;ge++)for(let Te=0;Te<3;Te++)re[ge*3+Te]=de[ct.source[ge]*3+Te];Qt.setAttribute("aRest",new Ee(re,3))}st.uvs&&Qt.setAttribute("uv",new Ee(V(ct,st.uvs),2));let Kt=S(Qt,lt(ct),st);return Kt.userData.it=ct,Kt},V=(J,lt)=>{let st=Ca(J,ht.rest),ct=J.source.length,wt=new Float32Array(ct*2);for(let Vt=0;Vt<ct;Vt++){let Qt=J.source[Vt]*3,Kt=st[Qt],de=st[Qt+1],re=st[Qt+2],ge=Math.abs(Kt),Te,Tn;if(ge>1.8&&de>1.8){let Bn=((ge-1.68)*1.45+(5.25-de)*1.76)/2.28,ii=ge-1.68-Bn*.636,Cr=5.25-de-Bn*.772;Te=Math.abs(Math.atan2(re-.13,ii*.77-Cr*.64))*.8,Tn=Bn}else Te=Math.abs(Math.atan2(Kt,re-.3))*1.6,Tn=de;wt[Vt*2]=Te*lt,wt[Vt*2+1]=Tn*lt}return wt},D=(J,lt,st={})=>{var Vt;let ct=vi(J.info.texture),wt=new he({map:ct.t,roughness:(Vt=st.rough)!=null?Vt:.9,metalness:0,side:me});if(s!=="low"&&(wt.bumpMap=ct.t,wt.bumpScale=2.5),lt){let Qt=ht.tex[J.info.texture],Kt=Math.max(.02,.3*Qt[0]+.59*Qt[1]+.11*Qt[2]),de=new Tt(lt);wt.onBeforeCompile=re=>{re.uniforms.uC2={value:de},re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uC2;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${Kt.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`)},wt.customProgramCacheKey=()=>"cloth"+Kt.toFixed(4)}return wt.userData.p=ct.p,wt},U=(J,lt,st)=>Math.abs(J)<1.62&&lt>.7&&lt<5.55&&!(lt>5&&Math.abs(J)<.75-(lt-5)*.2&&st>.2),F=(J,lt)=>{S(xn(h,A,{pick:(Vt,Qt,Kt)=>Qt>.7&&Qt<1.95&&Math.abs(Vt)<2,t:lt?.2:.17,tile:.5}),ni(rs(J),"r.y<1.08||r.y>1.5"));let st=dt(new an(.3,.07,8,20),Be("#b08a48",.3),null,null,[1,.8,1]),ct=y("spine_01"),wt=z(h,1.3);st.position.set(0,-0+(1.3-1.19),wt-c[ht.bi.spine_01][2]+.2),ct.add(st)},z=(J,lt)=>{let st=-9;for(let ct of ht.src)Math.abs(ht.rest[ct*3+1]-lt)<.16&&Math.abs(ht.rest[ct*3])<.25&&(st=Math.max(st,J[ct*3+2]));return st};if(P){let J=P.col,lt=P.tile;if(P.kind==="vest"){let st=lt==="fur";if(S(xn(h,A,{pick:(ct,wt,Vt)=>Math.abs(ct)<2.1&&wt>.3&&wt<5.9,t:st?.17:.12,tile:.45}),ni(Se(lt,J,{rough:.9,bump:st?5:2,side:me}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${st?".2":".02"}&&r.y>${st?".0":"1.9"})||r.y<.82+n*${st?".5":".03"}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${st?".18":".02"}||r.y>5.62-ax*.12+n*.1`)),st)S(xn(h,A,{pick:(ct,wt,Vt)=>wt>4.2&&wt<6&&Math.abs(ct)<2.2,t:(ct,wt,Vt)=>.3+.12*Math.sin(ct*17+Vt*7)*Math.cos(wt*13),tile:.7}),ni(Se("fur",J,{rough:1,bump:6,side:me}),"r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)"));else{for(let ct=0;ct<4;ct++){let wt=1.2+ct*.62}F("#2c1b10")}}else if(P.kind==="cloth"&&lt==="tunic")await k("rehmanpolanski_viking_tunic",st=>D(st,J));else if(await k("rehmanpolanski_viking_tunic",()=>Se(lt,J,{metal:P.metal?.6:0,rough:P.metal?.5:.85,bump:P.metal?2.4:2,side:me}),{uvs:lt==="mail"?.95:lt==="scale"?.62:.55}),P.kind!=="plate"&&F("#3a2416",P.metal),P.kind==="plate"){let st=Vt=>"#"+new Tt(J).lerp(new Tt("#dfe5ea"),.3).multiplyScalar(Vt).getHexString(),ct=(Vt,Qt)=>{let Kt=Be(st(Vt),Qt);return Kt.metalness=.62,Kt.envMapIntensity=2.2,Kt},wt=()=>ct(1,.34);S(xn(h,A,{pick:(Vt,Qt,Kt)=>Math.abs(Vt)<1.75&&Qt>1.6&&Qt<5.6,t:(Vt,Qt,Kt)=>.36+(Kt>0?.12*Math.exp(-Vt*Vt*3)*Math.exp(-Math.pow(Qt-3.9,2)):0),tile:.35}),ni(wt(),"r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45")),S(xn(h,A,{pick:(Vt,Qt,Kt)=>Math.abs(Vt)<2.1&&Qt>.1&&Qt<2.6,t:(Vt,Qt)=>.33+.07*Math.abs(Math.sin(Qt*5.2)),tile:.35}),ni(ct(.78,.38),"r.y<.55||r.y>2.12")),["l","r"].forEach((Vt,Qt)=>{let Kt=Qt?-1:1,de=y("upperarm_"+Vt);[0,1,2].forEach(re=>{let ge=dt(new pe(1,24,12,0,6.3,0,1.35),re?ct(.85,.34):wt(),[Kt*(.02+re*.3),.02-re*.34,0],[0,0,-Kt*(.5+re*.14)],[.98-re*.1,.62,.98-re*.08]);ge.material.side=me,de.add(ge)}),S(xn(h,A,{pick:(re,ge,Te)=>re*Kt>3.25&&ge<3.4&&ge>2.3&&Math.abs(re)<4.25,t:.16,tile:.35}),wt())})}}P&&(P.kind==="cloth"||P.kind==="mail")&&["l","r"].forEach((J,lt)=>{let st=lt?-1:1;S(xn(h,A,{pick:(ct,wt,Vt)=>ct*st>3.25&&wt<3.4&&Math.abs(ct)<4.2&&wt>2.4,t:.075,tile:.5}),rs(P.tier>5?"#3c2517":"#4a3222"))});let W=!1;if(C){let J=C.col;if(W=!0,C.kind==="loin"||C.kind==="grass"){W=!1;let lt=C.kind==="grass"?46:0,st=new De,ct=y("pelvis"),wt=c[ht.bi.pelvis];S(xn(h,A,{pick:(Kt,de,re)=>de>0&&de<1.9&&Math.abs(Kt)<2.2,t:.13,tile:.6}),ni(Se(lt?"cloth":"fur",J,{rough:1,bump:lt?1:4,side:me}),"r.y>1.36+n*.1||r.y<.45+n*.4"));let Vt=Kt=>{let de=0,re=Math.sin(Kt),ge=Math.cos(Kt);for(let Te of ht.src)if(Math.abs(ht.rest[Te*3+1]-.8)<.2&&Math.abs(ht.rest[Te*3])<2.1){let Tn=h[Te*3]-wt[0],Bn=h[Te*3+2]-wt[2],ii=Tn*re+Bn*ge;ii>de&&Math.abs(Tn*ge-Bn*re)<.35&&(de=ii)}return de+.12},Qt=Se(lt?"leather":"fur",J,{rough:1,bump:lt?1:4,side:me});if(lt)for(let Kt=0;Kt<lt;Kt++){let de=Kt/lt*6.283,re=Vt(de),ge=2.1+.5*Math.sin(Kt*7.1),Te=new Je(.34,ge,1,3);st.add(dt(Te,Qt,[Math.sin(de)*(re+.04*(Kt%3)),.1-ge/2,Math.cos(de)*(re+.04*(Kt%3))],[.05*(Kt%3),de,.08*Math.sin(Kt*3)]))}else[0,Math.PI].forEach(Kt=>{let de=new Je(1.5,2.3,6,8),re=de.attributes.position;for(let ge=0;ge<re.count;ge++){let Te=re.getX(ge),Tn=re.getY(ge);re.setZ(ge,-Te*Te*.22+.06*Math.sin(Te*6)),Tn<-1.1&&re.setY(ge,Tn+.22*Math.sin(Te*5+1))}de.computeVertexNormals(),st.add(dt(de,Qt,[Math.sin(Kt)*Vt(Kt),-.95,Math.cos(Kt)*Vt(Kt)],[0,Kt,0]))});ct.add(st)}else C.tile==="pants"?await k("rehmanpolanski_viking_pants",lt=>D(lt,J)):S(xn(h,A,{pick:(lt,st,ct)=>st<1.9&&st>-7.4&&Math.abs(lt)<3,t:(lt,st)=>st>-.6?.13:.17,tile:C.tile==="mail"?.75:.5}),ni(Se(C.tile,J,{metal:C.metal?.6:0,rough:C.metal?.5:.88,bump:2.4,side:me}),"r.y>1.4||r.y<-6.95")),C.greave&&(S(xn(h,A,{pick:(lt,st,ct)=>st<-3.6&&st>-7.4,t:.27,tile:.35}),ni(Be(C.greave,.3),"r.y>-4.15||r.y<-7.0")),["l","r"].forEach(lt=>y("calf_"+lt).add(dt(new pe(.62,18,12),Be(C.greave,.28),[0,.05,.52],null,[1,1,.55]))))}{let J={"#E7DCCF":"#8a7a60","#D9D3CA":"#857a68","#1C1A1D":"#2b272c","#1E1E22":"#2a2a31"},lt=J[(e.uw||"").toUpperCase()]||e.uw||"#2a2a31",st=()=>Se("cloth",lt,{rough:.95,bump:2.2,side:me});if(!o.noU&&(!C||C.kind==="loin"||C.kind==="grass")&&S(xn(h,A,{pick:(ct,wt,Vt)=>wt<1.8&&wt>-3.1&&Math.abs(ct)<2.7,t:(ct,wt)=>.075+.05*Math.max(0,Math.min(1,(-wt-.6)/1.4)),tile:1.1,soft:18}),Jh(st(),n&&!C&&(!P||P.kind==="vest")?"max(r.y-1.4,-1.35-r.y)":"max(r.y-1.4,-2.0-r.y)")),!o.noU&&n&&(!P||P.kind==="vest")&&(S(xn(h,A,{pick:(ct,wt,Vt)=>wt>.7&&wt<6.1&&Math.abs(ct)<2.45,t:P?.05:.115,tile:1.1,soft:P?0:12,fit:1}),Jh(st(),"max(max(1.15-r.y,ax-(1.62-smoothstep(3.4,4.6,r.y)*.12+smoothstep(4.7,5.4,r.y)*.12)),(r.y-(r.z>.2?4.72:5.0)-pow(ax/.86,4.)*.62)*.9)")),!C)){let ct=Zv(h,c);S(ct,Se("cloth",lt,{rough:.95,bump:2.2,side:me})),P||S(xn(h,A,{pick:(wt,Vt,Qt)=>Vt>.7&&Vt<2.2&&Math.abs(wt)<2.2,t:.2,tile:.7,soft:20}),Jh(rs("#4a3222"),"max(1.32-r.y,r.y-1.56)"))}}(o.boots||C&&C.kind==="pants"&&C.tier>=5||P&&P.tier>=6)&&await k("rehmanpolanski_viking_boots",J=>D(J,null)),o.fur&&S(xn(h,A,{pick:(J,lt,st)=>lt>3.9&&lt<6.1&&Math.abs(J)<2.6,t:(J,lt,st)=>.42+.16*Math.sin(J*21+st*9)*Math.cos(lt*17),tile:.7}),ni(Se("fur",e.furC||"#6E6256",{rough:1,bump:6,side:me}),"r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)"));let K=e.age||30,it=K<38?"young":K<58?"middleage":"old",et=`skin_${it}_${Sd(e.eth)}_${n?"female":"male"}.webp`,xt=vi(et),Wt=ht.tex[et],Ct=new Tt(Ud[(e.skin||3)-1]);x.push(xt.p);let Y=new Tt(e.hairColor||"#2E1F14"),$=e.hairStyle|0,nt=!!o.helm,Mt=!nt&&e.khat|0,Et=nt||Mt,Ft=new Tt(Math.pow(Ct.r/Wt[0],.72),Math.pow(Ct.g/Wt[1],.72),Math.pow(Ct.b/Wt[2],.72)),Ut=$===0,Nt={uTint:{value:Ft},uUw:{value:new Tt("#2a2622")},uHair:{value:Y.clone().multiplyScalar(.8)},uFem:{value:n?1:0},uScalp:{value:Ut?K<45?0:.12:$===21?.86:$===7?.8:.9},uScalpMode:{value:$===7?1:$===6?0:$===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][e.beard|0]||0},uTat:{value:e.tattoo|0},uScar:{value:e.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:vi("mask_beard.webp",!1).t}};P&&n&&(Nt.uFem.value=1);let Q=Xv(e,{map:xt.t,u:Nt},s);if(!o.noU){let J=[],lt=!C||C.kind==="loin"||C.kind==="grass",st=n&&(!P||P.kind==="vest");for(let ct of new Set(ht.src)){let wt=Math.abs(ht.rest[ct*3]),Vt=ht.rest[ct*3+1],Qt=ht.rest[ct*3+2];(lt&&wt<2.4&&Vt<1.12&&Vt>(n&&st&&!C?-1.05:-1.7)||st&&wt<1.62&&Vt>1.05&&Vt<(Qt>.2?4.62:4.85))&&J.push(ct)}J.length&&M.push(J)}let rt=ht.idx;if(M.length){let J=new Uint8Array(ht.N);M.forEach(st=>{for(let ct of st)J[ct]=1});let lt=[];for(let st=0;st<rt.length;st+=3)J[ht.src[rt[st]]]&&J[ht.src[rt[st+1]]]&&J[ht.src[rt[st+2]]]||lt.push(rt[st],rt[st+1],rt[st+2]);rt=Uint32Array.from(lt)}let ot=S(Ra(h,ht.joints,ht.weights,ht.src,ht.uv,rt,ht.rest),Q),bt=J=>`eye_${Od[(J||"").toUpperCase()]||Od[J]||"brown"}.webp`;await k("low-poly",J=>{let lt=vi(bt(e.eyeColor)),st=new ur({map:lt.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06});return st.userData.p=lt.p,st},{cast:!1}),await k("eyelashes01",J=>Ia(J.info.texture,"#0d0906",{blend:!0}),{cast:!1,order:3}),await k("teeth_front",J=>{let lt=vi(J.info.texture),st=new he({map:lt.t,roughness:.35});return st.userData.p=lt.p,st},{cast:!1}),await k(Yv[Math.max(0,Math.min(4,Math.round(((e.p.brow||5)-1)/9*4)))],J=>Ia(J.info.texture,K>66?"#a8a49c":Y.clone().multiplyScalar(.62).getStyle(),{blend:!0}),{cast:!1,order:2});let I=0,Ht=9,St=-9,$t=-9,yt=ht.bi.head,R=c[yt];for(let J of ht.src){let lt=ht.rest[J*3];ht.rest[J*3+1]>7.45&&($t=Math.max($t,h[J*3+1]),Math.abs(lt)<.8&&(I=Math.max(I,Math.abs(h[J*3])),Ht=Math.min(Ht,h[J*3+2]),St=Math.max(St,h[J*3+2])))}let b=0,B=0;for(let J of ht.src)Math.abs(ht.rest[J*3+1]-7.66)<.06&&(b+=h[J*3+1],B++);b/=B||1;let G={c:[0,b-R[1],(Ht+St)/2-R[2]],rx:I,ry:$t-b,rz:(St-Ht)/2},at=y("head");v="hair";let j=e.hairColor||"#2E1F14",At=new De;at.add(At);let gt=(n?Nd.f:Nd.m)[$],Gt=()=>new he({map:Cs("fur"),bumpMap:Cs("fur",!0),bumpScale:2,color:Y.clone().multiplyScalar(1.5),roughness:.5});if(!Ut&&$!==21&&$!==7&&$!==16&&gt&&!(Et&&["afro01","cortu_strawberry_cloud_hair"].includes(gt[0]))&&!(Et&&/^short|cortu_short|cultural/.test(gt[Math.floor(a*gt.length)]))){let J=gt[Math.floor(a*gt.length)];await k(J,lt=>Et?ni(Ia(lt.info.texture,j),"r.y>7.5"):Ia(lt.info.texture,j),{hide:!1,rest:Et})}let Jt=!Et,ut=()=>{let J=Gt();return J.map=Cs("strand"),J.bumpMap=Cs("strand",!0),J.bumpScale=3,J.onBeforeCompile=lt=>{lt.vertexShader=lt.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),lt.fragmentShader=lt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Kh).replace("#include <map_fragment>",`#include <map_fragment>
if(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;`)},J.customProgramCacheKey=()=>"slick",J};if(Jt&&qv.includes($)||$===16&&Jt){$!==16&&!gt&&S(xn(h,A,{pick:(ct,wt,Vt)=>wt>6.3&&!(Math.abs(ct)>.74&&wt<7.56&&wt>6.7),t:.085,tile:1.2}),ut());let J=(ct,wt,Vt,Qt=1)=>At.add(dt(new pe(Vt,18,14),Gt(),[0,G.c[1]+G.ry*ct,G.c[2]+wt],null,[Qt,1,1])),lt=(ct,wt,Vt,Qt,Kt,de=0,re=0)=>At.add(dt(new an(Qt,Kt,10,26),Gt(),[ct,G.c[1]+G.ry*wt,G.c[2]+Vt],[de,re,0])),st=(ct,wt,Vt,Qt)=>At.add(dt(new an(Qt,.06,8,18),new he({color:ct,roughness:.6}),[0,G.c[1]+G.ry*wt,G.c[2]+Vt],[Math.PI/2,0,0]));if(($===5||$===13||$===17)&&(At.add(dt(new Le(.2,.26,.5,14),Gt(),[0,G.c[1]+G.ry*1.12,G.c[2]-.1])),J(1.42,-.1,$===17?.3:.38,1),st($===13?"#b3221c":"#2a1a10",1.1,-.1,.27),$===17&&S(xn(h,A,{pick:(ct,wt,Vt)=>wt>7.55&&wt<8.02,t:.13,tile:1.6}),Se("cloth","#141210",{side:me}))),($===8||$===12)&&(lt(0,1.45,-.35,.42,.15,.3,Math.PI/2),st("#c9a33a",1.08,-.25,.26)),$===10&&[-1,1].forEach(ct=>lt(ct*G.rx*.62,1.32,-.1,.36,.13,0,ct*.5)),$===11&&(J(.15,-G.rz*1.05,.5,1.25),At.add(dt(new Le(.045,.045,1.9,8),Be("#c9a33a",.25),[0,G.c[1]+G.ry*.25,G.c[2]-G.rz*1.1],[0,0,1.3]))),$===12&&J(1,-.55,.52,1.3),$===14&&(J(1.12,-.25,.3),At.add(dt(new Le(.34,.28,.36,14,1,!0),Be("#d5dade",.2),[0,G.c[1]+G.ry*1.12,G.c[2]-.25]))),$===16||$===18){let ct=new De;for(let wt=0;wt<15;wt++)ct.add(dt(new pe(.24-.007*wt,10,8),Gt(),[wt%2?.07:-.07,-wt*.26,-.1-Math.sin(Math.min(1,wt/4))*.25],null,[1,1.1,.8]));$===18&&ct.add(dt(new ke(.6,.8,.08),new he({color:"#b3221c",roughness:.7}),[0,-4,-.4])),ct.position.set(0,G.c[1]-G.ry*.35,G.c[2]-G.rz*.98),$===16&&At.add(ct)}}let pt=e.beard|0,Ot=J=>k(J,lt=>Ia(lt.info.texture,j,{cut:.35}),{hide:!1});if(pt===3&&await Ot("beard_short"),(pt===4||pt===7)&&await Ot("rehmanpolanski_beard_viking"),pt===6&&await Ot("beard_goatee"),(pt===5||pt===6||pt===4)&&await Ot("rehmanpolanski_moustache_viking"),nt)At.add(Ld(o.helm.style,o.helm.col,G));else if(Mt){let J=Fd(Mt,G);J&&At.add(J)}v="";let Bt=null,Dt=i.weapon&&i.weapon.kind,se=(e.armOk||[1,1])[0]?"r":"l",O=c[ht.bi["hand_"+se]],_t=c[ht.bi["index_01_"+se]],mt=c[ht.bi["pinky_01_"+se]],Lt=Ui(_t[0]-mt[0],_t[1]-mt[1],_t[2]-mt[2]).normalize(),ft=Ui((_t[0]+mt[0])/2-O[0],(_t[1]+mt[1])/2-O[1],(_t[2]+mt[2])/2-O[2]),tt=Ui().crossVectors(Lt,ft).normalize();if(Dt&&Dt!=="tank"){Bt=Id(Dt),ft.addScaledVector(Lt,-ft.dot(Lt));let J=ft.clone().normalize(),lt=Ui().crossVectors(J,Lt).normalize();Bt.quaternion.setFromRotationMatrix(new ee().makeBasis(J,Lt,lt)),Bt.position.copy(ft).multiplyScalar(.95).addScaledVector(tt,se==="r"?.24:-.24),y("hand_"+se).add(Bt)}let kt=(J,lt)=>{let st=c[ht.bi["index_01_"+J]],ct=c[ht.bi["pinky_01_"+J]],wt=Ui(st[0]-ct[0],st[1]-ct[1],st[2]-ct[2]).normalize(),Vt=J==="l"?1:-1;["index","middle","ring","pinky"].forEach(Bn=>[1.25,1.75,1].forEach((ii,Cr)=>y(`${Bn}_0${Cr+1}_${J}`).quaternion.setFromAxisAngle(wt,-Vt*ii*lt)));let Qt=c[ht.bi["thumb_01_"+J]],Kt=c[ht.bi["thumb_02_"+J]],de=Ui(Kt[0]-Qt[0],Kt[1]-Qt[1],Kt[2]-Qt[2]).normalize(),re=c[ht.bi["hand_"+J]],ge=Ui((st[0]+ct[0])/2-re[0],(st[1]+ct[1])/2-re[1],(st[2]+ct[2])/2-re[2]).normalize(),Te=Ui().crossVectors(wt,ge).normalize().multiplyScalar(Vt),Tn=Ui().crossVectors(de,Te.clone().addScaledVector(ge,.6)).normalize();[.35,.55,.75].forEach((Bn,ii)=>y(`thumb_0${ii+1}_${J}`).quaternion.setFromAxisAngle(Tn,Bn*lt))};kt("l",(Na=t.fist)!=null?Na:1),kt("r",(Ar=t.fist)!=null?Ar:1);let ne=e.armOk||[!0,!0],we=e.legOk||[!0,!0],_e={arm:[!ne[0],!ne[1]],leg:[!we[0],!we[1]]},Hn=()=>Se("cloth","#b7a487",{rough:1,bump:2}),En=[];["r","l"].forEach((J,lt)=>{if(_e.arm[lt]){let st=y("lowerarm_"+J);st.scale.setScalar(.001);let ct=dt(new pe(.46,14,12),Hn(),st.position.toArray(),null,[1,1.1,1]);y("upperarm_"+J).add(ct),En.push({arm:1,b:st,add:[ct]})}if(_e.leg[lt]){let st=y("calf_"+J),ct=c[ht.bi["calf_"+J]][1]-f;st.scale.setScalar(.001);let wt=y("thigh_"+J),Vt=wt.children.length;wt.add(dt(new Le(.62,.5,1.1,16),rs("#3a2517"),[st.position.x,st.position.y+.15,st.position.z]));let Qt=Rs("#7b5634");wt.add(dt(new Le(.3,.16,ct,12),Qt,[st.position.x,st.position.y-ct/2,st.position.z])),wt.add(dt(new Le(.24,.26,.25,12),Be("#5a5f65"),[st.position.x,st.position.y-ct+.12,st.position.z])),En.push({arm:0,b:st,add:wt.children.slice(Vt)})}}),p.scale.setScalar(1/(u-f)),p.position.y=0;let Fa=Math.abs(c[ht.bi.thigh_l][1]-c[ht.bi.foot_l][1]);return await Promise.all(x.map(J=>J.catch(()=>null))),{extra:At,stumps:En,tintOf:J=>{let lt=new Tt(Ud[(J||3)-1]);return new Tt(Math.pow(lt.r/Wt[0],.72),Math.pow(lt.g/Wt[1],.72),Math.pow(lt.b/Wt[2],.72))},eyeTex:J=>vi(bt(J)),root:d,body:p,bones:_,bone:y,heads:c,skel:g,skin:ot,u:Nt,wpn:Bt,head:at,k:G,leg:Fa,ymin:f,ymax:u,H:u-f,F:n,stump:_e,meshes:E,h:i,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,c[ht.bi.foot_l][1]-f),ball_l:Math.max(.2,c[ht.bi.ball_l][1]-f)},dispose(){E.forEach(J=>{J.geometry.dispose(),J.material.dispose()}),g.dispose&&g.dispose(),p.traverse(J=>{J.isMesh&&!J.isSkinnedMesh&&(J.geometry.dispose(),J.material.dispose&&J.material.dispose())})}}}function jh(i,t){let e=Oh({g:t}),n=kh(zh(e.S,e.ex),Bh(t)),s=n.heads,r=Gh(n.P,t.sex==="f"),a=1e9,o=-1e9;for(let f of ht.src){let u=r[f*3+1];u<a&&(a=u),u>o&&(o=u)}let l=(f,u,d)=>{let p=u.length,_=f.length/3,m=new Float32Array(_*3),g=new Float32Array(p*3),v=new Float32Array(p*3);for(let x=0;x<d.length;x+=3){let y=u[d[x]]*3,E=u[d[x+1]]*3,S=u[d[x+2]]*3,A=f[E]-f[y],M=f[E+1]-f[y+1],w=f[E+2]-f[y+2],P=f[S]-f[y],C=f[S+1]-f[y+1],N=f[S+2]-f[y+2],k=M*N-w*C,V=w*P-A*N,D=A*C-M*P;m[y]+=k,m[y+1]+=V,m[y+2]+=D,m[E]+=k,m[E+1]+=V,m[E+2]+=D,m[S]+=k,m[S+1]+=V,m[S+2]+=D}for(let x=0;x<p;x++){let y=u[x]*3,E=Math.hypot(m[y],m[y+1],m[y+2])||1;for(let S=0;S<3;S++)g[x*3+S]=f[y+S],v[x*3+S]=m[y+S]/E}return{p:g,n:v}},c=kd(r),h=[];return i.meshes.forEach(f=>{if(f===i.skin)h.push([f,l(r,ht.src,f.geometry.index.array)]);else if(f.userData.it&&f.userData.tag!=="hair"){let u=f.userData.it;h.push([f,l(Ca(u,r),u.source,u.idx)])}else if(f.geometry.userData.sh){let u=f.geometry.userData.sh;h.push([f,l(zd(r,c,u.S,u.o),u.S,u.I)])}else if(f.geometry.userData.re){let u=f.geometry.userData.re;h.push([f,l(u.f(r),u.S,u.I)])}}),{heads:s,parts:h,H:o-a,leg:Math.abs(s[ht.bi.thigh_l][1]-s[ht.bi.foot_l][1]),rf:Math.max(.4,s[ht.bi.foot_l][1]-a),rb:Math.max(.2,s[ht.bi.ball_l][1]-a)}}function Kl(i,t,e,n){let s=1-n;t.parts.forEach(([o,l],c)=>{let h=e.parts[c][1],f=o.geometry.attributes.position,u=o.geometry.attributes.normal,d=f.array,p=u.array;if(n>=1)d.set(h.p),p.set(h.n);else for(let _=0;_<d.length;_++)d[_]=l.p[_]*s+h.p[_]*n,p[_]=l.n[_]*s+h.n[_]*n;f.needsUpdate=u.needsUpdate=!0});let r=(o,l)=>o*s+l*n,a=t.heads.map((o,l)=>[0,1,2].map(c=>r(o[c],e.heads[l][c])));ht.bones.forEach((o,l)=>{let c=o.parent<0?[0,0,0]:a[o.parent],h=i.bones[l];h.position.set(a[l][0]-c[0],a[l][1]-c[1],a[l][2]-c[2]),h.userData.rest.copy(h.position),i.skel.boneInverses[l].makeTranslation(-a[l][0],-a[l][1],-a[l][2])}),i.leg=r(t.leg,e.leg),i.H=r(t.H,e.H),i.body.scale.setScalar(1/i.H),i.radius.foot_l=r(t.rf,e.rf),i.radius.ball_l=r(t.rb,e.rb)}var Vd=i=>()=>(i=i*16807%2147483647)/2147483647,Hd={clear:["#5f86ad","#e8b98a","#ffdcb0",2.7,"#c9a184",.7],cloudy:["#67717c","#a7a8a6","#e6e2da",1.6,"#9aa0a4",.85],rain:["#4b5661","#7d878e","#ccd4da",1.25,"#7c868d",.8],storm:["#333c49","#5a636f","#c3d0e2",1.5,"#5a6470",1.05],snow:["#93a3b2","#d5dbe0","#f3f3f6",1.7,"#cfd6dc",1],heat:["#7fa3bf","#f3c27a","#ffd08a",3.3,"#e0b27a",.75],spring:["#79a9cf","#f1d3c2","#ffe9cf",2.7,"#dcc3b6",.85],dusk:["#29354e","#d0764a","#ffb072",2.4,"#8a5a48",.6]};function Qh(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ci(s);return r.colorSpace=Ve,n&&(r.wrapS=r.wrapT=qi,r.repeat.set(...n)),r.anisotropy=4,r}function Jv(i){return Qh(512,512,(t,e)=>{let n=Vd(17);t.fillStyle=i?"#b9bcbf":"#6d553d",t.fillRect(0,0,e,e);for(let s=0;s<900;s++){let r=n()*e,a=n()*e,o=6+n()*42,l=n()<.5;for(let[c,h]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]]){let f=t.createRadialGradient(r+c,a+h,0,r+c,a+h,o);f.addColorStop(0,l?i?"rgba(225,230,236,.22)":"rgba(140,112,80,.2)":i?"rgba(120,125,135,.14)":"rgba(48,34,22,.2)"),f.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=f,t.fillRect(r+c-o,a+h-o,o*2,o*2)}}for(let s=0;s<5200;s++){let r=n();t.fillStyle=r<.5?`rgba(35,25,17,${.15+n()*.3})`:`rgba(178,152,118,${.1+n()*.28})`;let a=.6+n()*2.2;t.fillRect(n()*e,n()*e,a,a*.8)}},[7,7])}function Kv(i){let t=new on({transparent:!0,depthWrite:!1,blending:ga,side:me,uniforms:{t:{value:0},s:{value:Math.random()*9}},vertexShader:"varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;uniform float t,s;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((v.x-.5)*2.,v.y);float q=n(vec2(u.x*2.5+s,u.y*3.-t*2.6))*.6+n(vec2(u.x*6.,u.y*7.-t*5.+s))*.4;float w=(1.-u.y)*.62;float d=abs(u.x+(q-.5)*.7*u.y)/max(.02,w*sqrt(max(0.,u.y*4.)));float f=smoothstep(1.,.15,d)*smoothstep(1.,.35,u.y+q*.35)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.4,.22,.02),vec3(2.2,1.35,.4),f*f);gl_FragColor=vec4(c*f,f);}`}),e=new ve(new Je(1,1),t);return e.scale.set(i,i*1.8,1),e.renderOrder=5,e}function Gd(i,t,e,n="clear",s=null){let r=new De,a=Vd(4242),o=Hd[n]||Hd.clear,l=n==="snow",c=[],h={t:0};i.add(r),i.background=null,i.fog=new Xr(new Tt(o[4]),t*5,t*34);let f=new ve(new pe(t*60,32,20),new on({side:Ke,depthWrite:!1,fog:!1,uniforms:{a:{value:new Tt(o[0])},b:{value:new Tt(o[1])},t:{value:0},k:{value:["cloudy","rain","storm","snow"].includes(n)?.85:.45}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float t,k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=max(0.,p.y);vec3 c=mix(b,a,pow(clamp(y*2.2,0.,1.),.6));vec2 q=p.xz/(y+.12)*1.1+t*.01;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;float cl=smoothstep(.72-k*.42,.95-k*.25,f)*smoothstep(.0,.16,y);c=mix(c,mix(a*.75,b*1.15+.05,f),cl*.8);c+=vec3(1.,.62,.3)*pow(max(0.,dot(p,normalize(vec3(-.55,.16,-.8)))),26.)*(1.-k)*.9;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));r.add(f);let u=new fi(o[2],o[3]);u.position.set(-t*1.15,t*1.55,t*1.1),u.castShadow=e!=="low",u.shadow.mapSize.setScalar(e==="high"?2048:1024);let d=u.shadow.camera;d.left=d.bottom=-t*1.15,d.right=d.top=t*1.15,d.near=.1,d.far=t*6,u.shadow.bias=-8e-4,u.shadow.normalBias=.012*t,u.shadow.radius=3,r.add(u,u.target);let p=new fi(n==="heat"||n==="clear"?"#ffb27a":"#a9c1e6",n==="storm"?.7:1.35);p.position.set(t,t*.7,-t*1.4),r.add(p),r.add(new _s(new Tt(o[0]).lerp(new Tt("#fff"),.35),l?"#c8cdd3":"#5c4531",o[5]*1.35));let _=Jv(l),m=new he({map:_,bumpMap:_,bumpScale:3,roughness:["rain","storm"].includes(n)?.42:.96,metalness:0}),g=new Je(t*70,t*70,1,1),v=g.attributes.uv;_.repeat.set(1,1);for(let D=0;D<v.count;D++)v.setXY(D,v.getX(D)*70*t/2.6,v.getY(D)*70*t/2.6);let x=new ve(g,m);x.rotation.x=-Math.PI/2,x.receiveShadow=!0,r.add(x);{let D=e==="low"?500:1500,U=new Ie;U.setAttribute("position",new ae([-.5,0,0,.5,0,0,.15,1,.2,-.4,0,.2,.45,0,-.3,-.35,.8,-.25],3)),U.computeVertexNormals();let F=new Yi(U,new he({color:l?"#c9cfd2":n==="spring"?"#6c8a3e":"#6a6b3a",roughness:1,side:me}),D),z=new ee,W=new Ne,K=new Ge,it=new Tt,et=0;for(;et<D;){let xt=a()*6.283,Wt=t*(1.25+Math.pow(a(),1.6)*7),Ct=Math.sin(xt)*Wt;if(Ct>t*2.2)continue;let Y=t*(.03+a()*.055);W.set((a()-.5)*.4,a()*6.28,(a()-.5)*.4),z.compose(new L(Math.cos(xt)*Wt,0,Ct),K.setFromEuler(W),new L(t*.02,Y,t*.02)),F.setMatrixAt(et,z),F.setColorAt(et,it.setScalar(.6+a()*.7)),et++}F.receiveShadow=!0,r.add(F)}let y=Se("wood","#6a5b4a",{rough:.95,bump:3}),E=Se("wood","#4a3f34",{rough:.95,bump:3}),S=new he({color:"#77736c",roughness:1});{let U=new Le(1,1.1,1,7),F=new Jn(1,1,7),z=new Yi(U,y,64),W=new Yi(F,y,64),K=new ee,it=new Ge,et=new L,xt=new L;for(let Ct=0;Ct<64;Ct++){let Y=Math.PI+(Ct+.5)/64*Math.PI,$=Math.cos(Y)*t*2.5,nt=Math.sin(Y)*t*1.9-t*.15,Mt=t*(.44+a()*.12),Et=t*.052;it.setFromEuler(new Ne((a()-.5)*.08,a()*3,(a()-.5)*.08)),K.compose(et.set($,Mt/2,nt),it,xt.set(Et,Mt,Et)),z.setMatrixAt(Ct,K),K.compose(et.set($,Mt+Et*.9,nt),it,xt.set(Et,Et*2,Et)),W.setMatrixAt(Ct,K)}z.castShadow=z.receiveShadow=!0,r.add(z,W);let Wt=["#7d2018","#23415e","#b28a35","#3d4a34","#6a5a48"];for(let Ct=0;Ct<9;Ct++){let Y=Math.PI+(Ct+.8)/9.6*Math.PI,$=Math.cos(Y)*t*2.41,nt=Math.sin(Y)*t*1.8-t*.12,Mt=new De,Et=Qh(128,128,Ft=>{if(Ft.fillStyle=Wt[Ct%5],Ft.fillRect(0,0,128,128),Ft.fillStyle="rgba(230,215,180,.85)",Ct%3===0)Ft.fillRect(56,0,16,128),Ft.fillRect(0,56,128,16);else if(Ct%3===1)for(let Ut=0;Ut<4;Ut++)Ft.beginPath(),Ft.moveTo(64,64),Ft.arc(64,64,92,Ut*1.571,Ut*1.571+.785),Ft.fill();Ft.strokeStyle="rgba(0,0,0,.35)";for(let Ut=0;Ut<7;Ut++)Ft.beginPath(),Ft.moveTo(Ut*20+6,0),Ft.lineTo(Ut*20+6,128),Ft.stroke()});Mt.add(dt(new Le(t*.15,t*.15,t*.02,24),[Se("metal","#5a5148",{metal:.7}),new he({map:Et,roughness:.85}),E])),Mt.add(dt(new an(t*.15,t*.012,6,24),Se("metal","#6a6f75",{metal:.8}),null,[Math.PI/2,0,0])),Mt.add(dt(new pe(t*.035,12,8),Se("metal","#8a8f95",{metal:.85}),[0,t*.012,0],null,[1,.8,1])),Mt.position.set($,t*.34,nt),Mt.rotation.set(Math.PI/2,0,0),Mt.rotation.order="YXZ",Mt.rotation.y=Math.atan2(-$,-nt),r.add(Mt)}}[[-1.55,-.95],[1.55,-.95],[-2.35,.35],[2.35,.35]].forEach(([D,U],F)=>{let z=new De;z.position.set(D*t,0,U*t),z.add(dt(new Le(t*.022,t*.03,t*.8,8),E,[0,t*.4,0])),z.add(dt(new Le(t*.085,t*.045,t*.1,12,1,!0),Se("metal","#3c3f43",{metal:.8,side:me}),[0,t*.83,0]));let W=Kv(t*.28);if(W.position.y=t*1.06,z.add(W),c.push(W),F<2){let K=new ma("#ff8a3c",t*t*2.1,t*4,2);K.position.set(0,t*1.05,t*.1),z.add(K),W.userData.l=K,W.userData.i=K.intensity}r.add(z)}),[[-2.05,-1.25],[2.1,-1.2],[.05,-2.05]].forEach(([D,U])=>{r.add(dt(new Le(t*.015,t*.018,t*1.05,6),E,[D*t,t*.52,U*t],[0,0,.04]));let F=new he({color:"#c9bb96",roughness:.8}),z=new De;z.add(dt(new pe(t*.055,14,12),F,null,null,[.85,1,1.05])),z.add(dt(new ke(t*.05,t*.035,t*.05),F,[0,-t*.05,t*.015])),[-1,1].forEach(W=>z.add(dt(new pe(t*.016,8,6),new Pn({color:"#0c0806"}),[W*t*.021,-t*.004,t*.047]))),z.position.set(D*t,t*1.08,U*t),r.add(z)}),[[-4.6,-6.6,.45,1.15],[4.4,-7.4,-.4,1.25],[-9.2,-9.5,.6,1.2],[9.6,-10,-.7,1.2]].forEach(([D,U,F,z],W)=>{if(e==="low"&&W>1)return;let K=new De,it=t*2.3*z,et=t*1*z,xt=t*.62*z,Wt=Se("fur",l?"#d8dde2":"#6e5b3c",{rough:1,bump:6});Wt.map=Wt.map.clone(),Wt.map.repeat.set(4,3),K.add(dt(new ke(it,xt,et),y,[0,xt/2,0]));let Ct=new ui;Ct.moveTo(-et*.72,0),Ct.quadraticCurveTo(-et*.3,et*.42,0,et*.95),Ct.quadraticCurveTo(et*.3,et*.42,et*.72,0);let Y=new Ri(Ct,{depth:it*1.08,bevelEnabled:!1,steps:1,curveSegments:8}),$=Y.attributes.uv;for(let nt=0;nt<$.count;nt++)$.setXY(nt,$.getX(nt)/t/1.1,$.getY(nt)/t/1.1);K.add(dt(Y,Wt,[-it*.54,xt*.92,0],[0,Math.PI/2,0])),[-1,1].forEach(nt=>[-1,1].forEach(Mt=>K.add(dt(new ke(t*.05,et*1.45,t*.06),E,[nt*it*.55,xt+et*.45,Mt*et*.26],[Mt*-.72,0,0])))),K.add(dt(new Je(t*.34*z,xt*.8),new Pn({color:"#ff9a48"}),[0,xt*.4,et*.505])),K.add(dt(new Je(t*.12,t*.12),new Pn({color:"#ffb05a"}),[it*.3,xt*.6,et*.505])),K.position.set(D*t,0,U*t),K.rotation.y=F,r.add(K)});let A=new ve(new Je(t*80,t*22),new he({color:new Tt(o[0]).multiplyScalar(.55),roughness:.18,metalness:.35}));A.rotation.x=-Math.PI/2,A.position.set(0,t*.02,-t*21),r.add(A);let M=(D,U,F)=>{let z=Math.sin(D*127.1+U*311.7+F*74.7)*43758.5453;return z-Math.floor(z)},w=(D,U,F)=>{let z=Math.floor(D),W=Math.floor(U),K=D-z,it=U-W,et=K*K*(3-2*K),xt=it*it*(3-2*it);return(M(z,W,F)*(1-et)+M(z+1,W,F)*et)*(1-xt)+(M(z,W+1,F)*(1-et)+M(z+1,W+1,F)*et)*xt},P=(D,U,F)=>{let z=0,W=.5,K=1;for(let it=0;it<5;it++){let et=1-Math.abs(w(D,U,F+it*9)*2-1),xt=et*et*K;z+=xt*W,K=Math.min(1,xt*1.6),W*=.52,D=D*2.03+1.7,U=U*2.03+3.1}return z},C=Qh(256,256,(D,U)=>{let F=D.createImageData(U,U);for(let z=0;z<U;z++)for(let W=0;W<U;W++){let K=(Y,$)=>P(Y/32,$/32,5),it=W/U,et=z/U,xt=(K(W,z)*(1-it)+K(W-U,z)*it)*(1-et)+(K(W,z-U)*(1-it)+K(W-U,z-U)*it)*et,Wt=Math.min(255,165+xt*130),Ct=(z*U+W)*4;F.data[Ct]=F.data[Ct+1]=F.data[Ct+2]=Wt,F.data[Ct+3]=255}D.putImageData(F,0,0)},[1,1]),N=(D,U,F,z,W)=>{let K=e==="low"?70:130,it=e==="low"?24:44,et=[],xt=[],Wt=[],Ct=new Tt("#33404f").lerp(new Tt(o[4]),.42),Y=new Tt("#59606a").lerp(new Tt(o[4]),.42),$=new Tt("#eef2f6").lerp(new Tt(o[4]),.18),nt=[];for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=K;Nt++){let Q=Nt/K,rt=Ut/it,ot=Math.pow(Math.sin(Q*Math.PI),.75),bt=.52+.48*Math.pow(w(Q*4.5,W,W),1.2)+.16*(w(Q*13,W+4,W)-.5),I=P(Q*8+W+rt*1.2,rt*3.2,W),Ht=ot*F*Math.max(0,bt*Math.pow(1-rt,1.15)+(I-.42)*.95*(1-rt*.7)*Math.min(1,rt*5+.25));nt.push(Ht),et.push((Q-.5)*z,Ht,rt*z*.34)}for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=K;Nt++){let Q=Ut*(K+1)+Nt,rt=nt[Q],ot=(nt[Q+(Nt<K?1:0)]-nt[Q-(Nt>0?1:0)])/(2*z/K),bt=(nt[Q+(Ut<it?K+1:0)]-nt[Q-(Ut>0?K+1:0)])/(2*z*.34/it),I=Math.hypot(ot,bt),Ht=hn.smoothstep(rt/F+(w(Nt*.35,Ut*.35,W)-.5)*.3-Math.max(0,I-1)*.17,.2,.31),St=Ct.clone().lerp(Y,hn.clamp(rt/F*1.6,0,1)).multiplyScalar(.85+.3*w(Nt*.8,Ut*.8,W+2)).lerp($,Ht);xt.push(St.r,St.g,St.b)}for(let Ut=0;Ut<it;Ut++)for(let Nt=0;Nt<K;Nt++){let Q=Ut*(K+1)+Nt;Wt.push(Q,Q+K+1,Q+1,Q+1,Q+K+1,Q+K+2)}let Mt=[];for(let Ut=0;Ut<et.length;Ut+=3)Mt.push(et[Ut]/(t*5),(et[Ut+1]*1.1+et[Ut+2]*.6)/(t*5));let Et=new Ie;Et.setAttribute("position",new ae(et,3)),Et.setAttribute("uv",new ae(Mt,2)),Et.setAttribute("color",new ae(xt,3)),Et.setIndex(Wt),Et.computeVertexNormals();let Ft=new ve(Et,new he({vertexColors:!0,map:C,bumpMap:C,bumpScale:t*1.2,roughness:1,fog:!1}));Ft.position.set(D*t,-t*.1,U*t),r.add(Ft)};N(-15,-37,t*13,t*34,3),N(14,-39,t*15,t*38,8),N(0,-46,t*10,t*50,21);{let D=e==="low"?60:150,U=new Jn(1,1,7),F=new Yi(U,new he({color:l?"#a9b4b8":"#2f3f35",roughness:1}),D*3),z=new ee,W=new Ge,K=0;for(let it=0;it<D;it++){let et=a()<.5?-1:1,xt=et*t*(4.5+a()*16),Wt=-t*(3+a()*12),Ct=t*(1.4+a()*1.8);for(let Y=0;Y<3;Y++)z.compose(new L(xt,Ct*(.32+Y*.24),Wt),W,new L(Ct*(.24-Y*.06),Ct*.45,Ct*(.24-Y*.06))),F.setMatrixAt(K++,z)}r.add(F)}let k=[];if(s){let D=s.n,U=s.f,F=(z,W,K,it,et,xt)=>{let Wt=a()<.5,Ct=t*(1.02+a()*.16)*it,Y={F:{value:0}},$=new he({color:new Tt("#b3a292").multiplyScalar(et),map:s.t,alphaTest:.45,roughness:1,side:me});e!=="low"&&($.alphaToCoverage=!0),$.onBeforeCompile=Mt=>{Mt.uniforms.uF=Y.F,Mt.uniforms.uC={value:new Re(U,D,xt,Wt?1:0)},Mt.fragmentShader=Mt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uF;uniform vec4 uC;`).replace("#include <map_fragment>","{ float f=clamp(uF,0.,uC.x-1.001), a=floor(f), k=smoothstep(.15,.85,f-a); vec2 v=vec2(mix(vMapUv.x,1.-vMapUv.x,uC.w)*.985+.0075,vMapUv.y*.985+.0075); float y=(uC.y-1.-uC.z+v.y)/uC.y; vec4 c=mix(texture2D(map,vec2((a+v.x)/uC.x,y)),texture2D(map,vec2((a+1.+v.x)/uC.x,y)),k); diffuseColor*=c; }")},$.customProgramCacheKey=()=>"crowd2";let nt=new ve(new Je(Ct*s.ar,Ct),$);nt.position.set(Math.cos(z)*t*W,Ct/2-t*.02+(it>1?t*.16:0),Math.sin(z)*t*K-t*.2),nt.rotation.y=Math.atan2(-nt.position.x*.5,-nt.position.z+t*3)*.6,nt.userData={y:nt.position.y,p:a()*6.28,s:.75+a()*.5,F:Y.F,x:0,next:a()*5,shout:0},r.add(nt),k.push(nt)};if(e!=="low")for(let z=0;z<12;z++)F(Math.PI+(z+.9)/13*Math.PI,3.55+a()*.2,3.3+a()*.3,1.06,.62,(z*5+3)%D);for(let z=0;z<14;z++)F(Math.PI+(z+.5)/14*Math.PI,3+a()*.22,2.7+a()*.3,1,1,(z*3+1)%D)}let V=0;return{g:r,sun:u,rim:p,ground:x,cheer(D){V=Math.max(V,D)},update(D,U){f.material.uniforms.t.value=D,c.forEach((F,z)=>{F.material.uniforms.t.value=D,F.userData.l&&(F.userData.l.intensity=F.userData.i*(.82+.18*Math.sin(D*11+z*4)+.1*Math.sin(D*23+z)))}),V=Math.max(0,V-U*.35),k.forEach(F=>{let z=F.userData,W=s.f-1.2;z.next-=U,z.next<0&&(z.next=2.5+Math.random()*6,z.shout=.7+Math.random()*.9),z.shout=Math.max(0,z.shout-U);let K=Math.min(1,V*1.5),it=z.shout>0?1:0,et=1.3+1.3*Math.sin(D*1.25*z.s+z.p),xt=W*(.72+.28*Math.sin(D*8.5*z.s+z.p)),Wt=et+(xt-et)*Math.max(K,it*.85);z.x+=(Wt-z.x)*(1-Math.exp(-U*(Wt>z.x?9:4.5))),z.F.value=z.x,F.position.y=z.y+t*(.008*Math.sin(D*1.9*z.s+z.p)+K*.075*Math.abs(Math.sin(D*6.5*z.s+z.p))),F.rotation.z=Math.sin(D*1.15*z.s+z.p)*(.022+K*.03)})},dispose(){r.traverse(D=>{D.geometry&&D.geometry.dispose()}),i.remove(r)}}}function jl(i,{sky:t="#8fa3b8",hor:e="#e8b98a",gnd:n="#2a1d14",sun:s=3}={}){let r=new Ai,a=new pe(10,24,16),o=[],l=a.attributes.position,c=new Tt(t),h=new Tt(e),f=new Tt(n);for(let m=0;m<l.count;m++){let g=l.getY(m)/10,v=g>0?h.clone().lerp(c,Math.pow(g,.5)):h.clone().multiplyScalar(.6).lerp(f,Math.min(1,-g*4));o.push(v.r,v.g,v.b)}a.setAttribute("color",new ae(o,3)),r.add(new ve(a,new Pn({vertexColors:!0,side:Ke})));let u=new ve(new pe(1.6,12,8),new Pn({color:new Tt("#ffe2b8").multiplyScalar(s*4)}));u.position.set(-5,6,5),r.add(u);let d=new ve(new ke(.6,6,3),new Pn({color:new Tt("#9fc0e8").multiplyScalar(s)}));d.position.set(8,2,-3),r.add(d);let p=new yr(i),_=p.fromScene(r,.03).texture;return p.dispose(),_}var vn=null,Ds=null,eu=null,Ps=!0;var Ql=null,tu=()=>{if(!vn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;vn=new i;let t=vn.createDynamicsCompressor();t.threshold.value=-14,Ds=vn.createGain(),Ds.gain.value=Ps?.8:0,Ds.connect(t),t.connect(vn.destination),eu=vn.createBuffer(1,vn.sampleRate*2,vn.sampleRate);let e=eu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}return vn.state==="suspended"&&vn.resume().catch(()=>{}),vn},Xd=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function _n(i,t,e,n,s,r,a,o){let l=vn.createBufferSource(),c=vn.createBiquadFilter(),h=vn.createGain();l.buffer=eu,l.loop=!0,c.type=t,c.Q.value=s,c.frequency.setValueAtTime(e,i),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),i+r+o),Xd(h,i,r,a,o),l.connect(c),c.connect(h),h.connect(Ds),l.start(i,Math.random()),l.stop(i+r+o+.05)}function as(i,t,e,n,s,r,a){let o=vn.createOscillator(),l=vn.createGain();o.type=t,o.frequency.setValueAtTime(e,i),o.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s+a),Xd(l,i,s,r,a),o.connect(l),l.connect(Ds),o.start(i),o.stop(i+s+a+.05)}var Wd={punch(i,t){as(i,"sine",150,48,.002,.75*t,.13),_n(i,"bandpass",1500,380,.8,.001,.55*t,.07)},heavy(i,t){as(i,"sine",120,34,.002,1*t,.26),_n(i,"lowpass",1800,160,.7,.001,.8*t,.16),_n(i+.012,"bandpass",2600,900,1.4,.001,.35*t,.06)},blade(i,t){_n(i,"highpass",2600,4200,.7,.002,.35*t,.12),[2140,3270,4710].forEach((e,n)=>as(i,"triangle",e,e*.985,.002,.09*t/(n+1),.5)),_n(i+.02,"lowpass",1400,200,.8,.001,.7*t,.15)},bone(i){for(let t=0;t<4;t++)_n(i+t*.022,"bandpass",2100-t*260,900,5,.001,.8,.028)},whoosh(i,t){_n(i,"bandpass",420,1500,1.3,.08,.32*t,.13)},fall(i,t){as(i,"sine",82,30,.003,.9*t,.3),_n(i,"lowpass",700,90,.6,.004,.7*t,.28)},step(i){_n(i,"lowpass",420,110,.8,.003,.22,.07)},splat(i){_n(i,"bandpass",900,260,1.2,.002,.5,.12)},thunder(i){_n(i,"lowpass",3e3,120,.5,.004,1,.4),_n(i+.12,"lowpass",420,46,.6,.05,.95,2.2)},cheer(i,t){_n(i,"bandpass",620,820,.8,.28,.26*t,1.5),_n(i,"bandpass",1250,1e3,1.1,.35,.14*t,1.3);for(let e=0;e<5;e++)as(i+Math.random()*.3,"sawtooth",150+Math.random()*130,120+Math.random()*90,.18,.018*t,.9)},drum(i,t){as(i,"sine",96,40,.002,.85*t,.42),_n(i,"lowpass",500,100,.7,.001,.3*t,.09)},horn(i){[98,147,196].forEach((t,e)=>{as(i,"sawtooth",t*.96,t,.22,.085/(e+1),1.4)})},coin(i){[1320,1980].forEach((t,e)=>as(i+e*.07,"triangle",t,t,.002,.16,.28))},tap(i){_n(i,"bandpass",1800,900,2,.001,.14,.03)}},We={play(i,t=1){if(!(!Ps||!Wd[i]))try{let e=tu();e&&Wd[i](e.currentTime+.005,t)}catch{}},unlock(){try{tu()}catch{}},set(i){Ps=!!i,Ds&&(Ds.gain.value=Ps?.8:0),Ps||this.stopDrums()},get on(){return Ps},drums(){if(!Ps||Ql||!tu())return;let i=0,t=[1,0,.45,0,.8,.35,.5,0];Ql=setInterval(()=>{let e=t[i++%8];e&&document.visibilityState!=="hidden"&&this.play("drum",e*.42)},290)},stopDrums(){clearInterval(Ql),Ql=null}};var ie=(i=0,t=0,e=0)=>new L(i,t,e),Ls=i=>i[Math.floor(Math.random()*i.length)],Ye=(i,t)=>i+Math.random()*(t-i),nu=(i,t,e)=>Math.max(t,Math.min(e,i));Object.assign($l,{kneel:{thigh_l:[-8,0,4],thigh_r:[-8,0,-4],calf_l:[98,0,0],calf_r:[98,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[8],spine_02:[8],spine_03:[6],neck_01:[-12],head:[-14]},bow:{thigh_l:[-62,0,6],thigh_r:[-62,0,-6],calf_l:[140,0,0],calf_r:[140,0,0],foot_l:[30,0,0],foot_r:[30,0,0],spine_01:[22],spine_02:[20],spine_03:[16],neck_01:[8],head:[-8]},mount:{pelvis:[14],thigh_l:[-46,0,26],thigh_r:[-46,0,-26],calf_l:[118,0,0],calf_r:[118,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[8],head:[6]},groin:{pelvis:[18],thigh_l:[-52,0,2],thigh_r:[-44,0,-2],calf_l:[64,0,0],calf_r:[60,0,0],foot_l:[-26],foot_r:[-30],spine_01:[22],spine_02:[20],spine_03:[14],neck_01:[10],head:[-8]},grab:{pelvis:[4,-14],thigh_l:[-34,0,4],calf_l:[34],thigh_r:[22,0,-6],calf_r:[24],foot_r:[-30],spine_01:[6],spine_02:[4],spine_03:[2],neck_01:[2],head:[-4]},butt0:{pelvis:[-6,-8],thigh_l:[-30,0,4],calf_l:[34],thigh_r:[26,0,-6],calf_r:[18],foot_r:[-34],spine_01:[-12],spine_02:[-10],spine_03:[-8],neck_01:[-16],head:[-14]},butt1:{pelvis:[10,0],thigh_l:[-44,0,4],calf_l:[38],thigh_r:[30,0,-6],calf_r:[14],foot_r:[-40],spine_01:[18],spine_02:[14],spine_03:[10],neck_01:[26],head:[14]},ram0:{pelvis:[24,24],thigh_l:[-56,0,4],calf_l:[62],thigh_r:[18,0,-6],calf_r:[44],foot_r:[-44],spine_01:[14],spine_02:[10],spine_03:[6],neck_01:[-14],head:[-16]},ram1:{pelvis:[36,42],thigh_l:[-62,0,4],calf_l:[40],thigh_r:[36,0,-6],calf_r:[16],foot_r:[-50],spine_01:[16],spine_02:[10],spine_03:[6,10],neck_01:[-10,-18],head:[-16,-14]},dive:{pelvis:[62,0],thigh_l:[-52,0,6],calf_l:[60],thigh_r:[14,0,-6],calf_r:[24],foot_r:[-46],spine_01:[8],spine_02:[4],spine_03:[2],neck_01:[-22],head:[-22]},fold:{pelvis:[22],thigh_l:[-40,0,4],calf_l:[48],thigh_r:[8,0,-4],calf_r:[34],foot_r:[-34],spine_01:[24],spine_02:[20],spine_03:[14],neck_01:[8],head:[2]},drag:{pelvis:[16],thigh_l:[-38,0,5],calf_l:[42],thigh_r:[10,0,-5],calf_r:[28],foot_r:[-32],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[14],head:[6]},reel:{pelvis:[-10,-10],thigh_l:[-26,0,8],calf_l:[22],thigh_r:[26,0,-8],calf_r:[22],foot_r:[-36],spine_01:[-10],spine_02:[-10],spine_03:[-8],neck_01:[-18],head:[-14]}});var tn=i=>["upperarm_"+i,"lowerarm_"+i,"hand_"+i],qd=i=>["thigh_"+i,"calf_"+i,"foot_"+i],Pa=null,jv=async()=>{if(Pa)return Pa;try{let i=await vi("crowd.webp").p;i.minFilter=$e,i.generateMipmaps=!1,Pa={t:i,n:8,f:12,ar:168/202}}catch{Pa=null}return Pa},tc=class{constructor(t,e){this.cv=t,this.o=e,this.q=e.q||"high",this.now=0,this.ts=1,this.slow=0,this.queue=[],this.run=!1,this.dead=!1,this.shake=0,this.zoom=0,this.parts=[],this.focus=ie(),this.fx=[]}async init(){let t=this.o;if(await Promise.all([_i(),ss()]),this.dead)return;let e=this.r=new Mr({canvas:this.cv,antialias:this.q!=="low",powerPreference:"high-performance"});e.shadowMap.enabled=this.q!=="low",e.shadowMap.type=Pi,e.toneMapping=vs,e.toneMappingExposure=1.08;let n=async(h,f,u)=>{let d=await Tr(h,{q:this.q,vis:f}),p=new is(d);return p.scale=Math.max(.2,(h.cm||170)/100),p.h=h,p.side=u,p.yaw=u<0?Math.PI/2:-Math.PI/2,p.slowK=nu(Math.pow((h.cm||170)/175,-.22),.72,1.3),p.wk=h.weapon&&h.weapon.kind!=="tank"?h.weapon.kind:null,p.int=h.st&&h.st.int||50,p.brk={arm:[0,0],leg:[0,0]},p.dir=-u,d.root.traverse(_=>{_.isMesh&&(_.receiveShadow=!0)}),p},[s,r]=await Promise.all([n(t.me,t.visA,-1),n(t.foe,t.visB,1)]);if(this.dead)return;this.A=s,this.B=r,s.foe=r,r.foe=s;let a=Math.max(s.scale,r.scale),o=Math.min(s.scale,r.scale);this.big=a,this.RR=Math.max(1.6,a)*1.12;let l=this.s=new Ai,c=await jv();return l.environment=jl(e,{sky:"#8fa3b8",hor:"#e0b690"}),l.environmentIntensity=.34,this.arena=Gd(l,this.RR,this.q,t.weather||"clear",c),l.add(s.f.root,r.f.root),this.cam=new Ze(30,1,.05*a,this.RR*140),this.camP=ie(0,1,5),this.camT=ie(0,.8,0),this.gap0=(s.scale+r.scale)*.27+.05*a,this.home=[-this.gap0/2,this.gap0/2],s.home=this.home[0],r.home=this.home[1],[s,r].forEach(h=>{h.look=ie(),h.lookW=0,h.x0=h.side*this.RR*2.15,h.base.set(h.x0,0,0),h.vx=0,h.tx=null}),this.makeFx(),this.resize(),this.warm(),this.ok=!0,this}warm(){this.step(0);try{this.r.compile(this.s,this.cam)}catch{}this.render()}resize(){let t=this.cv.clientWidth||360,e=this.cv.clientHeight||420,n=Math.min(this.q==="high"?2:this.q==="mid"?1.5:1,window.devicePixelRatio||1);this.W===t&&this.Hh===e||(this.W=t,this.Hh=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}after(t,e){let n={t:this.now+t,fn:e};return this.queue.push(n),n}tween(t,e,n){this.fx.push({t:0,d:Math.max(.001,t),fn:e,done:n})}start(){this.run=!0;let t=performance.now(),e=n=>{if(!this.run||this.dead)return;if(this.raf=requestAnimationFrame(e),!this.cv.isConnected){this.dispose();return}let s=Math.min(.05,(n-t)/1e3);t=n,this.resize(),this.step(s),this.render()};this.raf=requestAnimationFrame(e)}step(t){if(!this.ok&&t)return;this.slow>0&&(this.slow-=t,this.slow<=0&&(this.ts=1));let e=t*this.ts*(this.rate||1);this.now+=e,this.real=(this.real||0)+t;for(let r=0;r<this.queue.length;r++)if(this.queue[r].t<=this.now){let a=this.queue.splice(r,1)[0];r--,a.fn()}for(let r=0;r<this.fx.length;r++){let a=this.fx[r];a.t+=e;let o=Math.min(1,a.t/a.d);a.fn(o),o>=1&&(this.fx.splice(r,1),r--,a.done&&a.done())}let{A:n,B:s}=this;[n,s].forEach(r=>{var o;let a=r.foe;if(r.tx!=null){let l=r.tx-r.base.x,c=(r.spd||2.4)*r.scale*.6*e;Math.abs(l)<=c?(r.base.x=r.tx,r.tx=null):r.base.x+=Math.sign(l)*c}r.lie||(a.wposH=null),r.look.copy(a.base).setY(a.scale*.85),r.lookT=(o=r.lookT)!=null?o:1,r.lookW+=(r.lookT-r.lookW)*Math.min(1,e*6)}),[n,s].forEach(r=>{r.onStep&&r.onStep(e),r.update(e)}),[n,s].forEach(r=>{r.post&&r.post(e)}),this.arena.update(this.real,t),this.particles(e),this.camera(t)}render(){this.r&&!this.dead&&this.r.render(this.s,this.cam)}camera(t){var f;let{A:e,B:n}=this,s=this.big,r=e.base.x+(e.off,0),a=n.base.x,o,l,c=s*1.12;if(this.mode==="run"){let u=qe(this.now/this.introD),d=ie(hn.lerp(-this.RR*3.6,0,u),hn.lerp(this.RR*1.5,s*.72,u),hn.lerp(this.dist(s*1.4,this.RR*4.6)*.92,this.dist(s*1.14,this.gap0+s*.62),u));this.camP.copy(d),this.camT.set(0,hn.lerp(s*.42,s*.53,u),0)}else{let u=A=>A.gone?A.home:A.base.x+(A.lie&&!this.mt?A.side*A.scale*.55:0),d=u(e),p=u(n),_=this.fcx!=null?this.fcx:(d+p)/2,m=Math.max(this.gap0+s*.62,Math.min(this.RR*3.2,Math.abs(p-d)+s*.6)),g=1-.2*this.zoom,v=this.dist(s*1.14,m)*g,x=(this.orbit||0)+Math.sin(this.real*.23)*.1,y=ie(_+Math.sin(x)*v,s*(.66+(this.camH||0)),Math.cos(x)*v),E=ie(_,s*(((f=this.lowT)!=null?f:.53)-(this.lift||0)*v/s),0),S=1-Math.exp(-t*(this.camK||3.2));this.camP.lerp(y,S),this.camT.lerp(E,S),this.zoom=Math.max(0,this.zoom-t*.9)}this.shake=Math.max(0,this.shake-t*2.6);let h=this.shake*this.shake*s*.05;this.cam.position.set(this.camP.x+Ye(-h,h),this.camP.y+Ye(-h,h),this.camP.z),this.cam.lookAt(this.camT.x+Ye(-h,h)*.5,this.camT.y+Ye(-h,h)*.5,this.camT.z)}dist(t,e){let n=Math.tan(this.cam.fov*Math.PI/360);return Math.max(t/2/n,e/2/(n*this.cam.aspect))*1.06}project(t,e=1.05){let n=t.lie?t.wpos("spine_03").add(ie(0,t.scale*.25,0)):ie(t.wpos("head").x,Math.max(t.scale*.3,t.wpos("head").y+t.scale*.12),0);return n.project(this.cam),{x:(n.x+1)/2*this.W,y:(1-n.y)/2*this.Hh}}makeFx(){let t=this.q==="low"?160:420,e=new Ie;this.pn=t,this.pp=new Float32Array(t*3).fill(-99),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),e.setAttribute("position",new Ee(this.pp,3)),e.setAttribute("col",new Ee(this.pc,4)),e.setAttribute("sz",new Ee(this.ps,1));let n=new on({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*k/-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,c.a<.5?0.:.55,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}"});this.pm=n;let s=new Kr(e,n);s.frustumCulled=!1,s.renderOrder=6,this.s.add(s),this.pts=s,this.pl=Array.from({length:t},()=>({l:0,v:ie()})),this.pi=0,this.decals=[];let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff";for(let o=0;o<26;o++){let l=Ye(0,6.28),c=Math.pow(Math.random(),1.5)*46;a.beginPath(),a.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,Ye(2,18)*(1-c/64),0,7),a.fill()}this.dt=new Ci(r),this.dm=new he({color:"#3a0503",alphaMap:this.dt,transparent:!0,roughness:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}emit(t,e){var n,s;for(let r=0;r<e.n;r++){let a=this.pi=(this.pi+1)%this.pn,o=this.pl[a];o.m=o.l=Ye(.6,1.2)*(e.life||.7),o.v.set(Ye(-1,1),Ye(-1,1),Ye(-1,1)).multiplyScalar(e.spread||1).add(e.v||ie()).multiplyScalar(this.big*.55),o.g=(n=e.g)!=null?n:9,o.kind=e.kind,o.a=(s=e.a)!=null?s:1,o.grow=e.grow||0,this.pp.set([t.x,t.y,t.z],a*3);let l=e.c,c=Ye(.75,1.2);this.pc.set([l[0]*c,l[1]*c,l[2]*c,o.a],a*4),this.ps[a]=(e.s||.03)*Ye(.5,1.5)*this.big}}blood(t,e,n=16){this.emit(t,{n:n*2,c:[.3,.012,.008],s:.011,v:ie(e*1.6,.9,.3),spread:1.1,kind:"b",life:.9}),this.emit(t,{n:Math.ceil(n/3),c:[.3,.02,.01],s:.13,v:ie(e*.7,.2,0),spread:.35,a:.3,g:1,life:.3})}dust(t,e=10,n=1){this.emit(ie(t,.03*this.big,0),{n:e,c:this.o.weather==="snow"?[.8,.83,.87]:[.42,.34,.25],s:.3*n,v:ie(0,.5,0),spread:.9,a:.2,g:-.1,life:1.1,grow:1.2})}decal(t,e,n){if(this.decals.length>26)return;let s=new ve(new Je(1,1),this.dm);return s.rotation.set(-Math.PI/2,0,Ye(0,6.28)),s.position.set(t,.003*this.big+this.decals.length*2e-4,e),s.scale.setScalar(n),s.receiveShadow=!0,this.s.add(s),this.decals.push(s),s}particles(t){this.pm.uniforms.k.value=this.Hh*Math.min(2,window.devicePixelRatio||1)/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n=0;n<this.pn;n++){let s=this.pl[n];if(s.l<=0)continue;s.l-=t,s.v.y-=s.g*t*this.big*.55;let r=n*3;this.pp[r]+=s.v.x*t,this.pp[r+1]+=s.v.y*t,this.pp[r+2]+=s.v.z*t,s.grow&&(this.ps[n]*=1+t*s.grow,s.v.multiplyScalar(1-t*1.5)),s.kind==="b"&&this.pp[r+1]<.004&&(Math.random()<.35&&this.decal(this.pp[r],this.pp[r+2],this.big*Ye(.03,.09)),s.l=0),this.pc[n*4+3]=s.a*Math.min(1,s.l/s.m*2),s.l<=0&&(this.pp[r+1]=-99)}let e=this.pts.geometry.attributes;e.position.needsUpdate=e.col.needsUpdate=e.sz.needsUpdate=!0}stop(t=.07,e=.04){this.ts=e,this.slow=t}guard(t,e=.25){if(!(t.ko||t.beg||t.gone)&&(t.ik.length=0,t.slump=t.tired?.5:0,t.lowSet=null,t.y=0,t.lie=0,t.onStep=t.post=null,t.f.root.rotation.z=0,t.lookT=1,t.play(t.hurt?"hurt":"guard",{fade:e,speed:t.hurt?.8:.6}),t.breath=2.2,t.breathA=t.tired?3:1.2,t.wk&&!t.hurt&&!t.brk.arm[t.f.stump.arm[0]?1:0])){let n=t.f.stump.arm[0]?"l":"r",s={chain:tn(n),target:ie(),w:0,g:1};t.ik=[s],t.onStep=r=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.1)*.008;s.target.set(a.x+t.dir*t.scale*(.15+o),a.y-t.scale*(.055-o),(n==="r"?1:-1)*t.dir*t.scale*.095),s.w=Math.min(.92,s.w+r*4)}}}toHome(t,e=2.6){t.tx=t.home,t.spd=e}intro(t){this.mode="run",this.introD=t;let{A:e,B:n}=this;[e,n].forEach(s=>{let r=s.int<=10;s.play("run",{fade:0,root:0,speed:r?1.25:s.slowK*1.05}),s.t=Math.random(),r&&(s.slump=1.5),s.lookT=.6;let a=s.side*this.gap0*1.05;this.tween(t,o=>{s.base.x=hn.lerp(s.x0,a,o);let l=Math.floor(this.now/.34);s.st0!==l&&(s.st0=l,We.play("step"),this.dust(s.base.x,2,.6))})}),this.after(t,()=>{this.mode==="run"&&this.settle()})}settle(){this.mode=null,[this.A,this.B].forEach(t=>{t.name==="run"&&!t.busy&&this.guard(t,.2)})}sp(t,e){let n={head:"head",chest:"spine_03",gut:"spine_01",knee:"calf_l",groin:"pelvis"}[e]||"spine_03",s=t.wpos(n);return e==="head"&&(s.y+=t.scale*.045),e==="chest"&&(s.y+=t.scale*.03),s}strike(t,e,n,s={}){let r=t.foe,a=Ue.clips[e],o=(s.speed||1)*t.slowK,l=s.t0||0,c=(a.c-l)/o,h=s.end||a.e,f=/^hand/.test(h)?tn(h.slice(-1)):qd(h.slice(-1)),u=Wh(t,e),d=r.scale*(n==="head"?.052:.07),p=t.wk&&s.weapon?t.scale*.2:t.scale*.018,_=this.sp(r,n),m=_.x-t.dir*(u.z+d+p);t.busy=!0,t.play(e,{fade:Math.min(.14,c*.5),t:l,speed:o});let g=t.base.x,v=s.miss?m-t.dir*t.scale*.06:m;t.tx=null,this.tween(c,S=>{t.base.x=hn.lerp(g,v,qe(S))});let x={chain:f,target:_.clone(),w:0};s.weapon&&t.wk||t.ik.push(x);let y=.13/o;t.onStep=()=>{let S=t.t-a.c;if(s.miss)x.target.set(_.x+t.dir*t.scale*.1,_.y,0);else{let w=this.sp(r,n);x.target.set(w.x-t.dir*(d+t.scale*.012),w.y,w.z*.6)}let A=Math.abs(_.y-u.y)/t.scale,M=nu(.35+A*2,.45,1)*(s.miss?.5:1);x.w=S<0?qe(1+S/(y*o*1.4))*M:qe(1-S/.2)*M},this.after(c,()=>{s.onHit&&s.onHit(this.sp(r,n)),s.miss||this.stop(s.crit?.13:.06)});let E=Math.max(.15,(a.dur-a.c)/o-.12);return this.after(c+E,()=>{t.busy=!1,!t.ko&&!t.beg&&!t.gone&&(this.guard(t,.28),this.toHome(t))}),c}react(t,e,n,s,r={}){if(t.ko)return;let a=e==="head"?"head":e==="knee"?"leg":e==="gut"||e==="groin"?"gut":"chest";t.hit(a,n*(a==="head"?1.05:1),Ye(-1,1));let o=t.scale*.1*n*nu(t.foe.scale/t.scale,.3,2.2);t.busy||n>1.15&&(t.busy=!0,t.ik.length=0,t.onStep=null,t.play(a==="gut"?"fold":"reel",{fade:.1}),this.after(.42,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.4)}));let l=t.base.x;t.tx=null,this.tween(.26,c=>{t.base.x=l+s*o*(1-Math.pow(1-c,2))},()=>{!t.ko&&!t.beg&&!t.gone&&!t.lie&&this.toHome(t,1.6)})}gore(t,e,n,s){var o;let r=t.f.u,a=Math.max(0,(o=t.hpf)!=null?o:1);t.wound=Math.min(1,(t.wound||0)+n/Math.max(60,t.h.maxhp||150)*.9+(s?.08:0)),e==="head"&&(r.uBloodF.value=Math.min(.72,r.uBloodF.value+.09+(s?.2:0))),r.uBlood.value=Math.min(.5,t.wound*.6),r.uDirt.value=Math.min(.7,r.uDirt.value+.015),r.uWet.value=Math.min(1,r.uWet.value+.05)}event(t,e){let{A:n,B:s}=this,r=t.by==="A"?n:t.by==="B"?s:null,a=t.target==="A"?n:t.target==="B"?s:null,o=()=>e&&e();if(this.mode==="run"&&t.kind!=="info"&&t.kind!=="weather"&&t.kind!=="charge"&&this.settle(),a&&t.dmg!=null){let c=a===n?this.o.me.maxhp:this.o.foe.maxhp;a.hpf=(a===n?t.hpA:t.hpB)/c}if(r&&a&&r!==a&&(["hit","crit","counter","miss"].includes(t.kind)||t.kind==="kill"&&t.move))return this.attack(t,r,a,o);switch(t.kind){case"info":case"weather":return o(),t.kind==="info"?.75:1.15;case"charge":return this.charge(t,r,a,o);case"gp":return this.pound(t,r,a,o);case"escape":return this.escape(t,r,a,o);case"hair":return this.hair(t,r,a,o);case"tangle":return this.tangle(t,r,a,o);case"sand":case"stone":return this.throwIt(t,r,a,o);case"self":return a.busy=!0,a.ik.length=0,a.onStep=null,a.lookT=0,a.tx=null,a.play("slip",{fade:.12,t:.28,speed:1.15,root:.5,end:1.25}),this.after(.62,()=>{o(),We.play("fall",.8),this.shake=.6,this.dust(a.base.x,12),a.f.u.uDirt.value=Math.min(1,a.f.u.uDirt.value+.3),a.lie=1}),this.after(1.25,()=>this.rise(a)),2.5;case"stun":return o(),t.groin?this.groin(a,1.3):(a.play("hurt",{fade:.25}),a.hit("head",.5,Ye(-1,1)),a.slump=.8,this.after(1,()=>this.guard(a,.3))),1.25;case"tired":return o(),a.tired=1,a.play("hurt",{fade:.3}),a.breath=9,a.breathA=5,this.after(1.25,()=>{a.tired=0,this.guard(a,.35)}),1.45;case"blind":return o(),this.eyes(a,1.1),1.25;case"env":return o(),a.hit("gut",.35),t.word==="덜덜"&&(a.tremble=1),this.after(.8,()=>a.tremble=0),t.word==="뚝"&&this.blood(a.wpos("spine_03"),a.side,6),.85;case"bolt":return o(),We.play("thunder"),this.flash=1,a.tremble=3,a.busy=!0,a.play("reel",{fade:.06}),this.shake=1,this.emit(a.wpos("head"),{n:40,c:[1.6,1.7,2.2],s:.035,spread:2.4,life:.4}),a.f.u.uDirt.value=1,this.after(1.1,()=>{a.tremble=0,a.busy=!1,this.guard(a,.4)}),1.7;case"guts":return o(),a.play("hurt",{fade:.15}),a.hit("gut",1.1),this.zoom=1,this.after(.85,()=>{a.hit("chest",-.6),this.guard(a,.3)}),1.5;case"peace":return o(),[n,s].forEach(c=>{c.gone=!1,c.ik.length=0,c.busy=!0,c.play("idle",{fade:.5})}),t.broken?this.after(.8,()=>[n,s].forEach(c=>{c.yaw=c.side<0?-Math.PI/2:Math.PI/2,c.lookT=0,c.play("limp",{fade:.4,root:0}),c.tx=c.side*this.RR*2,c.spd=.8})):this.after(.6,()=>[n,s].forEach(c=>{c.ik.push({chain:tn("r"),target:ie(),w:0});let h=c.ik[0];c.onStep=()=>{let f=c.foe.wpos("upperarm_l");h.target.copy(f),h.w=Math.min(.9,h.w+.03)},c.tx=c.side*(n.scale+s.scale)*.13,c.spd=1})),2.6;case"flee":return this.flee(r,o);case"kill":{if(this.mt){let c=a;return o(),c.ko=1,c.ik.length=0,c.tremble=0,c.play("fallback",{fade:.3,t:1.9}),this.after(.5,()=>this.dismount(!0)),this.pool(c),this.arena.cheer(1.2),1.8}return!r&&/벼락/.test(t.text||"")&&(this.flash=1,this.emit(a.wpos("head"),{n:50,c:[1.6,1.7,2.2],s:.035,spread:2.6,life:.4})),o(),this.die(a,a.side,.6),2.2}default:return o(),1}}attack(t,e,n,s){let r=t.kind==="kill",a=t.kind==="crit",o=t.kind==="miss",l=t.kind==="counter",c=t.weapon&&e.wk,h=c?"w":t.move||"punch",f=t.part||"",u={head:"head",kick:"chest",slam:"chest",bite:"chest",w:"chest",punch:Math.random()<.72?"head":"gut"}[h]||"chest";/턱|코|얼굴|이마/.test(f)?u="head":/명치/.test(f)?u="gut":/무릎|다리/.test(f)?u="knee":/낭심/.test(f)?u="groin":/팔|갈비/.test(f)&&(u="chest"),h==="w"&&Math.random()<.5&&(u="head"),n.scale<e.scale*.55&&(u==="gut"||u==="chest")&&(u="head"),n.scale>e.scale*1.9&&u==="head"&&(u="gut"),n.scale>e.scale*2.6&&(u="knee");let d=(a||r?1.45:.85)*(h==="slam"||h==="w"?1.2:1),p=a||r,_=E=>{if(s(),o){We.play("whoosh",.8);return}if(We.play(h==="w"?e.wk==="club"||e.wk==="maul"?"heavy":"blade":p||h==="slam"||h==="head"?"heavy":"punch",p?1:.75),(t.brk||/뼈|무릎/.test(f))&&We.play("bone"),p&&We.play("splat"),this.blood(E,e.dir,(p?26:9)*(h==="w"?1.5:1)),this.gore(n,u,t.dmg||10,a),this.shake=Math.max(this.shake,p?1:.45),p&&(this.zoom=1),t.brk&&this.breakLimb(n,t.brk),r){this.beggar(t)?this.beg(n):(this.stop(.5,.22),this.die(n,e.dir,d));return}if(t.groin){this.react(n,"gut",1,e.dir),this.after(.18,()=>this.groin(n,1.9));return}this.react(n,u,d,e.dir),this.arena.cheer(p?1:.25)};if(o&&this.after(.12,()=>this.dodge(n)),h==="head")return this.butt(e,n,_,o,p);if(h==="slam")return this.ram(e,n,_,o,p);if(h==="bite")return this.bite(e,n,_,o);let m,g={miss:o,crit:p,onHit:_,weapon:!!c},v=e.f.stump.arm,x=e.f.stump.leg;if(h==="w")m=Ls(["chop","slash","slash2"]),g.end="hand_"+(v[0]?"l":"r"),g.speed=1.1,g.t0=m==="chop"?0:m==="slash"?.12:.05;else if(h==="kick")m=x[1]?"kickr":x[0]?"kickl":Ls(["kickl","kickr"]),g.t0=.12,g.speed=1.12;else if(m=Ls(l?["cross2","hookl"]:p?["hook","cross","cross2"]:["jab","jab","cross","cross2","hookl","combo"]),v[0]&&/cross|hook$|combo/.test(m)&&(m="jab"),v[1]&&/jab|hookl/.test(m)&&(m="cross2"),m==="hook"&&(g.t0=.22),m==="combo"&&!o){let E=Ue.clips.combo;this.after(E.c2/e.slowK,()=>{if(!e.busy||n.ko||n.beg)return;let S=this.sp(n,"head");this.blood(S,e.dir,6),n.hit("head",.7,Ye(-1,1)),this.shake=.4,this.stop(.05)})}return this.strike(e,m,u,g)+(p?1.15:l?.75:.62)+(r?1.2:0)+(t.groin?1.2:0)}dodge(t){if(t.busy||t.ko||t.beg)return;t.busy=!0;let e=t.base.x;Math.random()<.45&&!t.f.stump.leg.some(n=>n)?t.play("duck",{fade:.12,t:.12,speed:1.7,end:1.1}):t.play("reel",{fade:.12}),this.tween(.3,n=>{t.base.x=e+t.side*t.scale*.13*qe(n)}),this.after(.6,()=>{t.busy=!1,t.ko||(this.guard(t,.3),this.toHome(t))})}hold(t,e,n,s){t.ik=[{chain:tn("l"),target:ie(),w:0,b:n},{chain:tn("r"),target:ie(),w:0,b:s}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=r=>{t.ik.forEach(a=>{let o=e.wpos(a.b[0]);a.target.set(o.x-t.dir*e.scale*(a.b[2]||0),o.y+e.scale*(a.b[1]||0),o.z),a.w=Math.min(a.mx||1,a.w+r*7)})}}near(t,e,n,s){let r=t.base.x,a=e.base.x-t.dir*n;t.tx=null,this.tween(s,o=>t.base.x=hn.lerp(r,a,qe(o)))}butt(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;return this.near(t,e,a*.29,.34),t.play("butt0",{fade:.3}),s||this.hold(t,e,["upperarm_r",.02],["upperarm_l",.02]),this.after(.42,()=>{t.play("butt1",{fade:.13}),this.near(t,e,a*(s?.26:.2),.12),this.after(.1,()=>{let o=this.sp(e,"head");n(o),s||this.stop(r?.13:.07),t.hit("head",.35)}),this.after(.42,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),r?1.75:1.35}ram(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;t.play("ram0",{fade:.2}),t.ik=[{chain:tn("l"),target:ie(),w:.8},{chain:tn("r"),target:ie(),w:.8}],t.onStep=()=>{let l=t.wpos("spine_03");t.ik[0].target.set(l.x+t.dir*t.scale*.13,l.y-t.scale*.05,-t.side*t.scale*-.03),t.ik[1].target.set(l.x+t.dir*t.scale*.12,l.y-t.scale*.09,t.side*t.scale*-.03)};let o=t.base.x;return this.tween(.22,l=>t.base.x=o+t.side*t.scale*.12*qe(l),()=>{t.play("ram1",{fade:.13}),this.near(t,e,a*(s?.02:.2),.17),this.dust(t.base.x,5),this.after(.15,()=>{let l=this.sp(e,"chest");n(l),s||(this.stop(r?.13:.08),this.dust(e.base.x,6))}),this.after(.5,()=>{t.busy=!1,this.guard(t,.35),this.toHome(t)})}),r?1.8:1.4}bite(t,e,n,s){t.busy=!0;let r=(t.scale+e.scale)/2;return this.near(t,e,r*.24,.32),t.play("grab",{fade:.25}),s||this.hold(t,e,["upperarm_r",0],["upperarm_l",0]),this.after(.42,()=>{t.play("butt1",{fade:.2}),this.after(.14,()=>{if(n(this.sp(e,"chest").setY(this.sp(e,"head").y-e.scale*.09)),!s)for(let a=1;a<4;a++)this.after(a*.13,()=>{t.hit("head",.5,a%2?1:-1),e.hit("chest",.35,a%2?1:-1)})}),this.after(.75,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),1.6}groin(t,e){t.busy=!0,t.tx=null,t.play("groin",{fade:.16}),t.ik=[{chain:tn("l"),target:ie(),w:0},{chain:tn("r"),target:ie(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.lookT=0,t.tremble=.3,t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("pelvis");s.target.set(a.x+t.dir*t.scale*.1,a.y-t.scale*.02,(r?-1:1)*t.scale*.02*-t.side),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,t.tremble=0,!t.ko&&!t.beg&&this.guard(t,.4)})}eyes(t,e){t.busy=!0,t.play("hurt",{fade:.15}),t.lookT=0,t.ik=[{chain:tn("l"),target:ie(),w:0},{chain:tn("r"),target:ie(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("head");s.target.set(a.x+t.dir*t.scale*(.085+.008*Math.sin(this.now*22+r)),a.y+t.scale*(.03+.008*Math.sin(this.now*19)),(r?-1:1)*-t.side*t.scale*.03),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.3)})}rise(t){t.ko||(t.lie=1,t.play("getup",{fade:.35,t:.55,speed:2.6,root:.3,end:3.45}),this.after(1.05,()=>{t.busy=!1,t.lie=0,this.guard(t,.3),this.toHome(t)}))}charge(t,e,n,s){let r=Math.max(.05,(this.introD||0)-this.now);e.busy=!0;let a=()=>{this.mode==="run"&&(this.mode=null),n.name==="run"&&this.guard(n,.18);let c=(e.scale+n.scale)/2;if(t.move==="fly"&&!e.f.stump.leg.some(h=>h)){let h=Ue.clips.fly,f=1*e.slowK,u=0,d=(h.c-u)/f,p=Wh(e,"fly");p.z-=Ue.clips.fly.r[Math.round(h.c*30)*4+2]/4e3*e.f.leg*e.scale/e.f.H;let _=this.sp(n,n.scale>e.scale*1.5?"gut":"chest");e.play("fly",{fade:.12,t:u,speed:f,root:0}),e.lookT=.3;let m=e.base.x,g=_.x-e.dir*(p.z+n.scale*.06)+(t.hit?0:e.dir*e.scale*.25),v={chain:qd("r"),target:_.clone(),w:0};return t.hit&&(e.ik=[v]),e.onStep=()=>{let x=e.t-h.c;v.target.copy(this.sp(n,"chest")),v.w=x<0?qe(1+x/.2)*.85:qe(1-x/.15)*.85},this.tween(d,x=>e.base.x=hn.lerp(m,g,x)),t.hit||this.after(d-.2,()=>this.dodge(n)),this.after(d,()=>{s(),We.play(t.hit?"heavy":"whoosh"),t.hit?(this.blood(_,e.dir,14),this.gore(n,"chest",t.dmg||12,1),this.shake=1,this.zoom=.8,this.stop(.16),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext)):this.crash(e,t)}),this.after(d+(h.dur-h.c)/f-.1,()=>{t.hit&&(e.busy=!1,this.guard(e,.3),this.toHome(e))}),d+(t.hit?1.95:2.4)}return t.move==="takedown"?(e.play("dive",{fade:.2}),this.near(e,n,c*.22,.28),e.ik=[{chain:tn("l"),target:ie(),w:0},{chain:tn("r"),target:ie(),w:0}],e.onStep=h=>e.ik.forEach((f,u)=>{let d=n.wpos("pelvis");f.target.set(d.x-e.dir*n.scale*.02,d.y+n.scale*.02,(u?1:-1)*e.dir*n.scale*.09),f.w=Math.min(1,f.w+h*6)}),this.after(.3,()=>{if(t.hit)this.shake=.9,We.play("heavy",.8),this.mount(e,n),this.after(.42,s);else{s(),n.hit("gut",.6),e.hit("chest",.8);let h=e.base.x;this.tween(.35,f=>e.base.x=h+e.side*e.scale*.3*qe(f)),this.after(.4,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}}),t.hit?1.35:1.4):(e.play("ram1",{fade:.18}),this.near(e,n,c*(t.hit?.2:-.35),.26),t.hit||this.after(.05,()=>this.dodge(n)),this.after(.24,()=>{s(),We.play(t.hit?"heavy":"whoosh"),t.hit?(this.shake=1,this.zoom=.8,this.stop(.16),this.dust(n.base.x,14),this.gore(n,"chest",t.dmg||12,1),this.blood(this.sp(n,"head"),e.dir,8),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext),this.after(.45,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})):this.crash(e,t)}),t.hit?2.2:2.6)},o=0,l=Math.max(0,r-.32);return this.after(l,()=>{o=a()}),l+(t.move==="takedown"?1.4:t.hit?2.35:2.75)}crash(t,e){t.ik.length=0,t.onStep=null,t.lookT=0,t.play("slip",{fade:.12,t:.62,speed:1.1,root:.25,end:1.3}),t.lie=1,this.shake=.7,this.dust(t.base.x,14),t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.4);let n=t.base.x;this.after(.95,()=>{this.rise(t)})}down(t,e,n=!0){t.busy=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.tx=null;let s=t.base.x;t.play("fallback",{fade:.1,t:.12,speed:1.5,root:0,end:1.2}),this.tween(.55,r=>{t.base.x=s+e*t.scale*.42*(1-Math.pow(1-r,2)),t.y=Math.sin(r*Math.PI)*t.f.leg*.22},()=>{We.play("fall",.8),this.dust(t.base.x+e*t.scale*.3,14),this.shake=Math.max(this.shake,.6),t.lie=1,t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.3)}),this.after(.85,()=>{!t.ko&&n&&this.rise(t)})}die(t,e,n=1){if(!t.ko){if(t.ko=1,t.busy=!0,t.ik.length=0,t.onStep=null,t.tremble=0,t.lookT=0,t.lookW*=.3,t.tx=null,t.slump=0,t.lie)t.play("fallback",{fade:.4,t:1.95});else if(t.kn){t.play("fallback",{fade:.28,t:.52,speed:.9,root:0});let s=t.base.x;this.tween(.5,r=>{t.base.x=s+e*t.scale*.16*r},()=>{t.lie=1,this.shake=.6,this.dust(t.base.x+e*t.scale*.25,10)})}else{let s=t.base.x,r=Math.random()<.3;t.play(r?"slip":"fallback",{fade:.12,t:r?.42:.1,speed:r?1:1.2,root:0}),this.tween(.62,a=>{t.base.x=s+e*t.scale*(.2+.22*n)*(1-Math.pow(1-a,2)),t.y=Math.sin(a*Math.PI)*t.f.leg*.13*n},()=>{t.lie=1,We.play("fall"),this.shake=.8,this.dust(t.base.x+e*t.scale*.25,18)}),t.f.wpn&&this.dropWeapon(t,e),r&&this.after(1.25,()=>t.play("fallback",{fade:.8,t:1.95,root:0}))}this.after(.95,()=>this.pool(t)),this.arena.cheer(1.6),We.play("cheer",1.1),this.tween(1.6,s=>{this.orbit=t.side*.34*qe(s),this.lowT=.53-.14*qe(s)})}}pool(t){let e=t.wpos("spine_03"),n=t.wpos("head"),s=this.decal(hn.lerp(e.x,n.x,.6),e.z+t.scale*.03,.01);s&&this.tween(4,r=>s.scale.setScalar(t.scale*.62*Math.sqrt(r)+.01)),t.f.u.uPale.value=.35}dropWeapon(t,e){let n=t.f.wpn;n.updateWorldMatrix(!0,!1),We.play("blade",.25);let s=ie(),r=new Ge,a=ie();n.matrixWorld.decompose(s,r,a),this.s.add(n),n.position.copy(s),n.quaternion.copy(r),n.scale.copy(a),t.f.wpn=null;let o=ie(e*Ye(.4,1),2.1,Ye(.2,.8)).multiplyScalar(t.scale*.7),l=ie(0,0,-e).normalize(),c=9.8*t.scale*.5,h=Ye(6,10),f=!1,u=this.now;this.tween(2,()=>{let d=Math.min(.05,this.now-u);if(u=this.now,!f&&(o.y-=c*d,n.position.addScaledVector(o,d),n.quaternion.premultiply(new Ge().setFromAxisAngle(l,h*d)),n.position.y<t.scale*.02))if(n.position.y=t.scale*.02,o.y<-1*t.scale*.4)o.y*=-.28,o.x*=.5,o.z*=.5,h*=.4;else{f=!0;let p=ie(0,1,0).applyQuaternion(n.quaternion);p.y=0,p.normalize(),n.quaternion.setFromRotationMatrix(new ee().makeBasis(ie().crossVectors(p,ie(0,1,0)).normalize(),p,ie(0,-1,0).multiplyScalar(-1)))}})}breakLimb(t,e){let n=e.i?"l":"r";t.brk[e.t][e.i]=1;let s=(e.t==="arm"?"lowerarm_":"calf_")+n,r=t.f.bone(s),a=t.post;t.limp=(t.limp||[]).concat([[e.t,n]]),t._lu||(t._lu=t.update,t.update=o=>{if(t._lu.call(t,o),!t.ko){for(let[l,c]of t.limp)if(l==="arm"){let h=t.f.bone("upperarm_"+c),f=t.f.bone("lowerarm_"+c),u=Math.sin(this.now*3)*.08;h.quaternion.slerp(new Ge().setFromEuler(new Ne(u,0,(c==="l"?-1:1)*.62)),.85),f.quaternion.slerp(new Ge().setFromEuler(new Ne(.5,0,(c==="l"?1:-1)*.5)),.85),h.updateMatrixWorld(!0)}}}),e.t==="leg"&&(t.hurt=1)}mount(t,e){this.mt={a:t,t:e};let n=e.scale;e.busy=t.busy=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.lie=1;let s=e.base.x;e.play("fallback",{fade:.12,t:.2,speed:1.9,root:0,end:1.25}),this.tween(.4,r=>e.base.x=s+t.dir*n*.2*qe(r),()=>{this.dust(e.base.x+t.dir*n*.3,14),this.shake=.8}),this.after(.25,()=>{t.ik.length=0,t.onStep=null,t.play("mount",{fade:.25}),t.lowSet=["foot_l","foot_r","calf_l","calf_r","ball_l","ball_r"];let r=t.base.x;this.tween(.28,a=>{let o=e.wpos("pelvis").x;t.base.x=hn.lerp(r,o+t.dir*t.scale*.02,qe(a))}),t.lookT=0}),this.after(.55,()=>{this.mt&&(e.ik=[{chain:tn("l"),target:ie(),w:0},{chain:tn("r"),target:ie(),w:0}],e.onStep=r=>e.ik.forEach((a,o)=>{let l=e.wpos("head");a.target.set(l.x-t.dir*n*-.02,l.y+n*(.1+.012*Math.sin(this.now*13+o*2)),(o?-1:1)*n*.05),a.w=Math.min(.95,a.w+r*5)}),t.ik=[{chain:tn("l"),target:ie(),w:.8},{chain:tn("r"),target:ie(),w:.8}],t.gs=0,t.onStep=()=>{let r=t.wpos("spine_03"),a=e.wpos("head");t.ik.forEach((o,l)=>{var d,p;let c=this.now-((p=(d=t.gt)==null?void 0:d[l])!=null?p:-9),h=ie(r.x+t.dir*t.scale*.1,r.y+t.scale*.13,(l?1:-1)*t.scale*.1*t.dir),f=ie(a.x-t.dir*0,a.y+n*.06,a.z),u=c<0?0:c<.16?qe(c/.16):c<.42?1-qe((c-.16)/.26):0;o.target.lerpVectors(h,f,u)})})}),this.fcx=e.base.x,this.lowT=.36}pound(t,e,n,s){if(!this.mt)return s(),.6;let r=2;e.gt=e.gt||[];for(let a=0;a<r;a++)this.after(a*.3,()=>{e.gs^=1,e.gt[e.gs]=this.now,e.hit("gut",.35,e.gs?1:-1),this.after(.15,()=>{a===0&&s(),We.play("punch",.85);let o=n.wpos("head").add(ie(0,n.scale*.05,0));this.blood(o,e.dir,9),n.hit("head",.7,e.gs?1:-1),this.gore(n,"head",(t.dmg||10)/r,0),this.shake=.55,this.stop(.045),this.arena.cheer(.5)})});return .78}dismount(){let t=this.mt;if(!t)return;this.mt=null,this.fcx=null,this.lowT=void 0;let{a:e,t:n}=t;e.ik.length=0,e.onStep=null,e.lowSet=null,e.busy=!1,this.guard(e,.45);let s=n.wpos("pelvis").x;e.tx=s+e.side*(e.scale+n.scale)*.3,e.spd=2.5,e.home=e.tx}escape(t,e,n,s){if(s(),!this.mt)return 1;let r=e,a=n;return r.ik.length=0,r.onStep=null,this.shake=.5,a.home=a===this.A?this.home[0]:this.home[1],r.home=r===this.A?this.home[0]:this.home[1],this.dismount(),a.home=a===this.A?this.home[0]:this.home[1],this.toHome(a,3),this.rise(r),1.35}hair(t,e,n,s){s(),this.tg={a:e,t:n},e.busy=n.busy=!0;let r=(e.scale+n.scale)/2;this.near(e,n,r*.43,.3),e.play("grab",{fade:.25}),this.hold(e,n,["head",.05,.02],["head",.07,-.01]),n.play("drag",{fade:.3}),n.lookT=0,this.after(.35,()=>{this.hold(n,e,["lowerarm_r",0],["lowerarm_l",0]),n.ik.forEach(o=>o.mx=.75),this.shake=.5});let a=e.base.x;return 1.35}tangle(t,e,n,s){this.tg||this.hair(t,e,n,()=>{});let r=Ls([-1,1]),{A:a,B:o}=this,l=a.base.x,c=o.base.x;this.tween(.4,f=>{let u=Math.sin(f*Math.PI)*r*.07*this.big;a.base.x=l+u,o.base.x=c+u}),this.after(.16,()=>{s(),We.play("punch",.6),e.hit("gut",.5,r),n.hit("head",1,r),this.blood(this.sp(n,"head"),e.dir,5),this.gore(n,"head",t.dmg||5,0),this.shake=.4}),clearTimeout(0);let h=this.tgId=(this.tgId||0)+1;return this.after(1.05,()=>{this.tgId===h&&this.untangle()}),.95}untangle(){this.tg&&(this.tg=null,[this.A,this.B].forEach(t=>{t.busy=!1,!t.ko&&!t.beg&&(this.guard(t,.3),this.toHome(t))}))}throwIt(t,e,n,s){e.busy=!0;let r=t.kind==="sand",a=Ue.clips.throwr;return e.ik.length=0,e.play("duck",{fade:.2,t:.25,speed:1.6,end:.75}),this.after(.42,()=>{r&&this.dust(e.base.x+e.dir*e.scale*.12,5,.7),e.play("throwr",{fade:.16,t:.1,speed:1.25})}),this.after(.42+(a.c-.1)/1.25,()=>{let o=e.wpos("hand_r"),l=this.sp(n,"head");if(t.hit||(l.x+=e.dir*n.scale*.3,l.y+=n.scale*.12,this.dodge(n)),r)this.emit(o,{n:60,c:[.55,.43,.28],s:.02,v:l.clone().sub(o).multiplyScalar(2.6/(this.big*.55)).add(ie(0,.6,0)),spread:.38,g:4,life:.5}),this.emit(o,{n:10,c:[.5,.4,.28],s:.16,v:l.clone().sub(o).multiplyScalar(2/(this.big*.55)),spread:.25,g:1,life:.6,a:.3}),this.after(.32,()=>{s(),t.hit&&(n.hit("head",.8),this.eyes(n,1))});else{let c=new ve(new ea(e.scale*.028),new he({color:"#77736b",roughness:1}));c.castShadow=!0,this.s.add(c),this.tween(.26,h=>{c.position.lerpVectors(o,l,h),c.position.y+=Math.sin(h*Math.PI)*e.scale*.07,c.rotation.x+=.4},()=>{if(s(),t.hit){this.blood(l,e.dir,14),this.gore(n,"head",t.dmg||8,1),this.react(n,"head",t.stun?1.4:.9,e.dir),this.shake=.5,this.stop(.06);let h=ie(-e.dir*.6*e.scale,.5*e.scale,.3*e.scale),u=this.now;this.tween(1.2,()=>{let d=this.now-u;u=this.now,h.y-=6*e.scale*d,c.position.addScaledVector(h,d),c.position.y<e.scale*.02&&(c.position.y=e.scale*.02,h.set(0,0,0))})}})}}),this.after(1.35,()=>{e.busy=!1,this.guard(e,.3)}),1.95}flee(t,e){this.mt&&this.dismount(),e(),t.gone=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.busy=!0;let n=t.yaw,s=n+Math.PI;this.tween(.3,a=>t.yaw=hn.lerp(n,s,qe(a))),t.play("run",{fade:.2,root:0,speed:1.2*t.slowK}),t.tx=t.side*this.RR*6,t.spd=6.4,this.fcx=0;let r=t.foe;return this.after(.5,()=>{r.play("cheer",{fade:.3,t:.1}),r.lookT=1,this.arena.cheer(1.2)}),2.4}beggar(t){let e=this.o.mercy;return e&&t.target===(e===!0?"B":e)}beg(t){if(t.ko)return;t.beg=1,t.busy=!0,t.tx=null,t.ik.length=0,t.onStep=null,this.mt&&this.dismount(),t.play("reel",{fade:.1}),this.after(.35,()=>{t.play("kneel",{fade:.45}),t.kn=1,this.after(.4,()=>this.dust(t.base.x,6)),t.tremble=0,t.lookT=1,t.ik=[{chain:tn("l"),target:ie(),w:0},{chain:tn("r"),target:ie(),w:0}],t.wk&&t.f.wpn&&this.dropWeapon(t,t.side),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.6)*.02;s.target.set(a.x+t.dir*t.scale*(.2+o),a.y+t.scale*(.07+o),(r?-1:1)*-t.side*t.scale*.016),s.w=Math.min(1,s.w+n*3)})});let e=t.foe;this.after(1,()=>{e.busy||(e.tx=t.base.x-e.dir*(e.scale+t.scale)*.27,e.spd=1.1),this.camH=.05,this.zoom=0})}mercy(t,e){let n=this.A.beg?this.A:this.B,s=n.foe;if(!n.beg){e&&e();return}if(n.tremble=0,t){n.beg=0,n.ik.length=0,n.onStep=null,s.play("idle",{fade:.4}),n.play("bow",{fade:.4}),this.after(1.1,()=>{this.flee(n,()=>{}),e&&e()});return}s.ik.length=0;let r=s.wk?"chop":"hook";this.strike(s,r,"head",{weapon:!!s.wk,crit:!0,onHit:a=>{n.beg=0,this.blood(a,s.dir,50),this.gore(n,"head",80,1),this.shake=1.2,this.stop(.6,.2),this.die(n,s.dir,.5),e&&e()}})}cut(t=[]){this.queue.length=0,this.fx.length=0,this.mode=null,this.mt=this.tg=null,this.fcx=null,this.lowT=void 0,this.ts=1,this.slow=0,[this.A,this.B].forEach(e=>{e.ko=e.beg=0,e.busy=!1,e.gone=!1,e.ik.length=0,e.onStep=e.post=null,e.tx=null,e.lowSet=null,e.tremble=0,e.tired=0,e.slump=0,e.lie=0,e.kn=0,e.y=0,e.yaw=e.side<0?Math.PI/2:-Math.PI/2,e.home=e===this.A?this.home[0]:this.home[1],e.base.set(e.home,0,0)}),t.forEach(e=>{let n=e.target==="A"?this.A:e.target==="B"?this.B:null;n&&(e.brk&&this.breakLimb(n,e.brk),e.dmg&&e.hpA!=null&&(n.hpf=n===this.A?e.hpA/this.o.me.maxhp:e.hpB/this.o.foe.maxhp,this.gore(n,e.part==="턱"||/얼굴|코|이마/.test(e.part||"")?"head":"chest",e.dmg,e.kind==="crit")))}),[this.A,this.B].forEach(e=>this.guard(e,0)),this.camP.set(0,this.big*.66,this.dist(this.big*1.14,this.gap0+this.big*.75))}win(t){let e=t==="A"?this.A:this.B;if(e.ko||e.gone)return;e.busy=!0,e.ik.length=0,e.onStep=null,e.slump=0,e.lookT=0,this.arena.cheer(2),We.play("cheer",1.3),We.play("horn");let n=e.yaw,s=e.side<0?.5:-.5;this.after(.35,()=>{this.tween(.7,r=>e.yaw=hn.lerp(n,s,qe(r))),e.play(Ls(["flex","cheer"]),{fade:.4,t:.2,onEnd:()=>e.play("idle",{fade:.6})}),this.camK=1.6,this.fcx=e.base.x*.55+(e.foe.lie?e.foe.base.x*.45:0)})}dispose(){if(!this.dead){this.dead=!0,this.run=!1,cancelAnimationFrame(this.raf);try{[this.A,this.B].forEach(t=>t&&t.f.dispose()),this.arena&&this.arena.dispose(),this.s&&this.s.environment&&this.s.environment.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss())}catch{}}}};var Yd=(i,t)=>JSON.stringify([i.g,i.outfit||{},i.weapon&&i.weapon.kind,!!t]),ec=class{constructor(){this.views=new Set,this.cache=new Map,this.busy=!1,this.last=0}init(){if(this.r)return;let t=this.r=new Mr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0});t.outputColorSpace=Ve,t.toneMapping=vs,t.toneMappingExposure=1.16,t.shadowMap.enabled=!0,t.shadowMap.type=Pi;let e=this.s=new Ai;e.environment=jl(t,{sky:"#7f93ab",hor:"#e2b48a"}),e.environmentIntensity=.42;let n=this.k=new fi("#ffe9d0",2.7);n.position.set(-1.7,2.5,1.9),n.castShadow=!0,n.shadow.mapSize.setScalar(1024),Object.assign(n.shadow.camera,{left:-.8,right:.8,top:1.35,bottom:-.2,near:.1,far:7}),n.shadow.bias=-8e-4,n.shadow.normalBias=.006,n.shadow.radius=3;let s=new fi("#ff8f4a",1.9);s.position.set(1.8,1.3,-1.7);let r=new fi("#8fb4e8",1.1);r.position.set(-2,1,-2),e.add(n,s,r,new _s("#c6d0de","#5a4230",1.05));let a=new ve(new Je(4,4),new ua({opacity:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,e.add(a),this.floor=a,this.c=new Ze(22,1,.05,30)}async fighter(t,e,n,s){let r=Yd(t,e);if(this.cache.has(r)){let o=this.cache.get(r);return this.cache.delete(r),this.cache.set(r,o),o}let a=(async()=>{await Promise.all([_i(),ss()]);let o=await Tr(t,{q:s||"high",vis:n}),l=new is(o);return l.scale=1,l.play("idle",{fade:0}),l.lookW=0,e&&(o.u.uPale.value=.8,o.u.uDirt.value=.5),l})();for(this.cache.set(r,a),a.catch(()=>this.cache.delete(r));this.cache.size>4;){let o=this.cache.keys().next().value,l=this.cache.get(o);this.cache.delete(o),Promise.resolve(l).then(c=>{[...this.views].some(h=>h.a===c)||c.f.dispose()}).catch(()=>{})}return a}mount(t,e){let n=Object.assign({cv:t,yaw:e.mode==="bust"||e.mode==="thumb"?.28:.35,t:0},e);if(t._s=n,this.views.add(n),e.mode==="idle"||e.mode==="birth"){let s=null,r=0,a=0;t.style.touchAction="pan-y",t.addEventListener("pointerdown",l=>{s=l.clientX,r=n.yaw,a=0}),t.addEventListener("pointermove",l=>{if(s==null)return;let c=l.clientX-s;a=Math.max(a,Math.abs(c)),n.yaw=r+c*.012});let o=()=>{s!=null&&a<6&&n.a&&e.mode==="idle"&&(n.a.play("flex",{fade:.25,t:.15,speed:1.1,onEnd:()=>n.a&&n.a.play("idle",{fade:.5})}),n.onShout&&n.onShout()),s=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",()=>{s=null}),t.addEventListener("pointerleave",()=>{s=null})}if(e.mode==="thumb"&&window.IntersectionObserver){n.wait=!0;let s=new IntersectionObserver(r=>{r.some(a=>a.isIntersecting)&&(n.wait=!1,s.disconnect())},{rootMargin:"150px"});s.observe(t)}return!n.wait&&e.mode!=="thumb"&&this.load(n),n}async load(t){if(!t.loading){t.loading=!0;try{t.a=await this.fighter(t.h,t.dead,t.vis,t.mode==="thumb"?"low":"high"),t.cv.classList.add("ready"),t.onReady&&t.onReady()}catch(e){console.warn("전사 그리기 실패",e),t.failed=!0,t.onFail&&t.onFail(e)}}}warm(t){let e=document.createElement("canvas");this.draw({cv:e,stage:t.tick?t:Object.assign({tick(){},kick:0,h:1},t),w:64,hh:96,yaw:.3,mode:"roll"},performance.now(),.001)}roll(t,e){let n={cv:t,stage:e,a:e.a,h:e.d.h,yaw:.3,mode:"roll"};return t._s=n,t.classList.add("ready"),this.views.add(n),n}adopt(t,e){this.cache.set(Yd(t,!1),Promise.resolve(e))}draw(t,e,n){this.init(),t.stage&&(t.stage.tick(n),t.a=t.stage.actor);let s=t.cv,r=Math.min(t.stage?1.6:2,window.devicePixelRatio||1),a=Math.max(2,Math.round((t.w||s.clientWidth)*(t.w?1:r))),o=Math.max(2,Math.round((t.hh||s.clientHeight)*(t.w?1:r)));if(a<8||o<8)return!1;let l=t.a,c=t.mode==="bust"||t.mode==="thumb";(this.W!==a||this.Hh!==o)&&(this.r.setSize(a,o,!1),this.W=a,this.Hh=o),(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),l.yaw=t.yaw,l.base.set(0,0,0),l.scale=t.stage?t.stage.h*(1+.02*t.stage.kick):1,l.cu!==e?(l.update(n),l.cu=e):(l.f.root.rotation.y=t.yaw,l.f.root.updateMatrixWorld(!0));let h=this.c;if(h.aspect=a/o,c){let u=l.wpos("head"),d=t.mode==="thumb";h.fov=16;let p=(d?1.02:1.55)*Math.max(1,.8/h.aspect);h.position.set(u.x*.6,u.y+.02,p),h.lookAt(u.x*.75,u.y-(d?0:.055),0),this.floor.visible=!1}else{h.fov=20;let u=1.24,d=u/2/Math.tan(h.fov*Math.PI/360)*Math.max(1,.62/u/h.aspect);if(h.position.set(0,.62,d),h.lookAt(0,.53,0),this.floor.visible=!0,t.stage&&t.stage.zoom>.002){let p=t.stage.zoom,_=l.wpos("head"),m=_.y+.03*l.scale,g=Math.max(.7,.44/h.aspect)*l.scale;h.position.set(_.x*p,.62+(m-.62)*p,d+(g-d)*p),h.lookAt(_.x*p,.53+(m-.53)*p,0)}}h.updateProjectionMatrix(),this.s.add(l.f.root),this.r.render(this.s,h),this.s.remove(l.f.root);let f=s.getContext("2d");return f.clearRect(0,0,a,o),f.drawImage(this.r.domElement,0,0),t.drawn=!0,!0}tick(t){if(this.paused)return;let e=Math.min(.06,(t-this.last)/1e3),n=!1;for(let a of this.views)a.stage&&(n=!0);let s=Math.min(.16,(t-this.last)/1e3);if(e<(n?.012:.028))return;this.last=t;let r=0;for(let a of this.views){if(!a.cv.isConnected){this.views.delete(a);continue}if(a.failed||a.wait)continue;if(!a.a){a.mode==="thumb"&&!a.loading&&!this.busy&&(this.busy=!0,this.load(a).finally(()=>{this.busy=!1}));continue}if(a.mode==="thumb"){!a.drawn&&r++<1&&this.draw(a,t,.001)&&(a.a=null,this.views.delete(a));continue}if(a.static&&a.drawn)continue;let o=a.cv.getBoundingClientRect();o.bottom<-40||o.top>innerHeight+40||this.draw(a,t,a.stage?s:e)}}async bust(t,e,n,s){let r=await this.fighter(t,!1,s,"high"),a=document.createElement("canvas");return this.draw({cv:a,a:r,w:e,hh:n,yaw:.28,mode:"bust"},performance.now(),.001),a}free(){this.paused=!0;for(let[,t]of this.cache)Promise.resolve(t).then(e=>e.f.dispose()).catch(()=>{});this.cache.clear(),this.views.clear(),this.r&&(this.r.dispose(),this.r.forceContextLoss(),this.r=null,this.s=null,this.W=0)}resume(){this.paused=!1}};var Da=()=>new Promise(i=>setTimeout(i,12)),Qv=i=>i*i*(3-2*i),iu=.15,ty=.38;async function Zd(i,t){await Promise.all([_i(),ss()]),await Da();let e=async r=>{let a=await Tr(r,{q:"high",vis:{}});await Da();let o=new is(a);return o.scale=1,o.lookW=0,o.play("idle",{fade:0}),o},n=new su(i);n.a=await e(i.h);for(let r of i.hairs)n.hair.push(await e(r));let s=n.a.f;n.k0=jh(s,i.g0),await Da();for(let r of i.steps)if(r.geo)for(let a of[...r.cands,r.fin])a.k=jh(s,a.g),await Da();return i.steps.forEach(r=>r.cands.concat(r.fin).forEach(a=>{a.g.eyeColor&&r.eye&&(a.tex=s.eyeTex(a.g.eyeColor).t)})),t&&!t.paused&&(n.reset(),t.warm(n),await Da(),n.hair.forEach(r=>t.warm({actor:r,zoom:1}))),n.reset(),n}var su=class{constructor(t){this.d=t,this.hair=[],this.zoom=0,this.zt=0,this.h=.8,this.ht=.8,this.kick=0,this.i=-1,this.done=!1}get actor(){return this.show||this.a}reset(){let t=this.a.f,e=t.u;this.fin={tint:e.uTint.value.clone(),scalp:e.uScalp.value,stub:e.uStub.value,tat:e.uTat.value,scar:e.uScar.value,eye:t.meshes.find(n=>n.userData.it&&n.userData.it.id==="low-poly")},this.saved?this.fin=this.saved:(this.saved=this.fin,this.fin.eyeMap=this.fin.eye&&this.fin.eye.material.map),this.ka=this.kb=this.k0,this.t=1,Kl(t,this.k0,this.k0,1),e.uTat.value=0,e.uScar.value=0,e.uScalp.value=0,e.uStub.value=0,e.uPale.value=1,e.uTint.value.setRGB(.95,.95,.97),this.hairOn(!1),t.stumps.forEach(n=>this.stump(n,!1))}hairOn(t){let e=this.a.f;e.meshes.forEach(n=>{n.userData.tag==="hair"&&(n.visible=t)}),e.extra.visible=t}stump(t,e){t.b.scale.setScalar(e?.001:1),t.add.forEach(n=>n.visible=e)}play(t){this.cb=t,this.run=!0,this.wait=.5}to(t){let e=this.a.f,n=e.u,s=this.s;t.k&&(this.ka=this.kb,this.kb=t.k,this.t=0),s.skin&&(n.uPale.value=0,this.tf=n.uTint.value.clone(),this.tt=e.tintOf(t.g.skin),this.tk=0),t.tex&&this.fin.eye&&(this.fin.eye.material.map=t.tex),s.tall&&(this.ht=t.tall)}next(){this.i++;let t=this.s=this.d.steps[this.i];if(!t){this.end();return}this.j=0,this.zt=t.cam,this.cb.step(this.i,t),this.lead=Math.abs(this.zoom-this.zt)>.3?.34:.05,this.c=null}lock(){let t=this.a.f,e=t.u,n=this.s,s=this.fin;this.show=null,n.skin&&(this.tt=s.tint),n.key==="body"&&(e.uTat.value=s.tat),n.key==="face"&&(e.uScar.value=s.scar),n.key==="arm"&&t.stumps.forEach(r=>r.arm&&this.stump(r,!0)),n.key==="leg"&&t.stumps.forEach(r=>!r.arm&&this.stump(r,!0)),n.eye&&s.eye&&(s.eye.material.map=s.eyeMap),n.hair&&(this.hairOn(!0),e.uScalp.value=s.scalp,e.uStub.value=s.stub),this.kick=1,this.hold=ty,this.cb.lock(this.i,n)}end(){this.run=!1,this.done=!0,this.a.f.u.uTint.value.copy(this.fin.tint),this.zt=0,this.ht=1,this.cb.done()}finish(){let t=this.a.f,e=t.u,n=this.fin,s=this.d.steps.filter(r=>r.geo).pop();this.show=null,this.tk=1,this.tt=null,Kl(t,s.fin.k,s.fin.k,1),this.ka=this.kb=s.fin.k,this.t=1,e.uPale.value=0,e.uTint.value.copy(n.tint),e.uTat.value=n.tat,e.uScar.value=n.scar,e.uScalp.value=n.scalp,e.uStub.value=n.stub,n.eye&&(n.eye.material.map=n.eyeMap),this.hairOn(!0),t.stumps.forEach(r=>this.stump(r,!0)),this.run=!1,this.done=!0,this.zt=0,this.ht=1,this.h=1}tick(t){if(this.zoom+=(this.zt-this.zoom)*(1-Math.exp(-t*6)),this.h+=(this.ht-this.h)*(1-Math.exp(-t*9)),this.kick=Math.max(0,this.kick-t*3.2),this.t<1&&(this.t=Math.min(1,this.t+t/iu),Kl(this.a.f,this.ka,this.kb,Qv(this.t))),this.tt&&this.tk<1&&(this.tk=Math.min(1,this.tk+t/iu),this.a.f.u.uTint.value.lerpColors(this.tf,this.tt,this.tk)),!this.run)return;if(this.wait>0){this.wait-=t,this.wait<=0&&this.next();return}if(this.lead>0){this.lead-=t,this.lead<=0&&(this.nextC=0);return}if(this.hold>0){this.hold-=t,this.hold<=0&&this.next();return}if(this.nextC-=t,this.nextC>0)return;let e=this.s;if(this.last){this.last=!1,this.lock();return}let n=this.j<e.cands.length?e.cands[this.j]:e.fin;e.hair&&n!==e.fin&&this.hair.length?this.show=this.hair[this.j%this.hair.length]:this.to(n),this.cb.spin(n.txt,n===e.fin),this.last=n===e.fin,this.j++,this.nextC=e.hair&&n===e.fin?.01:iu+(this.last?0:.05)}dispose(t){this.hair.forEach(e=>e.f.dispose()),this.hair=[],t||this.a.f.dispose()}};var $d=document.currentScript,ey=$d?$d.src:"",nc=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(ey);yd((nc&&nc[1]||"./")+"human/",nc&&nc[2]);var ru=!1;try{let i=document.createElement("canvas"),t=i.getContext("webgl2");ru=!!t;let e=t&&t.getExtension("WEBGL_lose_context");e&&e.loseContext()}catch{}var La=new ec;window.BDE={ok:ru,Battle:tc,Sound:We,studio:La,vis:()=>({}),load:()=>Promise.all([_i(),ss()]),mount:(i,t)=>La.mount(i,Object.assign({vis:window.BDE.vis(t.h)},t)),bust:(i,t,e)=>La.bust(i,t,e,window.BDE.vis(i)),prepBirth:i=>Zd(i,La),tick:i=>{if(ru)try{La.tick(i)}catch(t){console.error(t)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
