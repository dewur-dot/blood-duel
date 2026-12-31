(()=>{var Rf=0,Th=1,Cf=2;var qi=1,If=2,Br=3,si=0,nn=1,de=2,Ii=0,Wi=1,Ns=2,Ah=3,Rh=4,Pf=5;var as=100,Df=101,Lf=102,Ff=103,Uf=104,Nf=200,Of=201,Bf=202,kf=203,qo=204,Yo=205,zf=206,Hf=207,Vf=208,Gf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,Zo=0,$o=1,Jo=2,Is=3,Ko=4,jo=5,Qo=6,tl=7,Ch=0,$f=1,Jf=2,fi=0,Ih=1,Ph=2,Dh=3,Os=4,Lh=5,Fh=6,Uh=7,dh="attached",Kf="detached",Nh=300,ps=301,Bs=302,Dl=303,Ll=304,qa=306,os=1e3,Ai=1001,el=1002,cn=1003,jf=1004;var Ya=1005;var tn=1006,Fl=1007;var ms=1008;var Tn=1009,Oh=1010,Bh=1011,kr=1012,Ul=1013,di=1014,zn=1015,Pi=1016,Nl=1017,Ol=1018,zr=1020,kh=35902,zh=35899,Hh=1021,Vh=1022,Hn=1023,Ri=1026,gs=1027,Bl=1028,kl=1029,ks=1030,zl=1031;var Hl=1033,Za=33776,$a=33777,Ja=33778,Ka=33779,Vl=35840,Gl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,$l=37488,Jl=37489,Kl=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,_c=36285,vc=36286;var pa=2300,nl=2301,Wo=2302,ph=2303,mh=2400,gh=2401,xh=2402;var Qf=3200;var Gh=0,td=1,pi="",Ge="srgb",Ps="srgb-linear",ma="linear",Re="srgb";var Rs=7680;var _h=519,ed=512,nd=513,id=514,yc=515,sd=516,rd=517,Mc=518,ad=519,il=35044;var Wh="300 es",ni=2e3,Mr=2001;function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=br("canvas");return i.style.display="block",i}var Wu={},Sr=null;function ga(...i){let t="THREE."+i.shift();Sr?Sr("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=ld(i);let t="THREE."+i.shift();if(Sr)Sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=ld(i);let t="THREE."+i.shift();if(Sr)Sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xa(...i){let t=i.join(" ");t in Wu||(Wu[t]=!0,te(...i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hd={[Zo]:$o,[Jo]:Qo,[Ko]:tl,[Is]:jo,[$o]:Zo,[Qo]:Jo,[tl]:Ko,[jo]:Is},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,ha=Math.PI/180,wr=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Xh(i,t){return(i%t+t)%t}function zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function ua(i,t,e){return(1-e)*i+e*t}function Vp(i,t,e,n){return ua(i,t,1-Math.exp(-e*n))}function Gp(i,t=1){return t-Math.abs(Xh(i,t*2)-t)}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yp(i,t){return i+Math.random()*(t-i)}function Zp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Xu=i);let t=Xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(i){return i*ha}function Kp(i){return i*wr}function jp(i){return(i&i-1)===0&&i!==0}function Qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function em(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dn={DEG2RAD:ha,RAD2DEG:wr,generateUUID:ii,clamp:pe,euclideanModulo:Xh,mapLinear:zp,inverseLerp:Hp,lerp:ua,damp:Vp,pingpong:Gp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:$p,degToRad:Jp,radToDeg:Kp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:tm,setQuaternionFromProperEuler:em,normalize:Ie,denormalize:ei},pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,o=Math.sin(o*y)/v,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new U,qu=new Be,ce=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],v=s[4],x=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*_+o*y+l*E,r[3]=a*m+o*v+l*w,r[6]=a*g+o*x+l*C,r[1]=c*_+h*y+u*E,r[4]=c*m+h*v+u*w,r[7]=c*g+h*x+u*C,r[2]=f*_+d*y+p*E,r[5]=f*m+d*v+p*w,r[8]=f*g+d*x+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zc.makeScale(t,e)),this}rotate(t){return this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new ce,Yu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ye=nm();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=br("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var sm=0,Vc=new U,_n=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=tn,a=ms,o=Hn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ii(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Nh;_n.DEFAULT_ANISOTROPY=1;var Fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,E=(g+1)/2,w=(h+f)/4,C=(u+_)/4,M=(p+m)/4;return v>x&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=C/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new _n(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_a=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ts.crossVectors(n,Dn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ts.crossVectors(n,Dn)),ts.normalize(),po.crossVectors(Dn,ts),s[0]=ts.x,s[4]=po.x,s[8]=Dn.x,s[1]=ts.y,s[5]=po.y,s[9]=Dn.y,s[2]=ts.z,s[6]=po.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],v=n[7],x=n[11],E=n[15],w=s[0],C=s[4],M=s[8],S=s[12],A=s[1],T=s[5],N=s[9],F=s[13],B=s[2],L=s[6],D=s[10],O=s[14],k=s[3],G=s[7],Z=s[11],it=s[15];return r[0]=a*w+o*A+l*B+c*k,r[4]=a*C+o*T+l*L+c*G,r[8]=a*M+o*N+l*D+c*Z,r[12]=a*S+o*F+l*O+c*it,r[1]=h*w+u*A+f*B+d*k,r[5]=h*C+u*T+f*L+d*G,r[9]=h*M+u*N+f*D+d*Z,r[13]=h*S+u*F+f*O+d*it,r[2]=p*w+_*A+m*B+g*k,r[6]=p*C+_*T+m*L+g*G,r[10]=p*M+_*N+m*D+g*Z,r[14]=p*S+_*F+m*O+g*it,r[3]=y*w+v*A+x*B+E*k,r[7]=y*C+v*T+x*L+E*G,r[11]=y*M+v*N+x*D+E*Z,r[15]=y*S+v*F+x*O+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*d-c*f,v=o*d-c*u,x=o*f-l*u,E=a*d-c*h,w=a*f-l*h,C=a*u-o*h;return e*(_*y-m*v+g*x)-n*(p*y-m*E+g*w)+s*(p*v-_*E+g*C)-r*(p*x-_*w+m*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*o-n*a,v=e*l-s*a,x=e*c-r*a,E=n*l-s*o,w=n*c-r*o,C=s*c-r*l,M=h*_-u*p,S=h*m-f*p,A=h*g-d*p,T=u*m-f*_,N=u*g-d*_,F=f*g-d*m,B=y*F-v*N+x*T+E*A-w*S+C*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/B;return t[0]=(o*F-l*N+c*T)*L,t[1]=(s*N-n*F-r*T)*L,t[2]=(_*C-m*w+g*E)*L,t[3]=(f*w-u*C-d*E)*L,t[4]=(l*A-a*F-c*S)*L,t[5]=(e*F-s*A+r*S)*L,t[6]=(m*x-p*C-g*v)*L,t[7]=(h*C-f*x+d*v)*L,t[8]=(a*N-o*A+c*M)*L,t[9]=(n*A-e*N-r*M)*L,t[10]=(p*w-_*x+g*y)*L,t[11]=(u*x-h*w-d*y)*L,t[12]=(o*S-a*T-l*M)*L,t[13]=(e*T-n*S+s*M)*L,t[14]=(_*v-p*E-m*y)*L,t[15]=(h*E-u*v+f*y)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,m=a*u,g=o*u,y=l*c,v=l*h,x=l*u,E=n.x,w=n.y,C=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+x)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+v)*C,s[9]=(m-y)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ni)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ni)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ir=new U,jn=new Kt,rm=new U(0,0,0),am=new U(1,1,1),ts=new U,po=new U,Dn=new U,$u=new Kt,Ju=new Be,Ue=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,Ku=new U,sr=new Be,Oi=new Kt,mo=new U,ta=new U,lm=new U,cm=new Be,ju=new U(1,0,0),Qu=new U(0,1,0),tf=new U(0,0,1),ef={type:"added"},hm={type:"removed"},rr={type:"childadded",child:null},Gc={type:"childremoved",child:null},en=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ue,n=new Be,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ce}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ta,mo,this.up):Oi.lookAt(mo,ta,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Oi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),rr.child=t,this.dispatchEvent(rr),rr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},go={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Xh(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wc(a,r,t+1/3),this.g=Wc(a,r,t),this.b=Wc(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ye.workingToColorSpace(xn.copy(this),t),Math.round(pe(xn.r*255,0,255))*65536+Math.round(pe(xn.g*255,0,255))*256+Math.round(pe(xn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ge){ye.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(go);let n=ua(es.h,go.h,e),s=ua(es.s,go.s,e),r=ua(es.l,go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new yt;yt.NAMES=ud;var ya=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ma=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Un=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new U,Bi=new U,Xc=new U,ki=new U,ar=new U,or=new U,nf=new U,qc=new U,Yc=new U,Zc=new U,$c=new Fe,Jc=new Fe,Kc=new Fe,Vi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Bi.subVectors(n,e),Xc.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Bi),l=Qn.dot(Xc),c=Bi.dot(Bi),h=Bi.dot(Xc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $c.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),$c.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Bi.subVectors(t,e),Qn.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Qn.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),qc.subVectors(t,n);let l=ar.dot(qc),c=or.dot(qc);if(l<=0&&c<=0)return e.copy(n);Yc.subVectors(t,s);let h=ar.dot(Yc),u=or.dot(Yc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ar,a);Zc.subVectors(t,r);let d=ar.dot(Zc),p=or.dot(Zc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(or,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return nf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(nf,o);let g=1/(m+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),_o.subVectors(this.max,ea),lr.subVectors(t.a,ea),cr.subVectors(t.b,ea),hr.subVectors(t.c,ea),ns.subVectors(cr,lr),is.subVectors(hr,cr),ws.subVectors(lr,hr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!jc(e,lr,cr,hr,_o)||(e=[1,0,0,0,1,0,0,0,1],!jc(e,lr,cr,hr,_o))?!1:(vo.crossVectors(ns,is),e=[vo.x,vo.y,vo.z],jc(e,lr,cr,hr,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,xo=new Nn,lr=new U,cr=new U,hr=new U,ns=new U,is=new U,ws=new U,ea=new U,_o=new U,vo=new U,Es=new U;function jc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new U,yo=new pt,fm=0,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var ba=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new Nn,na=new U,Qc=new U,ri=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Qc)),this.expandByPoint(na.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,qn=new Kt,th=new en,ur=new U,Ln=new Nn,ia=new Nn,ln=new U,be=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Sa:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Ln.min,ia.min),Ln.expandByPoint(ln),ln.addVectors(Ln.max,ia.max),Ln.expandByPoint(ln)):(Ln.expandByPoint(ia.min),Ln.expandByPoint(ia.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),ln.add(ur)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new U,l[M]=new U;let c=new U,h=new U,u=new U,f=new pt,d=new pt,p=new pt,_=new U,m=new U;function g(M,S,A){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,A),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(T),o[M].add(_),o[S].add(_),o[A].add(_),l[M].add(m),l[S].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let M=0,S=y.length;M<S;++M){let A=y[M],T=A.start,N=A.count;for(let F=T,B=T+N;F<B;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new U,x=new U,E=new U,w=new U;function C(M){E.fromBufferAttribute(s,M),w.copy(E);let S=o[M];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);let T=x.dot(l[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,T)}for(let M=0,S=y.length;M<S;++M){let A=y[M],T=A.start,N=A.count;for(let F=T,B=T+N;F<B;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Me(f,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new U,wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mm=0,ai=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Wi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ls=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,sa=new U,dr=new U,pr=new U,mr=new pt,ra=new pt,fd=new Kt,Mo=new U,aa=new U,bo=new U,sf=new pt,eh=new pt,rf=new pt,Ds=class extends en{constructor(t=new ls){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new wa(n,3,0,!1)),fr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;So(Mo.set(-.5,-.5,0),pr,a,dr,s,r),So(aa.set(.5,-.5,0),pr,a,dr,s,r),So(bo.set(.5,.5,0),pr,a,dr,s,r),sf.set(0,0),eh.set(1,0),rf.set(1,1);let o=t.ray.intersectTriangle(Mo,aa,bo,!1,sa);if(o===null&&(So(aa.set(-.5,.5,0),pr,a,dr,s,r),eh.set(0,1),o=t.ray.intersectTriangle(Mo,bo,aa,!1,sa),o===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||e.push({distance:l,point:sa.clone(),uv:Vi.getInterpolation(sa,Mo,aa,bo,sf,eh,rf,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function So(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ra.x=r*mr.x-s*mr.y,ra.y=s*mr.x+r*mr.y):ra.copy(mr),i.copy(t),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(fd)}var Hi=new U,nh=new U,wo=new U,ss=new U,ih=new U,Eo=new U,sh=new U,Ar=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nh.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=ss.dot(this.direction),l=-ss.dot(wo),c=ss.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(wo,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){ih.subVectors(e,t),Eo.subVectors(n,t),sh.crossVectors(ih,Eo);let a=this.direction.dot(sh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,t);let l=o*this.direction.dot(Eo.crossVectors(ss,Eo));if(l<0)return null;let c=o*this.direction.dot(ih.cross(ss));if(c<0||l+c>a)return null;let h=-o*ss.dot(sh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},af=new Kt,Ts=new Ar,To=new ri,of=new U,Ao=new U,Ro=new U,Co=new U,rh=new U,Io=new U,lf=new U,Po=new U,fe=class extends en{constructor(t=new be,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rh.fromBufferAttribute(u,t),a?Io.addScaledVector(rh,h):Io.addScaledVector(rh.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(To.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(To,of)===null||Ts.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(af.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(af),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){let w=o.getX(x),C=o.getX(x+1),M=o.getX(x+2);s=Do(this,g,t,n,c,h,u,w,C,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Do(this,a,t,n,c,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){let w=x,C=x+1,M=x+2;s=Do(this,g,t,n,c,h,u,w,C,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,v=m+1,x=m+2;s=Do(this,a,t,n,c,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Do(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let h=gm(i,t,e,n,Ao,Ro,Co,lf);if(h){let u=new U;Vi.getBarycoord(lf,Ao,Ro,Co,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,o,l,c,u,new pt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,l,c,u,new pt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Vi.getNormal(Ao,Ro,Co,f.normal),h.face=f,h.barycoord=u}return h}var cf=new U,hf=new Fe,uf=new Fe,xm=new U,ff=new Kt,Lo=new U,ah=new ri,df=new Kt,oh=new Ar,Ea=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lo),this.boundingSphere.expandByPoint(Lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(s),t.ray.intersectsSphere(ah)!==!1&&(df.copy(s).invert(),oh.copy(t.ray).applyMatrix4(df),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;hf.fromBufferAttribute(s.attributes.skinIndex,t),uf.fromBufferAttribute(s.attributes.skinWeight,t),cf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=uf.getComponent(r);if(a!==0){let o=hf.getComponent(r);ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(xm.copy(cf).applyMatrix4(ff),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new Kt,_m=new Kt,Ta=class i{constructor(t=[],e=[]){this.uuid=ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:_m;pf.multiplyMatrices(o,e[r]),pf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Cr(e,t,t,Hn,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(te("Skeleton: No bone found with UUID:",r),a=new Rr),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Aa=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Kt,mf=new Kt,Fo=[],gf=new Nn,vm=new Kt,oa=new fe,la=new ri,Ci=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),gf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),la.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),mf.multiplyMatrices(n,gr),oa.matrixWorld=mf,oa.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Bl,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lh=new U,ym=new U,Mm=new ce,Ti=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lh.subVectors(n,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new ri,bm=new pt(.5,.5),Uo=new U,Ir=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],v=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-y).normalize(),s[1].setComponents(c+a,d+h,g+p,E+y).normalize(),s[2].setComponents(c+o,d+u,g+_,E+v).normalize(),s[3].setComponents(c-o,d-u,g-_,E-v).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,g-m,E-x).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-x).normalize(),e===ni)s[5].setComponents(c+l,d+f,g+m,E+x).normalize();else if(e===Mr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=bm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ll=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xf=new Kt,vh=new Ar,No=new ri,Oo=new U,Ls=class extends en{constructor(t=new be,e=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;xf.copy(s).invert(),vh.copy(t.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let m=c.getX(p);Oo.fromBufferAttribute(u,m),_f(Oo,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Oo.fromBufferAttribute(u,p),_f(Oo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _f(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let l=new U;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends _n{constructor(t=[],e=ps,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends _n{constructor(t,e,n=di,s,r,a,o=cn,l=cn,c,h=Ri,u=1){if(h!==Ri&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cl=class extends cs{constructor(t,e=di,n=ps,s,r,a=cn,o=cn,l,c=Ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ca=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function p(_,m,g,y,v,x,E,w,C,M,S){let A=x/C,T=E/M,N=x/2,F=E/2,B=w/2,L=C+1,D=M+1,O=0,k=0,G=new U;for(let Z=0;Z<D;Z++){let it=Z*T-F;for(let Q=0;Q<L;Q++){let gt=Q*A-N;G[_]=gt*y,G[m]=it*v,G[g]=B,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(Q/C),u.push(1-Z/M),O+=1}}for(let Z=0;Z<M;Z++)for(let it=0;it<C;it++){let Q=f+it+L*Z,gt=f+it+L*(Z+1),Ht=f+(it+1)+L*(Z+1),At=f+(it+1)+L*Z;l.push(Q,gt,At),l.push(gt,Ht,At),k+=6}o.addGroup(d,k,S),d+=k,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ia=class i extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,m=new U,g=new U;for(let y=0;y<=p;y++){let v=0,x=0,E=0,w=0;if(y<=n){let S=y/n,A=S*Math.PI/2;x=-h-t*Math.cos(A),E=t*Math.sin(A),w=-t*Math.cos(A),v=S*u}else if(y<=n+r){let S=(y-n)/r;x=-h+S*e,E=t,w=0,v=u+S*f}else{let S=(y-n-r)/n,A=S*Math.PI/2;x=h+t*Math.sin(A),E=t*Math.cos(A),w=t*Math.sin(A),v=u+f+S*u}let C=Math.max(0,Math.min(1,v/d)),M=0;y===0?M=.5/s:y===p&&(M=-.5/s);for(let S=0;S<=s;S++){let A=S/s,T=A*Math.PI*2,N=Math.sin(T),F=Math.cos(T);g.x=-E*F,g.y=x,g.z=E*N,o.push(g.x,g.y,g.z),m.set(-E*F,w,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,C)}if(y>0){let S=(y-1)*_;for(let A=0;A<s;A++){let T=S+A,N=S+A+1,F=y*_+A,B=y*_+A+1;a.push(T,N,F),a.push(N,B,F)}}}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pa=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function y(){let x=new U,E=new U,w=0,C=(e-t)/n;for(let M=0;M<=r;M++){let S=[],A=M/r,T=A*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,B=F*l+o,L=Math.sin(B),D=Math.cos(B);E.x=T*L,E.y=-A*n+m,E.z=T*D,u.push(E.x,E.y,E.z),x.set(L,C,D).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-A),S.push(p++)}_.push(S)}for(let M=0;M<s;M++)for(let S=0;S<r;S++){let A=_[S][M],T=_[S+1][M],N=_[S+1][M+1],F=_[S][M+1];(t>0||S!==0)&&(h.push(A,T,F),w+=3),(e>0||S!==r-1)&&(h.push(T,N,F),w+=3)}c.addGroup(g,w,0),g+=w}function v(x){let E=p,w=new pt,C=new U,M=0,S=x===!0?t:e,A=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let T=p;for(let N=0;N<=s;N++){let B=N/s*l+o,L=Math.cos(B),D=Math.sin(B);C.x=S*D,C.y=m*A,C.z=S*L,u.push(C.x,C.y,C.z),f.push(0,A,0),w.x=L*.5+.5,w.y=D*.5*A+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let F=E+N,B=T+N;x===!0?h.push(B,B+1,F):h.push(B+1,B,F),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class i extends ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new U,x=new U,E=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],x),d(e[w+2],E),l(v,x,E,y)}function l(y,v,x,E){let w=E+1,C=[];for(let M=0;M<=w;M++){C[M]=[];let S=y.clone().lerp(x,M/w),A=v.clone().lerp(x,M/w),T=w-M;for(let N=0;N<=T;N++)N===0&&M===w?C[M][N]=S:C[M][N]=S.clone().lerp(A,N/T)}for(let M=0;M<w;M++)for(let S=0;S<2*(w-M)-1;S++){let A=Math.floor(S/2);S%2===0?(f(C[M][A+1]),f(C[M+1][A]),f(C[M][A])):(f(C[M][A+1]),f(C[M+1][A+1]),f(C[M+1][A]))}}function c(y){let v=new U;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let y=new U;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(x,1-E)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],E=a[y+4],w=Math.max(v,x,E),C=Math.min(v,x,E);w>.9&&C<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){let y=new U,v=new U,x=new U,E=new U,w=new pt,C=new pt,M=new pt;for(let S=0,A=0;S<r.length;S+=9,A+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[A+0],a[A+1]),C.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),E.copy(y).add(v).add(x).divideScalar(3);let T=m(E);_(w,A+0,y,T),_(C,A+2,v,T),_(M,A+4,x,T)}}function _(y,v,x,E){E<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Fs=class i extends hl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bo=new U,ch=new qh,hh=new qh,uh=new qh,Yn=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ch.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),hh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),uh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ch.calc(l),hh.calc(l),uh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sm(i,t){let e=1-i;return e*e*t}function wm(i,t){return 2*(1-i)*i*t}function Em(i,t){return i*i*t}function fa(i,t,e,n){return Sm(i,t)+wm(i,e)+Em(i,n)}function Tm(i,t){let e=1-i;return e*e*e*t}function Am(i,t){let e=1-i;return 3*e*e*i*t}function Rm(i,t){return 3*(1-i)*i*i*t}function Cm(i,t){return i*i*i*t}function da(i,t,e,n,s){return Tm(i,t)+Am(i,e)+Rm(i,n)+Cm(i,s)}var Da=class extends On{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends On{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends On{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends On{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends On{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends On{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y),fa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vf(o,l.x,c.x,h.x,u.x),vf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Yn,CubicBezierCurve:Da,CubicBezierCurve3:fl,EllipseCurve:Pr,LineCurve:La,LineCurve3:dl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Ua,SplineCurve:Na}),ml=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},Oa=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fa(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Da(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bn=class extends Oa{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Oa().fromJSON(s))}return this}};function Im(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Um(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ba(r,a,e,o,l,c,0),a}function dd(i,t,e,n,s){let r;if(s===qm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yf(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(za(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ba(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dm(i,n,s,r):Pm(i)){t.push(l.i,i.i,c.i),za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lm(Us(i),t),Ba(i,t,e,n,s,r,2)):a===2&&Fm(i,t,e,n,s,r):Ba(Us(i),t,e,n,s,r,1);break}}}function Pm(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ca(s,o,r,l,a,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),g=yh(d,p,t,e,n),y=yh(_,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=g&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ca(o,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&ca(o,h,l,u,c,f,x.x,x.y)&&Xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ca(o,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&ca(o,h,l,u,c,f,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&md(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),za(e),za(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function Fm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=gd(a,o);a=Us(a,a.next),l=Us(l,l.next),Ba(a,t,e,n,s,r,0),Ba(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Um(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=dd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Nm);for(let r=0;r<s.length;r++)e=Om(s[r],e);return e}function Nm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Om(i,t){let e=Bm(i,t);if(!e)return t;let n=gd(e,i);return Us(n,n.next),Us(e,e.next)}function Bm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&km(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function km(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function zm(i,t,e,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hm(s)}function Hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ca(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pd(i,t,e,n,s,r,a,o)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wm(i,t)&&(ka(i,t)&&ka(t,i)&&Xm(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Dr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function md(i,t,e,n){let s=zo(Xe(i,t,e)),r=zo(Xe(i,t,n)),a=zo(Xe(e,n,i)),o=zo(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&ko(i,e,t)||r===0&&ko(i,n,t)||a===0&&ko(e,i,n)||o===0&&ko(e,t,n))}function ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function Wm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Xm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gd(i,t){let e=Mh(i.i,i.x,i.y),n=Mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yf(i,t,e,n){let s=Mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bh=class{static triangulate(t,e,n=2){return Im(t,e,n)}},Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mf(t),bf(n,t);let a=t.length;e.forEach(Mf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bf(n,e[l]);let o=bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends be{constructor(t=new Bn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ym,v,x=!1,E,w,C,M;if(g){v=g.getSpacedPoints(h),x=!0,f=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,tt),w=new U,C=new U,M=new U}f||(m=0,d=0,p=0,_=0);let S=o.extractPoints(c),A=S.shape,T=S.holes;if(!Cs.isClockWise(A)){A=A.reverse();for(let tt=0,rt=T.length;tt<rt;tt++){let lt=T[tt];Cs.isClockWise(lt)&&(T[tt]=lt.reverse())}}function F(tt){let lt=10000000000000001e-36,St=tt[0];for(let P=1;P<=tt.length;P++){let Vt=P%tt.length,Et=tt[Vt],$t=Et.x-St.x,bt=Et.y-St.y,I=$t*$t+bt*bt,b=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(St.x),Math.abs(St.y)),H=lt*b*b;if(I<=H){tt.splice(Vt,1),P--;continue}St=Et}}F(A),T.forEach(F);let B=T.length,L=A;for(let tt=0;tt<B;tt++){let rt=T[tt];A=A.concat(rt)}function D(tt,rt,lt){return rt||ee("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,lt)}let O=A.length;function k(tt,rt,lt){let St,P,Vt,Et=tt.x-rt.x,$t=tt.y-rt.y,bt=lt.x-tt.x,I=lt.y-tt.y,b=Et*Et+$t*$t,H=Et*I-$t*bt;if(Math.abs(H)>Number.EPSILON){let W=Math.sqrt(b),at=Math.sqrt(bt*bt+I*I),j=rt.x-$t/W,Rt=rt.y+Et/W,_t=lt.x-I/at,Wt=lt.y+bt/at,Jt=((_t-j)*I-(Wt-Rt)*bt)/(Et*I-$t*bt);St=j+Et*Jt-tt.x,P=Rt+$t*Jt-tt.y;let ft=St*St+P*P;if(ft<=2)return new pt(St,P);Vt=Math.sqrt(ft/2)}else{let W=!1;Et>Number.EPSILON?bt>Number.EPSILON&&(W=!0):Et<-Number.EPSILON?bt<-Number.EPSILON&&(W=!0):Math.sign($t)===Math.sign(I)&&(W=!0),W?(St=-$t,P=Et,Vt=Math.sqrt(b)):(St=Et,P=$t,Vt=Math.sqrt(b/2))}return new pt(St/Vt,P/Vt)}let G=[];for(let tt=0,rt=L.length,lt=rt-1,St=tt+1;tt<rt;tt++,lt++,St++)lt===rt&&(lt=0),St===rt&&(St=0),G[tt]=k(L[tt],L[lt],L[St]);let Z=[],it,Q=G.concat();for(let tt=0,rt=B;tt<rt;tt++){let lt=T[tt];it=[];for(let St=0,P=lt.length,Vt=P-1,Et=St+1;St<P;St++,Vt++,Et++)Vt===P&&(Vt=0),Et===P&&(Et=0),it[St]=k(lt[St],lt[Vt],lt[Et]);Z.push(it),Q=Q.concat(it)}let gt;if(m===0)gt=Cs.triangulateShape(L,T);else{let tt=[],rt=[];for(let lt=0;lt<m;lt++){let St=lt/m,P=d*Math.cos(St*Math.PI/2),Vt=p*Math.sin(St*Math.PI/2)+_;for(let Et=0,$t=L.length;Et<$t;Et++){let bt=D(L[Et],G[Et],Vt);Mt(bt.x,bt.y,-P),St===0&&tt.push(bt)}for(let Et=0,$t=B;Et<$t;Et++){let bt=T[Et];it=Z[Et];let I=[];for(let b=0,H=bt.length;b<H;b++){let W=D(bt[b],it[b],Vt);Mt(W.x,W.y,-P),St===0&&I.push(W)}St===0&&rt.push(I)}}gt=Cs.triangulateShape(tt,rt)}let Ht=gt.length,At=p+_;for(let tt=0;tt<O;tt++){let rt=f?D(A[tt],Q[tt],At):A[tt];x?(C.copy(E.normals[0]).multiplyScalar(rt.x),w.copy(E.binormals[0]).multiplyScalar(rt.y),M.copy(v[0]).add(C).add(w),Mt(M.x,M.y,M.z)):Mt(rt.x,rt.y,0)}for(let tt=1;tt<=h;tt++)for(let rt=0;rt<O;rt++){let lt=f?D(A[rt],Q[rt],At):A[rt];x?(C.copy(E.normals[tt]).multiplyScalar(lt.x),w.copy(E.binormals[tt]).multiplyScalar(lt.y),M.copy(v[tt]).add(C).add(w),Mt(M.x,M.y,M.z)):Mt(lt.x,lt.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let rt=tt/m,lt=d*Math.cos(rt*Math.PI/2),St=p*Math.sin(rt*Math.PI/2)+_;for(let P=0,Vt=L.length;P<Vt;P++){let Et=D(L[P],G[P],St);Mt(Et.x,Et.y,u+lt)}for(let P=0,Vt=T.length;P<Vt;P++){let Et=T[P];it=Z[P];for(let $t=0,bt=Et.length;$t<bt;$t++){let I=D(Et[$t],it[$t],St);x?Mt(I.x,I.y+v[h-1].y,v[h-1].x+lt):Mt(I.x,I.y,u+lt)}}}q(),$();function q(){let tt=s.length/3;if(f){let rt=0,lt=O*rt;for(let St=0;St<Ht;St++){let P=gt[St];wt(P[2]+lt,P[1]+lt,P[0]+lt)}rt=h+m*2,lt=O*rt;for(let St=0;St<Ht;St++){let P=gt[St];wt(P[0]+lt,P[1]+lt,P[2]+lt)}}else{for(let rt=0;rt<Ht;rt++){let lt=gt[rt];wt(lt[2],lt[1],lt[0])}for(let rt=0;rt<Ht;rt++){let lt=gt[rt];wt(lt[0]+O*h,lt[1]+O*h,lt[2]+O*h)}}n.addGroup(tt,s.length/3-tt,0)}function $(){let tt=s.length/3,rt=0;nt(L,rt),rt+=L.length;for(let lt=0,St=T.length;lt<St;lt++){let P=T[lt];nt(P,rt),rt+=P.length}n.addGroup(tt,s.length/3-tt,1)}function nt(tt,rt){let lt=tt.length;for(;--lt>=0;){let St=lt,P=lt-1;P<0&&(P=tt.length-1);for(let Vt=0,Et=h+m*2;Vt<Et;Vt++){let $t=O*Vt,bt=O*(Vt+1),I=rt+St+$t,b=rt+P+$t,H=rt+P+bt,W=rt+St+bt;Ct(I,b,H,W)}}}function Mt(tt,rt,lt){l.push(tt),l.push(rt),l.push(lt)}function wt(tt,rt,lt){Ut(tt),Ut(rt),Ut(lt);let St=s.length/3,P=y.generateTopUV(n,s,St-3,St-2,St-1);Nt(P[0]),Nt(P[1]),Nt(P[2])}function Ct(tt,rt,lt,St){Ut(tt),Ut(rt),Ut(St),Ut(rt),Ut(lt),Ut(St);let P=s.length/3,Vt=y.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Nt(Vt[0]),Nt(Vt[1]),Nt(Vt[3]),Nt(Vt[1]),Nt(Vt[2]),Nt(Vt[3])}function Ut(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Nt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},Ym={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(f,1-p),new pt(_,1-g)]:[new pt(o,1-l),new pt(h,1-u),new pt(d,1-p),new pt(m,1-g)]}};function Zm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class i extends be{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,f=new pt,d=new U,p=new U,_=new U,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=e;y++){let v=n+y*h*s,x=Math.sin(v),E=Math.cos(v);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*x,u.y=t[w].y,u.z=t[w].x*E,a.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),o.push(f.x,f.y);let C=l[3*w+0]*x,M=l[3*w+1],S=l[3*w+0]*E;c.push(C,M,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,E=x,w=x+t.length,C=x+t.length+1,M=x+1;r.push(E,w,M),r.push(C,M,w)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let v=0;v<c;v++){let x=v*u-r;p.push(x,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let v=y+c*g,x=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;d.push(v,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ha=class i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new pt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,x=y+n+1,E=y+n+2,w=y+1;o.push(v,x,w),o.push(x,E,w)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var he=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],x=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||a>0)&&d.push(v,x,w),(g!==n-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $e=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,v=(s+1)*(_-1)+m,x=(s+1)*_+m;l.push(g,y,x),l.push(y,v,x)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hi=class i extends be{constructor(t=new Ua(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new pt,h=new U,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),g()}function m(v){h=t.getPointAt(v/e,h);let x=a.normals[v],E=a.binormals[v];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,M=Math.sin(C),S=-Math.cos(C);l.x=S*x.x+M*E.x,l.y=S*x.y+M*E.y,l.z=S*x.z+M*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let E=(s+1)*(v-1)+(x-1),w=(s+1)*v+(x-1),C=(s+1)*v+x,M=(s+1)*(v-1)+x;p.push(E,w,M),p.push(w,C,M)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Va=class extends ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function $m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var xd={clone:zs,merge:yn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gl=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ie=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends ie{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xl=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*n-e;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*_+.5*p,x=d*m-d*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+v*a[l+E]+x*a[u+E];return r}},yl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let _=(n-e)/(s-e),m=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*_;return r}let d=o*2,p=t-1;for(let _=0;_!==o;++_){let m=a[c+_],g=a[l+_],y=p*d+_*2,v=f[y],x=f[y+1],E=t*d+_*2,w=u[E],C=u[E+1],M=(n-e)/(s-e),S,A,T,N,F;for(let B=0;B<8;B++){S=M*M,A=S*M,T=1-M,N=T*T,F=N*T;let D=F*e+3*N*M*v+3*T*S*w+A*s-n;if(Math.abs(D)<1e-10)break;let O=3*N*(v-e)+6*T*M*(w-v)+3*S*(s-w);if(Math.abs(O)<1e-10)break;M=M-D/O,M=Math.max(0,Math.min(1,M))}r[_]=F*m+3*N*M*x+3*T*S*C+A*g}return r}},kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=nl;var us=class extends kn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=pa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="color";var wl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="number";var El=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Be.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends kn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=pa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Sf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Al,Ur=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,Rl=class extends Ur{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=br("img");function l(){h(),e&&e(this);let u=xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}xr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Xo.remove(`image:${t}`);let f=xr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Wa=class extends Ur{constructor(t){super(t)}load(t,e,n,s){let r=new _n,a=new Rl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Nr=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ui=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new Kt,wf=new U,Ef=new U,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Mr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new U,Go=new Be,Ei=new U,Xa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Go,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Vo,Go,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new U,Tf=new pt,Af=new pt,We=class extends Xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sh=class extends Cl{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},ds=class extends Nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Or=class extends Xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wh=class extends Cl{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _r=-90,vr=1,Il=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(_r,vr,t,e);s.layers=this.layers,this.add(s);let r=new We(_r,vr,t,e);r.layers=this.layers,this.add(r);let a=new We(_r,vr,t,e);a.layers=this.layers,this.add(a);let o=new We(_r,vr,t,e);o.layers=this.layers,this.add(o);let l=new We(_r,vr,t,e);l.layers=this.layers,this.add(l);let c=new We(_r,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zh="\\[\\]\\.:\\/",jm=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",Qm="[^"+Zh.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",$h),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],Eh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Eh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);function Jh(i,t,e,n){let s=a0(n);switch(e){case Hh:return i*t;case Bl:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case ks:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Xl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Wl:return Math.max(i,8)*Math.max(t,8)/2;case ql:case Yl:case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Kl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case Tn:case Oh:return{byteLength:1,components:1};case kr:case Bh:case Pi:return{byteLength:2,components:1};case Nl:case Ol:return{byteLength:2,components:4};case di:case Ul:case zn:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:_0,begin_vertex:v0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:I0,color_vertex:P0,common:D0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:F0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:eg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:$0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Ig,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:$g,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:tx,tonemapping_pars_fragment:ex,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ax,worldpos_vertex:ox,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:fx,cube_frag:dx,depth_vert:px,depth_frag:mx,distance_vert:gx,distance_frag:xx,equirect_vert:_x,equirect_frag:vx,linedashed_vert:yx,linedashed_frag:Mx,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:wx,meshlambert_frag:Ex,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Ix,meshphong_frag:Px,meshphysical_vert:Dx,meshphysical_frag:Lx,meshtoon_vert:Fx,meshtoon_frag:Ux,points_vert:Nx,points_frag:Ox,shadow_vert:Bx,shadow_frag:kx,sprite_vert:zx,sprite_frag:Hx},It={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Li={basic:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:yn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:yn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new yt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:yn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:yn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:yn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:yn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:yn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:yn([It.lights,It.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Li.physical={uniforms:yn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var bc={r:0,b:0,g:0},Hs=new Ue,Vx=new Kt;function Gx(i,t,e,n,s,r){let a=new yt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let x=y.backgroundBlurriness>0;v=t.get(v,x)}return v}function p(y){let v=!1,x=d(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,v){let x=d(v);x&&(x.isCubeTexture||x.mapping===qa)?(c===void 0&&(c=new fe(new ke(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:zs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Hs.copy(v.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Hs)),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Re,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new qe(2,2),new Ke({name:"BackgroundMaterial",uniforms:zs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(bc,Yh(i)),e.buffers.color.setClear(bc.r,bc.g,bc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:_,dispose:g}}function Wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(T,N,F,B,L){let D=!1,O=u(T,B,F,N);r!==O&&(r=O,c(r.object)),D=d(T,B,F,L),D&&p(T,B,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(T,N,F,B),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,N,F,B){let L=B.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let O=T.isInstancedMesh===!0?T.id:0,k=D[O];k===void 0&&(k={},D[O]=k);let G=k[F.id];G===void 0&&(G={},k[F.id]=G);let Z=G[L];return Z===void 0&&(Z=f(l()),G[L]=Z),Z}function f(T){let N=[],F=[],B=[];for(let L=0;L<e;L++)N[L]=0,F[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:B,object:T,attributes:{},index:null}}function d(T,N,F,B){let L=r.attributes,D=N.attributes,O=0,k=F.getAttributes();for(let G in k)if(k[G].location>=0){let it=L[G],Q=D[G];if(Q===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function p(T,N,F,B){let L={},D=N.attributes,O=0,k=F.getAttributes();for(let G in k)if(k[G].location>=0){let it=D[G];it===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),L[G]=Q,O++}r.attributes=L,r.attributesNum=O,r.index=B}function _(){let T=r.newAttributes;for(let N=0,F=T.length;N<F;N++)T[N]=0}function m(T){g(T,0)}function g(T,N){let F=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;F[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),L[T]!==N&&(i.vertexAttribDivisor(T,N),L[T]=N)}function y(){let T=r.newAttributes,N=r.enabledAttributes;for(let F=0,B=N.length;F<B;F++)N[F]!==T[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function v(T,N,F,B,L,D,O){O===!0?i.vertexAttribIPointer(T,N,F,L,D):i.vertexAttribPointer(T,N,F,B,L,D)}function x(T,N,F,B){_();let L=B.attributes,D=F.getAttributes(),O=N.defaultAttributeValues;for(let k in D){let G=D[k];if(G.location>=0){let Z=L[k];if(Z===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let it=Z.normalized,Q=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;let Ht=gt.buffer,At=gt.type,q=gt.bytesPerElement,$=At===i.INT||At===i.UNSIGNED_INT||Z.gpuType===Ul;if(Z.isInterleavedBufferAttribute){let nt=Z.data,Mt=nt.stride,wt=Z.offset;if(nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<G.locationSize;Ct++)g(G.location+Ct,nt.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Ct=0;Ct<G.locationSize;Ct++)v(G.location+Ct,Q/G.locationSize,At,it,Mt*q,(wt+Q/G.locationSize*Ct)*q,$)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt,Z.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let nt=0;nt<G.locationSize;nt++)v(G.location+nt,Q/G.locationSize,At,it,Q*q,Q/G.locationSize*nt*q,$)}}else if(O!==void 0){let it=O[k];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}y()}function E(){S();for(let T in n){let N=n[T];for(let F in N){let B=N[F];for(let L in B){let D=B[L];for(let O in D)h(D[O].object),delete D[O];delete B[L]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let F in N){let B=N[F];for(let L in B){let D=B[L];for(let O in D)h(D[O].object),delete D[O];delete B[L]}}delete n[T.id]}function C(T){for(let N in n){let F=n[N];for(let B in F){let L=F[B];if(L[T.id]===void 0)continue;let D=L[T.id];for(let O in D)h(D[O].object),delete D[O];delete L[T.id]}}}function M(T){for(let N in n){let F=n[N],B=T.isInstancedMesh===!0?T.id:0,L=F[B];if(L!==void 0){for(let D in L){let O=L[D];for(let k in O)h(O[k].object),delete O[k];delete L[D]}delete F[B],Object.keys(F).length===0&&delete n[N]}}}function S(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Xx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let M=C===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!M)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,maxSamples:E,samples:w}}function Yx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ti,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,x=g.clippingState||null;l.value=x,x=h(p,f,v,d);for(let E=0;E!==v;++E)x[E]=e[E];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,x=d;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var xs=4,vd=[.125,.215,.35,.446,.526,.582],Gs=20,Zx=256,ja=new Or,yd=new yt,Kh=null,jh=0,Qh=0,tu=!1,$x=new U,Gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$x}=r;Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Kh,jh,Qh),this._renderer.xr.enabled=tu,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Pi,format:Hn,colorSpace:Ps,depthBuffer:!1},s=Md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=jx(r,t,e),this._ggxMaterial=Kx(r,t,e)}return s}_compileMaterial(t){let e=new fe(new be,t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fe(new ke,new vn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,g=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,g=!0):(m.color.copy(yd),g=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Hr(s,x*E,v>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(_,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ps||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:p}=this,_=this._sizeLods[n],m=3*_*(n>p-xs?n-p+xs:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,Hr(r,m,g,3*_,2*_),s.setRenderTarget(r),s.render(o,ja),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Hr(t,m,g,3*_,2*_),s.setRenderTarget(t),s.render(o,ja)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ee("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):Gs;m>Gs&&te(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let g=[],y=0;for(let C=0;C<Gs;++C){let M=C/_,S=Math.exp(-M*M/2);g.push(S),C===0?y+=S:C<m&&(y+=2*S)}for(let C=0;C<g.length;C++)g[C]=g[C]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let x=this._sizeLods[s],E=3*x*(s>v-xs?s-v+xs:0),w=4*(this._cubeSize-x);Hr(e,E,w,3*x,2*x),l.setRenderTarget(e),l.render(u,ja)}};function Jx(i){let t=[],e=[],n=[],s=i,r=i-xs+1+vd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-xs?l=vd[a-i+xs-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,m=2,g=1,y=new Float32Array(_*p*d),v=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,M=w>2?0:-1,S=[C,M,0,C+2/3,M,0,C+2/3,M+1,0,C,M,0,C+2/3,M+1,0,C,M+1,0];y.set(S,_*p*w),v.set(f,m*p*w);let A=[w,w,w,w,w,w];x.set(A,g*p*w)}let E=new be;E.setAttribute("position",new Me(y,_)),E.setAttribute("uv",new Me(v,m)),E.setAttribute("faceIndex",new Me(x,g)),n.push(new fe(E,null)),s>xs&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Md(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Kx(i,t,e){return new Ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jx(i,t,e){let n=new Float32Array(Gs),s=new U(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function bd(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Sd(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}var wc=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ii});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=tn),new Il(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Dl||d===Ll)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new wc(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===Dl||d===Ll,_=d===ps||d===Bs;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Dl?f.mapping=ps:d===Ll&&(f.mapping=Bs),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function t1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xa("WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,_=0;if(p===void 0)return;if(d!==null){let y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){let E=y[v+0],w=y[v+1],C=y[v+2];f.push(E,w,w,C,C,E)}}else{let y=p.array;_=p.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let E=v+0,w=v+1,C=v+2;f.push(E,w,w,C,C,E)}}let m=new(p.count>=65535?Sa:ba)(f,1);m.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function n1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,_){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*_[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s1(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*u),C=new _a(w,x,E,u);C.type=zn,C.needsUpdate=!0;let M=v*4;for(let A=0;A<u;A++){let T=m[A],N=g[A],F=y[A],B=x*E*4*A;for(let L=0;L<T.count;L++){let D=L*M;d===!0&&(s.fromBufferAttribute(T,L),w[B+D+0]=s.x,w[B+D+1]=s.y,w[B+D+2]=s.z,w[B+D+3]=0),p===!0&&(s.fromBufferAttribute(N,L),w[B+D+4]=s.x,w[B+D+5]=s.y,w[B+D+6]=s.z,w[B+D+7]=0),_===!0&&(s.fromBufferAttribute(F,L),w[B+D+8]=s.x,w[B+D+9]=s.y,w[B+D+10]=s.z,w[B+D+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new pt(x,E)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function r1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var a1={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function o1(i,t,e,n,s){let r=new Fn(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Fn(t,e,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),o=new be;o.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new jt([0,2,0,0,2,0],2));let l=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new fe(o,l),h=new Or(-1,1,1,-1,0,1),u=null,f=null,d=!1,p,_=null,m=[],g=!1;this.setSize=function(y,v){r.setSize(y,v),a.setSize(y,v);for(let x=0;x<m.length;x++){let E=m[x];E.setSize&&E.setSize(y,v)}},this.setEffects=function(y){m=y,g=m.length>0&&m[0].isRenderPass===!0;let v=r.width,x=r.height;for(let E=0;E<m.length;E++){let w=m[E];w.setSize&&w.setSize(v,x)}},this.begin=function(y,v){if(d||y.toneMapping===fi&&m.length===0)return!1;if(_=v,v!==null){let x=v.width,E=v.height;(r.width!==x||r.height!==E)&&this.setSize(x,E)}return g===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return g},this.end=function(y,v){y.toneMapping=p,d=!0;let x=r,E=a;for(let w=0;w<m.length;w++){let C=m[w];if(C.enabled!==!1&&(C.render(y,E,x,v),C.needsSwap!==!1)){let M=x;x=E,E=M}}if(u!==y.outputColorSpace||f!==y.toneMapping){u=y.outputColorSpace,f=y.toneMapping,l.defines={},ye.getTransfer(u)===Re&&(l.defines.SRGB_TRANSFER="");let w=a1[f];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(_),y.render(c,h),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Vd=new _n,iu=new cs(1,1),Gd=new _a,Wd=new al,Xd=new Ra,wd=[],Ed=[],Td=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tc(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),rn(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),rn(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),rn(e,n)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=e.isReversedDepthBuffer()?Mc:yc,r=iu):r=Vd,e.setTexture2D(t||r,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wd,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xd,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,t){i.uniform1fv(this.addr,t)}function C1(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function I1(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function P1(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function D1(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L1(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F1(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U1(i,t){i.uniform1iv(this.addr,t)}function N1(i,t){i.uniform2iv(this.addr,t)}function O1(i,t){i.uniform3iv(this.addr,t)}function B1(i,t){i.uniform4iv(this.addr,t)}function k1(i,t){i.uniform1uiv(this.addr,t)}function z1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=iu:a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function W1(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wd,r[a])}function X1(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xd,r[a])}function q1(i,t,e){let n=this.cache,s=t.length,r=Tc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return I1;case 35666:return P1;case 35674:return D1;case 35675:return L1;case 35676:return F1;case 5124:case 35670:return U1;case 35667:case 35671:return N1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return z1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),a=eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cd(e,c===void 0?new su(o,i,t):new ru(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new au(o),Cd(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $1=37297,J1=0;function K1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pd=new ce;function j1(i){ye._getMatrix(Pd,ye.workingColorSpace,i);let t=`mat3( ${Pd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(t),o)}else return r}function Q1(i,t){let e=j1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var t_={[Ih]:"Linear",[Ph]:"Reinhard",[Dh]:"Cineon",[Os]:"ACESFilmic",[Fh]:"AgX",[Uh]:"Neutral",[Lh]:"Custom"};function e_(i,t){let e=t_[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new U;function n_(){ye.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function to(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(a_,l_)}var o_=new Map;function l_(i,t){let e=me[t];if(e===void 0){let n=o_.get(t);if(n!==void 0)e=me[n],te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ou(e)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(c_,h_)}function h_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var u_={[qi]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function f_(i){return u_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[ps]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[qa]:"ENVMAP_TYPE_CUBE_UV"};function p_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":d_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var m_={[Bs]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function __(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x_[i.combine]||"ENVMAP_BLENDING_NONE"}function v_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f_(e),c=p_(e),h=g_(e),u=__(e),f=v_(e),d=i_(e),p=s_(r),_=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),g.length>0&&(g+=`
`)):(m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),g=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?me.tonemapping_pars_fragment:"",e.toneMapping!==fi?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=ou(a),a=Ld(a,e),a=Fd(a,e),o=ou(o),o=Ld(o,e),o=Fd(o,e),a=Ud(a),o=Ud(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+m+a,x=y+g+o,E=Id(s,s.VERTEX_SHADER,v),w=Id(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(w)||"",L=N.trim(),D=F.trim(),O=B.trim(),k=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let Z=Dd(s,E,"vertex"),it=Dd(s,w,"fragment");ee("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+Z+`
`+it)}else L!==""?te("WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(E),s.deleteShader(w),M=new Vr(s,_),S=r_(s,_)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,$1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var M_=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function b_(i,t,e,n,s,r){let a=new va,o=new lu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,S,A,T,N){let F=T.fog,B=N.geometry,L=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,O=t.get(M.envMap||L,D),k=O&&O.mapping===qa?O.image.height:null,G=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&te("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=Z!==void 0?Z.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let gt,Ht,At,q;if(G){let Se=Li[G];gt=Se.vertexShader,Ht=Se.fragmentShader}else gt=M.vertexShader,Ht=M.fragmentShader,o.update(M),At=o.getVertexShaderID(M),q=o.getFragmentShaderID(M);let $=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Mt=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Ct=!!M.map,Ut=!!M.matcap,Nt=!!O,tt=!!M.aoMap,rt=!!M.lightMap,lt=!!M.bumpMap,St=!!M.normalMap,P=!!M.displacementMap,Vt=!!M.emissiveMap,Et=!!M.metalnessMap,$t=!!M.roughnessMap,bt=M.anisotropy>0,I=M.clearcoat>0,b=M.dispersion>0,H=M.iridescence>0,W=M.sheen>0,at=M.transmission>0,j=bt&&!!M.anisotropyMap,Rt=I&&!!M.clearcoatMap,_t=I&&!!M.clearcoatNormalMap,Wt=I&&!!M.clearcoatRoughnessMap,Jt=H&&!!M.iridescenceMap,ft=H&&!!M.iridescenceThicknessMap,mt=W&&!!M.sheenColorMap,Ot=W&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,Lt=!!M.specularColorMap,ae=!!M.specularIntensityMap,z=at&&!!M.transmissionMap,vt=at&&!!M.thicknessMap,xt=!!M.gradientMap,Ft=!!M.alphaMap,dt=M.alphaTest>0,et=!!M.alphaHash,zt=!!M.extensions,se=fi;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ce={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:gt,fragmentShader:Ht,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&N.instanceColor!==null,instancingMorph:Mt&&N.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ps,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:Ut,envMap:Nt,envMapMode:Nt&&O.mapping,envMapCubeUVHeight:k,aoMap:tt,lightMap:rt,bumpMap:lt,normalMap:St,displacementMap:P,emissiveMap:Vt,normalMapObjectSpace:St&&M.normalMapType===td,normalMapTangentSpace:St&&M.normalMapType===Gh,metalnessMap:Et,roughnessMap:$t,anisotropy:bt,anisotropyMap:j,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Wt,dispersion:b,iridescence:H,iridescenceMap:Jt,iridescenceThicknessMap:ft,sheen:W,sheenColorMap:mt,sheenRoughnessMap:Ot,specularMap:Bt,specularColorMap:Lt,specularIntensityMap:ae,transmission:at,transmissionMap:z,thicknessMap:vt,gradientMap:xt,opaque:M.transparent===!1&&M.blending===Wi&&M.alphaToCoverage===!1,alphaMap:Ft,alphaTest:dt,alphaHash:et,combine:M.combine,mapUv:Ct&&p(M.map.channel),aoMapUv:tt&&p(M.aoMap.channel),lightMapUv:rt&&p(M.lightMap.channel),bumpMapUv:lt&&p(M.bumpMap.channel),normalMapUv:St&&p(M.normalMap.channel),displacementMapUv:P&&p(M.displacementMap.channel),emissiveMapUv:Vt&&p(M.emissiveMap.channel),metalnessMapUv:Et&&p(M.metalnessMap.channel),roughnessMapUv:$t&&p(M.roughnessMap.channel),anisotropyMapUv:j&&p(M.anisotropyMap.channel),clearcoatMapUv:Rt&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(M.sheenRoughnessMap.channel),specularMapUv:Bt&&p(M.specularMap.channel),specularColorMapUv:Lt&&p(M.specularColorMap.channel),specularIntensityMapUv:ae&&p(M.specularIntensityMap.channel),transmissionMapUv:z&&p(M.transmissionMap.channel),thicknessMapUv:vt&&p(M.thicknessMap.channel),alphaMapUv:Ft&&p(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(St||bt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ct||Ft),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&St===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&ye.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:Vt&&M.emissiveMap.isVideoTexture===!0&&ye.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===de,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(g(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function g(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=d[M.type],A;if(S){let T=Li[S];A=xd.clone(T.uniforms)}else A=M.uniforms;return A}function x(M,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new y_(i,S,M,s),c.push(A),h.set(S,A)),A}function E(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:v,acquireProgram:x,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function S_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,_,m,g){let y=o(f,d,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,d,p,_,m,g){let y=o(f,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||w_),n.length>1&&n.sort(d||Od),s.length>1&&s.sort(d||Od)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bd,i.set(n,[a])):s>=r.length?(a=new Bd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new yt};break;case"SpotLight":e={position:new U,direction:new U,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){let t=new T_,e=A_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Kt,a=new Kt;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,y=0,v=0,x=0,E=0,w=0,C=0;c.sort(C_);for(let S=0,A=c.length;S<A;S++){let T=c[S],N=T.color,F=T.intensity,B=T.distance,L=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ks?L=T.shadow.map.texture:L=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],F);C++}else if(T.isDirectionalLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=D,d++}else if(T.isSpotLight){let D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(N).multiplyScalar(F),D.distance=B,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[_]=D;let O=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,O.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=O.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=L,x++}_++}else if(T.isRectAreaLight){let D=t.get(T);D.color.copy(N).multiplyScalar(F),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=D,m++}else if(T.isPointLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let O=T.shadow,k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=T.shadow.matrix,v++}n.point[p]=D,p++}else if(T.isHemisphereLight){let D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(F),D.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[g]=D,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==_||M.rectAreaLength!==m||M.hemiLength!==g||M.numDirectionalShadows!==y||M.numPointShadows!==v||M.numSpotShadows!==x||M.numSpotMaps!==E||M.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,M.directionalLength=d,M.pointLength=p,M.spotLength=_,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=y,M.numPointShadows=v,M.numSpotShadows=x,M.numSpotMaps=E,M.numLightProbes=C,n.version=R_++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let v=c[g];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function kd(i){let t=new I_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function P_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kd(i),t.set(s,[o])):r>=a.length?(o=new kd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,F_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],U_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zd=new Kt,Qa=new U,nu=new U;function N_(i,t,e){let n=new Ir,s=new pt,r=new pt,a=new Fe,o=new xl,l=new _l,c={},h=e.maxTextureSize,u={[si]:nn,[nn]:si,[de]:de},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:D_,fragmentShader:L_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let g=this.type;this.render=function(w,C,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===If&&(te("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qi);let S=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ii),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(L=>L.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,L=w.length;B<L;B++){let D=w[B],O=D.shadow;if(O===void 0){te("WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let k=O.getFrameExtents();s.multiply(k),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Br){if(D.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Fn(s.x,s.y,{format:ks,type:Pi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),O.map.texture.name=D.name+".shadowMap",O.map.depthTexture=new cs(s.x,s.y,zn),O.map.depthTexture.name=D.name+".shadowMapDepth",O.map.depthTexture.format=Ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn}else D.isPointLight?(O.map=new wc(s.x),O.map.depthTexture=new cl(s.x,di)):(O.map=new Fn(s.x,s.y),O.map.depthTexture=new cs(s.x,s.y,di)),O.map.depthTexture.name=D.name+".shadowMap",O.map.depthTexture.format=Ri,this.type===qi?(O.map.depthTexture.compareFunction=G?Mc:yc,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn);O.camera.updateProjectionMatrix()}let Z=O.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<Z;it++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,it),i.clear();else{it===0&&(i.setRenderTarget(O.map),i.clear());let Q=O.getViewport(it);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(a)}if(D.isPointLight){let Q=O.camera,gt=O.matrix,Ht=D.distance||Q.far;Ht!==Q.far&&(Q.far=Ht,Q.updateProjectionMatrix()),Qa.setFromMatrixPosition(D.matrixWorld),Q.position.copy(Qa),nu.copy(Q.position),nu.add(F_[it]),Q.up.copy(U_[it]),Q.lookAt(nu),Q.updateMatrixWorld(),gt.makeTranslation(-Qa.x,-Qa.y,-Qa.z),zd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(zd,Q.coordinateSystem,Q.reversedDepth)}else O.updateMatrices(D);n=O.getFrustum(),x(C,M,O.camera,D,this.type)}O.isPointLightShadow!==!0&&this.type===Br&&y(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(S,A,T)};function y(w,C){let M=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(s.x,s.y,{format:ks,type:Pi})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,M,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,M,d,_,null)}function v(w,C,M,S){let A=null,T=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)A=T;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=A.uuid,F=C.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let L=B[F];L===void 0&&(L=A.clone(),B[F]=L,C.addEventListener("dispose",E)),A=L}if(A.visible=C.visible,A.wireframe=C.wireframe,S===Br?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=M}return A}function x(w,C,M,S,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Br)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=t.update(w),B=w.material;if(Array.isArray(B)){let L=F.groups;for(let D=0,O=L.length;D<O;D++){let k=L[D],G=B[k.materialIndex];if(G&&G.visible){let Z=v(w,G,S,A);w.onBeforeShadow(i,w,C,M,F,Z,k),i.renderBufferDirect(M,null,F,Z,w,k),w.onAfterShadow(i,w,C,M,F,Z,k)}}}else if(B.visible){let L=v(w,B,S,A);w.onBeforeShadow(i,w,C,M,F,L,null),i.renderBufferDirect(M,null,F,L,w,null),w.onAfterShadow(i,w,C,M,F,L,null)}}let N=w.children;for(let F=0,B=N.length;F<B;F++)x(N[F],C,M,S,A)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let S=c[M],A=w.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function O_(i,t){function e(){let z=!1,vt=new Fe,xt=null,Ft=new Fe(0,0,0,0);return{setMask:function(dt){xt!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),xt=dt)},setLocked:function(dt){z=dt},setClear:function(dt,et,zt,se,Ce){Ce===!0&&(dt*=se,et*=se,zt*=se),vt.set(dt,et,zt,se),Ft.equals(vt)===!1&&(i.clearColor(dt,et,zt,se),Ft.copy(vt))},reset:function(){z=!1,xt=null,Ft.set(-1,0,0,0)}}}function n(){let z=!1,vt=!1,xt=null,Ft=null,dt=null;return{setReversed:function(et){if(vt!==et){let zt=t.get("EXT_clip_control");et?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),vt=et;let se=dt;dt=null,this.setClear(se)}},getReversed:function(){return vt},setTest:function(et){et?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(et){xt!==et&&!z&&(i.depthMask(et),xt=et)},setFunc:function(et){if(vt&&(et=hd[et]),Ft!==et){switch(et){case Zo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=et}},setLocked:function(et){z=et},setClear:function(et){dt!==et&&(dt=et,vt&&(et=1-et),i.clearDepth(et))},reset:function(){z=!1,xt=null,Ft=null,dt=null,vt=!1}}}function s(){let z=!1,vt=null,xt=null,Ft=null,dt=null,et=null,zt=null,se=null,Ce=null;return{setTest:function(Se){z||(Se?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Se){vt!==Se&&!z&&(i.stencilMask(Se),vt=Se)},setFunc:function(Se,Jn,Cn){(xt!==Se||Ft!==Jn||dt!==Cn)&&(i.stencilFunc(Se,Jn,Cn),xt=Se,Ft=Jn,dt=Cn)},setOp:function(Se,Jn,Cn){(et!==Se||zt!==Jn||se!==Cn)&&(i.stencilOp(Se,Jn,Cn),et=Se,zt=Jn,se=Cn)},setLocked:function(Se){z=Se},setClear:function(Se){Ce!==Se&&(i.clearStencil(Se),Ce=Se)},reset:function(){z=!1,vt=null,xt=null,Ft=null,dt=null,et=null,zt=null,se=null,Ce=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,y=null,v=null,x=null,E=null,w=null,C=new yt(0,0,0),M=0,S=!1,A=null,T=null,N=null,F=null,B=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2);let G=null,Z={},it=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),gt=new Fe().fromArray(it),Ht=new Fe().fromArray(Q);function At(z,vt,xt,Ft){let dt=new Uint8Array(4),et=i.createTexture();i.bindTexture(z,et),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<xt;zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(vt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return et}let q={};q[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Is),lt(!1),St(Th),$(i.CULL_FACE),tt(Ii);function $(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function nt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Mt(z,vt){return u[z]!==vt?(i.bindFramebuffer(z,vt),u[z]=vt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function wt(z,vt){let xt=d,Ft=!1;if(z){xt=f.get(vt),xt===void 0&&(xt=[],f.set(vt,xt));let dt=z.textures;if(xt.length!==dt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,zt=dt.length;et<zt;et++)xt[et]=i.COLOR_ATTACHMENT0+et;xt.length=dt.length,Ft=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(xt)}function Ct(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let Ut={[as]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};Ut[Ff]=i.MIN,Ut[Uf]=i.MAX;let Nt={[Nf]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[zf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(z,vt,xt,Ft,dt,et,zt,se,Ce,Se){if(z===Ii){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),z!==Pf){if(z!==m||Se!==S){if((g!==as||x!==as)&&(i.blendEquation(i.FUNC_ADD),g=as,x=as),Se)switch(z){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",z);break}else switch(z){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",z);break}y=null,v=null,E=null,w=null,C.set(0,0,0),M=0,m=z,S=Se}return}dt=dt||vt,et=et||xt,zt=zt||Ft,(vt!==g||dt!==x)&&(i.blendEquationSeparate(Ut[vt],Ut[dt]),g=vt,x=dt),(xt!==y||Ft!==v||et!==E||zt!==w)&&(i.blendFuncSeparate(Nt[xt],Nt[Ft],Nt[et],Nt[zt]),y=xt,v=Ft,E=et,w=zt),(se.equals(C)===!1||Ce!==M)&&(i.blendColor(se.r,se.g,se.b,Ce),C.copy(se),M=Ce),m=z,S=!1}function rt(z,vt){z.side===de?nt(i.CULL_FACE):$(i.CULL_FACE);let xt=z.side===nn;vt&&(xt=!xt),lt(xt),z.blending===Wi&&z.transparent===!1?tt(Ii):tt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ft=z.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){A!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),A=z)}function St(z){z!==Rf?($(i.CULL_FACE),z!==T&&(z===Th?i.cullFace(i.BACK):z===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),T=z}function P(z){z!==N&&(D&&i.lineWidth(z),N=z)}function Vt(z,vt,xt){z?($(i.POLYGON_OFFSET_FILL),(F!==vt||B!==xt)&&(F=vt,B=xt,a.getReversed()&&(vt=-vt),i.polygonOffset(vt,xt))):nt(i.POLYGON_OFFSET_FILL)}function Et(z){z?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function $t(z){z===void 0&&(z=i.TEXTURE0+L-1),G!==z&&(i.activeTexture(z),G=z)}function bt(z,vt,xt){xt===void 0&&(G===null?xt=i.TEXTURE0+L-1:xt=G);let Ft=Z[xt];Ft===void 0&&(Ft={type:void 0,texture:void 0},Z[xt]=Ft),(Ft.type!==z||Ft.texture!==vt)&&(G!==xt&&(i.activeTexture(xt),G=xt),i.bindTexture(z,vt||q[z]),Ft.type=z,Ft.texture=vt)}function I(){let z=Z[G];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){ee("WebGLState:",z)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(z){ee("WebGLState:",z)}}function W(){try{i.texSubImage2D(...arguments)}catch(z){ee("WebGLState:",z)}}function at(){try{i.texSubImage3D(...arguments)}catch(z){ee("WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ee("WebGLState:",z)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ee("WebGLState:",z)}}function _t(){try{i.texStorage2D(...arguments)}catch(z){ee("WebGLState:",z)}}function Wt(){try{i.texStorage3D(...arguments)}catch(z){ee("WebGLState:",z)}}function Jt(){try{i.texImage2D(...arguments)}catch(z){ee("WebGLState:",z)}}function ft(){try{i.texImage3D(...arguments)}catch(z){ee("WebGLState:",z)}}function mt(z){gt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),gt.copy(z))}function Ot(z){Ht.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ht.copy(z))}function Bt(z,vt){let xt=c.get(vt);xt===void 0&&(xt=new WeakMap,c.set(vt,xt));let Ft=xt.get(z);Ft===void 0&&(Ft=i.getUniformBlockIndex(vt,z.name),xt.set(z,Ft))}function Lt(z,vt){let Ft=c.get(vt).get(z);l.get(vt)!==Ft&&(i.uniformBlockBinding(vt,Ft,z.__bindingPointIndex),l.set(vt,Ft))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Z={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,y=null,v=null,x=null,E=null,w=null,C=new yt(0,0,0),M=0,S=!1,A=null,T=null,N=null,F=null,B=null,gt.set(0,0,i.canvas.width,i.canvas.height),Ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:nt,bindFramebuffer:Mt,drawBuffers:wt,useProgram:Ct,setBlending:tt,setMaterial:rt,setFlipSided:lt,setCullFace:St,setLineWidth:P,setPolygonOffset:Vt,setScissorTest:Et,activeTexture:$t,bindTexture:bt,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Jt,texImage3D:ft,updateUBOMapping:Bt,uniformBlockBinding:Lt,texStorage2D:_t,texStorage3D:Wt,texSubImage2D:W,texSubImage3D:at,compressedTexSubImage2D:j,compressedTexSubImage3D:Rt,scissor:mt,viewport:Ot,reset:ae}}function B_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,b){return d?new OffscreenCanvas(I,b):br("canvas")}function _(I,b,H){let W=1,at=bt(I);if((at.width>H||at.height>H)&&(W=H/Math.max(at.width,at.height)),W<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let j=Math.floor(W*at.width),Rt=Math.floor(W*at.height);u===void 0&&(u=p(j,Rt));let _t=b?p(j,Rt):u;return _t.width=j,_t.height=Rt,_t.getContext("2d").drawImage(I,0,0,j,Rt),te("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+j+"x"+Rt+")."),_t}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,b,H,W,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=b;if(b===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),b===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Rt=at?ma:ye.getTransfer(W);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Rt===Re?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,b){let H;return I?b===null||b===di||b===zr?H=i.DEPTH24_STENCIL8:b===zn?H=i.DEPTH32F_STENCIL8:b===kr&&(H=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===zr?H=i.DEPTH_COMPONENT24:b===zn?H=i.DEPTH_COMPONENT32F:b===kr&&(H=i.DEPTH_COMPONENT16),H}function E(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function w(I){let b=I.target;b.removeEventListener("dispose",w),M(b),b.isVideoTexture&&h.delete(b)}function C(I){let b=I.target;b.removeEventListener("dispose",C),A(b)}function M(I){let b=n.get(I);if(b.__webglInit===void 0)return;let H=I.source,W=f.get(H);if(W){let at=W[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(I),Object.keys(W).length===0&&f.delete(H)}n.remove(I)}function S(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let H=I.source,W=f.get(H);delete W[b.__cacheKey],a.memory.textures--}function A(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let at=0;at<b.__webglFramebuffer[W].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[W][at]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=I.textures;for(let W=0,at=H.length;W<at;W++){let j=n.get(H[W]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[W])}n.remove(I)}let T=0;function N(){T=0}function F(){let I=T;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function B(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function L(I,b){let H=n.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let W=I.image;if(W===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,I,b);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function D(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){q(H,I,b);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function O(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){q(H,I,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function k(I,b){let H=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&H.__version!==I.version){$(H,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let G={[os]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},Z={[cn]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},it={[ed]:i.NEVER,[ad]:i.ALWAYS,[nd]:i.LESS,[yc]:i.LEQUAL,[id]:i.EQUAL,[Mc]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Q(I,b){if(b.type===zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===Fl||b.magFilter===Ya||b.magFilter===ms||b.minFilter===tn||b.minFilter===Fl||b.minFilter===Ya||b.minFilter===ms)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,G[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,G[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,G[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,it[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Ya&&b.minFilter!==ms||b.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function gt(I,b){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",w));let W=b.source,at=f.get(W);at===void 0&&(at={},f.set(W,at));let j=B(b);if(j!==I.__cacheKey){at[j]===void 0&&(at[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[j].usedTimes++;let Rt=at[I.__cacheKey];Rt!==void 0&&(at[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(b)),I.__cacheKey=j,I.__webglTexture=at[j].texture}return H}function Ht(I,b,H){return Math.floor(Math.floor(I/H)/b)}function At(I,b,H,W){let j=I.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,W,b.data);else{j.sort((ft,mt)=>ft.start-mt.start);let Rt=0;for(let ft=1;ft<j.length;ft++){let mt=j[Rt],Ot=j[ft],Bt=mt.start+mt.count,Lt=Ht(Ot.start,b.width,4),ae=Ht(mt.start,b.width,4);Ot.start<=Bt+1&&Lt===ae&&Ht(Ot.start+Ot.count-1,b.width,4)===Lt?mt.count=Math.max(mt.count,Ot.start+Ot.count-mt.start):(++Rt,j[Rt]=Ot)}j.length=Rt+1;let _t=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ft=0,mt=j.length;ft<mt;ft++){let Ot=j[ft],Bt=Math.floor(Ot.start/4),Lt=Math.ceil(Ot.count/4),ae=Bt%b.width,z=Math.floor(Bt/b.width),vt=Lt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,ae,z,vt,xt,H,W,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function q(I,b,H){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);let at=gt(I,b),j=b.source;e.bindTexture(W,I.__webglTexture,i.TEXTURE0+H);let Rt=n.get(j);if(j.version!==Rt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let _t=ye.getPrimaries(ye.workingColorSpace),Wt=b.colorSpace===pi?null:ye.getPrimaries(b.colorSpace),Jt=b.colorSpace===pi||_t===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ft=_(b.image,!1,s.maxTextureSize);ft=$t(b,ft);let mt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Bt=v(b.internalFormat,mt,Ot,b.colorSpace,b.isVideoTexture);Q(W,b);let Lt,ae=b.mipmaps,z=b.isVideoTexture!==!0,vt=Rt.__version===void 0||at===!0,xt=j.dataReady,Ft=E(b,ft);if(b.isDepthTexture)Bt=x(b.format===gs,b.type),vt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Bt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ft.width,ft.height,0,mt,Ot,null));else if(b.isDataTexture)if(ae.length>0){z&&vt&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ae[0].width,ae[0].height);for(let dt=0,et=ae.length;dt<et;dt++)Lt=ae[dt],z?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,mt,Ot,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,mt,Ot,Lt.data);b.generateMipmaps=!1}else z?(vt&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ft.width,ft.height),xt&&At(b,ft,mt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Bt,ft.width,ft.height,0,mt,Ot,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Bt,ae[0].width,ae[0].height,ft.depth);for(let dt=0,et=ae.length;dt<et;dt++)if(Lt=ae[dt],b.format!==Hn)if(mt!==null)if(z){if(xt)if(b.layerUpdates.size>0){let zt=Jh(Lt.width,Lt.height,b.format,b.type);for(let se of b.layerUpdates){let Ce=Lt.data.subarray(se*zt/Lt.data.BYTES_PER_ELEMENT,(se+1)*zt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,se,Lt.width,Lt.height,1,mt,Ce)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ft.depth,mt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ft.depth,mt,Ot,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Lt.width,Lt.height,ft.depth,0,mt,Ot,Lt.data)}else{z&&vt&&e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ae[0].width,ae[0].height);for(let dt=0,et=ae.length;dt<et;dt++)Lt=ae[dt],b.format!==Hn?mt!==null?z?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,mt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,Lt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,mt,Ot,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,Bt,Lt.width,Lt.height,0,mt,Ot,Lt.data)}else if(b.isDataArrayTexture)if(z){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Bt,ft.width,ft.height,ft.depth),xt)if(b.layerUpdates.size>0){let dt=Jh(ft.width,ft.height,b.format,b.type);for(let et of b.layerUpdates){let zt=ft.data.subarray(et*dt/ft.data.BYTES_PER_ELEMENT,(et+1)*dt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,mt,Ot,zt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,mt,Ot,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ft.width,ft.height,ft.depth,0,mt,Ot,ft.data);else if(b.isData3DTexture)z?(vt&&e.texStorage3D(i.TEXTURE_3D,Ft,Bt,ft.width,ft.height,ft.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,mt,Ot,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ft.width,ft.height,ft.depth,0,mt,Ot,ft.data);else if(b.isFramebufferTexture){if(vt)if(z)e.texStorage2D(i.TEXTURE_2D,Ft,Bt,ft.width,ft.height);else{let dt=ft.width,et=ft.height;for(let zt=0;zt<Ft;zt++)e.texImage2D(i.TEXTURE_2D,zt,Bt,dt,et,0,mt,Ot,null),dt>>=1,et>>=1}}else if(ae.length>0){if(z&&vt){let dt=bt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Bt,dt.width,dt.height)}for(let dt=0,et=ae.length;dt<et;dt++)Lt=ae[dt],z?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,mt,Ot,Lt):e.texImage2D(i.TEXTURE_2D,dt,Bt,mt,Ot,Lt);b.generateMipmaps=!1}else if(z){if(vt){let dt=bt(ft);e.texStorage2D(i.TEXTURE_2D,Ft,Bt,dt.width,dt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ot,ft)}else e.texImage2D(i.TEXTURE_2D,0,Bt,mt,Ot,ft);m(b)&&g(W),Rt.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function $(I,b,H){if(b.image.length!==6)return;let W=gt(I,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let j=n.get(at);if(at.version!==j.__version||W===!0){e.activeTexture(i.TEXTURE0+H);let Rt=ye.getPrimaries(ye.workingColorSpace),_t=b.colorSpace===pi?null:ye.getPrimaries(b.colorSpace),Wt=b.colorSpace===pi||Rt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!Jt&&!ft?mt[et]=_(b.image[et],!0,s.maxCubemapSize):mt[et]=ft?b.image[et].image:b.image[et],mt[et]=$t(b,mt[et]);let Ot=mt[0],Bt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),ae=v(b.internalFormat,Bt,Lt,b.colorSpace),z=b.isVideoTexture!==!0,vt=j.__version===void 0||W===!0,xt=at.dataReady,Ft=E(b,Ot);Q(i.TEXTURE_CUBE_MAP,b);let dt;if(Jt){z&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ae,Ot.width,Ot.height);for(let et=0;et<6;et++){dt=mt[et].mipmaps;for(let zt=0;zt<dt.length;zt++){let se=dt[zt];b.format!==Hn?Bt!==null?z?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,0,0,se.width,se.height,Bt,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,ae,se.width,se.height,0,se.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,0,0,se.width,se.height,Bt,Lt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,ae,se.width,se.height,0,Bt,Lt,se.data)}}}else{if(dt=b.mipmaps,z&&vt){dt.length>0&&Ft++;let et=bt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ae,et.width,et.height)}for(let et=0;et<6;et++)if(ft){z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,Bt,Lt,mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ae,mt[et].width,mt[et].height,0,Bt,Lt,mt[et].data);for(let zt=0;zt<dt.length;zt++){let Ce=dt[zt].image[et].image;z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,0,0,Ce.width,Ce.height,Bt,Lt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,ae,Ce.width,Ce.height,0,Bt,Lt,Ce.data)}}else{z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Lt,mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ae,Bt,Lt,mt[et]);for(let zt=0;zt<dt.length;zt++){let se=dt[zt];z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,0,0,Bt,Lt,se.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,ae,Bt,Lt,se.image[et])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),j.__version=at.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function nt(I,b,H,W,at,j){let Rt=r.convert(H.format,H.colorSpace),_t=r.convert(H.type),Wt=v(H.internalFormat,Rt,_t,H.colorSpace),Jt=n.get(b),ft=n.get(H);if(ft.__renderTarget=b,!Jt.__hasExternalTextures){let mt=Math.max(1,b.width>>j),Ot=Math.max(1,b.height>>j);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,j,Wt,mt,Ot,b.depth,0,Rt,_t,null):e.texImage2D(at,j,Wt,mt,Ot,0,Rt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,at,ft.__webglTexture,0,P(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,at,ft.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(I,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let W=b.depthTexture,at=W&&W.isDepthTexture?W.type:null,j=x(b.stencilBuffer,at),Rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),j,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let W=b.textures;for(let at=0;at<W.length;at++){let j=W[at],Rt=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),Wt=v(j.internalFormat,Rt,_t,j.colorSpace);Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),Wt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),Wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(I,b,H){let W=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);if(at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W){if(at.__webglInit===void 0&&(at.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),at.__webglTexture===void 0){at.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b.depthTexture);let Jt=r.convert(b.depthTexture.format),ft=r.convert(b.depthTexture.type),mt;b.depthTexture.format===Ri?mt=i.DEPTH_COMPONENT24:b.depthTexture.format===gs&&(mt=i.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,mt,b.width,b.height,0,Jt,ft,null)}}else L(b.depthTexture,0);let j=at.__webglTexture,Rt=P(b),_t=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Wt=b.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ri)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,_t,j,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,_t,j,0);else if(b.depthTexture.format===gs)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,_t,j,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,_t,j,0);else throw new Error("Unknown depthTexture format")}function Ct(I){let b=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let W=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",at)};W.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=W}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let W=0;W<6;W++)wt(b.__webglFramebuffer[W],I,W);else{let W=I.texture.mipmaps;W&&W.length>0?wt(b.__webglFramebuffer[0],I,0):wt(b.__webglFramebuffer,I,0)}else if(H){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),Mt(b.__webglDepthbuffer[W],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}else{let W=I.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Mt(b.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(I,b,H){let W=n.get(I);b!==void 0&&nt(W.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ct(I)}function Nt(I){let b=I.texture,H=n.get(I),W=n.get(b);I.addEventListener("dispose",C);let at=I.textures,j=I.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[_t]=[];for(let Wt=0;Wt<b.mipmaps.length;Wt++)H.__webglFramebuffer[_t][Wt]=i.createFramebuffer()}else H.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)H.__webglFramebuffer[_t]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let _t=0,Wt=at.length;_t<Wt;_t++){let Jt=n.get(at[_t]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Vt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){let Wt=at[_t];H.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[_t]);let Jt=r.convert(Wt.format,Wt.colorSpace),ft=r.convert(Wt.type),mt=v(Wt.internalFormat,Jt,ft,Wt.colorSpace,I.isXRRenderTarget===!0),Ot=P(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,mt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,H.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)nt(H.__webglFramebuffer[_t][Wt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt);else nt(H.__webglFramebuffer[_t],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let _t=0,Wt=at.length;_t<Wt;_t++){let Jt=at[_t],ft=n.get(Jt),mt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,ft.__webglTexture),Q(mt,Jt),nt(H.__webglFramebuffer,I,Jt,i.COLOR_ATTACHMENT0+_t,mt,0),m(Jt)&&g(mt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,W.__webglTexture),Q(_t,b),b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)nt(H.__webglFramebuffer[Wt],I,b,i.COLOR_ATTACHMENT0,_t,Wt);else nt(H.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,_t,0);m(b)&&g(_t),e.unbindTexture()}I.depthBuffer&&Ct(I)}function tt(I){let b=I.textures;for(let H=0,W=b.length;H<W;H++){let at=b[H];if(m(at)){let j=y(I),Rt=n.get(at).__webglTexture;e.bindTexture(j,Rt),g(j),e.unbindTexture()}}}let rt=[],lt=[];function St(I){if(I.samples>0){if(Vt(I)===!1){let b=I.textures,H=I.width,W=I.height,at=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),_t=b.length>1;if(_t)for(let Jt=0;Jt<b.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Wt=I.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Jt]);let ft=n.get(b[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,H,W,0,0,H,W,at,i.NEAREST),l===!0&&(rt.length=0,lt.length=0,rt.push(i.COLOR_ATTACHMENT0+Jt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rt.push(j),lt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Jt=0;Jt<b.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Jt]);let ft=n.get(b[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function P(I){return Math.min(s.maxSamples,I.samples)}function Vt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function $t(I,b){let H=I.colorSpace,W=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ps&&H!==pi&&(ye.getTransfer(H)===Re?(W!==Hn||at!==Tn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",H)),b}function bt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Ut,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Vt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function k_(i,t){function e(n,s=pi){let r,a=ye.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Za||n===$a||n===Ja||n===Ka)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kl)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:z_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new hu,g={},y=e.getContextAttributes(),v=null,x=null,E=[],w=[],C=new pt,M=null,S=new We;S.viewport=new Fe;let A=new We;A.viewport=new Fe;let T=[S,A],N=new Pl,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=E[q];return $===void 0&&($=new Tr,E[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=E[q];return $===void 0&&($=new Tr,E[q]=$),$.getGripSpace()},this.getHand=function(q){let $=E[q];return $===void 0&&($=new Tr,E[q]=$),$.getHandSpace()};function L(q){let $=w.indexOf(q.inputSource);if($===-1)return;let nt=E[$];nt!==void 0&&(nt.update(q.inputSource,q.frame,c||a),nt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let q=0;q<E.length;q++){let $=w[q];$!==null&&(w[q]=null,E[q].disconnect($))}F=null,B=null,m.reset();for(let q in g)delete g[q];t.setRenderTarget(v),d=null,f=null,u=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Mt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?gs:Ri,Mt=y.stencil?zr:di);let Ct={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Fn(f.textureWidth,f.textureHeight,{format:Hn,type:Tn,depthTexture:new cs(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(q){for(let $=0;$<q.removed.length;$++){let nt=q.removed[$],Mt=w.indexOf(nt);Mt>=0&&(w[Mt]=null,E[Mt].disconnect(nt))}for(let $=0;$<q.added.length;$++){let nt=q.added[$],Mt=w.indexOf(nt);if(Mt===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=w.length){w.push(nt),Mt=Ct;break}else if(w[Ct]===null){w[Ct]=nt,Mt=Ct;break}if(Mt===-1)break}let wt=E[Mt];wt&&wt.connect(nt)}}let k=new U,G=new U;function Z(q,$,nt){k.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(nt.matrixWorld);let Mt=k.distanceTo(G),wt=$.projectionMatrix.elements,Ct=nt.projectionMatrix.elements,Ut=wt[14]/(wt[10]-1),Nt=wt[14]/(wt[10]+1),tt=(wt[9]+1)/wt[5],rt=(wt[9]-1)/wt[5],lt=(wt[8]-1)/wt[0],St=(Ct[8]+1)/Ct[0],P=Ut*lt,Vt=Ut*St,Et=Mt/(-lt+St),$t=Et*-lt;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($t),q.translateZ(Et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),wt[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let bt=Ut+Et,I=Nt+Et,b=P-$t,H=Vt+(Mt-$t),W=tt*Nt/I*bt,at=rt*Nt/I*bt;q.projectionMatrix.makePerspective(b,H,W,at,bt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,nt=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),N.near=A.near=S.near=$,N.far=A.far=S.far=nt,(F!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,B=N.far),N.layers.mask=q.layers.mask|6,S.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let Mt=q.parent,wt=N.cameras;it(N,Mt);for(let Ct=0;Ct<wt.length;Ct++)it(wt[Ct],Mt);wt.length===2?Z(N,S,A):N.projectionMatrix.copy(S.projectionMatrix),Q(q,N,Mt)};function Q(q,$,nt){nt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(nt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(q){return g[q]};let gt=null;function Ht(q,$){if(h=$.getViewerPose(c||a),p=$,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Mt=!1;nt.length!==N.cameras.length&&(N.cameras.length=0,Mt=!0);for(let Nt=0;Nt<nt.length;Nt++){let tt=nt[Nt],rt=null;if(d!==null)rt=d.getViewport(tt);else{let St=u.getViewSubImage(f,tt);rt=St.viewport,Nt===0&&(t.setRenderTargetTextures(x,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(x))}let lt=T[Nt];lt===void 0&&(lt=new We,lt.layers.enable(Nt),lt.viewport=new Fe,T[Nt]=lt),lt.matrix.fromArray(tt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(tt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(rt.x,rt.y,rt.width,rt.height),Nt===0&&(N.matrix.copy(lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Mt===!0&&N.cameras.push(lt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Nt=u.getDepthInformation(nt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<nt.length;Nt++){let tt=nt[Nt].camera;if(tt){let rt=g[tt];rt||(rt=new Ca,g[tt]=rt);let lt=u.getCameraImage(tt);rt.sourceTexture=lt}}}}for(let nt=0;nt<E.length;nt++){let Mt=w[nt],wt=E[nt];Mt!==null&&wt!==void 0&&wt.update(Mt,$,c||a)}gt&&gt(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let At=new Hd;At.setAnimationLoop(Ht),this.setAnimationLoop=function(q){gt=q},this.dispose=function(){}}},Vs=new Ue,V_=new Kt;function G_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,x){g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let x=i.createBuffer(),E=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,C=x.length;w<C;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,A=M.length;S<A;S++){let T=M[S];if(d(T,w,S,E)===!0){let N=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],B=0;for(let L=0;L<F.length;L++){let D=F[L],O=_(D);typeof D=="number"||typeof D=="boolean"?(T.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+B,T.__data)):D.isMatrix3?(T.__data[0]=D.elements[0],T.__data[1]=D.elements[1],T.__data[2]=D.elements[2],T.__data[3]=0,T.__data[4]=D.elements[3],T.__data[5]=D.elements[4],T.__data[6]=D.elements[5],T.__data[7]=0,T.__data[8]=D.elements[6],T.__data[9]=D.elements[7],T.__data[10]=D.elements[8],T.__data[11]=0):(D.toArray(T.__data,B),B+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,x,E){let w=y.value,C=v+"_"+x;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let M=E[C];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return E[C]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function p(y){let v=y.uniforms,x=0,E=16;for(let C=0,M=v.length;C<M;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let A=0,T=S.length;A<T;A++){let N=S[A],F=Array.isArray(N.value)?N.value:[N.value];for(let B=0,L=F.length;B<L;B++){let D=F[B],O=_(D),k=x%E,G=k%O.boundary,Z=k+G;x+=G,Z!==0&&E-Z<O.storage&&(x+=E-Z),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=O.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):te("WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function q_(){return Di===null&&(Di=new Cr(X_,16,16,ks,Pi),Di.name="DFG_LUT",Di.minFilter=tn,Di.magFilter=tn,Di.wrapS=Ai,Di.wrapT=Ai,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Wr=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Hl,zl,kl]),g=new Set([Tn,di,kr,zr,Nl,Ol]),y=new Uint32Array(4),v=new Int32Array(4),x=null,E=null,w=[],C=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=Ge;let T=0,N=0,F=null,B=-1,L=null,D=new Fe,O=new Fe,k=null,G=new yt(0),Z=0,it=e.width,Q=e.height,gt=1,Ht=null,At=null,q=new Fe(0,0,it,Q),$=new Fe(0,0,it,Q),nt=!1,Mt=new Ir,wt=!1,Ct=!1,Ut=new Kt,Nt=new U,tt=new Fe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function St(){return F===null?gt:1}let P=n;function Vt(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Ce,!1),P===null){let V="webgl2";if(P=Vt(V,R),P===null)throw Vt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw ee("WebGLRenderer: "+R.message),R}let Et,$t,bt,I,b,H,W,at,j,Rt,_t,Wt,Jt,ft,mt,Ot,Bt,Lt,ae,z,vt,xt,Ft;function dt(){Et=new t1(P),Et.init(),vt=new k_(P,Et),$t=new qx(P,Et,t,vt),bt=new O_(P,Et),$t.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),I=new i1(P),b=new S_,H=new B_(P,Et,bt,b,$t,vt,I),W=new Qx(S),at=new l0(P),xt=new Wx(P,at),j=new e1(P,at,I,xt),Rt=new r1(P,j,at,xt,I),Lt=new s1(P,$t,H),mt=new Yx(b),_t=new b_(S,W,Et,$t,xt,mt),Wt=new G_(S,b),Jt=new E_,ft=new P_(Et),Bt=new Gx(S,W,bt,Rt,p,l),Ot=new N_(S,Rt,$t),Ft=new W_(P,I,$t,bt),ae=new Xx(P,Et,I),z=new n1(P,Et,I),I.programs=_t.programs,S.capabilities=$t,S.extensions=Et,S.properties=b,S.renderLists=Jt,S.shadowMap=Ot,S.state=bt,S.info=I}dt(),_!==Tn&&(M=new o1(_,e.width,e.height,s,r));let et=new uu(S,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(R){R!==void 0&&(gt=R,this.setSize(it,Q,!1))},this.getSize=function(R){return R.set(it,Q)},this.setSize=function(R,V,J=!0){if(et.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}it=R,Q=V,e.width=Math.floor(R*gt),e.height=Math.floor(V*gt),J===!0&&(e.style.width=R+"px",e.style.height=V+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(it*gt,Q*gt).floor()},this.setDrawingBufferSize=function(R,V,J){it=R,Q=V,gt=J,e.width=Math.floor(R*J),e.height=Math.floor(V*J),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(_===Tn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,V,J,Y){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,V,J,Y),bt.viewport(D.copy(q).multiplyScalar(gt).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,V,J,Y){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,V,J,Y),bt.scissor(O.copy($).multiplyScalar(gt).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(R){bt.setScissorTest(nt=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){At=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,J=!0){let Y=0;if(R){let X=!1;if(F!==null){let Pt=F.texture.format;X=m.has(Pt)}if(X){let Pt=F.texture.type,kt=g.has(Pt),Dt=Bt.getClearColor(),Xt=Bt.getClearAlpha(),Yt=Dt.r,le=Dt.g,ge=Dt.b;kt?(y[0]=Yt,y[1]=le,y[2]=ge,y[3]=Xt,P.clearBufferuiv(P.COLOR,0,y)):(v[0]=Yt,v[1]=le,v[2]=ge,v[3]=Xt,P.clearBufferiv(P.COLOR,0,v))}else Y|=P.COLOR_BUFFER_BIT}V&&(Y|=P.DEPTH_BUFFER_BIT),J&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ce,!1),Bt.dispose(),Jt.dispose(),ft.dispose(),b.dispose(),W.dispose(),Rt.dispose(),xt.dispose(),Ft.dispose(),_t.dispose(),et.dispose(),et.removeEventListener("sessionstart",jr),et.removeEventListener("sessionend",K),ct.stop()};function zt(R){R.preventDefault(),ga("WebGLRenderer: Context Lost."),A=!0}function se(){ga("WebGLRenderer: Context Restored."),A=!1;let R=I.autoReset,V=Ot.enabled,J=Ot.autoUpdate,Y=Ot.needsUpdate,X=Ot.type;dt(),I.autoReset=R,Ot.enabled=V,Ot.autoUpdate=J,Ot.needsUpdate=Y,Ot.type=X}function Ce(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Se(R){let V=R.target;V.removeEventListener("dispose",Se),Jn(V)}function Jn(R){Cn(R),b.remove(R)}function Cn(R){let V=b.get(R).programs;V!==void 0&&(V.forEach(function(J){_t.releaseProgram(J)}),R.isShaderMaterial&&_t.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,J,Y,X,Pt){V===null&&(V=rt);let kt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=_e(R,V,J,Y,X);bt.setMaterial(Y,kt);let Xt=J.index,Yt=1;if(Y.wireframe===!0){if(Xt=j.getWireframeAttribute(J),Xt===void 0)return;Yt=2}let le=J.drawRange,ge=J.attributes.position,Zt=le.start*Yt,De=(le.start+le.count)*Yt;Pt!==null&&(Zt=Math.max(Zt,Pt.start*Yt),De=Math.min(De,(Pt.start+Pt.count)*Yt)),Xt!==null?(Zt=Math.max(Zt,0),De=Math.min(De,Xt.count)):ge!=null&&(Zt=Math.max(Zt,0),De=Math.min(De,ge.count));let Ze=De-Zt;if(Ze<0||Ze===1/0)return;xt.setup(X,Y,Dt,J,Xt);let Ye,Le=ae;if(Xt!==null&&(Ye=at.get(Xt),Le=z,Le.setIndex(Ye)),X.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*St()),Le.setMode(P.LINES)):Le.setMode(P.TRIANGLES);else if(X.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),bt.setLineWidth(mn*St()),X.isLineSegments?Le.setMode(P.LINES):X.isLineLoop?Le.setMode(P.LINE_LOOP):Le.setMode(P.LINE_STRIP)}else X.isPoints?Le.setMode(P.POINTS):X.isSprite&&Le.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mn=X._multiDrawStarts,qt=X._multiDrawCounts,Pn=X._multiDrawCount,Te=Xt?at.get(Xt).bytesPerElement:1,Kn=b.get(Y).currentProgram.getUniforms();for(let wi=0;wi<Pn;wi++)Kn.setValue(P,"_gl_DrawID",wi),Le.render(mn[wi]/Te,qt[wi])}else if(X.isInstancedMesh)Le.renderInstances(Zt,Ze,X.count);else if(J.isInstancedBufferGeometry){let mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,qt=Math.min(J.instanceCount,mn);Le.renderInstances(Zt,Ze,qt)}else Le.render(Zt,Ze)};function ho(R,V,J){R.transparent===!0&&R.side===de&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Qt(R,V,J),R.side=si,R.needsUpdate=!0,Qt(R,V,J),R.side=de):Qt(R,V,J)}this.compile=function(R,V,J=null){J===null&&(J=R),E=ft.get(J),E.init(V),C.push(E),J.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();let Y=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pt=X.material;if(Pt)if(Array.isArray(Pt))for(let kt=0;kt<Pt.length;kt++){let Dt=Pt[kt];ho(Dt,J,X),Y.add(Dt)}else ho(Pt,J,X),Y.add(Pt)}),E=C.pop(),Y},this.compileAsync=function(R,V,J=null){let Y=this.compile(R,V,J);return new Promise(X=>{function Pt(){if(Y.forEach(function(kt){b.get(kt).currentProgram.isReady()&&Y.delete(kt)}),Y.size===0){X(R);return}setTimeout(Pt,10)}Et.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let uo=null;function fo(R){uo&&uo(R)}function jr(){ct.stop()}function K(){ct.start()}let ct=new Hd;ct.setAnimationLoop(fo),typeof self!="undefined"&&ct.setContext(self),this.setAnimationLoop=function(R){uo=R,et.setAnimationLoop(R),R===null?ct.stop():ct.start()},et.addEventListener("sessionstart",jr),et.addEventListener("sessionend",K),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;let J=et.enabled===!0&&et.isPresenting===!0,Y=M!==null&&(F===null||J)&&M.begin(S,F);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(V),V=et.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,V,F),E=ft.get(R,C.length),E.init(V),C.push(E),Ut.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Mt.setFromProjectionMatrix(Ut,ni,V.reversedDepth),Ct=this.localClippingEnabled,wt=mt.init(this.clippingPlanes,Ct),x=Jt.get(R,w.length),x.init(),w.push(x),et.enabled===!0&&et.isPresenting===!0){let kt=S.xr.getDepthSensingMesh();kt!==null&&st(kt,V,-1/0,S.sortObjects)}st(R,V,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(Ht,At),lt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,lt&&Bt.addToRenderList(x,R),this.info.render.frame++,wt===!0&&mt.beginShadows();let X=E.state.shadowsArray;if(Ot.render(X,R,V),wt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&M.hasRenderPass())===!1){let kt=x.opaque,Dt=x.transmissive;if(E.setupLights(),V.isArrayCamera){let Xt=V.cameras;if(Dt.length>0)for(let Yt=0,le=Xt.length;Yt<le;Yt++){let ge=Xt[Yt];Tt(kt,Dt,R,ge)}lt&&Bt.render(R);for(let Yt=0,le=Xt.length;Yt<le;Yt++){let ge=Xt[Yt];ht(x,R,ge,ge.viewport)}}else Dt.length>0&&Tt(kt,Dt,R,V),lt&&Bt.render(R),ht(x,R,V)}F!==null&&N===0&&(H.updateMultisampleRenderTarget(F),H.updateRenderTargetMipmap(F)),Y&&M.end(S),R.isScene===!0&&R.onAfterRender(S,R,V),xt.resetDefaultState(),B=-1,L=null,C.pop(),C.length>0?(E=C[C.length-1],wt===!0&&mt.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function st(R,V,J,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Mt.intersectsSprite(R)){Y&&tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ut);let kt=Rt.update(R),Dt=R.material;Dt.visible&&x.push(R,kt,Dt,J,tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Mt.intersectsObject(R))){let kt=Rt.update(R),Dt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),tt.copy(R.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),tt.copy(kt.boundingSphere.center)),tt.applyMatrix4(R.matrixWorld).applyMatrix4(Ut)),Array.isArray(Dt)){let Xt=kt.groups;for(let Yt=0,le=Xt.length;Yt<le;Yt++){let ge=Xt[Yt],Zt=Dt[ge.materialIndex];Zt&&Zt.visible&&x.push(R,kt,Zt,J,tt.z,ge)}}else Dt.visible&&x.push(R,kt,Dt,J,tt.z,null)}}let Pt=R.children;for(let kt=0,Dt=Pt.length;kt<Dt;kt++)st(Pt[kt],V,J,Y)}function ht(R,V,J,Y){let{opaque:X,transmissive:Pt,transparent:kt}=R;E.setupLightsView(J),wt===!0&&mt.setGlobalState(S.clippingPlanes,J),Y&&bt.viewport(D.copy(Y)),X.length>0&&Gt(X,V,J),Pt.length>0&&Gt(Pt,V,J),kt.length>0&&Gt(kt,V,J),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Tt(R,V,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Zt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Fn(1,1,{generateMipmaps:!0,type:Zt?Pi:Tn,minFilter:ms,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[Y.id],kt=Y.viewport||D;Pt.setSize(kt.z*S.transmissionResolutionScale,kt.w*S.transmissionResolutionScale);let Dt=S.getRenderTarget(),Xt=S.getActiveCubeFace(),Yt=S.getActiveMipmapLevel();S.setRenderTarget(Pt),S.getClearColor(G),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),lt&&Bt.render(J);let le=S.toneMapping;S.toneMapping=fi;let ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),wt===!0&&mt.setGlobalState(S.clippingPlanes,Y),Gt(R,J,Y),H.updateMultisampleRenderTarget(Pt),H.updateRenderTargetMipmap(Pt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let De=0,Ze=V.length;De<Ze;De++){let Ye=V[De],{object:Le,geometry:mn,material:qt,group:Pn}=Ye;if(qt.side===de&&Le.layers.test(Y.layers)){let Te=qt.side;qt.side=nn,qt.needsUpdate=!0,ne(Le,J,Y,mn,qt,Pn),qt.side=Te,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(H.updateMultisampleRenderTarget(Pt),H.updateRenderTargetMipmap(Pt))}S.setRenderTarget(Dt,Xt,Yt),S.setClearColor(G,Z),ge!==void 0&&(Y.viewport=ge),S.toneMapping=le}function Gt(R,V,J){let Y=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Pt=R.length;X<Pt;X++){let kt=R[X],{object:Dt,geometry:Xt,group:Yt}=kt,le=kt.material;le.allowOverride===!0&&Y!==null&&(le=Y),Dt.layers.test(J.layers)&&ne(Dt,V,J,Xt,le,Yt)}}function ne(R,V,J,Y,X,Pt){R.onBeforeRender(S,V,J,Y,X,Pt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(S,V,J,Y,R,Pt),X.transparent===!0&&X.side===de&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,S.renderBufferDirect(J,V,Y,X,R,Pt),X.side=si,X.needsUpdate=!0,S.renderBufferDirect(J,V,Y,X,R,Pt),X.side=de):S.renderBufferDirect(J,V,Y,X,R,Pt),R.onAfterRender(S,V,J,Y,X,Pt)}function Qt(R,V,J){V.isScene!==!0&&(V=rt);let Y=b.get(R),X=E.state.lights,Pt=E.state.shadowsArray,kt=X.state.version,Dt=_t.getParameters(R,X.state,Pt,V,J),Xt=_t.getProgramCacheKey(Dt),Yt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let le=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=W.get(R.envMap||Y.environment,le),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Se),Yt=new Map,Y.programs=Yt);let ge=Yt.get(Xt);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===kt)return oe(R,Dt),ge}else Dt.uniforms=_t.getUniforms(R),R.onBeforeCompile(Dt,S),ge=_t.acquireProgram(Dt,Xt),Yt.set(Xt,ge),Y.uniforms=Dt.uniforms;let Zt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=mt.uniform),oe(R,Dt),Y.needsLights=In(R),Y.lightsStateVersion=kt,Y.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.currentProgram=ge,Y.uniformsList=null,ge}function xe(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Vr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function oe(R,V){let J=b.get(R);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function _e(R,V,J,Y,X){V.isScene!==!0&&(V=rt),H.resetTextureUnits();let Pt=V.fog,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Dt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ps,Xt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Yt=W.get(Y.envMap||kt,Xt),le=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ge=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Zt=!!J.morphAttributes.position,De=!!J.morphAttributes.normal,Ze=!!J.morphAttributes.color,Ye=fi;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ye=S.toneMapping);let Le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Le!==void 0?Le.length:0,qt=b.get(Y),Pn=E.state.lights;if(wt===!0&&(Ct===!0||R!==L)){let on=R===L&&Y.id===B;mt.setState(Y,R,on)}let Te=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Pn.state.version||qt.outputColorSpace!==Dt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Yt||Y.fog===!0&&qt.fog!==Pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==le||qt.vertexTangents!==ge||qt.morphTargets!==Zt||qt.morphNormals!==De||qt.morphColors!==Ze||qt.toneMapping!==Ye||qt.morphTargetsCount!==mn)&&(Te=!0):(Te=!0,qt.__version=Y.version);let Kn=qt.currentProgram;Te===!0&&(Kn=Qt(Y,V,X));let wi=!1,Ss=!1,tr=!1,Ne=Kn.getUniforms(),fn=qt.uniforms;if(bt.useProgram(Kn.program)&&(wi=!0,Ss=!0,tr=!0),Y.id!==B&&(B=Y.id,Ss=!0),wi||L!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ne.setValue(P,"projectionMatrix",R.projectionMatrix),Ne.setValue(P,"viewMatrix",R.matrixWorldInverse);let Qi=Ne.map.cameraPosition;Qi!==void 0&&Qi.setValue(P,Nt.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&Ne.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ne.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),L!==R&&(L=R,Ss=!0,tr=!0)}if(qt.needsLights&&(Pn.state.directionalShadowMap.length>0&&Ne.setValue(P,"directionalShadowMap",Pn.state.directionalShadowMap,H),Pn.state.spotShadowMap.length>0&&Ne.setValue(P,"spotShadowMap",Pn.state.spotShadowMap,H),Pn.state.pointShadowMap.length>0&&Ne.setValue(P,"pointShadowMap",Pn.state.pointShadowMap,H)),X.isSkinnedMesh){Ne.setOptional(P,X,"bindMatrix"),Ne.setOptional(P,X,"bindMatrixInverse");let on=X.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ne.setValue(P,"boneTexture",on.boneTexture,H))}X.isBatchedMesh&&(Ne.setOptional(P,X,"batchingTexture"),Ne.setValue(P,"batchingTexture",X._matricesTexture,H),Ne.setOptional(P,X,"batchingIdTexture"),Ne.setValue(P,"batchingIdTexture",X._indirectTexture,H),Ne.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Ne.setValue(P,"batchingColorTexture",X._colorsTexture,H));let ji=J.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&Lt.update(X,J,Kn),(Ss||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,Ne.setValue(P,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(fn.envMapIntensity.value=V.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=q_()),Ss&&(Ne.setValue(P,"toneMappingExposure",S.toneMappingExposure),qt.needsLights&&Pe(fn,tr),Pt&&Y.fog===!0&&Wt.refreshFogUniforms(fn,Pt),Wt.refreshMaterialUniforms(fn,Y,gt,Q,E.state.transmissionRenderTarget[R.id]),Vr.upload(P,xe(qt),fn,H)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Vr.upload(P,xe(qt),fn,H),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ne.setValue(P,"center",X.center),Ne.setValue(P,"modelViewMatrix",X.modelViewMatrix),Ne.setValue(P,"normalMatrix",X.normalMatrix),Ne.setValue(P,"modelMatrix",X.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let on=Y.uniformsGroups;for(let Qi=0,er=on.length;Qi<er;Qi++){let Gu=on[Qi];Ft.update(Gu,Kn),Ft.bind(Gu,Kn)}}return Kn}function Pe(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function In(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,V,J){let Y=b.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),b.get(R.texture).__webglTexture=V,b.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let J=b.get(R);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0};let Xn=P.createFramebuffer();this.setRenderTarget=function(R,V=0,J=0){F=R,T=V,N=J;let Y=null,X=!1,Pt=!1;if(R){let Dt=b.get(R);if(Dt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(P.FRAMEBUFFER,Dt.__webglFramebuffer),D.copy(R.viewport),O.copy(R.scissor),k=R.scissorTest,bt.viewport(D),bt.scissor(O),bt.setScissorTest(k),B=-1;return}else if(Dt.__webglFramebuffer===void 0)H.setupRenderTarget(R);else if(Dt.__hasExternalTextures)H.rebindTextures(R,b.get(R.texture).__webglTexture,b.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let le=R.depthTexture;if(Dt.__boundDepthTexture!==le){if(le!==null&&b.has(le)&&(R.width!==le.image.width||R.height!==le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(R)}}let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Pt=!0);let Yt=b.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[V])?Y=Yt[V][J]:Y=Yt[V],X=!0):R.samples>0&&H.useMultisampledRTT(R)===!1?Y=b.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[J]:Y=Yt,D.copy(R.viewport),O.copy(R.scissor),k=R.scissorTest}else D.copy(q).multiplyScalar(gt).floor(),O.copy($).multiplyScalar(gt).floor(),k=nt;if(J!==0&&(Y=Xn),bt.bindFramebuffer(P.FRAMEBUFFER,Y)&&bt.drawBuffers(R,Y),bt.viewport(D),bt.scissor(O),bt.setScissorTest(k),X){let Dt=b.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,J)}else if(Pt){let Dt=V;for(let Xt=0;Xt<R.textures.length;Xt++){let Yt=b.get(R.textures[Xt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,J,Dt)}}else if(R!==null&&J!==0){let Dt=b.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dt.__webglTexture,J)}B=-1},this.readRenderTargetPixels=function(R,V,J,Y,X,Pt,kt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=b.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){bt.bindFramebuffer(P.FRAMEBUFFER,Xt);try{let Yt=R.textures[Dt],le=Yt.format,ge=Yt.type;if(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Dt),!$t.textureFormatReadable(le)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ge)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&J>=0&&J<=R.height-X&&P.readPixels(V,J,Y,X,vt.convert(le),vt.convert(ge),Pt)}finally{let Yt=F!==null?b.get(F).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,V,J,Y,X,Pt,kt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=b.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt)if(V>=0&&V<=R.width-Y&&J>=0&&J<=R.height-X){bt.bindFramebuffer(P.FRAMEBUFFER,Xt);let Yt=R.textures[Dt],le=Yt.format,ge=Yt.type;if(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Dt),!$t.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,Pt.byteLength,P.STREAM_READ),P.readPixels(V,J,Y,X,vt.convert(le),vt.convert(ge),0);let De=F!==null?b.get(F).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,De);let Ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cd(P,Ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Pt),P.deleteBuffer(Zt),P.deleteSync(Ze),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,J=0){let Y=Math.pow(2,-J),X=Math.floor(R.image.width*Y),Pt=Math.floor(R.image.height*Y),kt=V!==null?V.x:0,Dt=V!==null?V.y:0;H.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,kt,Dt,X,Pt),bt.unbindTexture()};let Si=P.createFramebuffer(),Qr=P.createFramebuffer();this.copyTextureToTexture=function(R,V,J=null,Y=null,X=0,Pt=0){let kt,Dt,Xt,Yt,le,ge,Zt,De,Ze,Ye=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(J!==null)kt=J.max.x-J.min.x,Dt=J.max.y-J.min.y,Xt=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,le=J.min.y,ge=J.isBox3?J.min.z:0;else{let fn=Math.pow(2,-X);kt=Math.floor(Ye.width*fn),Dt=Math.floor(Ye.height*fn),R.isDataArrayTexture?Xt=Ye.depth:R.isData3DTexture?Xt=Math.floor(Ye.depth*fn):Xt=1,Yt=0,le=0,ge=0}Y!==null?(Zt=Y.x,De=Y.y,Ze=Y.z):(Zt=0,De=0,Ze=0);let Le=vt.convert(V.format),mn=vt.convert(V.type),qt;V.isData3DTexture?(H.setTexture3D(V,0),qt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(H.setTexture2DArray(V,0),qt=P.TEXTURE_2D_ARRAY):(H.setTexture2D(V,0),qt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=P.getParameter(P.UNPACK_ROW_LENGTH),Te=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Kn=P.getParameter(P.UNPACK_SKIP_PIXELS),wi=P.getParameter(P.UNPACK_SKIP_ROWS),Ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yt),P.pixelStorei(P.UNPACK_SKIP_ROWS,le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ge);let tr=R.isDataArrayTexture||R.isData3DTexture,Ne=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let fn=b.get(R),ji=b.get(V),on=b.get(fn.__renderTarget),Qi=b.get(ji.__renderTarget);bt.bindFramebuffer(P.READ_FRAMEBUFFER,on.__webglFramebuffer),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let er=0;er<Xt;er++)tr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(R).__webglTexture,X,ge+er),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(V).__webglTexture,Pt,Ze+er)),P.blitFramebuffer(Yt,le,kt,Dt,Zt,De,kt,Dt,P.DEPTH_BUFFER_BIT,P.NEAREST);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||b.has(R)){let fn=b.get(R),ji=b.get(V);bt.bindFramebuffer(P.READ_FRAMEBUFFER,Si),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qr);for(let on=0;on<Xt;on++)tr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fn.__webglTexture,X,ge+on):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fn.__webglTexture,X),Ne?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ji.__webglTexture,Pt,Ze+on):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ji.__webglTexture,Pt),X!==0?P.blitFramebuffer(Yt,le,kt,Dt,Zt,De,kt,Dt,P.COLOR_BUFFER_BIT,P.NEAREST):Ne?P.copyTexSubImage3D(qt,Pt,Zt,De,Ze+on,Yt,le,kt,Dt):P.copyTexSubImage2D(qt,Pt,Zt,De,Yt,le,kt,Dt);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ne?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(qt,Pt,Zt,De,Ze,kt,Dt,Xt,Le,mn,Ye.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(qt,Pt,Zt,De,Ze,kt,Dt,Xt,Le,Ye.data):P.texSubImage3D(qt,Pt,Zt,De,Ze,kt,Dt,Xt,Le,mn,Ye):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Pt,Zt,De,kt,Dt,Le,mn,Ye.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Pt,Zt,De,Ye.width,Ye.height,Le,Ye.data):P.texSubImage2D(P.TEXTURE_2D,Pt,Zt,De,kt,Dt,Le,mn,Ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Te),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Kn),P.pixelStorei(P.UNPACK_SKIP_ROWS,wi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ss),Pt===0&&V.generateMipmaps&&P.generateMipmap(qt),bt.unbindTexture()},this.initRenderTarget=function(R){b.get(R).__webglFramebuffer===void 0&&H.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?H.setTextureCube(R,0):R.isData3DTexture?H.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?H.setTexture2DArray(R,0):H.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){T=0,N=0,F=null,bt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Vn=Uint8Array,qr=Uint16Array,Y_=Int32Array,qd=new Vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yd=new Vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Z_=new Vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zd=function(i,t){for(var e=new qr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Y_(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},$d=Zd(qd,2),Jd=$d.b,$_=$d.r;Jd[28]=258,$_[258]=28;var Kd=Zd(Yd,0),J_=Kd.b,Xb=Kd.r,pu=new qr(32768);for(Ae=0;Ae<32768;++Ae)Yi=(Ae&43690)>>1|(Ae&21845)<<1,Yi=(Yi&52428)>>2|(Yi&13107)<<2,Yi=(Yi&61680)>>4|(Yi&3855)<<4,pu[Ae]=((Yi&65280)>>8|(Yi&255)<<8)>>1;var Yi,Ae,eo=(function(i,t,e){for(var n=i.length,s=0,r=new qr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new qr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new qr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[pu[u]>>l]=c}else for(o=new qr(n),s=0;s<n;++s)i[s]&&(o[s]=pu[a[i[s]-1]++]>>15-i[s]);return o}),no=new Vn(288);for(Ae=0;Ae<144;++Ae)no[Ae]=8;var Ae;for(Ae=144;Ae<256;++Ae)no[Ae]=9;var Ae;for(Ae=256;Ae<280;++Ae)no[Ae]=7;var Ae;for(Ae=280;Ae<288;++Ae)no[Ae]=8;var Ae,jd=new Vn(32);for(Ae=0;Ae<32;++Ae)jd[Ae]=5;var Ae;var K_=eo(no,9,1);var j_=eo(jd,5,1),fu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},mi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},du=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Q_=function(i){return(i+7)/8|0},tv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Vn(i.subarray(t,e))};var ev=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],gi=function(i,t,e){var n=new Error(t||ev[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,gi),!e)throw n;return n},nv=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,_=t.m,m=t.n;if(!s||h&&!d)return o?new Vn(0):e.subarray(0,t.b||0);o&&(e=new Vn(s*3));var g=function(Ct){var Ut=e.length;if(Ct>Ut){var Nt=new Vn(Math.max(Ut*2,Ct));Nt.set(e),e=Nt}};do{if(!d){h=mi(i,u,1);var y=mi(i,u+1,3);if(u+=3,y)if(y==1)d=K_,p=j_,_=9,m=5;else if(y==2){var w=mi(i,u,31)+257,C=mi(i,u+10,15)+4,M=w+mi(i,u+5,31)+1;u+=14;for(var S=new Vn(M),A=new Vn(19),T=0;T<C;++T)A[Z_[T]]=mi(i,u+T*3,7);u+=C*3;for(var N=fu(A),F=(1<<N)-1,B=eo(A,N,1),T=0;T<M;){var L=B[mi(i,u,F)];u+=L&15;var v=L>>4;if(v<16)S[T++]=v;else{var D=0,O=0;for(v==16?(O=3+mi(i,u,3),u+=2,D=S[T-1]):v==17?(O=3+mi(i,u,7),u+=3):v==18&&(O=11+mi(i,u,127),u+=7);O--;)S[T++]=D}}var k=S.subarray(0,w),G=S.subarray(w);_=fu(k),m=fu(G),d=eo(k,_,1),p=eo(G,m,1)}else gi(1);else{var v=Q_(u)+4,x=i[v-4]|i[v-3]<<8,E=v+x;if(E>s){l&&gi(0);break}c&&g(f+x),e.set(i.subarray(v,Math.min(E,v+e.length-f)),f),t.b=f+=x,t.p=u=E*8,t.f=h;continue}if(u>a){l&&gi(0);break}}c&&g(f+131072);for(var Z=(1<<_)-1,it=(1<<m)-1,Q=u;;Q=u){var D=d[du(i,u)&Z],gt=D>>4;if(u+=D&15,u>a){l&&gi(0);break}if(D||gi(2),gt<256)e[f++]=gt;else if(gt==256){Q=u,d=null;break}else{var Ht=gt-254;if(gt>264){var T=gt-257,At=qd[T];Ht=mi(i,u,(1<<At)-1)+Jd[T],u+=At}var q=p[du(i,u)&it],$=q>>4;q||gi(3),u+=q&15;var G=J_[$];if($>3){var At=Yd[$];G+=du(i,u)&(1<<At)-1,u+=At}if(u>a){l&&gi(0);break}c&&g(f+131072);var nt=f+Ht;if(f<G){var Mt=r-G,wt=Math.min(G,nt);for(Mt+f<0&&gi(3);f<wt;++f)e[f]=n[Mt+f]}for(;f<nt;++f)e[f]=e[f-G]}}t.l=d,t.p=Q,t.b=f,t.f=h,d&&(h=1,t.m=_,t.d=p,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?tv(e,0,f):e.subarray(0,f)};var iv=new Vn(0);var sv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&gi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},rv=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Qd(i,t){var e=sv(i),n=i.length-e-8,s=rv(i);return(n<0||s>n*1032)&&gi(6,"invalid gzip data"),nv(i.subarray(e,-8),{i:2},t&&t.out||new Vn(s),t&&t.dictionary)}var av=typeof TextDecoder!="undefined"&&new TextDecoder,ov=0;try{av.decode(iv,{stream:!0}),ov=1}catch{}var lv={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array},wn=(i,[t,e,n])=>new lv[n](i,t,e),gu="./human/",xu="",ap=(i,t)=>{gu=i,xu=t?"?v="+t:""};async function op(i,t=3){for(let e=1;;e++)try{let n=await fetch(gu+i+xu);if(n.ok)return n;throw new Error(n.status+" "+i)}catch(n){if(e>=t)throw n;await new Promise(s=>setTimeout(s,400*e))}}var Fi=i=>op(i).then(t=>t.json());async function Zi(i){let t=new Uint8Array(await(await op(i+".gz")).arrayBuffer()),e=t[0]===31&&t[1]===139?Qd(t):t;return e.buffer.byteLength===e.byteLength?e.buffer:e.slice().buffer}function lp(i,t){for(let[e,n,,s]of Object.values(t)){if(s!=="planes"&&s!=="xyz")continue;let r=new Uint8Array(i,e,n*2),a=r.slice();if(s==="planes")for(let o=0;o<n;o++)r[o*2]=a[o],r[o*2+1]=a[n+o];else{let o=n/3;for(let l=0;l<3;l++)for(let c=0;c<o;c++){let h=l*o+c,u=(c*3+l)*2;r[u]=a[h],r[u+1]=a[n+h]}}}return i}function tp(i,t,e){let n=wn(i,t[e+":g"]),s=new Uint32Array(n.length);for(let r=0,a=-1;r<n.length;r++)s[r]=a+=n[r];return{idx:s,d:wn(i,t[e+":d"])}}var ut={ready:null,ok:!1};function Gn(){return ut.ready||(ut.ready=(async()=>{let[i,t,e,n,s,r,a,o,l,c,h,u,f]=await Promise.all([Fi("base.json"),Zi("base.bin"),Fi("macros.json"),Zi("macros.bin"),Fi("modifiers.json"),Zi("modifiers.bin"),Fi("extra.json"),Zi("extra.bin"),Fi("faces.json"),Zi("faces.bin"),Fi("rig.json"),Zi("skin.bin"),Fi("tex.json")]);[[t,i],[n,e],[r,s],[o,a],[c,l],[u,h]].forEach(([m,g])=>lp(m,g.layout));let d={},p=(m,g)=>Object.keys(g.layout).forEach(y=>{y.endsWith(":g")&&(d[y.slice(0,-2)]=tp(m,g.layout,y.slice(0,-2)))});p(n,e),p(r,s),p(o,a);let _={};return Object.keys(l.layout).forEach(m=>{m.endsWith(":g")&&(_[m.slice(0,-2)]=tp(c,l.layout,m.slice(0,-2)))}),Object.assign(ut,{N:i.vertexCount,quant:e.quant,T:d,FT:_,rig:h,tex:f,rest:wn(t,i.layout.positions),src:wn(t,i.layout.source),uv:wn(t,i.layout.uv),idx:wn(t,i.layout.indices),joints:wn(u,h.layout.joints),weights:wn(u,h.layout.weights),bones:h.bones,bi:Object.fromEntries(h.bones.map((m,g)=>[m.name,g])),ok:!0}),ut})(),ut.ready.catch(()=>{ut.ready=null})),ut.ready}var $n=(i,t,e)=>Math.max(t,Math.min(e,i)),ep=i=>((i||5.5)-5.5)/4.5,np={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}},cp=i=>i==="af"?"african":i==="ea"||i==="sea"||i==="pi"?"asian":"caucasian";function ip(i){return i<.5?[["min",1-i*2],["average",i*2]]:[["average",2-i*2],["max",i*2-1]]}function _u(i){let t=i.g,e=t.p,n=t.sex==="f",s=[],r=n?"female":"male",a=t.bulk||0,o=np[t.eth]||np.eu;for(let v in o)s.push([`${v}-${r}-young`,o[v]]);let l=e.muscle||5,c=n?$n(.28+.055*l,.2,.84):$n(.1+.095*l,.12,1)-(e.build>8&&l<8?.18:0),h=n?0:$n((l-7)*.07,0,.21)+$n(a*.075,0,.5),u=$n(.5+ep(e.build)*(n?.34:.5),.05,1);for(let[v,x]of ip(c))for(let[E,w]of ip(u))x*w>.005&&s.push([`universal-${r}-young-${v}muscle-${E}weight`,x*w]);let f=u>.8?(u-.8)*2.6:u<.3?-(.3-u)*2.2:0;f&&!a&&s.push([`universal-${r}-young-averagemuscle-${f>0?"max":"min"}weight`,Math.abs(f)],[`universal-${r}-young-averagemuscle-averageweight`,-Math.abs(f)]);let d=1-$n((u-.72)/.28,0,1);s.push([`macrodetails/proportions/${r}-young-${c>.75?"max":"average"}muscle-averageweight-idealproportions`,((n?.5:.55)*d+.06)*$n(c*1.5,.2,1)]),n||(s.push(["torso/torso-vshape-incr",.25*d*$n(c,.3,1)+a*.05],["torso/torso-muscle-pectoral-incr",.18*c+a*.1],["torso/torso-muscle-dorsi-incr",a*.16]),u<.62&&s.push(["stomach/stomach-tone-incr",$n(c-.45,0,.55)])),u>.85&&c<.85&&s.push(["stomach/stomach-pregnant-incr",(u-.85)*3.2],["neck/neck-double-incr",(u-.85)*3]),h>.01&&s.push([`universal-${r}-young-maxmuscle-averageweight`,h],[`universal-${r}-young-averagemuscle-averageweight`,-h]);let p=(v,x,E,w=1)=>{let C=ep(e[v])*w,M=C<0?x:E;M&&Math.abs(C)>.02&&[].concat(M).forEach(S=>s.push([S,Math.abs(C)]))},_=v=>[v.replace("/","/l-"),v.replace("/","/r-")],m=.62;p("faceW","head/head-scale-horiz-decr","head/head-scale-horiz-incr",m),p("faceLen","head/head-scale-vert-decr","head/head-scale-vert-incr",m*.8),p("jaw",["chin/chin-width-decr","chin/chin-triangle"],["chin/chin-width-incr","head/head-square"],.55),p("eyeSize",_("eyes/eye-scale-decr"),_("eyes/eye-scale-incr"),m*.9),p("eyeSpace",_("eyes/eye-trans-in"),_("eyes/eye-trans-out"),m*.7),p("eyeTilt",_("eyes/eye-corner1-down"),_("eyes/eye-corner1-up"),m),p("eyeHeight",_("eyes/eye-trans-up"),_("eyes/eye-trans-down"),m*.5),p("noseSize","nose/nose-volume-decr","nose/nose-volume-incr",.8),p("noseSize","nose/nose-scale-depth-decr","nose/nose-scale-depth-incr",.4),p("noseWidth","nose/nose-scale-horiz-decr","nose/nose-scale-horiz-incr",.65),p("noseHeight","nose/nose-scale-vert-incr","nose/nose-scale-vert-decr",.5),p("mouthW","mouth/mouth-scale-horiz-decr","mouth/mouth-scale-horiz-incr",.7),p("lip",["mouth/mouth-upperlip-volume-decr","mouth/mouth-lowerlip-volume-decr"],["mouth/mouth-upperlip-volume-incr","mouth/mouth-lowerlip-volume-incr"],.6),p("mouthHeight","mouth/mouth-trans-up","mouth/mouth-trans-down",.5),p("smile","mouth/mouth-angles-down","mouth/mouth-angles-up",.6),p("earSize",_("ears/ear-scale-decr"),_("ears/ear-scale-incr"),.8),p("browTilt","eyebrows/eyebrows-angle-down","eyebrows/eyebrows-angle-up",.8),n||s.push(["eyebrows/eyebrows-angle-up",.25],["cheek/l-cheek-bones-incr",.35],["cheek/r-cheek-bones-incr",.35]);let g=t.age||30;g>42&&s.push(["head/head-age-incr",$n((g-42)/40,0,1)],["mouth/mouth-laugh-lines-in",$n((g-42)/40,0,.8)],..._("eyes/eye-bag-incr").map(v=>[v,$n((g-42)/45,0,.8)])),u<.35?s.push(["head/head-fat-decr",.5]):u>.8&&s.push(["head/head-fat-incr",(u-.8)*4]);let y={angry:[["browDownLeft",.9],["browDownRight",.9],["mouthPressLeft",.4],["mouthPressRight",.4]],stern:[["browDownLeft",.55],["browDownRight",.55]],snarl:[["browDownLeft",1],["browDownRight",1],["ey_eh_uh_04",.55],["cheekSquintLeft",.7],["cheekSquintRight",.7]],smirk:[["mouthSmileLeft",.6],["browDownRight",.3]],grin:[["mouthSmileLeft",.7],["mouthSmileRight",.7],["cheekSquintLeft",.5],["cheekSquintRight",.5]],sad:[["browInnerUp",.6],["mouthFrownLeft",.7],["mouthFrownRight",.7]],calm:[]}[t.expr]||[["browDownLeft",.4],["browDownRight",.4]];return{S:s,ex:y,mu:c,we:u,F:n}}function vu(i){let t=i.p,e=(n,s,r)=>s*Math.pow(r/s,(n-1)/9);return{leg:e(t.legLen,.84,1.19),arm:t.armLen>=10?1.3:e(t.armLen,.86,1.16),head:e(t.headSize,.88,1.2),sh:e(t.shoulder,.88,1.16),neck:e(t.neck,.78,1.24)}}function yu(i,t){let e=new Float32Array(ut.rest);for(let[n,s]of i){let r=ut.T[n];if(!r||!s)continue;let a=s*ut.quant,o=r.d;for(let l=0;l<r.idx.length;l++){let c=r.idx[l]*3;e[c]+=o[l*3]*a,e[c+1]+=o[l*3+1]*a,e[c+2]+=o[l*3+2]*a}}for(let[n,s]of t){let r=ut.FT[n];if(!r)continue;let a=s*ut.quant;for(let o=0;o<r.idx.length;o++){let l=r.idx[o]*3;for(let c=0;c<3;c++)e[l+c]+=r.d[o*3+c]*a}}return e}var sp=(i,t)=>{let e=[0,0,0];return t.forEach(n=>{for(let s=0;s<3;s++)e[s]+=i[n*3+s]/t.length}),e},rp=(i,t)=>t.cube?sp(i,ut.rig.cubes[t.cube]):sp(i,t.mean);function Mu(i,t){let e=ut.bones,n=e.length,s=e.map(u=>rp(i,u.head)),r=e.map(u=>rp(i,u.tail)),a=[],o=[];e.forEach((u,f)=>{let d=u.name,p=[0,1,2].map(E=>r[f][E]-s[f][E]),_=Math.hypot(...p)||1,m=1,g=1,y=1;/^(thigh|calf)/.test(d)?m=t.leg:/^(upperarm|lowerarm)/.test(d)?m=t.arm:d==="neck_01"?m=t.neck:/^(head|eye_)/.test(d)?g=t.head:/^clavicle/.test(d)?m=t.sh:d==="spine_03"?y=1+(t.sh-1)*.6:d==="spine_02"&&(y=1+(t.sh-1)*.3);let v=p.map(E=>E/_),x=[];for(let E=0;E<3;E++)for(let w=0;w<3;w++)x.push((E===w?g:0)+(m-1)*v[E]*v[w]);if(x[0]*=y,o.push(x),u.parent<0)a.push(s[f].slice());else{let E=o[u.parent],w=[0,1,2].map(C=>s[f][C]-s[u.parent][C]);a.push([0,1,2].map(C=>a[u.parent][C]+E[C*3]*w[0]+E[C*3+1]*w[1]+E[C*3+2]*w[2]))}});let l=ut.joints,c=ut.weights,h=new Float32Array(i.length);for(let u=0;u<ut.N;u++){let f=i[u*3],d=i[u*3+1],p=i[u*3+2],_=0,m=0,g=0,y=0;for(let v=0;v<4;v++){let x=c[u*4+v];if(!x)continue;let E=l[u*4+v],w=s[E],C=o[E],M=a[E],S=f-w[0],A=d-w[1],T=p-w[2];y+=x,_+=x*(M[0]+C[0]*S+C[1]*A+C[2]*T),m+=x*(M[1]+C[3]*S+C[4]*A+C[5]*T),g+=x*(M[2]+C[6]*S+C[7]*A+C[8]*T)}y<.5?(h[u*3]=f,h[u*3+1]=d,h[u*3+2]=p):(h[u*3]=_/y,h[u*3+1]=m/y,h[u*3+2]=g/y)}return{P:h,heads:a}}var cv=new Wa,Ac=new Map;function Ui(i,t=!0){let e=i+t;if(Ac.has(e))return Ac.get(e);let n={t:null,p:null};return n.p=new Promise((s,r)=>{n.t=cv.load(gu+"tex/"+i+xu,a=>s(a),void 0,()=>r(new Error("tex "+i)))}),n.t.colorSpace=t?Ge:pi,n.t.flipY=!0,n.t.anisotropy=4,Ac.set(e,n),n.p.catch(()=>Ac.delete(e)),n}var Rc=new Map;function hp(i){if(!Rc.has(i)){let t=(async()=>{let[e,n]=await Promise.all([Fi(`items/${i}.json`),Zi(`items/${i}.bin`)]),s=e.layout;return lp(n,s),{id:i,info:e,source:wn(n,s.source),uv:wn(n,s.uv),idx:wn(n,s.indices),refs:wn(n,s.refs),w:wn(n,s.weights),off:wn(n,s.offsets),hides:wn(n,s.delete)}})();Rc.set(i,t),t.catch(()=>Rc.delete(i))}return Rc.get(i)}function io(i,t){let e=i.info.scale,n=(h,u)=>e[h]?Math.abs(t[e[h][0]*3+u]-t[e[h][1]*3+u])/e[h][2]:1,s=[n("x",0),n("y",1),n("z",2)],r=i.info.vertexCount,a=new Float32Array(r*3),o=i.refs,l=i.w,c=i.off;for(let h=0;h<r;h++)for(let u=0;u<3;u++)a[h*3+u]=l[h*3]*t[o[h*3]*3+u]+l[h*3+1]*t[o[h*3+1]*3+u]+l[h*3+2]*t[o[h*3+2]*3+u]+c[h*3+u]*s[u];return a}function up(i){if(i.skin)return i.skin;let t=i.info.vertexCount,e=new Uint16Array(t*4),n=new Float32Array(t*4);for(let s=0;s<t;s++){let r=new Map;for(let l=0;l<3;l++){let c=i.refs[s*3+l],h=Math.max(0,i.w[s*3+l]);for(let u=0;u<4;u++){let f=ut.weights[c*4+u]*h;f>0&&r.set(ut.joints[c*4+u],(r.get(ut.joints[c*4+u])||0)+f)}}let a=[...r].sort((l,c)=>c[1]-l[1]).slice(0,4),o=a.reduce((l,c)=>l+c[1],0)||1;a.forEach(([l,c],h)=>{e[s*4+h]=l,n[s*4+h]=c/o})}return i.skin={J:e,W:n}}function so(i,t,e,n,s,r,a){let o=n.length,l=new Float32Array(o*3),c=new Uint16Array(o*4),h=new Float32Array(o*4),u=a?new Float32Array(o*3):null;for(let m=0;m<o;m++){let g=n[m];for(let y=0;y<3;y++)l[m*3+y]=i[g*3+y],u&&(u[m*3+y]=a[g*3+y]);for(let y=0;y<4;y++)c[m*4+y]=t[g*4+y],h[m*4+y]=e[g*4+y]}let f=new be;f.setAttribute("position",new Me(l,3)),f.setAttribute("uv",new Me(s,2)),f.setAttribute("skinIndex",new Me(c,4)),f.setAttribute("skinWeight",new Me(h,4)),u&&f.setAttribute("aRest",new Me(u,3));let d=i.length/3,p=new Float32Array(d*3);for(let m=0;m<r.length;m+=3){let g=n[r[m]]*3,y=n[r[m+1]]*3,v=n[r[m+2]]*3,x=i[y]-i[g],E=i[y+1]-i[g+1],w=i[y+2]-i[g+2],C=i[v]-i[g],M=i[v+1]-i[g+1],S=i[v+2]-i[g+2],A=E*S-w*M,T=w*C-x*S,N=x*M-E*C;for(let F of[g,y,v])p[F]+=A,p[F+1]+=T,p[F+2]+=N}let _=new Float32Array(o*3);for(let m=0;m<o;m++){let g=n[m]*3,y=Math.hypot(p[g],p[g+1],p[g+2])||1;_[m*3]=p[g]/y,_[m*3+1]=p[g+1]/y,_[m*3+2]=p[g+2]/y}return f.setAttribute("normal",new Me(_,3)),f.setIndex(new Me(r,1)),f}function hv(){if(ut.adj)return ut.adj;let i=Array.from({length:ut.N},()=>new Set),t=ut.src,e=ut.idx;for(let n=0;n<e.length;n+=3){let s=t[e[n]],r=t[e[n+1]],a=t[e[n+2]];i[s].add(r).add(a),i[r].add(s).add(a),i[a].add(s).add(r)}return ut.adj=i.map(n=>[...n])}function bu(i,t,e){let n=hv(),s=new Float32Array(i),r=[];for(let o of new Set(ut.src))t(ut.rest[o*3],ut.rest[o*3+1],ut.rest[o*3+2])&&r.push(o);let a=new Float32Array(r.length*3);for(let o=0;o<e;o++)r.forEach((l,c)=>{let h=n[l];for(let u=0;u<3;u++){let f=0;for(let d of h)f+=s[d*3+u];a[c*3+u]=s[l*3+u]*.35+f/h.length*.65}}),r.forEach((l,c)=>{s[l*3]=a[c*3],s[l*3+1]=a[c*3+1],s[l*3+2]=a[c*3+2]});return s}var mu=null;function uv(){if(mu)return mu;let i=ut.rest,t=ut.src,e=ut.idx,n=new Float32Array(ut.N);for(let l=0;l<e.length;l+=3){let c=t[e[l]]*3,h=t[e[l+1]]*3,u=t[e[l+2]]*3,f=Math.abs((i[h]-i[c])*(i[u+1]-i[c+1])-(i[u]-i[c])*(i[h+1]-i[c+1]));n[c/3]+=f,n[h/3]+=f,n[u/3]+=f}let s=[...new Set(t)].filter(l=>i[l*3+2]>.12&&Math.abs(i[l*3])<2&&i[l*3+1]>1.7&&i[l*3+1]<5.3),r=(l,c,h)=>{let u=Math.max(0,Math.min(1,(h-l)/(c-l)));return u*u*(3-2*u)},a=.4,o=[];for(let l of s){let c=i[l*3],h=i[l*3+1],u=i[l*3+2],f=r(1.72,1.3,Math.abs(c))*r(2.1,2.75,h)*r(5.2,4.2,h)*r(.2,.55,u);if(f<.004)continue;let d=0,p=0,_=0,m=0,g=0,y=0,v=[];for(let M of s){let S=i[M*3]-c,A=i[M*3+1]-h,T=S*S+A*A;if(T>a*a*7)continue;let N=n[M]*Math.exp(-T/(2*a*a));N<1e-7||(v.push([M,N,S,A]),d+=N,p+=N*S,_+=N*A,m+=N*S*S,g+=N*S*A,y+=N*A*A)}let x=m*y-g*g,E=g*_-p*y,w=p*g-m*_,C=d*x+p*E+_*w;o.push([l,f,Int32Array.from(v,M=>M[0]),Float32Array.from(v,M=>M[1]*(x+E*M[2]+w*M[3])/C)])}return mu=o}function Su(i,t=1){let e=i;for(let n=0;n<t;n++){let s=new Float32Array(e);for(let[r,a,o,l]of uv()){let c=0,h=0,u=0;for(let f=0;f<o.length;f++){let d=o[f]*3,p=l[f];c+=e[d]*p,h+=e[d+1]*p,u+=e[d+2]*p}s[r*3]+=(c-e[r*3])*a,s[r*3+1]+=(h-e[r*3+1])*a,s[r*3+2]+=(u-e[r*3+2])*a}e=s}return e}var wu=(i,t)=>t?Su(i,2):i;var un=(i=0,t=0,e=0)=>new U(i,t,e),Cc=()=>new Be,Oe={ready:null};function _i(){return Oe.ready||(Oe.ready=(async()=>{let[i,t]=await Promise.all([Fi("moves.json"),Zi("moves.bin")]);Oe.bones=i.bones,Oe.par=i.parents,Oe.fps=i.fps,Oe.clips={};for(let e in i.clips){let n=i.clips[e];Oe.clips[e]=Object.assign({},n,{q:new Int16Array(t,n.q[0],n.q[1]),r:new Int16Array(t,n.r[0],n.r[1]),dur:(n.n-1)/i.fps})}for(let e in Oe.clips)dv(Oe.clips[e],fv[e]||(Oe.clips[e].e?.75:1.3));return pv(),Oe})())}var fv={guard:2.2,hurt:2.2,idle:3,limp:1.8,run:1};function dv(i,t){let e=i.n,n=Math.ceil(t*2.5),s=[];for(let l=-n;l<=n;l++)s.push(Math.exp(-l*l/(2*t*t)));let r=l=>i.loop?(l%(e-1)+(e-1))%(e-1):i.pp?(l=(l%(2*e-2)+2*e-2)%(2*e-2),l>e-1?2*e-2-l:l):Math.max(0,Math.min(e-1,l)),a=new Float32Array(i.q.length),o=new Float32Array(i.r.length);for(let l=0;l<e;l++){for(let h=0;h<Wn;h++){let u=(l*Wn+h)*4,f=0,d=0,p=0,_=0;for(let g=-n;g<=n;g++){let y=(r(l+g)*Wn+h)*4,v=i.q[u]*i.q[y]+i.q[u+1]*i.q[y+1]+i.q[u+2]*i.q[y+2]+i.q[u+3]*i.q[y+3],x=v<0?-s[g+n]:s[g+n];f+=i.q[y]*x,d+=i.q[y+1]*x,p+=i.q[y+2]*x,_+=i.q[y+3]*x}let m=Math.hypot(f,d,p,_)||1;a[u]=f/m,a[u+1]=d/m,a[u+2]=p/m,a[u+3]=_/m}let c=0;for(let h=-n;h<=n;h++){let u=r(l+h)*4;c+=s[h+n];for(let f=0;f<4;f++)o[l*4+f]+=i.r[u+f]*s[h+n]}for(let h=0;h<4;h++)o[l*4+h]/=c}i.q=a,i.r=o}function pv(){let i=Oe.clips.idle,t=_s(),e=i.n;for(let s=0;s<Wn;s++){let r=0,a=0,o=0,l=0;for(let c=0;c<e;c++){let h=(c*Wn+s)*4,u=i.q[s*4]*i.q[h]+i.q[s*4+1]*i.q[h+1]+i.q[s*4+2]*i.q[h+2]+i.q[s*4+3]*i.q[h+3],f=u<0?-1:1;r+=i.q[h]*f,a+=i.q[h+1]*f,o+=i.q[h+2]*f,l+=i.q[h+3]*f}t.q[s].set(r,a,o,l).normalize()}for(let s=0;s<4;s++){let r=0;for(let a=0;a<e;a++)r+=i.r[a*4+s];t.r[s]=r/e/4e3}t.r[0]=t.r[2]=0;let n=(s,r)=>{let a=t.q[Oe.bones.indexOf(s)];pn.setFromEuler(pp.set(r,0,0)),a.premultiply(pn)};n("spine_01",-.03),n("spine_02",-.05),n("spine_03",-.05),n("neck_01",.05),n("head",.04),Yr.idle={_o:t},delete Oe.clips.idle}var Wn=22,je=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),pn=Cc(),Xs=Cc(),fp=Cc(),dp=un(),Ws=un(),mv=un(),gv=new Kt,pp=new Ue;function mp(i,t,e){let n,s=i.n-1;n=t*Oe.fps,i.loop?n=(n%s+s)%s:i.pp?n=s*(1-Math.cos(Math.PI*n/s))/2:n=Math.max(0,Math.min(s,n));let r=Math.floor(n),a=n-r,o=Math.min(s,r+1);for(let l=0;l<Wn;l++){let c=(r*Wn+l)*4,h=(o*Wn+l)*4;pn.set(i.q[c],i.q[c+1],i.q[c+2],i.q[c+3]).normalize(),Xs.set(i.q[h],i.q[h+1],i.q[h+2],i.q[h+3]).normalize(),e.q[l].slerpQuaternions(pn,Xs,a)}for(let l=0;l<4;l++)e.r[l]=(i.r[r*4+l]*(1-a)+i.r[o*4+l]*a)/4e3;return e}var _s=()=>({q:Array.from({length:Wn},Cc),r:[0,1.1,0,0]}),Yr={};function xv(i){let t=_s();return Oe.bones.forEach((e,n)=>{let s=i[e];s?t.q[n].setFromEuler(new Ue(s[0]*Math.PI/180,(s[1]||0)*Math.PI/180,(s[2]||0)*Math.PI/180,"YXZ")):t.q[n].identity()}),t.r=i.root||[0,1.1,0,0],t}var xi=class{constructor(t){this.f=t,this.cur=_s(),this.from=_s(),this.out=_s(),this.clip=null,this.t=0,this.speed=1,this.fade=0,this.ft=1,this.base=un(),this.yaw=0,this.scale=1,this.spr={},["spine","neck","pelvis"].forEach(e=>this.spr[e]={p:un(),v:un()}),this.ik=[],this.look=null,this.lookW=0,this.rootK=1,this.off=un(),this.offFrom=un(),this.y=0,this.lie=0,this.tremble=0,this.roll=0,this.slump=0,this.idx=Oe.bones.map(e=>t.bone(e)),this.play("guard",{fade:0}),this.t=Math.random()*3}play(t,e={}){var r,a,o;let n=typeof t=="string"?Oe.clips[t]:null,s=n?null:typeof t=="string"?Yr[t]:t;if(!(!n&&!s)){for(let l=0;l<Wn;l++)this.from.q[l].copy(this.out.q[l]);for(let l=0;l<4;l++)this.from.r[l]=this.out.r[l];return this.offFrom.copy(this.off),this.clip=n,this.name=typeof t=="string"?t:"pose",this.pose=s?s._o||(s._o=xv(s)):null,this.t=e.t||0,this.speed=(r=e.speed)!=null?r:1,this.fade=(a=e.fade)!=null?a:.18,this.ft=0,this.rootK=(o=e.root)!=null?o:1,this.end=e.end,this.onEnd=e.onEnd||null,this.hold=e.hold,this.t0=e.t||0,this}}hit(t,e=1,n=0){let s=this.spr,r=e;t==="head"?(s.neck.v.x-=9*r,s.neck.v.y+=n*9*r,s.neck.v.z+=n*3*r,s.spine.v.x-=4*r,s.spine.v.y+=n*4*r):t==="gut"?(s.spine.v.x+=9*r,s.neck.v.x+=5*r,s.pelvis.v.x-=2.5*r):t==="leg"?(s.pelvis.v.z+=(n||1)*4*r,s.spine.v.z-=(n||1)*3*r,s.spine.v.x+=2*r):(s.spine.v.x-=5*r,s.spine.v.y+=n*7*r,s.neck.v.x-=5*r)}update(t){var _,m,g,y;let e=this.f,n=this.out;if(this.clip){this.t+=t*this.speed,mp(this.clip,this.t,this.cur);let v=(_=this.end)!=null?_:this.clip.dur;if(!this.clip.loop&&!this.clip.pp&&this.t>=v){this.end!=null&&(this.t=v);let x=this.onEnd;x&&(this.onEnd=null,x())}}else{this.t+=t;for(let v=0;v<Wn;v++)this.cur.q[v].copy(this.pose.q[v]);for(let v=0;v<4;v++)this.cur.r[v]=this.pose.r[v]}this.ft+=t;let s=this.fade>0?je(this.ft/this.fade):1;for(let v=0;v<Wn;v++)n.q[v].slerpQuaternions(this.from.q[v],this.cur.q[v],s);for(let v=0;v<4;v++)n.r[v]=this.from.r[v]+(this.cur.r[v]-this.from.r[v])*s;for(let v in this.spr){let x=this.spr[v],E=v==="neck"?170:130,w=v==="neck"?15:13,C=Math.max(1,Math.ceil(t/.008)),M=t/C;for(let A=0;A<C;A++)x.v.addScaledVector(x.p,-E*M).multiplyScalar(Math.exp(-w*M)),x.p.addScaledVector(x.v,M);let S=v==="neck"?.75:.6;x.p.clampLength(0,S)}for(let v=0;v<Wn;v++)this.idx[v].quaternion.copy(n.q[v]);let r=(v,x,E)=>{let w=e.bone(v);pn.setFromEuler(new Ue(x.p.x*E,x.p.y*E,x.p.z*E)),w.quaternion.premultiply(pn)};r("spine_01",this.spr.spine,.35),r("spine_02",this.spr.spine,.35),r("spine_03",this.spr.spine,.35),r("neck_01",this.spr.neck,.5),r("head",this.spr.neck,.6),r("pelvis",this.spr.pelvis,.5),this.slump&&(pn.setFromEuler(new Ue(this.slump*.35,0,0)),e.bone("spine_02").quaternion.premultiply(pn),e.bone("neck_01").quaternion.premultiply(pn));{this.bp=(this.bp||0)+t*(this.breath||(this.name==="idle"?1.5:2.2));let v=Math.sin(this.bp+.35*Math.sin(this.bp)),x=v*(this.name==="idle"?.017:.012*(this.breathA||1)),E=(w,C,M)=>{pn.setFromEuler(pp.set(C,0,M||0)),e.bone(w).quaternion.premultiply(pn)};E("spine_02",-x*.5),E("spine_03",-x),E("neck_01",x*1.1),E("clavicle_l",0,x*1.5),E("clavicle_r",0,-x*1.5),E("upperarm_l",x*.6,-x*1.3),E("upperarm_r",x*.6,x*1.3)}if(this.tremble){let v=this.tremble;pn.setFromEuler(new Ue(Math.sin(performance.now()/23)*.03*v,Math.sin(performance.now()/31)*.03*v,0)),e.bone("spine_01").quaternion.premultiply(pn)}let a=e.leg,o=e.bone("pelvis"),l=e.bones[0];this.off.set(n.r[0]*a*this.rootK,0,n.r[2]*a*this.rootK);let c=l.userData.rest;l.position.copy(c);let h=o.userData.rest;o.position.set(h.x,h.y,h.z),e.root.position.copy(this.base),e.root.rotation.set(0,this.yaw,0),e.root.scale.setScalar(this.scale),e.body.position.set(0,0,0),e.root.updateMatrixWorld(!0);let u=this.scale/e.H,f=1e9,d=1/u,p=this.base.y;for(let v of this.lowSet||vv){let x=e.bone(v),E=(x.matrixWorld.elements[13]-p)*d,w=(g=(m=e.radius[v])!=null?m:yv[v])!=null?g:.5;E-w<f&&(f=E-w)}if(l.position.y=c.y-f+(n.r[3]||0)*a+this.y,l.position.x=c.x+this.off.x,l.position.z=c.z+this.off.z,l.updateMatrixWorld(!0),this.look&&this.lookW>0){let v=e.bone("head");v.getWorldPosition(dp),Ws.copy(this.look).sub(dp),e.root.worldToLocal(mv.copy(this.look)),v.parent.getWorldQuaternion(pn).invert(),Ws.applyQuaternion(pn);let x=Math.atan2(Ws.x,Ws.z),E=-Math.atan2(Ws.y,Math.hypot(Ws.x,Ws.z));Xs.setFromEuler(new Ue(Math.max(-.5,Math.min(.55,E)),Math.max(-1,Math.min(1,x)),0,"YXZ")),v.quaternion.slerp(Xs,this.lookW*.8),v.updateMatrixWorld(!0)}if(this.pose&&_v.has(this.name)&&this.ft>.02)for(let v of["l","r"]){if(e.stump.leg[v==="r"?0:1])continue;let x=e.bone("foot_"+v),E=x.getWorldPosition(un()),w=this.base.y+((y=e.radius["foot_"+v])!=null?y:e.radius.foot_l)*u;E.y>w+.004*this.scale&&(E.y=w,this.solve({chain:["thigh_"+v,"calf_"+v,"foot_"+v],target:E,w:Math.min(1,this.ft/.12)}))}for(let v of this.ik)v.w>0&&this.solve(v)}solve(t){let e=this.f,[n,s,r]=t.chain.map(C=>e.bone(C)),a=n.getWorldPosition(un()),o=s.getWorldPosition(un()),l=r.getWorldPosition(un()),c=a.distanceTo(o),h=o.distanceTo(l),u=l.clone().lerp(t.target,t.w),f=u.clone().sub(a),d=Math.max(Math.abs(c-h)*1.01,Math.min((c+h)*.998,f.length()));f.normalize();let p=o.clone().sub(a),_=p.clone().addScaledVector(f,-p.dot(f));_.lengthSq()<1e-8&&_.set(0,-1,0).addScaledVector(f,f.y),_.normalize();let m=(c*c+d*d-h*h)/(2*c*d),g=Math.sqrt(Math.max(0,1-m*m)),y=a.clone().addScaledVector(f,c*m).addScaledVector(_,c*g),v=a.clone().addScaledVector(f,d),x=(C,M,S)=>{pn.setFromUnitVectors(M.normalize(),S.normalize()),C.getWorldQuaternion(Xs),Xs.premultiply(pn),C.parent.getWorldQuaternion(fp).invert(),C.quaternion.copy(fp.multiply(Xs)),C.updateMatrixWorld(!0)};x(n,o.clone().sub(a),y.clone().sub(a));let E=s.getWorldPosition(un()),w=r.getWorldPosition(un());x(s,w.sub(E),v.clone().sub(E))}wpos(t,e=un()){return this.f.bone(t).getWorldPosition(e)}},_v=new Set(["grab","butt0","butt1","ram0","ram1","fold","reel","drag","groin","dive"]),vv=["foot_l","foot_r","ball_l","ball_r","pelvis","spine_03","head","calf_l","calf_r","hand_l","hand_r","lowerarm_l","lowerarm_r"],yv={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};function Eu(i,t,e){let n=Oe.clips[t],s=i.f,r=_s();mp(n,n.c,r);let a=i.idx.map(u=>u.quaternion.clone());i.idx.forEach((u,f)=>u.quaternion.copy(r.q[f]));let o=s.bone(e||n.e),l=new Kt,c=[];for(let u=o;u&&u!==s.body;u=u.parent)c.unshift(u);l.identity();for(let u of c){let f=u===s.bones[0]?un(r.r[0]*s.leg,0,r.r[2]*s.leg):u.userData.rest;l.multiply(gv.compose(f,u.quaternion,un(1,1,1)))}i.idx.forEach((u,f)=>u.quaternion.copy(a[f]));let h=l.elements;return un(h[12],h[13],h[14]).multiplyScalar(i.scale/s.H)}var Tu=new Map;function Mv(i,t=256){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new oi(e);return n.wrapS=n.wrapT=os,n.anisotropy=4,n}var Zr=i=>()=>(i=i*16807%2147483647)/2147483647;function Ic(i,t,e,n,s,r,a=.25){let o=Zr(r);for(let l=0;l<s;l++){let c=Math.floor(e+(n-e)*o());i.fillStyle=`rgba(${c},${c},${c},${a})`;let h=1+o()*3;i.fillRect(o()*t,o()*t,h,h)}}var bv={mail(i,t,e){i.fillStyle=e?"#000":"#55585e",i.fillRect(0,0,t,t);let n=8,s=t/n;for(let r=-1;r<=n*2;r++)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2;i.lineWidth=s*.17;let c=i.createLinearGradient(o,l-s*.4,o,l+s*.4);e?(c.addColorStop(0,"#fff"),c.addColorStop(1,"#555")):(c.addColorStop(0,"#e4e6ea"),c.addColorStop(1,"#8b8e94")),i.strokeStyle=c,i.beginPath(),i.ellipse(o,l,s*.4,s*.34,0,0,7),i.stroke()}},scale(i,t,e){i.fillStyle=e?"#000":"#222",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=n*2;r>=-2;r--)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2,c=i.createLinearGradient(0,l,0,l+s);e?(c.addColorStop(0,"#222"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#999")):(c.addColorStop(0,"#777"),c.addColorStop(.75,"#fff"),c.addColorStop(1,"#aaa")),i.fillStyle=c,i.strokeStyle="#111",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-s*.49,l),i.lineTo(o-s*.49,l+s*.55),i.quadraticCurveTo(o-s*.4,l+s*.95,o,l+s),i.quadraticCurveTo(o+s*.4,l+s*.95,o+s*.49,l+s*.55),i.lineTo(o+s*.49,l),i.closePath(),i.fill(),i.stroke(),i.fillStyle=e?"#fff":"#ddd",i.beginPath(),i.arc(o,l+s*.62,s*.05,0,7),i.fill()}},leather(i,t,e){i.fillStyle=e?"#888":"#d8d8d8",i.fillRect(0,0,t,t),Ic(i,t,e?30:90,255,9e3,7,.16);let n=Zr(5);i.lineCap="round";for(let s=0;s<70;s++){i.strokeStyle=e?"rgba(0,0,0,.35)":"rgba(40,25,15,.18)",i.lineWidth=.6+n()*1.6;let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}},quilt(i,t,e){i.fillStyle=e?"#000":"#c9c9c9",i.fillRect(0,0,t,t);let n=4,s=t/n;for(let r=-1;r<=n;r++)for(let a=-1;a<=n;a++)for(let o of[0,.5]){let l=(a+.5+o)*s,c=(r+.5+o)*s,h=i.createRadialGradient(l,c,0,l,c,s*.5);h.addColorStop(0,"#fff"),h.addColorStop(1,e?"rgba(60,60,60,1)":"rgba(150,150,150,1)"),i.fillStyle=h,i.beginPath(),i.moveTo(l,c-s*.48),i.lineTo(l+s*.48,c),i.lineTo(l,c+s*.48),i.lineTo(l-s*.48,c),i.fill()}Ic(i,t,90,255,4e3,3,.12)},cloth(i,t,e){i.fillStyle=e?"#777":"#ddd",i.fillRect(0,0,t,t);for(let n=0;n<t;n+=4)i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(255,255,255,.25)",i.fillRect(n,0,2,t),i.fillStyle=e?"rgba(0,0,0,.45)":"rgba(0,0,0,.12)",i.fillRect(0,n,t,2);Ic(i,t,60,255,5e3,11,.14)},fur(i,t,e){i.fillStyle=e?"#444":"#8a8a8a",i.fillRect(0,0,t,t);let n=Zr(9);for(let s=0;s<5200;s++){let r=Math.floor(60+195*n());i.strokeStyle=`rgba(${r},${r},${r},.55)`,i.lineWidth=.8+n();let a=n()*t,o=n()*t;for(let[l,c]of[[0,0],[-t,0],[0,-t]])i.beginPath(),i.moveTo(a+l,o+c),i.quadraticCurveTo(a+l+(n()-.5)*8,o+c+9,a+l+(n()-.5)*14,o+c+14+n()*12),i.stroke()}},strand(i,t,e){i.fillStyle=e?"#666":"#7d7d7d",i.fillRect(0,0,t,t);let n=Zr(13);for(let s=0;s<900;s++){let r=Math.floor(40+215*n());i.strokeStyle=`rgba(${r},${r},${r},.4)`,i.lineWidth=.6+n()*1.4;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*10,t*.3,a+(n()-.5)*10,t*.7,a,t),i.stroke()}},metal(i,t,e){i.fillStyle=e?"#888":"#d5d5d5",i.fillRect(0,0,t,t),Ic(i,t,e?60:120,255,7e3,21,.1);let n=Zr(77);for(let s=0;s<60;s++){i.strokeStyle=e?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)",i.lineWidth=.5+n();let r=n()*t,a=n()*t;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*60,a+(n()-.5)*60),i.stroke()}for(let s=0;s<14;s++){let r=n()*t,a=n()*t,o=8+n()*18,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,e?"rgba(0,0,0,.35)":"rgba(60,50,40,.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(r-o,a-o,o*2,o*2)}},wood(i,t,e){i.fillStyle=e?"#777":"#c8c8c8",i.fillRect(0,0,t,t);let n=Zr(31);for(let s=0;s<120;s++){let r=n()<.5?"0,0,0":"255,255,255";i.strokeStyle=`rgba(${r},${.08+n()*.22})`,i.lineWidth=.5+n()*2.5;let a=n()*t;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*18,t*.3,a+(n()-.5)*18,t*.6,a,t),i.stroke()}}};function qs(i,t){let e=i+(t?"b":"");if(!Tu.has(e)){let n=Mv((s,r)=>bv[i](s,r,t));t||(n.colorSpace=Ge),Tu.set(e,n)}return Tu.get(e)}function Ee(i,t,e={}){var s,r,a;let n=e.metal||0;return new ie(Object.assign({map:qs(i),bumpMap:qs(i,!0),bumpScale:(s=e.bump)!=null?s:1.2,color:t,metalness:n,roughness:(r=e.rough)!=null?r:n?.38:.85,side:(a=e.side)!=null?a:si},{}))}var An=(i,t,e)=>new U(i,t,e),ot=(i,t,e,n,s)=>{let r=new fe(i,t);return e&&r.position.set(...e),n&&r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=!0,r},He=(i="#8b9096",t=.35)=>Ee("metal",i,{metal:.92,rough:t,bump:.6}),vi=(i="#7a5230")=>Ee("wood",i,{rough:.75,bump:1}),vs=(i="#4a3020")=>Ee("leather",i,{rough:.8}),Cu=(i,t=28)=>new Lr(i.map(e=>new pt(e[0],e[1])),t);function Au(i,t,e){let n=new Bn;i.forEach((o,l)=>{l===0?n.moveTo(o[0],o[1]):o.length===2?n.lineTo(o[0],o[1]):n.quadraticCurveTo(o[0],o[1],o[2],o[3])});let s=new ci(n,{depth:1,steps:1,bevelEnabled:!1,curveSegments:14}),r=s.attributes.position,a=0;for(let o=0;o<r.count;o++)a=Math.max(a,r.getX(o));for(let o=0;o<r.count;o++){let l=r.getX(o),c=1-Math.pow(Math.max(0,l)/a,1.5)*.93;r.setZ(o,(r.getZ(o)-.5)*t*c)}return s.computeVertexNormals(),s}function Ru(i,t,e,n=!0,s=0){let r=new we,a=new Yn([An(0,-i*.3,0),An(s*.4,0,0),An(s,i*.35,0),An(0,i*.7,0)]);if(r.add(ot(new hi(a,18,t,10),e)),r.add(ot(new he(t*1.25,10,8),e,[0,-i*.3,0])),n)for(let o=0;o<7;o++)r.add(ot(new $e(t*1.08,t*.22,5,12),vs("#3a2517"),[s*.2,-i*.12+o*t*1.1,0],[Math.PI/2+.12,0,0]));return r}function Sv(i){let t=new we,e=new ie({color:"#cbb98f",roughness:.7}),n=new ie({color:"#120c08",roughness:1});return t.add(ot(new he(i,14,12),e,[0,0,0],null,[.85,1,1.05])),t.add(ot(new ke(i*.9,i*.55,i*.8),e,[0,-i*.85,i*.25])),[-1,1].forEach(s=>t.add(ot(new he(i*.26,8,8),n,[s*i*.36,-i*.1,i*.86]))),t.add(ot(new li(i*.13,i*.25,4),n,[0,-i*.42,i*.95])),t}function Pc(i){let t=new we;if(i==="club"){let e=vi("#7b5634");t.add(ot(Cu([[0,-1.5],[.2,-1.48],[.17,-1.2],[.2,0],[.3,2],[.5,4.4],[.55,5.4],[.42,5.95],[0,6.05]],16),e));let n=He("#6d7177");for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=r/6*6.28+s*.5,o=.44+s*.025;t.add(ot(new li(.085,.26,6),n,[Math.cos(a)*(o+.09),3.7+s*.55,Math.sin(a)*(o+.09)],[0,-a,-Math.PI/2]))}[3.35,5.62].forEach(s=>t.add(ot(new $e(s>5?.53:.43,.055,6,18),n,[0,s,0],[Math.PI/2,0,0])))}else if(i==="axe"){t.add(Ru(6.4,.15,vi("#80593a")));let e=He("#9aa0a6",.3);t.add(ot(Au([[-.32,.34],[.35,.3],[.8,.62,1.75,1.05],[1.98,.1,1.7,-.95],[.95,-.5,.35,-.3],[-.32,-.34]],.36),e,[0,4,0])),t.add(ot(new ve(.26,.26,.72,12),e,[0,4,0]))}else if(i==="vaxe"){t.add(Ru(7.4,.17,vi("#5d3b22"),!0,.12));let e=He("#59616a",.34);t.add(ot(Au([[-.3,.5],[.5,.42],[1.2,.55,2.3,1.55],[3.05,.2,2.35,-1.75],[1.9,-1,1.15,-.75],[.7,-.45,-.3,-.45]],.4),e,[0,4.7,0])),t.add(ot(Au([[-.2,.3],[-.2,-.3],[.85,-.05],[.85,.05]],.3),e,[0,4.7,0],[0,Math.PI,0])),t.add(ot(new ve(.3,.33,1.15,14),e,[0,4.65,0]));let n=new ie({color:"#b9c4c9",metalness:.8,roughness:.3});for(let r=0;r<5;r++)[-1,1].forEach(a=>{t.add(ot(new ke(.03,.3,.02),n,[.85+r*.24,4.72-r*.1,a*(.15-r*.012)],[0,0,r%2?.5:-.35])),t.add(ot(new ke(.03,.16,.02),n,[.92+r*.24,4.78-r*.1,a*(.15-r*.012)],[0,0,.9]))});[3.7,5.35].forEach(r=>t.add(ot(new $e(.22,.06,6,16),He("#3d4247"),[.05,r,0],[Math.PI/2,0,0])));let s=Sv(.34);s.position.set(0,-2.55,0),t.add(s)}else if(i==="sword"){let e=He("#c3c9cf",.2),n=new Bn;n.moveTo(-.27,0),n.lineTo(-.2,6.2),n.lineTo(0,7),n.lineTo(.2,6.2),n.lineTo(.27,0);let s=new ci(n,{depth:.03,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1});t.add(ot(s,e,[0,.75,-.015])),t.add(ot(new ke(.13,5.4,.17),He("#8d949b",.4),[0,3.5,0]));let r=He("#8a6a36",.35);t.add(ot(new Ia(.14,1.5,4,8),r,[0,.68,0],[0,0,Math.PI/2])),t.add(ot(new ve(.13,.15,1.35,10),vs("#2c1b10"),[0,-.02,0]));for(let a=0;a<6;a++)t.add(ot(new $e(.145,.025,4,10),r,[0,-.5+a*.2,0],[Math.PI/2,.15,0]));t.add(ot(new he(.27,12,10),r,[0,-.85,0],null,[1,.8,.7]))}else{t.add(Ru(8,.17,vi("#6d4a2b")));let e=He("#666c73",.45);t.add(ot(new ke(2.3,1.15,1.15,1,1,1),e,[0,5.2,0])),[-1,1].forEach(n=>t.add(ot(new ve(.66,.74,.28,8),He("#7d848b",.4),[n*1.2,5.2,0],[0,Math.PI/8,Math.PI/2]))),t.add(ot(new ke(.5,1.3,1.3),He("#4a4f55"),[0,5.2,0]))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t}var wv=(i,t,e={})=>{let n=new he(1,32,18,0,6.2832,0,(e.cut||.5)*Math.PI);return ot(n,t,[i.c[0],i.c[1]+(e.dy||0),i.c[2]],null,[i.rx*(e.f||1.05),i.ry*(e.h||1.06),i.rz*(e.f||1.05)])};function Ev(i,t,e,n=1.06,s=.14){let r=new ve(1,1,s,32,1,!0);return t.side=de,ot(r,t,[i.c[0],i.c[1]+e,i.c[2]],null,[i.rx*n,1,i.rz*n])}function Tv(i,t,e,n,s=14,r=1.07){for(let a=0;a<s;a++){let o=a/s*6.283;t.add(ot(new he(.045,6,5),e,[i.c[0]+Math.cos(o)*i.rx*r,i.c[1]+n,i.c[2]+Math.sin(o)*i.rz*r]))}}function Av(i,t,e=1){let n=new Yn([An(0,0,0),An(t*.55*e,.1*e,0),An(t*.98*e,.55*e,.05),An(t*1.02*e,1.25*e,.12)]),s=new hi(n,22,.24*e,12),r=s.attributes.position;for(let a=0;a<=22;a++){let o=n.getPoint(a/22),l=1-Math.pow(a/22,1.4)*.94;for(let c=0;c<=12;c++){let h=a*13+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),ot(s,i)}var Iu=(i,t,e,n,s=0)=>{let r=t/(i.rx*n);return An(i.c[0]+Math.sin(r)*(i.rx*n+s),i.c[1]+e,i.c[2]+Math.cos(r)*(i.rz*n+s))};function gp(i,t,e,n){let s=[],r=[],a=d=>(s.push(d.x,d.y,d.z),s.length/3-1),o=[],l=[];for(let d=0;d<=i;d++)for(let p=0;p<=t;p++){let[_,m]=e(d/i,p/t);o.push(a(_)),l.push(a(_.clone().addScaledVector(m,-n)))}let c=(d,p,_,m)=>r.push(d,p,_,_,p,m),h=(d,p)=>d*(t+1)+p;for(let d=0;d<i;d++){for(let p=0;p<t;p++)c(o[h(d,p)],o[h(d+1,p)],o[h(d,p+1)],o[h(d+1,p+1)]),c(l[h(d,p)],l[h(d,p+1)],l[h(d+1,p)],l[h(d+1,p+1)]);for(let p of[0,t])c(o[h(d,p)],l[h(d,p)],o[h(d+1,p)],l[h(d+1,p)])}let u=new be;u.setAttribute("position",new jt(s,3)),u.setAttribute("uv",new jt(s.flatMap((d,p)=>p%3?[]:[s[p]*.8,s[p+1]*.8]),2)),u.setIndex(r);let f=u.toNonIndexed();return f.computeVertexNormals(),f}var xp=(i,t,e)=>{let n=t/(i.rx*e);return An(Math.sin(n),0,Math.cos(n))};function Rv(i,t,e){let n=new we,s=e+.05;return[-1,1].forEach(r=>{n.add(ot(gp(44,4,(a,o)=>{let l=a*6.2832,c=Math.cos(l),h=Math.sin(l),u=.27*c,f=.155*h*(1-.18*c),d=.43*c,p=h>0?.4*Math.pow(h,.55):.33*h,_=r*.405+(u+(d-u)*o)*r,m=-.36+f+(p-f)*o;return[Iu(i,_,m,s,.05*Math.sin(o*Math.PI)),xp(i,_,s)]},.06),t))}),n}function Cv(i,t,e){let n=e+.06;return ot(gp(6,10,(s,r)=>{let a=.1+.05*Math.pow(r,1.6)+(r<.16?Math.pow((.16-r)/.16,2)*.16:0),o=(s*2-1)*a,l=.08-r*(1.06+.05*(1-Math.abs(s*2-1)));return[Iu(i,o,l,n,.07*(1-Math.abs(s*2-1))+.1*Math.sin(Math.min(1,r*1.1)*1.7)),xp(i,o,n)]},.07),t)}function Iv(i,t,e,n){let s=new we;return[-1,1].forEach(r=>{let a=[];for(let h=0;h<=10;h++){let u=h/10;a.push(Iu(i,r*(.05+u*.86),-.06+.12*Math.sin(u*2.5)-.1*u,e+.075,.02))}let o=new Yn(a),l=new hi(o,22,.075,8),c=l.attributes.position;for(let h=0;h<=22;h++){let u=o.getPoint(h/22),f=1-Math.pow(h/22,3)*.75;for(let d=0;d<=8;d++){let p=h*9+d;c.setXYZ(p,u.x+(c.getX(p)-u.x)*f,u.y+(c.getY(p)-u.y)*f,u.z+(c.getZ(p)-u.z)*f)}}l.computeVertexNormals(),s.add(ot(l,t))}),s}function _p(i,t,e){let n=new we,s=!["bowl","hood","bear","cap","flower","grass"].includes(i),r=s?He(t,i==="steel"?.2:.36):i==="bowl"?vi(t):i==="bear"?Ee("fur",t,{rough:1,bump:3}):vs(t),a=He(s?new yt(t).multiplyScalar(.62).getStyle():"#6b5a3a",.42);if(i==="flower"){for(let c=0;c<16;c++){let h=c/16*6.283,u=["#f28cb1","#ffd84d","#ffffff","#c69cf2","#ff9a5c"][c%5],f=e.c[0]+Math.cos(h)*e.rx*1.05,d=e.c[2]+Math.sin(h)*e.rz*1.05,p=e.c[1]+.18;for(let _=0;_<5;_++)n.add(ot(new he(.11,6,5),new ie({color:u,roughness:.8}),[f+Math.cos(_*1.256)*.12*Math.sin(h),p+Math.sin(_*1.256)*.12,d-Math.cos(_*1.256)*.12*Math.cos(h)]));n.add(ot(new he(.08,6,5),new ie({color:"#e0a020"}),[f*1.02,p,d*1.02]))}return n.add(ot(new $e(1,.07,6,30),new ie({color:"#4e7a2e"}),[e.c[0],e.c[1]+.18,e.c[2]],[Math.PI/2,0,0],[e.rx*1.03,e.rz*1.03,1])),n}if(r.side=de,i==="hood"||i==="bear"){let c=i==="bear"?1.14:1.07,h=new he(1,36,24),u=h.attributes.position,f=[...h.index.array],d=[];for(let p=0;p<f.length;p+=3){let _=0,m=0,g=0;for(let y=0;y<3;y++)g+=u.getX(f[p+y])/3,_+=u.getY(f[p+y])/3,m+=u.getZ(f[p+y])/3;m>.12&&_<.3&&Math.abs(g)<.9||_<-.55||d.push(f[p],f[p+1],f[p+2])}if(h.setIndex(d),n.add(ot(h,r,e.c,null,[e.rx*c,e.ry*c*1.02,e.rz*c])),n.add(ot(new Lr([[1,.1],[1.03,-.4],[1.14,-.95],[1.4,-1.3]].map(p=>new pt(...p)),30,.62,6.283-1.24),r,[e.c[0],e.c[1],e.c[2]-.12],null,[e.rx*c*.98,e.ry*.92,e.rz*c*.95])),i==="bear"){let p=Ee("fur","#2e2118",{rough:1,bump:3});[-1,1].forEach(_=>{n.add(ot(new he(.34,12,10),r,[e.c[0]+_*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]],null,[1,1,.55])),n.add(ot(new he(.2,10,8),p,[e.c[0]+_*e.rx*.78,e.c[1]+e.ry*.98,e.c[2]+.13],null,[1,1,.5]))}),n.add(ot(new he(.55,16,12),r,[e.c[0],e.c[1]+e.ry*.72,e.c[2]+e.rz*.98],null,[.85,.55,.9])),n.add(ot(new he(.17,10,8),new ie({color:"#0d0a08",roughness:.35}),[e.c[0],e.c[1]+e.ry*.78,e.c[2]+e.rz*1.42],null,[1.2,.8,.8]));for(let _=-2;_<=2;_++)_&&n.add(ot(new li(.045,.22,6),new ie({color:"#e6dcc0"}),[e.c[0]+_*.13,e.c[1]+e.ry*.44,e.c[2]+e.rz*1.17],[Math.PI,0,0]))}return n}let o=1.075;n.add(wv(e,r,{f:o,h:1.1,cut:.5,dy:.02})),n.add(Ev(e,a,.06,o+.012,.2)),(s||i==="cap")&&Tv(e,n,He("#c9b98a",.3),.06,16,o+.03);let l=(c,h,u,f,d=Math.PI)=>{let p=new $e(1,.03,4,30,d),_=ot(p,f,[e.c[0],e.c[1]+.02,e.c[2]],[0,c,0]);return _.scale.set(e.rx*(o+.01),e.ry*1.11,e.rz*(o+.01)*1),_};if(["spangen","nasal","spect","horn","bowl","cap","steel"].includes(i)&&[0,Math.PI/2].forEach(c=>{let h=[];for(let f=0;f<=20;f++){let d=f/20*Math.PI;h.push(An(e.c[0]+Math.cos(d)*e.rx*(o+.012)*Math.cos(c),e.c[1]+.02+Math.sin(d)*e.ry*1.115,e.c[2]+Math.cos(d)*e.rz*(o+.012)*Math.sin(c)))}let u=new hi(new Yn(h),30,.07,6);n.add(ot(u,a))}),["nasal","spect","horn","steel"].includes(i)){let c=He(new yt(t).multiplyScalar(i==="spect"?.78:.72).getStyle(),.42);c.side=de,n.add(Cv(e,c,o)),i==="spect"&&n.add(Rv(e,c,o)),(i==="spect"||i==="steel")&&n.add(Iv(e,c,o,a))}if((i==="steel"||i==="dome"||i==="spangen")&&[-1,1].forEach(c=>{let h=new Bn;h.moveTo(-.42,0),h.lineTo(.42,0),h.quadraticCurveTo(.45,-.8,.12,-1.25),h.lineTo(-.25,-1.1),h.quadraticCurveTo(-.45,-.6,-.42,0);let u=new ci(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});n.add(ot(u,r,[e.c[0]+c*e.rx*1.06,e.c[1]-.02,e.c[2]+.25],[0,c*Math.PI/2,0],[c>0?-1:1,1,1]))}),i==="horn"){let c=new ie({color:"#d8c9a2",roughness:.5});[-1,1].forEach(h=>{let u=Av(c,h,1.15);u.position.set(e.c[0]+h*e.rx*.95,e.c[1]+e.ry*.42,e.c[2]),n.add(u),n.add(ot(new ve(.3,.33,.2,14),a,[e.c[0]+h*e.rx*1.02,e.c[1]+e.ry*.42,e.c[2]],[0,0,Math.PI/2]))})}return i==="dome"&&n.add(ot(new li(.16,.5,12),a,[e.c[0],e.c[1]+e.ry*1.2,e.c[2]])),i==="steel"&&n.add(ot(new he(.14,10,8),He("#c9a14a",.25),[e.c[0],e.c[1]+e.ry*1.16,e.c[2]])),n}var Pv={1:["#0c0c0e",2.15,.12,.72,1.35,"cyl",.82],2:["#15151a",0,0,.95,1,"step"],3:["#101014",0,0,.95,.9,"wing"],4:["#b99b62",2.4,1.1,0,0,"cone"],5:["#c9ad72",1.75,.05,.85,.75,"dome"],6:["#14141a",0,0,.95,1.5,"cyl"],7:["#1a1a22",0,0,1.05,.7,"veil"],8:["#23262b",2,.55,.2,.5,"cone"],9:["#101014",0,0,.9,1.3,"fold"],10:["#c2a467",2.3,.95,0,0,"cone"],11:["#d8bf83",2.35,1.05,0,0,"cone"],12:["#c79a4a",2.7,-.25,.85,1.25,"cyl"],13:["#9c2424",0,0,.95,1.1,"taper"],14:["#e9e3d3",0,0,1.05,.5,"veil"],15:["#c8702a",0,0,1.2,.9,"turban"],16:["#5a4632",0,0,1.12,1,"fur"],17:["#23272f",0,0,1.45,.3,"beret"],18:["#6b4a2b",2.05,-.15,.92,1.05,"cyl"],19:["#3f5a38",1.5,0,.88,.95,"taper"],20:["#7a3b2a",0,0,1.08,1,"fur"],21:["#17171b",1.35,-.06,.98,.95,"dome"],22:["#c0407a",0,0,1.35,1.1,"turban"],23:["#2f5a3a",0,0,1,.6,"cyl"],24:["#8a7a4e",2,-.1,.95,.95,"dome"],25:["#22324a",1.2,.15,1.02,.55,"cyl"],26:["#1a1518",1.85,0,.95,.75,"cyl"],27:["#a33b3b",0,0,1.07,1,"knit"],28:["#f1efe8",0,0,1.1,.8,"veil"],29:["#141418",0,0,1,.75,"cyl"]};function vp(i,t){let e=Pv[i];if(!e)return null;let[n,s,r,a,o,l,c]=e,h=new we,u=l==="fur"?Ee("fur",n,{rough:1,bump:3}):Ee("cloth",n,{rough:.9,side:de});u.side=de,c&&(u.transparent=!0,u.opacity=c);let f=Math.max(t.rx,t.rz),d=t.c[1]+t.ry*.32,p=m=>(h.add(m),m),_=(m,g=36)=>ot(Cu(m,g),u,[t.c[0],d,t.c[2]-.02]);if(l==="cone")return p(_([[s*f,-r*f*.55],[s*f*.55,r*f*.15],[.12,r*f*.62+.55],[0,r*f*.64+.58]])),h;if(s&&p(_([[f*1,0],[f*s*.8,-Math.abs(r)*.3*Math.sign(r)],[f*s,-r*f*.5],[f*s,-r*f*.5-.04],[f*1,-.05]])),l==="cyl")p(_([[f*1.06,-.12],[f*a*1.14,o*.5],[f*a*1.08,o*1.05],[0,o*1.12]]));else if(l==="taper")p(_([[f*1.07,-.12],[f*.82,o],[0,o*1.05]]));else if(l==="dome"||l==="knit"||l==="fur")p(_([[f*1.1,-.35],[f*1.12,.1],[f*1,o*.75],[f*.62,o*1.2],[0,o*1.38]]));else if(l==="turban"){for(let m=0;m<5;m++)p(ot(new $e(f*(1.03-m*.09),.27,10,30),u,[t.c[0],d-.05+m*.23,t.c[2]],[Math.PI/2+(m%2?.1:-.1),m%2?.09:-.09,0]));p(_([[f*.8,.7],[f*.4,1.25],[0,1.35]]))}else if(l==="beret")p(_([[f*1.02,-.1],[f*1.45,.12],[f*1.3,.4],[0,.52]])).rotation.z=.16;else if(l==="veil"){p(_([[f*1.1,-.2],[f*1.12,.2],[f*.95,.85],[f*.5,1.2],[0,1.28]]));let m=p(ot(new ve(f*1.12,f*1.35,2.4,24,1,!0,Math.PI*.6,Math.PI*.8*1),u,[t.c[0],d-1.3,t.c[2]-.05]));m.rotation.y=0,i===14&&[0,.16].forEach(g=>p(ot(new $e(f*1.12,.07,6,28),new ie({color:"#141414"}),[t.c[0],d+.28+g,t.c[2]],[Math.PI/2,0,0])))}else(l==="step"||l==="wing"||l==="fold")&&(p(_([[f*1.06,-.12],[f*1.04,o*.55],[0,o*.6]])),p(ot(Cu([[f*.9,0],[f*.82,o*.75],[0,o*.8]],30),u,[t.c[0],d+o*.35,t.c[2]-f*.22],null,[.95,1,.7])),l==="wing"&&[-1,1].forEach(m=>p(ot(new he(1,16,8),u,[t.c[0]+m*f*1.65,d+.25,t.c[2]-f*.6],null,[.8,.3,.05]))));return[1,5,12,18,19,21,24,26].includes(i)&&p(ot(new ve(f*a*1.15,f*a*1.17,.2,30,1,!0),Ee("cloth",i===5?"#e9e2cf":i===12?"#a33020":"#241a12",{side:de}),[t.c[0],d+.16,t.c[2]-.02])),(i===1||i===4||i===5)&&[-1,1].forEach(m=>{let g=new Yn([An(m*t.rx*1.02,d,0),An(m*t.rx*.98,t.c[1]-t.ry*.6,.25),An(m*.35,t.c[1]-t.ry*1.12,.75)]);p(ot(new hi(g,14,.035,5),new ie({color:i===5?"#e9e2cf":"#111"})))}),i===5&&[-1,1].forEach(m=>p(ot(new he(.3,12,10),new ie({color:"#f3efe4",roughness:1}),[t.c[0]+m*f*.85,d+.35,t.c[2]+f*.4]))),i===6&&p(ot(new ke(f*1.9,.9,.1),u,[t.c[0],d+o*1.1,t.c[2]+f*.1])),i===27&&p(ot(new he(.36,12,10),Ee("fur","#efe8dc",{bump:3}),[t.c[0],d+1.55,t.c[2]])),(i===13||i===29)&&p(ot(new ve(.03,.09,.9,6),new ie({color:"#141414"}),[t.c[0]+f*.5,d+o*.7,t.c[2]],[0,0,.25])),i===16&&[-1,1].forEach(m=>p(ot(new he(1,14,10),u,[t.c[0]+m*t.rx*1.12,d-.65,t.c[2]],null,[.2,.75,.5]))),h}var $i=(i,t,e)=>new U(i,t,e),yp=["#F6DCCB","#EFC9AE","#E5B48F","#D79F76","#C48560","#A96B47","#8A5336","#5E3624","#46291C","#362117"],Dv=i=>{let t=2166136261;for(let e of String(i))t^=e.charCodeAt(0),t=Math.imul(t,16777619);return(t>>>0)/4294967296},ao=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;function Lv(i,t,e){let n=new Fr({map:t.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new yt("#ff9a7a").multiplyScalar(.35),specularIntensity:.55});return e!=="low"&&(n.bumpMap=t.map,n.bumpScale=2.2),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;
${ao}`).replace("#include <map_fragment>",`#include <map_fragment>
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
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`)},n.customProgramCacheKey=()=>"skin4",n}function ro(i,t,e={}){var l,c;let n=Ui(i),s=ut.tex[i]||[.1,.1,.1],r=.3*s[0]+.59*s[1]+.11*s[2],a=new ie({map:n.t,alphaTest:(l=e.cut)!=null?l:.42,side:de,roughness:(c=e.rough)!=null?c:.5,metalness:0});e.blend&&(a.alphaTest=.06,a.transparent=!0,a.depthWrite=!1);let o=new yt(t);return a.userData.p=n.p,a.onBeforeCompile=h=>{h.uniforms.uH={value:o},h.uniforms.uL={value:Math.sqrt(Math.max(.002,r))},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uH;uniform float uL;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`)},a.customProgramCacheKey=()=>"hair2",a}var Mp={m:{1:["short02","short01","short03"],2:["culturalibre_hair_05","cortu_short_messy_hair"],3:["long01","faydaen_hair_1"],4:["braid01"],5:["short04"],6:["short04"],8:["ponytail01"],9:["long01"],13:["short04"],14:["long01"],15:["ponytail01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]},f:{1:["bob02","short04"],2:["bob01","toigo_blunt_bob","bob02"],3:["long01","cortu_straight_bangs","faydaen_hair_1"],4:["braid01"],5:["ponytail01"],6:["short01"],8:["ponytail01"],9:["long01"],14:["long01"],15:["ponytail01"],18:["braid01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]}},Fv=[5,8,10,11,12,13,14,17,18],Uv=["eyebrow006","eyebrow001","eyebrow003","eyebrow010","eyebrow008"],bp={"#3A2415":"brown","#6A4420":"brown","#8A6A2F":"brownlight","#4E6E3E":"green","#4A7AA8":"blue","#7F8B94":"grey","#2A1A10":"brown"};function yi(i,t,e=""){let n=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{n&&n.call(i,r,a),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+ao).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${t}) discard; }`+e)};let s=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>"cut"+t+e+s,i}function wp(i,t,e,n){let s=ut.rest,r=new Float32Array(i.length),a=n.soft?n.fit?Su(bu(i,n.pick,n.soft)):bu(i,n.pick,n.soft):i;for(let o of e){let l=o*3,c=typeof n.t=="function"?n.t(s[l],s[l+1],s[l+2]):n.t,h=0;n.soft&&(h=(a[l]-i[l])*t[l]+(a[l+1]-i[l+1])*t[l+1]+(a[l+2]-i[l+2])*t[l+2]);let u=c+Math.max(0,-h);for(let f=0;f<3;f++)r[l+f]=a[l+f]+t[l+f]*u}return r}function Mn(i,t,e){let n=ut.rest,s=ut.src,r=ut.idx,a=new Map,o=[],l=[],c=[],h=ut.joints,u=ut.weights,f=new Uint8Array(ut.N);for(let m=0;m<s.length;m++){let g=s[m];f[g]||(f[g]=e.pick(n[g*3],n[g*3+1],n[g*3+2])?2:1)}for(let m=0;m<r.length;m+=3){let g=[s[r[m]],s[r[m+1]],s[r[m+2]]];g.some(y=>f[y]!==2)||g.forEach(y=>{a.has(y)||(a.set(y,o.length),o.push(y)),l.push(a.get(y))})}let d=wp(i,t,o,e),p=e.tile||1;o.forEach(m=>{let g=n[m*3],y=n[m*3+1],v=n[m*3+2],x=Math.abs(g),E,w;if(x>1.72&&y>1.2){let C=((x-1.68)*1.45+(5.25-y)*1.76)/2.28,M=x-1.68-C*.636,S=5.25-y-C*.772;E=Math.atan2(v-.13,M*.77-S*.64),E=Math.abs(E)*.62,w=C}else if(y<.1){let C=1.1+(.49-y)*.118;E=Math.abs(Math.atan2(x-C,v-.2))*.95,w=y}else E=Math.abs(Math.atan2(g,v-.3))*1.45,w=y;c.push(E*p,w*p)});let _=so(d,h,u,Uint32Array.from(o),new Float32Array(c),Uint32Array.from(l),n);return _.userData.sh={o:e,S:Uint32Array.from(o),I:Uint32Array.from(l)},_}function Pu(i,t){return yi(i,"false",`{ vec3 r=vR; float ax=abs(r.x), d=${t}; if(d>0.) discard; float w=fwidth(d)+.004; diffuseColor.rgb*=mix(1.,.62,smoothstep(-.115-w,-.115,d)*(1.-smoothstep(-.1,-.1+w,d)))*mix(1.,.8,smoothstep(-.03-w,-.03,d)); }`)}var En=48,Ys=9;function Sp(i){let t=ut.rest,e=[...new Set(ut.src)],n=(h,u)=>{let f=0,d=0;for(let p of e)t[p*3+1]>h&&t[p*3+1]<u&&Math.abs(t[p*3])<2.2&&(f+=i[p*3+1],d++);return f/d},s=n(1.38,1.62),r=n(-2,-1.7),a=new Float32Array((En+1)*Ys*3),o=e.filter(h=>Math.abs(t[h*3])<2.35&&t[h*3+1]<2&&t[h*3+1]>-2.2),l=0;o.forEach(h=>l+=i[h*3+2]/o.length);let c=new Float32Array(En+1);for(let h=0;h<Ys;h++){let u=h/(Ys-1),f=s+(r-s)*u,d=o.filter(_=>Math.abs(i[_*3+1]-f)<.34),p=[];for(let _=0;_<=En;_++){let m=_/En*6.28318,g=Math.sin(m),y=Math.cos(m),v=0;for(let x of d){let E=i[x*3],w=i[x*3+2]-l,C=E*g+w*y-.55*Math.abs(E*y-w*g);C>v&&(v=C)}p.push(v)}for(let _=0;_<=En;_++){let m=0;for(let x=-2;x<=2;x++)m+=p[(_+x+En)%En]/5;m=Math.max(m+.13,c[_]*(h?1.004:0)),c[_]=m;let g=_/En*6.28318,y=1+u*u*.035*Math.sin(g*11+.6)+u*.03,v=(h*(En+1)+_)*3;a[v]=Math.sin(g)*m*y,a[v+1]=f+(h===Ys-1?.05*Math.sin(g*7+1):0),a[v+2]=l+Math.cos(g)*m*y}}return a}function Nv(i,t){let e=(En+1)*Ys,n=new Uint16Array(e*4),s=new Float32Array(e*4),r=[],a=new Float32Array(e*2),o=Uint32Array.from({length:e},(u,f)=>f),l=ut.bi;for(let u=0;u<Ys;u++)for(let f=0;f<=En;f++){let d=u*(En+1)+f,p=u/(Ys-1),_=Math.sin(f/En*6.28318),m=t?Math.min(1,Math.max(0,(p-.05)*3.2)):Math.min(.82,Math.max(0,(p-.12)*1.05)),g=.5+.5*Math.max(-1,Math.min(1,_*1.9));if(n.set([l.pelvis,l.thigh_l,l.thigh_r,0],d*4),s.set([1-m,m*g,m*(1-g),0],d*4),a[d*2]=f/En*6,a[d*2+1]=-p*2.4,u&&f){let y=d-1,v=d-En-1,x=v-1;r.push(x,y,v,v,y,d)}}let c=Uint32Array.from(r),h=so(Sp(i),n,s,o,a,c);return h.userData.re={f:Sp,S:o,I:c},h}function Ep(i){let t=new Float32Array(i.length),e=ut.src,n=ut.idx;for(let s=0;s<n.length;s+=3){let r=e[n[s]]*3,a=e[n[s+1]]*3,o=e[n[s+2]]*3,l=i[a]-i[r],c=i[a+1]-i[r+1],h=i[a+2]-i[r+2],u=i[o]-i[r],f=i[o+1]-i[r+1],d=i[o+2]-i[r+2],p=c*d-h*f,_=h*u-l*d,m=l*f-c*u;for(let g of[r,a,o])t[g]+=p,t[g+1]+=_,t[g+2]+=m}for(let s=0;s<t.length;s+=3){let r=Math.hypot(t[s],t[s+1],t[s+2])||1;t[s]/=r,t[s+1]/=r,t[s+2]/=r}return t}var Ov=i=>Object.keys(i.p).sort().map(t=>Math.round(i.p[t])).join(".")+"|"+[i.sex,i.eth,i.skin,i.hairStyle|0,i.beard|0,i.age|0].join(".");async function Ji(i,t={}){var fo,jr;await Gn();let e=i.g,n=e.sex==="f",s=t.q||"high",r=_u(i),a=Dv(Ov(e)),o=t.vis||{},l=Mu(yu(r.S,t.expr||r.ex),vu(e)),c=l.heads,h=wu(l.P,n),u=1e9,f=-1e9;for(let K of ut.src){let ct=h[K*3+1];ct<u&&(u=ct),ct>f&&(f=ct)}let d=new we,p=new we;d.add(p);let _=ut.bones.map((K,ct)=>{let st=new Rr;st.name=K.name;let ht=K.parent<0?[0,0,0]:c[K.parent];return st.position.set(c[ct][0]-ht[0],c[ct][1]-ht[1],c[ct][2]-ht[2]),st.userData.rest=st.position.clone(),st});ut.bones.forEach((K,ct)=>{K.parent>=0&&_[K.parent].add(_[ct])}),p.add(_[0]),_[0].updateMatrixWorld(!0);let m=c.map(K=>new Kt().makeTranslation(-K[0],-K[1],-K[2])),g=new Ta(_,m),y="",v=[],x=K=>_[ut.bi[K]],E=[],w=(K,ct,st={})=>{let ht=new Ea(K,ct);return ht.bind(g,new Kt),ht.frustumCulled=!1,ht.castShadow=st.cast!==!1,ht.receiveShadow=!0,st.order&&(ht.renderOrder=st.order),p.add(ht),E.push(ht),ht.userData.tag=y,ct.userData.p&&v.push(ct.userData.p),ht},C=Ep(h),M=[],S=i.outfit||{},A=o.top,T=o.bottom,N=[],F=async(K,ct,st={})=>{let ht=await hp(K);if(st.hide!==!1&&M.push(ht.hides),K==="rehmanpolanski_viking_tunic"){let xe=[];for(let oe of new Set(ut.src)){let _e=Math.abs(ut.rest[oe*3]),Pe=ut.rest[oe*3+1];_e>.95&&_e<2.9&&Pe>3.6&&Pe<5.7&&xe.push(oe)}M.push(xe)}let Tt=up(ht),Gt=io(ht,h);st.push;let ne=so(Gt,Tt.J,Tt.W,ht.source,ht.uv,ht.idx);if(st.rest){let xe=io(ht,ut.rest),oe=new Float32Array(ht.source.length*3);for(let _e=0;_e<ht.source.length;_e++)for(let Pe=0;Pe<3;Pe++)oe[_e*3+Pe]=xe[ht.source[_e]*3+Pe];ne.setAttribute("aRest",new Me(oe,3))}st.uvs&&ne.setAttribute("uv",new Me(B(ht,st.uvs),2));let Qt=w(ne,ct(ht),st);return Qt.userData.it=ht,Qt},B=(K,ct)=>{let st=io(K,ut.rest),ht=K.source.length,Tt=new Float32Array(ht*2);for(let Gt=0;Gt<ht;Gt++){let ne=K.source[Gt]*3,Qt=st[ne],xe=st[ne+1],oe=st[ne+2],_e=Math.abs(Qt),Pe,In;if(_e>1.8&&xe>1.8){let Xn=((_e-1.68)*1.45+(5.25-xe)*1.76)/2.28,Si=_e-1.68-Xn*.636,Qr=5.25-xe-Xn*.772;Pe=Math.abs(Math.atan2(oe-.13,Si*.77-Qr*.64))*.8,In=Xn}else Pe=Math.abs(Math.atan2(Qt,oe-.3))*1.6,In=xe;Tt[Gt*2]=Pe*ct,Tt[Gt*2+1]=In*ct}return Tt},L=(K,ct,st={})=>{var Gt;let ht=Ui(K.info.texture),Tt=new ie({map:ht.t,roughness:(Gt=st.rough)!=null?Gt:.9,metalness:0,side:de});if(s!=="low"&&(Tt.bumpMap=ht.t,Tt.bumpScale=2.5),ct){let ne=ut.tex[K.info.texture],Qt=Math.max(.02,.3*ne[0]+.59*ne[1]+.11*ne[2]),xe=new yt(ct);Tt.onBeforeCompile=oe=>{oe.uniforms.uC2={value:xe},oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uC2;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${Qt.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`)},Tt.customProgramCacheKey=()=>"cloth"+Qt.toFixed(4)}return Tt.userData.p=ht.p,Tt},D=(K,ct,st)=>Math.abs(K)<1.62&&ct>.7&&ct<5.55&&!(ct>5&&Math.abs(K)<.75-(ct-5)*.2&&st>.2),O=(K,ct)=>{w(Mn(h,C,{pick:(Gt,ne,Qt)=>ne>.7&&ne<1.95&&Math.abs(Gt)<2,t:ct?.2:.17,tile:.5}),yi(vs(K),"r.y<1.08||r.y>1.5"));let st=ot(new $e(.3,.07,8,20),He("#b08a48",.3),null,null,[1,.8,1]),ht=x("spine_01"),Tt=k(h,1.3);st.position.set(0,-0+(1.3-1.19),Tt-c[ut.bi.spine_01][2]+.2),ht.add(st)},k=(K,ct)=>{let st=-9;for(let ht of ut.src)Math.abs(ut.rest[ht*3+1]-ct)<.16&&Math.abs(ut.rest[ht*3])<.25&&(st=Math.max(st,K[ht*3+2]));return st};if(A){let K=A.col,ct=A.tile;if(A.kind==="vest"){let st=ct==="fur";if(w(Mn(h,C,{pick:(ht,Tt,Gt)=>Math.abs(ht)<2.1&&Tt>.3&&Tt<5.9,t:st?.17:.12,tile:.45}),yi(Ee(ct,K,{rough:.9,bump:st?5:2,side:de}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${st?".2":".02"}&&r.y>${st?".0":"1.9"})||r.y<.82+n*${st?".5":".03"}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${st?".18":".02"}||r.y>5.62-ax*.12+n*.1`)),st)w(Mn(h,C,{pick:(ht,Tt,Gt)=>Tt>4.2&&Tt<6&&Math.abs(ht)<2.2,t:(ht,Tt,Gt)=>.3+.12*Math.sin(ht*17+Gt*7)*Math.cos(Tt*13),tile:.7}),yi(Ee("fur",K,{rough:1,bump:6,side:de}),"r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)"));else{for(let ht=0;ht<4;ht++){let Tt=1.2+ht*.62}O("#2c1b10")}}else if(A.kind==="cloth"&&ct==="tunic")await F("rehmanpolanski_viking_tunic",st=>L(st,K));else if(await F("rehmanpolanski_viking_tunic",()=>Ee(ct,K,{metal:A.metal?.6:0,rough:A.metal?.5:.85,bump:A.metal?2.4:2,side:de}),{uvs:ct==="mail"?.95:ct==="scale"?.62:.55}),A.kind!=="plate"&&O("#3a2416",A.metal),A.kind==="plate"){let st=Gt=>"#"+new yt(K).lerp(new yt("#dfe5ea"),.3).multiplyScalar(Gt).getHexString(),ht=(Gt,ne)=>{let Qt=He(st(Gt),ne);return Qt.metalness=.62,Qt.envMapIntensity=2.2,Qt},Tt=()=>ht(1,.34);w(Mn(h,C,{pick:(Gt,ne,Qt)=>Math.abs(Gt)<1.75&&ne>1.6&&ne<5.6,t:(Gt,ne,Qt)=>.36+(Qt>0?.12*Math.exp(-Gt*Gt*3)*Math.exp(-Math.pow(ne-3.9,2)):0),tile:.35}),yi(Tt(),"r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45")),w(Mn(h,C,{pick:(Gt,ne,Qt)=>Math.abs(Gt)<2.1&&ne>.1&&ne<2.6,t:(Gt,ne)=>.33+.07*Math.abs(Math.sin(ne*5.2)),tile:.35}),yi(ht(.78,.38),"r.y<.55||r.y>2.12")),["l","r"].forEach((Gt,ne)=>{let Qt=ne?-1:1,xe=x("upperarm_"+Gt);[0,1,2].forEach(oe=>{let _e=ot(new he(1,24,12,0,6.3,0,1.35),oe?ht(.85,.34):Tt(),[Qt*(.02+oe*.3),.02-oe*.34,0],[0,0,-Qt*(.5+oe*.14)],[.98-oe*.1,.62,.98-oe*.08]);_e.material.side=de,xe.add(_e)}),w(Mn(h,C,{pick:(oe,_e,Pe)=>oe*Qt>3.25&&_e<3.4&&_e>2.3&&Math.abs(oe)<4.25,t:.16,tile:.35}),Tt())})}}A&&(A.kind==="cloth"||A.kind==="mail")&&["l","r"].forEach((K,ct)=>{let st=ct?-1:1;w(Mn(h,C,{pick:(ht,Tt,Gt)=>ht*st>3.25&&Tt<3.4&&Math.abs(ht)<4.2&&Tt>2.4,t:.075,tile:.5}),vs(A.tier>5?"#3c2517":"#4a3222"))});let G=!1;if(T){let K=T.col;if(G=!0,T.kind==="loin"||T.kind==="grass"){G=!1;let ct=T.kind==="grass"?46:0,st=new we,ht=x("pelvis"),Tt=c[ut.bi.pelvis];w(Mn(h,C,{pick:(Qt,xe,oe)=>xe>0&&xe<1.9&&Math.abs(Qt)<2.2,t:.13,tile:.6}),yi(Ee(ct?"cloth":"fur",K,{rough:1,bump:ct?1:4,side:de}),"r.y>1.36+n*.1||r.y<.45+n*.4"));let Gt=Qt=>{let xe=0,oe=Math.sin(Qt),_e=Math.cos(Qt);for(let Pe of ut.src)if(Math.abs(ut.rest[Pe*3+1]-.8)<.2&&Math.abs(ut.rest[Pe*3])<2.1){let In=h[Pe*3]-Tt[0],Xn=h[Pe*3+2]-Tt[2],Si=In*oe+Xn*_e;Si>xe&&Math.abs(In*_e-Xn*oe)<.35&&(xe=Si)}return xe+.12},ne=Ee(ct?"leather":"fur",K,{rough:1,bump:ct?1:4,side:de});if(ct)for(let Qt=0;Qt<ct;Qt++){let xe=Qt/ct*6.283,oe=Gt(xe),_e=2.1+.5*Math.sin(Qt*7.1),Pe=new qe(.34,_e,1,3);st.add(ot(Pe,ne,[Math.sin(xe)*(oe+.04*(Qt%3)),.1-_e/2,Math.cos(xe)*(oe+.04*(Qt%3))],[.05*(Qt%3),xe,.08*Math.sin(Qt*3)]))}else[0,Math.PI].forEach(Qt=>{let xe=new qe(1.5,2.3,6,8),oe=xe.attributes.position;for(let _e=0;_e<oe.count;_e++){let Pe=oe.getX(_e),In=oe.getY(_e);oe.setZ(_e,-Pe*Pe*.22+.06*Math.sin(Pe*6)),In<-1.1&&oe.setY(_e,In+.22*Math.sin(Pe*5+1))}xe.computeVertexNormals(),st.add(ot(xe,ne,[Math.sin(Qt)*Gt(Qt),-.95,Math.cos(Qt)*Gt(Qt)],[0,Qt,0]))});ht.add(st)}else T.tile==="pants"?await F("rehmanpolanski_viking_pants",ct=>L(ct,K)):w(Mn(h,C,{pick:(ct,st,ht)=>st<1.9&&st>-7.4&&Math.abs(ct)<3,t:(ct,st)=>st>-.6?.13:.17,tile:T.tile==="mail"?.75:.5}),yi(Ee(T.tile,K,{metal:T.metal?.6:0,rough:T.metal?.5:.88,bump:2.4,side:de}),"r.y>1.4||r.y<-6.95")),T.greave&&(w(Mn(h,C,{pick:(ct,st,ht)=>st<-3.6&&st>-7.4,t:.27,tile:.35}),yi(He(T.greave,.3),"r.y>-4.15||r.y<-7.0")),["l","r"].forEach(ct=>x("calf_"+ct).add(ot(new he(.62,18,12),He(T.greave,.28),[0,.05,.52],null,[1,1,.55]))))}{let K={"#E7DCCF":"#8a7a60","#D9D3CA":"#857a68","#1C1A1D":"#2b272c","#1E1E22":"#2a2a31"},ct=K[(e.uw||"").toUpperCase()]||e.uw||"#2a2a31",st=()=>Ee("cloth",ct,{rough:.95,bump:2.2,side:de});if(!o.noU&&(!T||T.kind==="loin"||T.kind==="grass")&&w(Mn(h,C,{pick:(ht,Tt,Gt)=>Tt<1.8&&Tt>-3.1&&Math.abs(ht)<2.7,t:(ht,Tt)=>.075+.05*Math.max(0,Math.min(1,(-Tt-.6)/1.4)),tile:1.1,soft:18}),Pu(st(),n&&!T&&(!A||A.kind==="vest")?"max(r.y-1.4,-1.35-r.y)":"max(r.y-1.4,-2.0-r.y)")),!o.noU&&n&&(!A||A.kind==="vest")&&(w(Mn(h,C,{pick:(ht,Tt,Gt)=>Tt>.7&&Tt<6.1&&Math.abs(ht)<2.45,t:A?.05:.115,tile:1.1,soft:A?0:12,fit:1}),Pu(st(),"max(max(1.15-r.y,ax-(1.62-smoothstep(3.4,4.6,r.y)*.12+smoothstep(4.7,5.4,r.y)*.12)),(r.y-(r.z>.2?4.72:5.0)-pow(ax/.86,4.)*.62)*.9)")),!T)){let ht=Nv(h,t.sit);w(ht,Ee("cloth",ct,{rough:.95,bump:2.2,side:de})),A||w(Mn(h,C,{pick:(Tt,Gt,ne)=>Gt>.7&&Gt<2.2&&Math.abs(Tt)<2.2,t:.2,tile:.7,soft:20}),Pu(vs("#4a3222"),"max(1.32-r.y,r.y-1.56)"))}}(o.boots||T&&T.kind==="pants"&&T.tier>=5||A&&A.tier>=6)&&await F("rehmanpolanski_viking_boots",K=>L(K,null)),o.fur&&w(Mn(h,C,{pick:(K,ct,st)=>ct>3.9&&ct<6.1&&Math.abs(K)<2.6,t:(K,ct,st)=>.42+.16*Math.sin(K*21+st*9)*Math.cos(ct*17),tile:.7}),yi(Ee("fur",e.furC||"#6E6256",{rough:1,bump:6,side:de}),"r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)"));let Z=e.age||30,it=Z<38?"young":Z<58?"middleage":"old",Q=`skin_${it}_${cp(e.eth)}_${n?"female":"male"}.webp`,gt=Ui(Q),Ht=ut.tex[Q],At=new yt(yp[(e.skin||3)-1]);v.push(gt.p);let q=new yt(e.hairColor||"#2E1F14"),$=e.hairStyle|0,nt=!!o.helm,Mt=!nt&&e.khat|0,wt=nt||Mt,Ct=new yt(Math.pow(At.r/Ht[0],.72),Math.pow(At.g/Ht[1],.72),Math.pow(At.b/Ht[2],.72)),Ut=$===0,Nt={uTint:{value:Ct},uUw:{value:new yt("#2a2622")},uHair:{value:q.clone().multiplyScalar(.8)},uFem:{value:n?1:0},uScalp:{value:Ut?Z<45?0:.12:$===21?.86:$===7?.8:.9},uScalpMode:{value:$===7?1:$===6?0:$===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][e.beard|0]||0},uTat:{value:e.tattoo|0},uScar:{value:e.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:Ui("mask_beard.webp",!1).t}};A&&n&&(Nt.uFem.value=1);let tt=Lv(e,{map:gt.t,u:Nt},s);if(!o.noU){let K=[],ct=!T||T.kind==="loin"||T.kind==="grass",st=n&&(!A||A.kind==="vest");for(let ht of new Set(ut.src)){let Tt=Math.abs(ut.rest[ht*3]),Gt=ut.rest[ht*3+1],ne=ut.rest[ht*3+2];(ct&&Tt<2.4&&Gt<1.12&&Gt>(n&&st&&!T?-1.05:-1.7)||st&&Tt<1.62&&Gt>1.05&&Gt<(ne>.2?4.62:4.85))&&K.push(ht)}K.length&&M.push(K)}let rt=ut.idx;if(M.length){let K=new Uint8Array(ut.N);M.forEach(st=>{for(let ht of st)K[ht]=1});let ct=[];for(let st=0;st<rt.length;st+=3)K[ut.src[rt[st]]]&&K[ut.src[rt[st+1]]]&&K[ut.src[rt[st+2]]]||ct.push(rt[st],rt[st+1],rt[st+2]);rt=Uint32Array.from(ct)}let lt=w(so(h,ut.joints,ut.weights,ut.src,ut.uv,rt,ut.rest),tt),St=K=>`eye_${bp[(K||"").toUpperCase()]||bp[K]||"brown"}.webp`;await F("low-poly",K=>{let ct=Ui(St(e.eyeColor)),st=new Fr({map:ct.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06});return st.userData.p=ct.p,st},{cast:!1}),await F("eyelashes01",K=>ro(K.info.texture,"#0d0906",{blend:!0}),{cast:!1,order:3}),await F("teeth_front",K=>{let ct=Ui(K.info.texture),st=new ie({map:ct.t,roughness:.35});return st.userData.p=ct.p,st},{cast:!1}),await F(Uv[Math.max(0,Math.min(4,Math.round(((e.p.brow||5)-1)/9*4)))],K=>ro(K.info.texture,Z>66?"#a8a49c":q.clone().multiplyScalar(.62).getStyle(),{blend:!0}),{cast:!1,order:2});let P=0,Vt=9,Et=-9,$t=-9,bt=ut.bi.head,I=c[bt];for(let K of ut.src){let ct=ut.rest[K*3];ut.rest[K*3+1]>7.45&&($t=Math.max($t,h[K*3+1]),Math.abs(ct)<.8&&(P=Math.max(P,Math.abs(h[K*3])),Vt=Math.min(Vt,h[K*3+2]),Et=Math.max(Et,h[K*3+2])))}let b=0,H=0;for(let K of ut.src)Math.abs(ut.rest[K*3+1]-7.66)<.06&&(b+=h[K*3+1],H++);b/=H||1;let W={c:[0,b-I[1],(Vt+Et)/2-I[2]],rx:P,ry:$t-b,rz:(Et-Vt)/2},at=x("head");y="hair";let j=e.hairColor||"#2E1F14",Rt=new we;at.add(Rt);let _t=(n?Mp.f:Mp.m)[$],Wt=()=>new ie({map:qs("fur"),bumpMap:qs("fur",!0),bumpScale:2,color:q.clone().multiplyScalar(1.5),roughness:.5});if(!Ut&&$!==21&&$!==7&&$!==16&&_t&&!(wt&&["afro01","cortu_strawberry_cloud_hair"].includes(_t[0]))&&!(wt&&/^short|cortu_short|cultural/.test(_t[Math.floor(a*_t.length)]))){let K=_t[Math.floor(a*_t.length)];await F(K,ct=>wt?yi(ro(ct.info.texture,j),"r.y>7.5"):ro(ct.info.texture,j),{hide:!1,rest:wt})}let Jt=!wt,ft=()=>{let K=Wt();return K.map=qs("strand"),K.bumpMap=qs("strand",!0),K.bumpScale=3,K.onBeforeCompile=ct=>{ct.vertexShader=ct.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+ao).replace("#include <map_fragment>",`#include <map_fragment>
if(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;`)},K.customProgramCacheKey=()=>"slick",K};if(Jt&&Fv.includes($)||$===16&&Jt){$!==16&&!_t&&w(Mn(h,C,{pick:(ht,Tt,Gt)=>Tt>6.3&&!(Math.abs(ht)>.74&&Tt<7.56&&Tt>6.7),t:.085,tile:1.2}),ft());let K=(ht,Tt,Gt,ne=1)=>Rt.add(ot(new he(Gt,18,14),Wt(),[0,W.c[1]+W.ry*ht,W.c[2]+Tt],null,[ne,1,1])),ct=(ht,Tt,Gt,ne,Qt,xe=0,oe=0)=>Rt.add(ot(new $e(ne,Qt,10,26),Wt(),[ht,W.c[1]+W.ry*Tt,W.c[2]+Gt],[xe,oe,0])),st=(ht,Tt,Gt,ne)=>Rt.add(ot(new $e(ne,.06,8,18),new ie({color:ht,roughness:.6}),[0,W.c[1]+W.ry*Tt,W.c[2]+Gt],[Math.PI/2,0,0]));if(($===5||$===13||$===17)&&(Rt.add(ot(new ve(.2,.26,.5,14),Wt(),[0,W.c[1]+W.ry*1.12,W.c[2]-.1])),K(1.42,-.1,$===17?.3:.38,1),st($===13?"#b3221c":"#2a1a10",1.1,-.1,.27),$===17&&w(Mn(h,C,{pick:(ht,Tt,Gt)=>Tt>7.55&&Tt<8.02,t:.13,tile:1.6}),Ee("cloth","#141210",{side:de}))),($===8||$===12)&&(ct(0,1.45,-.35,.42,.15,.3,Math.PI/2),st("#c9a33a",1.08,-.25,.26)),$===10&&[-1,1].forEach(ht=>ct(ht*W.rx*.62,1.32,-.1,.36,.13,0,ht*.5)),$===11&&(K(.15,-W.rz*1.05,.5,1.25),Rt.add(ot(new ve(.045,.045,1.9,8),He("#c9a33a",.25),[0,W.c[1]+W.ry*.25,W.c[2]-W.rz*1.1],[0,0,1.3]))),$===12&&K(1,-.55,.52,1.3),$===14&&(K(1.12,-.25,.3),Rt.add(ot(new ve(.34,.28,.36,14,1,!0),He("#d5dade",.2),[0,W.c[1]+W.ry*1.12,W.c[2]-.25]))),$===16||$===18){let ht=new we;for(let Tt=0;Tt<15;Tt++)ht.add(ot(new he(.24-.007*Tt,10,8),Wt(),[Tt%2?.07:-.07,-Tt*.26,-.1-Math.sin(Math.min(1,Tt/4))*.25],null,[1,1.1,.8]));$===18&&ht.add(ot(new ke(.6,.8,.08),new ie({color:"#b3221c",roughness:.7}),[0,-4,-.4])),ht.position.set(0,W.c[1]-W.ry*.35,W.c[2]-W.rz*.98),$===16&&Rt.add(ht)}}let mt=e.beard|0,Ot=K=>F(K,ct=>ro(ct.info.texture,j,{cut:.35}),{hide:!1});if(mt===3&&await Ot("beard_short"),(mt===4||mt===7)&&await Ot("rehmanpolanski_beard_viking"),mt===6&&await Ot("beard_goatee"),(mt===5||mt===6||mt===4)&&await Ot("rehmanpolanski_moustache_viking"),nt)Rt.add(_p(o.helm.style,o.helm.col,W));else if(Mt){let K=vp(Mt,W);K&&Rt.add(K)}y="";let Bt=null,Lt=i.weapon&&i.weapon.kind,ae=(e.armOk||[1,1])[0]?"r":"l",z=c[ut.bi["hand_"+ae]],vt=c[ut.bi["index_01_"+ae]],xt=c[ut.bi["pinky_01_"+ae]],Ft=$i(vt[0]-xt[0],vt[1]-xt[1],vt[2]-xt[2]).normalize(),dt=$i((vt[0]+xt[0])/2-z[0],(vt[1]+xt[1])/2-z[1],(vt[2]+xt[2])/2-z[2]),et=$i().crossVectors(Ft,dt).normalize();if(Lt&&Lt!=="tank"){Bt=Pc(Lt),dt.addScaledVector(Ft,-dt.dot(Ft));let K=dt.clone().normalize(),ct=$i().crossVectors(K,Ft).normalize();Bt.quaternion.setFromRotationMatrix(new Kt().makeBasis(K,Ft,ct)),Bt.position.copy(dt).multiplyScalar(.95).addScaledVector(et,ae==="r"?.24:-.24),x("hand_"+ae).add(Bt)}let zt=(K,ct)=>{let st=c[ut.bi["index_01_"+K]],ht=c[ut.bi["pinky_01_"+K]],Tt=$i(st[0]-ht[0],st[1]-ht[1],st[2]-ht[2]).normalize(),Gt=K==="l"?1:-1;["index","middle","ring","pinky"].forEach(Xn=>[1.25,1.75,1].forEach((Si,Qr)=>x(`${Xn}_0${Qr+1}_${K}`).quaternion.setFromAxisAngle(Tt,-Gt*Si*ct)));let ne=c[ut.bi["thumb_01_"+K]],Qt=c[ut.bi["thumb_02_"+K]],xe=$i(Qt[0]-ne[0],Qt[1]-ne[1],Qt[2]-ne[2]).normalize(),oe=c[ut.bi["hand_"+K]],_e=$i((st[0]+ht[0])/2-oe[0],(st[1]+ht[1])/2-oe[1],(st[2]+ht[2])/2-oe[2]).normalize(),Pe=$i().crossVectors(Tt,_e).normalize().multiplyScalar(Gt),In=$i().crossVectors(xe,Pe.clone().addScaledVector(_e,.6)).normalize();[.35,.55,.75].forEach((Xn,Si)=>x(`thumb_0${Si+1}_${K}`).quaternion.setFromAxisAngle(In,Xn*ct))};zt("l",(fo=t.fist)!=null?fo:1),zt("r",(jr=t.fist)!=null?jr:1);let se=e.armOk||[!0,!0],Ce=e.legOk||[!0,!0],Se={arm:[!se[0],!se[1]],leg:[!Ce[0],!Ce[1]]},Jn=()=>Ee("cloth","#b7a487",{rough:1,bump:2}),Cn=[];["r","l"].forEach((K,ct)=>{if(Se.arm[ct]){let st=x("lowerarm_"+K);st.scale.setScalar(.001);let ht=ot(new he(.46,14,12),Jn(),st.position.toArray(),null,[1,1.1,1]);x("upperarm_"+K).add(ht),Cn.push({arm:1,b:st,add:[ht]})}if(Se.leg[ct]){let st=x("calf_"+K),ht=c[ut.bi["calf_"+K]][1]-u;st.scale.setScalar(.001);let Tt=x("thigh_"+K),Gt=Tt.children.length;Tt.add(ot(new ve(.62,.5,1.1,16),vs("#3a2517"),[st.position.x,st.position.y+.15,st.position.z]));let ne=vi("#7b5634");Tt.add(ot(new ve(.3,.16,ht,12),ne,[st.position.x,st.position.y-ht/2,st.position.z])),Tt.add(ot(new ve(.24,.26,.25,12),He("#5a5f65"),[st.position.x,st.position.y-ht+.12,st.position.z])),Cn.push({arm:0,b:st,add:Tt.children.slice(Gt)})}}),p.scale.setScalar(1/(f-u)),p.position.y=0;let ho=Math.abs(c[ut.bi.thigh_l][1]-c[ut.bi.foot_l][1]);return await Promise.all(v.map(K=>K.catch(()=>null))),{extra:Rt,stumps:Cn,tintOf:K=>{let ct=new yt(yp[(K||3)-1]);return new yt(Math.pow(ct.r/Ht[0],.72),Math.pow(ct.g/Ht[1],.72),Math.pow(ct.b/Ht[2],.72))},eyeTex:K=>Ui(St(K)),root:d,body:p,bones:_,bone:x,boneIndex:K=>ut.bi[K],heads:c,skel:g,skin:lt,u:Nt,wpn:Bt,head:at,k:W,leg:ho,ymin:u,ymax:f,H:f-u,F:n,stump:Se,meshes:E,h:i,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,c[ut.bi.foot_l][1]-u),ball_l:Math.max(.2,c[ut.bi.ball_l][1]-u)},dispose(){E.forEach(K=>{K.geometry.dispose(),K.material.dispose()}),g.dispose&&g.dispose(),p.traverse(K=>{K.isMesh&&!K.isSkinnedMesh&&(K.geometry.dispose(),K.material.dispose&&K.material.dispose())})}}}function Du(i,t){let e=_u({g:t}),n=Mu(yu(e.S,e.ex),vu(t)),s=n.heads,r=wu(n.P,t.sex==="f"),a=1e9,o=-1e9;for(let u of ut.src){let f=r[u*3+1];f<a&&(a=f),f>o&&(o=f)}let l=(u,f,d)=>{let p=f.length,_=u.length/3,m=new Float32Array(_*3),g=new Float32Array(p*3),y=new Float32Array(p*3);for(let v=0;v<d.length;v+=3){let x=f[d[v]]*3,E=f[d[v+1]]*3,w=f[d[v+2]]*3,C=u[E]-u[x],M=u[E+1]-u[x+1],S=u[E+2]-u[x+2],A=u[w]-u[x],T=u[w+1]-u[x+1],N=u[w+2]-u[x+2],F=M*N-S*T,B=S*A-C*N,L=C*T-M*A;m[x]+=F,m[x+1]+=B,m[x+2]+=L,m[E]+=F,m[E+1]+=B,m[E+2]+=L,m[w]+=F,m[w+1]+=B,m[w+2]+=L}for(let v=0;v<p;v++){let x=f[v]*3,E=Math.hypot(m[x],m[x+1],m[x+2])||1;for(let w=0;w<3;w++)g[v*3+w]=u[x+w],y[v*3+w]=m[x+w]/E}return{p:g,n:y}},c=Ep(r),h=[];return i.meshes.forEach(u=>{if(u===i.skin)h.push([u,l(r,ut.src,u.geometry.index.array)]);else if(u.userData.it&&u.userData.tag!=="hair"){let f=u.userData.it;h.push([u,l(io(f,r),f.source,f.idx)])}else if(u.geometry.userData.sh){let f=u.geometry.userData.sh;h.push([u,l(wp(r,c,f.S,f.o),f.S,f.I)])}else if(u.geometry.userData.re){let f=u.geometry.userData.re;h.push([u,l(f.f(r),f.S,f.I)])}}),{heads:s,parts:h,H:o-a,leg:Math.abs(s[ut.bi.thigh_l][1]-s[ut.bi.foot_l][1]),rf:Math.max(.4,s[ut.bi.foot_l][1]-a),rb:Math.max(.2,s[ut.bi.ball_l][1]-a)}}function oo(i,t,e,n){let s=1-n;t.parts.forEach(([o,l],c)=>{let h=e.parts[c][1],u=o.geometry.attributes.position,f=o.geometry.attributes.normal,d=u.array,p=f.array;if(n>=1)d.set(h.p),p.set(h.n);else for(let _=0;_<d.length;_++)d[_]=l.p[_]*s+h.p[_]*n,p[_]=l.n[_]*s+h.n[_]*n;u.needsUpdate=f.needsUpdate=!0});let r=(o,l)=>o*s+l*n,a=t.heads.map((o,l)=>[0,1,2].map(c=>r(o[c],e.heads[l][c])));ut.bones.forEach((o,l)=>{let c=o.parent<0?[0,0,0]:a[o.parent],h=i.bones[l];h.position.set(a[l][0]-c[0],a[l][1]-c[1],a[l][2]-c[2]),h.userData.rest.copy(h.position),i.skel.boneInverses[l].makeTranslation(-a[l][0],-a[l][1],-a[l][2])}),i.leg=r(t.leg,e.leg),i.H=r(t.H,e.H),i.body.scale.setScalar(1/i.H),i.radius.foot_l=r(t.rf,e.rf),i.radius.ball_l=r(t.rb,e.rb)}var Ap=i=>()=>(i=i*16807%2147483647)/2147483647,Tp={clear:["#5f86ad","#e8b98a","#ffdcb0",2.7,"#c9a184",.7],cloudy:["#67717c","#a7a8a6","#e6e2da",1.6,"#9aa0a4",.85],rain:["#4b5661","#7d878e","#ccd4da",1.25,"#7c868d",.8],storm:["#333c49","#5a636f","#c3d0e2",1.5,"#5a6470",1.05],snow:["#93a3b2","#d5dbe0","#f3f3f6",1.7,"#cfd6dc",1],heat:["#7fa3bf","#f3c27a","#ffd08a",3.3,"#e0b27a",.75],spring:["#79a9cf","#f1d3c2","#ffe9cf",2.7,"#dcc3b6",.85],dusk:["#29354e","#d0764a","#ffb072",2.4,"#8a5a48",.6]};function Lu(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new oi(s);return r.colorSpace=Ge,n&&(r.wrapS=r.wrapT=os,r.repeat.set(...n)),r.anisotropy=4,r}function Bv(i){return Lu(512,512,(t,e)=>{let n=Ap(17);t.fillStyle=i?"#b9bcbf":"#6d553d",t.fillRect(0,0,e,e);for(let s=0;s<900;s++){let r=n()*e,a=n()*e,o=6+n()*42,l=n()<.5;for(let[c,h]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]]){let u=t.createRadialGradient(r+c,a+h,0,r+c,a+h,o);u.addColorStop(0,l?i?"rgba(225,230,236,.22)":"rgba(140,112,80,.2)":i?"rgba(120,125,135,.14)":"rgba(48,34,22,.2)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(r+c-o,a+h-o,o*2,o*2)}}for(let s=0;s<5200;s++){let r=n();t.fillStyle=r<.5?`rgba(35,25,17,${.15+n()*.3})`:`rgba(178,152,118,${.1+n()*.28})`;let a=.6+n()*2.2;t.fillRect(n()*e,n()*e,a,a*.8)}},[7,7])}function Dc(i){let t=new Ke({transparent:!0,depthWrite:!1,blending:Ns,side:de,uniforms:{t:{value:0},s:{value:Math.random()*9}},vertexShader:"varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;uniform float t,s;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((v.x-.5)*2.,v.y);float q=n(vec2(u.x*2.5+s,u.y*3.-t*2.6))*.6+n(vec2(u.x*6.,u.y*7.-t*5.+s))*.4;float w=(1.-u.y)*.62;float d=abs(u.x+(q-.5)*.7*u.y)/max(.02,w*sqrt(max(0.,u.y*4.)));float f=smoothstep(1.,.15,d)*smoothstep(1.,.35,u.y+q*.35)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.4,.22,.02),vec3(2.2,1.35,.4),f*f);gl_FragColor=vec4(c*f,f);}`}),e=new fe(new qe(1,1),t);return e.scale.set(i,i*1.8,1),e.renderOrder=5,e}function Rp(i,t,e,n="clear",s=null){let r=new we,a=Ap(4242),o=Tp[n]||Tp.clear,l=n==="snow",c=[],h={t:0};i.add(r),i.background=null,i.fog=new Ma(new yt(o[4]),t*5,t*34);let u=new fe(new he(t*60,32,20),new Ke({side:nn,depthWrite:!1,fog:!1,uniforms:{a:{value:new yt(o[0])},b:{value:new yt(o[1])},t:{value:0},k:{value:["cloudy","rain","storm","snow"].includes(n)?.85:.45}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float t,k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=max(0.,p.y);vec3 c=mix(b,a,pow(clamp(y*2.2,0.,1.),.6));vec2 q=p.xz/(y+.12)*1.1+t*.01;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;float cl=smoothstep(.72-k*.42,.95-k*.25,f)*smoothstep(.0,.16,y);c=mix(c,mix(a*.75,b*1.15+.05,f),cl*.8);c+=vec3(1.,.62,.3)*pow(max(0.,dot(p,normalize(vec3(-.55,.16,-.8)))),26.)*(1.-k)*.9;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));r.add(u);let f=new hn(o[2],o[3]);f.position.set(-t*1.15,t*1.55,t*1.1),f.castShadow=e!=="low",f.shadow.mapSize.setScalar(e==="high"?2048:1024);let d=f.shadow.camera;d.left=d.bottom=-t*1.15,d.right=d.top=t*1.15,d.near=.1,d.far=t*6,f.shadow.bias=-8e-4,f.shadow.normalBias=.012*t,f.shadow.radius=3,r.add(f,f.target);let p=new hn(n==="heat"||n==="clear"?"#ffb27a":"#a9c1e6",n==="storm"?.7:1.35);p.position.set(t,t*.7,-t*1.4),r.add(p),r.add(new ui(new yt(o[0]).lerp(new yt("#fff"),.35),l?"#c8cdd3":"#5c4531",o[5]*1.35));let _=Bv(l),m=new ie({map:_,bumpMap:_,bumpScale:3,roughness:["rain","storm"].includes(n)?.42:.96,metalness:0}),g=new qe(t*70,t*70,1,1),y=g.attributes.uv;_.repeat.set(1,1);for(let L=0;L<y.count;L++)y.setXY(L,y.getX(L)*70*t/2.6,y.getY(L)*70*t/2.6);let v=new fe(g,m);v.rotation.x=-Math.PI/2,v.receiveShadow=!0,r.add(v);{let L=e==="low"?500:1500,D=new be;D.setAttribute("position",new jt([-.5,0,0,.5,0,0,.15,1,.2,-.4,0,.2,.45,0,-.3,-.35,.8,-.25],3)),D.computeVertexNormals();let O=new Ci(D,new ie({color:l?"#c9cfd2":n==="spring"?"#6c8a3e":"#6a6b3a",roughness:1,side:de}),L),k=new Kt,G=new Ue,Z=new Be,it=new yt,Q=0;for(;Q<L;){let gt=a()*6.283,Ht=t*(1.25+Math.pow(a(),1.6)*7),At=Math.sin(gt)*Ht;if(At>t*2.2)continue;let q=t*(.03+a()*.055);G.set((a()-.5)*.4,a()*6.28,(a()-.5)*.4),k.compose(new U(Math.cos(gt)*Ht,0,At),Z.setFromEuler(G),new U(t*.02,q,t*.02)),O.setMatrixAt(Q,k),O.setColorAt(Q,it.setScalar(.6+a()*.7)),Q++}O.receiveShadow=!0,r.add(O)}let x=Ee("wood","#6a5b4a",{rough:.95,bump:3}),E=Ee("wood","#4a3f34",{rough:.95,bump:3}),w=new ie({color:"#77736c",roughness:1});{let D=new ve(1,1.1,1,7),O=new li(1,1,7),k=new Ci(D,x,64),G=new Ci(O,x,64),Z=new Kt,it=new Be,Q=new U,gt=new U;for(let At=0;At<64;At++){let q=Math.PI+(At+.5)/64*Math.PI,$=Math.cos(q)*t*2.5,nt=Math.sin(q)*t*1.9-t*.15,Mt=t*(.44+a()*.12),wt=t*.052;it.setFromEuler(new Ue((a()-.5)*.08,a()*3,(a()-.5)*.08)),Z.compose(Q.set($,Mt/2,nt),it,gt.set(wt,Mt,wt)),k.setMatrixAt(At,Z),Z.compose(Q.set($,Mt+wt*.9,nt),it,gt.set(wt,wt*2,wt)),G.setMatrixAt(At,Z)}k.castShadow=k.receiveShadow=!0,r.add(k,G);let Ht=["#7d2018","#23415e","#b28a35","#3d4a34","#6a5a48"];for(let At=0;At<9;At++){let q=Math.PI+(At+.8)/9.6*Math.PI,$=Math.cos(q)*t*2.41,nt=Math.sin(q)*t*1.8-t*.12,Mt=new we,wt=Lu(128,128,Ct=>{if(Ct.fillStyle=Ht[At%5],Ct.fillRect(0,0,128,128),Ct.fillStyle="rgba(230,215,180,.85)",At%3===0)Ct.fillRect(56,0,16,128),Ct.fillRect(0,56,128,16);else if(At%3===1)for(let Ut=0;Ut<4;Ut++)Ct.beginPath(),Ct.moveTo(64,64),Ct.arc(64,64,92,Ut*1.571,Ut*1.571+.785),Ct.fill();Ct.strokeStyle="rgba(0,0,0,.35)";for(let Ut=0;Ut<7;Ut++)Ct.beginPath(),Ct.moveTo(Ut*20+6,0),Ct.lineTo(Ut*20+6,128),Ct.stroke()});Mt.add(ot(new ve(t*.15,t*.15,t*.02,24),[Ee("metal","#5a5148",{metal:.7}),new ie({map:wt,roughness:.85}),E])),Mt.add(ot(new $e(t*.15,t*.012,6,24),Ee("metal","#6a6f75",{metal:.8}),null,[Math.PI/2,0,0])),Mt.add(ot(new he(t*.035,12,8),Ee("metal","#8a8f95",{metal:.85}),[0,t*.012,0],null,[1,.8,1])),Mt.position.set($,t*.34,nt),Mt.rotation.set(Math.PI/2,0,0),Mt.rotation.order="YXZ",Mt.rotation.y=Math.atan2(-$,-nt),r.add(Mt)}}[[-1.55,-.95],[1.55,-.95],[-2.35,.35],[2.35,.35]].forEach(([L,D],O)=>{let k=new we;k.position.set(L*t,0,D*t),k.add(ot(new ve(t*.022,t*.03,t*.8,8),E,[0,t*.4,0])),k.add(ot(new ve(t*.085,t*.045,t*.1,12,1,!0),Ee("metal","#3c3f43",{metal:.8,side:de}),[0,t*.83,0]));let G=Dc(t*.28);if(G.position.y=t*1.06,k.add(G),c.push(G),O<2){let Z=new ds("#ff8a3c",t*t*2.1,t*4,2);Z.position.set(0,t*1.05,t*.1),k.add(Z),G.userData.l=Z,G.userData.i=Z.intensity}r.add(k)}),[[-2.05,-1.25],[2.1,-1.2],[.05,-2.05]].forEach(([L,D])=>{r.add(ot(new ve(t*.015,t*.018,t*1.05,6),E,[L*t,t*.52,D*t],[0,0,.04]));let O=new ie({color:"#c9bb96",roughness:.8}),k=new we;k.add(ot(new he(t*.055,14,12),O,null,null,[.85,1,1.05])),k.add(ot(new ke(t*.05,t*.035,t*.05),O,[0,-t*.05,t*.015])),[-1,1].forEach(G=>k.add(ot(new he(t*.016,8,6),new vn({color:"#0c0806"}),[G*t*.021,-t*.004,t*.047]))),k.position.set(L*t,t*1.08,D*t),r.add(k)}),[[-4.6,-6.6,.45,1.15],[4.4,-7.4,-.4,1.25],[-9.2,-9.5,.6,1.2],[9.6,-10,-.7,1.2]].forEach(([L,D,O,k],G)=>{if(e==="low"&&G>1)return;let Z=new we,it=t*2.3*k,Q=t*1*k,gt=t*.62*k,Ht=Ee("fur",l?"#d8dde2":"#6e5b3c",{rough:1,bump:6});Ht.map=Ht.map.clone(),Ht.map.repeat.set(4,3),Z.add(ot(new ke(it,gt,Q),x,[0,gt/2,0]));let At=new Bn;At.moveTo(-Q*.72,0),At.quadraticCurveTo(-Q*.3,Q*.42,0,Q*.95),At.quadraticCurveTo(Q*.3,Q*.42,Q*.72,0);let q=new ci(At,{depth:it*1.08,bevelEnabled:!1,steps:1,curveSegments:8}),$=q.attributes.uv;for(let nt=0;nt<$.count;nt++)$.setXY(nt,$.getX(nt)/t/1.1,$.getY(nt)/t/1.1);Z.add(ot(q,Ht,[-it*.54,gt*.92,0],[0,Math.PI/2,0])),[-1,1].forEach(nt=>[-1,1].forEach(Mt=>Z.add(ot(new ke(t*.05,Q*1.45,t*.06),E,[nt*it*.55,gt+Q*.45,Mt*Q*.26],[Mt*-.72,0,0])))),Z.add(ot(new qe(t*.34*k,gt*.8),new vn({color:"#ff9a48"}),[0,gt*.4,Q*.505])),Z.add(ot(new qe(t*.12,t*.12),new vn({color:"#ffb05a"}),[it*.3,gt*.6,Q*.505])),Z.position.set(L*t,0,D*t),Z.rotation.y=O,r.add(Z)});let C=new fe(new qe(t*80,t*22),new ie({color:new yt(o[0]).multiplyScalar(.55),roughness:.18,metalness:.35}));C.rotation.x=-Math.PI/2,C.position.set(0,t*.02,-t*21),r.add(C);let M=(L,D,O)=>{let k=Math.sin(L*127.1+D*311.7+O*74.7)*43758.5453;return k-Math.floor(k)},S=(L,D,O)=>{let k=Math.floor(L),G=Math.floor(D),Z=L-k,it=D-G,Q=Z*Z*(3-2*Z),gt=it*it*(3-2*it);return(M(k,G,O)*(1-Q)+M(k+1,G,O)*Q)*(1-gt)+(M(k,G+1,O)*(1-Q)+M(k+1,G+1,O)*Q)*gt},A=(L,D,O)=>{let k=0,G=.5,Z=1;for(let it=0;it<5;it++){let Q=1-Math.abs(S(L,D,O+it*9)*2-1),gt=Q*Q*Z;k+=gt*G,Z=Math.min(1,gt*1.6),G*=.52,L=L*2.03+1.7,D=D*2.03+3.1}return k},T=Lu(256,256,(L,D)=>{let O=L.createImageData(D,D);for(let k=0;k<D;k++)for(let G=0;G<D;G++){let Z=(q,$)=>A(q/32,$/32,5),it=G/D,Q=k/D,gt=(Z(G,k)*(1-it)+Z(G-D,k)*it)*(1-Q)+(Z(G,k-D)*(1-it)+Z(G-D,k-D)*it)*Q,Ht=Math.min(255,165+gt*130),At=(k*D+G)*4;O.data[At]=O.data[At+1]=O.data[At+2]=Ht,O.data[At+3]=255}L.putImageData(O,0,0)},[1,1]),N=(L,D,O,k,G)=>{let Z=e==="low"?70:130,it=e==="low"?24:44,Q=[],gt=[],Ht=[],At=new yt("#33404f").lerp(new yt(o[4]),.42),q=new yt("#59606a").lerp(new yt(o[4]),.42),$=new yt("#eef2f6").lerp(new yt(o[4]),.18),nt=[];for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=Z;Nt++){let tt=Nt/Z,rt=Ut/it,lt=Math.pow(Math.sin(tt*Math.PI),.75),St=.52+.48*Math.pow(S(tt*4.5,G,G),1.2)+.16*(S(tt*13,G+4,G)-.5),P=A(tt*8+G+rt*1.2,rt*3.2,G),Vt=lt*O*Math.max(0,St*Math.pow(1-rt,1.15)+(P-.42)*.95*(1-rt*.7)*Math.min(1,rt*5+.25));nt.push(Vt),Q.push((tt-.5)*k,Vt,rt*k*.34)}for(let Ut=0;Ut<=it;Ut++)for(let Nt=0;Nt<=Z;Nt++){let tt=Ut*(Z+1)+Nt,rt=nt[tt],lt=(nt[tt+(Nt<Z?1:0)]-nt[tt-(Nt>0?1:0)])/(2*k/Z),St=(nt[tt+(Ut<it?Z+1:0)]-nt[tt-(Ut>0?Z+1:0)])/(2*k*.34/it),P=Math.hypot(lt,St),Vt=dn.smoothstep(rt/O+(S(Nt*.35,Ut*.35,G)-.5)*.3-Math.max(0,P-1)*.17,.2,.31),Et=At.clone().lerp(q,dn.clamp(rt/O*1.6,0,1)).multiplyScalar(.85+.3*S(Nt*.8,Ut*.8,G+2)).lerp($,Vt);gt.push(Et.r,Et.g,Et.b)}for(let Ut=0;Ut<it;Ut++)for(let Nt=0;Nt<Z;Nt++){let tt=Ut*(Z+1)+Nt;Ht.push(tt,tt+Z+1,tt+1,tt+1,tt+Z+1,tt+Z+2)}let Mt=[];for(let Ut=0;Ut<Q.length;Ut+=3)Mt.push(Q[Ut]/(t*5),(Q[Ut+1]*1.1+Q[Ut+2]*.6)/(t*5));let wt=new be;wt.setAttribute("position",new jt(Q,3)),wt.setAttribute("uv",new jt(Mt,2)),wt.setAttribute("color",new jt(gt,3)),wt.setIndex(Ht),wt.computeVertexNormals();let Ct=new fe(wt,new ie({vertexColors:!0,map:T,bumpMap:T,bumpScale:t*1.2,roughness:1,fog:!1}));Ct.position.set(L*t,-t*.1,D*t),r.add(Ct)};N(-15,-37,t*13,t*34,3),N(14,-39,t*15,t*38,8),N(0,-46,t*10,t*50,21);{let L=e==="low"?60:150,D=new li(1,1,7),O=new Ci(D,new ie({color:l?"#a9b4b8":"#2f3f35",roughness:1}),L*3),k=new Kt,G=new Be,Z=0;for(let it=0;it<L;it++){let Q=a()<.5?-1:1,gt=Q*t*(4.5+a()*16),Ht=-t*(3+a()*12),At=t*(1.4+a()*1.8);for(let q=0;q<3;q++)k.compose(new U(gt,At*(.32+q*.24),Ht),G,new U(At*(.24-q*.06),At*.45,At*(.24-q*.06))),O.setMatrixAt(Z++,k)}r.add(O)}let F=[];if(s){let L=s.n,D=s.f,O=(k,G,Z,it,Q,gt)=>{let Ht=a()<.5,At=t*(1.02+a()*.16)*it,q={F:{value:0}},$=new ie({color:new yt("#b3a292").multiplyScalar(Q),map:s.t,alphaTest:.45,roughness:1,side:de});e!=="low"&&($.alphaToCoverage=!0),$.onBeforeCompile=Mt=>{Mt.uniforms.uF=q.F,Mt.uniforms.uC={value:new Fe(D,L,gt,Ht?1:0)},Mt.fragmentShader=Mt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uF;uniform vec4 uC;`).replace("#include <map_fragment>","{ float f=clamp(uF,0.,uC.x-1.001), a=floor(f), k=smoothstep(.15,.85,f-a); vec2 v=vec2(mix(vMapUv.x,1.-vMapUv.x,uC.w)*.985+.0075,vMapUv.y*.985+.0075); float y=(uC.y-1.-uC.z+v.y)/uC.y; vec4 c=mix(texture2D(map,vec2((a+v.x)/uC.x,y)),texture2D(map,vec2((a+1.+v.x)/uC.x,y)),k); diffuseColor*=c; }")},$.customProgramCacheKey=()=>"crowd2";let nt=new fe(new qe(At*s.ar,At),$);nt.position.set(Math.cos(k)*t*G,At/2-t*.02+(it>1?t*.16:0),Math.sin(k)*t*Z-t*.2),nt.rotation.y=Math.atan2(-nt.position.x*.5,-nt.position.z+t*3)*.6,nt.userData={y:nt.position.y,p:a()*6.28,s:.75+a()*.5,F:q.F,x:0,next:a()*5,shout:0},r.add(nt),F.push(nt)};if(e!=="low")for(let k=0;k<12;k++)O(Math.PI+(k+.9)/13*Math.PI,3.55+a()*.2,3.3+a()*.3,1.06,.62,(k*5+3)%L);for(let k=0;k<14;k++)O(Math.PI+(k+.5)/14*Math.PI,3+a()*.22,2.7+a()*.3,1,1,(k*3+1)%L)}let B=0;return{g:r,sun:f,rim:p,ground:v,cheer(L){B=Math.max(B,L)},update(L,D){u.material.uniforms.t.value=L,c.forEach((O,k)=>{O.material.uniforms.t.value=L,O.userData.l&&(O.userData.l.intensity=O.userData.i*(.82+.18*Math.sin(L*11+k*4)+.1*Math.sin(L*23+k)))}),B=Math.max(0,B-D*.35),F.forEach(O=>{let k=O.userData,G=s.f-1.2;k.next-=D,k.next<0&&(k.next=2.5+Math.random()*6,k.shout=.7+Math.random()*.9),k.shout=Math.max(0,k.shout-D);let Z=Math.min(1,B*1.5),it=k.shout>0?1:0,Q=1.3+1.3*Math.sin(L*1.25*k.s+k.p),gt=G*(.72+.28*Math.sin(L*8.5*k.s+k.p)),Ht=Q+(gt-Q)*Math.max(Z,it*.85);k.x+=(Ht-k.x)*(1-Math.exp(-D*(Ht>k.x?9:4.5))),k.F.value=k.x,O.position.y=k.y+t*(.008*Math.sin(L*1.9*k.s+k.p)+Z*.075*Math.abs(Math.sin(L*6.5*k.s+k.p))),O.rotation.z=Math.sin(L*1.15*k.s+k.p)*(.022+Z*.03)})},dispose(){r.traverse(L=>{L.geometry&&L.geometry.dispose()}),i.remove(r)}}}function Lc(i,{sky:t="#8fa3b8",hor:e="#e8b98a",gnd:n="#2a1d14",sun:s=3}={}){let r=new Un,a=new he(10,24,16),o=[],l=a.attributes.position,c=new yt(t),h=new yt(e),u=new yt(n);for(let m=0;m<l.count;m++){let g=l.getY(m)/10,y=g>0?h.clone().lerp(c,Math.pow(g,.5)):h.clone().multiplyScalar(.6).lerp(u,Math.min(1,-g*4));o.push(y.r,y.g,y.b)}a.setAttribute("color",new jt(o,3)),r.add(new fe(a,new vn({vertexColors:!0,side:nn})));let f=new fe(new he(1.6,12,8),new vn({color:new yt("#ffe2b8").multiplyScalar(s*4)}));f.position.set(-5,6,5),r.add(f);let d=new fe(new ke(.6,6,3),new vn({color:new yt("#9fc0e8").multiplyScalar(s)}));d.position.set(8,2,-3),r.add(d);let p=new Gr(i),_=p.fromScene(r,.03).texture;return p.dispose(),_}var Ve=null,bs=null,$s=null,Js=null,Ms=!0,Zs=null,kv=null,lo={},Fu={},Cp={},ys={},zv="12311",Bu=async i=>{if(Fu[i])return Fu[i];let t=await fetch(`./snd/${i}.bin?v=${zv}`);if(!t.ok)throw new Error("소리 "+t.status);let e=await t.arrayBuffer(),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));return Fu[i]={b:e,o:4+n,idx:s}},Hv=(i,t)=>new Promise((e,n)=>{let s=i.decodeAudioData(t,e,n);s&&s.catch&&s.catch(n)});async function Ip(i){let{b:t,o:e,idx:n}=await Bu(i),s=Ve;if(!s)return;let r=0,a=async()=>{for(;r<n.length;){let[o,l,c,h]=n[r++],u=/^(\D+)(\d+)$/.exec(o);if(!(lo[u[1]]&&lo[u[1]][+u[2]]))try{let f=await Hv(s,t.slice(e+l,e+l+c));f._l=h||0,(lo[u[1]]=lo[u[1]]||[])[+u[2]]=f;let d=Fc[u[1]];d&&(delete Fc[u[1]],d())}catch(f){console.warn("소리 풀기 실패",o,f)}}};await Promise.all([a(),a(),a()])}var Fc={};function Uu(){if(!Ve){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Ve=new i({latencyHint:"interactive"});let t=Ve.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=6,t.ratio.value=8,t.attack.value=.002,t.release.value=.16,bs=Ve.createGain(),bs.gain.value=Ms?.9:0,bs.connect(t),t.connect(Ve.destination),$s=Ve.createGain(),$s.connect(bs);let e=Ve.sampleRate*1.3|0,n=Ve.createBuffer(2,e,Ve.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<e;c++){let h=c/e,u=(Math.random()*2-1)*Math.pow(1-h,3.2)*(c<e*.02?0:1);l+=(u-l)*(.5-.35*h),o[c]=l}}let s=Ve.createConvolver();s.buffer=n,Js=Ve.createGain(),Js.gain.value=0;let r=Ve.createGain();r.gain.value=1,Js.connect(s),s.connect(bs),kv=Ip("core").catch(a=>console.warn("소리 받기 실패",a)),Zs==="want"&&Ni.battle()}return Ve.state!=="running"&&Ve.resume().catch(()=>{}),Ve}var Nu=i=>{let t=(lo[i]||[]).filter(Boolean);if(!t.length)return null;if(t.length===1)return t[0];let e;do e=Math.random()*t.length|0;while(t[e]===Cp[i]);return Cp[i]=t[e]},Vv={punch:.05,heavy:.04,blade:.05,bone:.05,whoosh:.09,swing:.08,fall:.06,step:.1,snow:.1,splat:.08,block:.06,hurt:.05,effort:.05,clash:.05,tick:.05,tap:.04,anvil:.02,drum:.02,coin:.04,cheer:.03,ooh:.03},Ou=0,Ni={play(i,t=1,e={}){if(!Ms)return;let n=Uu();if(!n)return;if(n.state!=="running"){!e.re&&!document.hidden&&n.resume().then(()=>this.play(i,t,Object.assign({},e,{re:1}))).catch(()=>{});return}let s=Nu(i);if(!(!s||Ou>26))try{let r=n.createBufferSource(),a=n.createGain(),o=Vv[i]||0,l=n.currentTime+(e.at||0);r.buffer=s,r.playbackRate.value=(e.rate||1)*(1+(Math.random()*2-1)*o),a.gain.value=Math.min(1.5,t)*(o?.9+Math.random()*.2:1);let c=a;if(e.pan&&n.createStereoPanner){let h=n.createStereoPanner();h.pan.value=Math.max(-.7,Math.min(.7,e.pan)),a.connect(h),c=h}return r.connect(a),c.connect(bs),Js&&c.connect(Js),Ou++,r.onended=()=>{Ou--,c.disconnect(),c!==a&&a.disconnect()},r.start(l),r}catch{return}},loop(i,t=.5,e=1.2,n=1){if(!Ms)return;let s=Uu();if(!s)return;let r=ys[i];if(r){r.k=t,r.g&&(r.g.gain.cancelScheduledValues(s.currentTime),r.g.gain.setTargetAtTime(t,s.currentTime,Math.max(.03,e/3)));return}let a=ys[i]={k:t},o=()=>{if(ys[i]!==a)return;let l=Nu(i),c=s.createBufferSource(),h=s.createGain();c.buffer=l,c.loop=!0,c.loopStart=.12,c.loopEnd=.12+(l._l||l.duration-.3),c.playbackRate.value=n,h.gain.value=0,h.gain.setTargetAtTime(a.k,s.currentTime,Math.max(.03,e/3)),c.connect(h),h.connect($s),c.start(0,.12),a.s=c,a.g=h};Nu(i)?o():Fc[i]=o},stop(i,t=.8){let e=ys[i];if(e&&(delete ys[i],delete Fc[i],e.s)){let n=Ve.currentTime;e.g.gain.cancelScheduledValues(n),e.g.gain.setTargetAtTime(0,n,Math.max(.02,t/4)),e.s.stop(n+t*1.6),setTimeout(()=>{try{e.g.disconnect()}catch{}},t*1800)}},swell(i=.5,t=1.6){let e=ys.crowd;if(!e||!e.g)return;let n=Ve.currentTime,s=e.g.gain;s.cancelScheduledValues(n),s.setTargetAtTime(Math.min(1.1,e.k+i),n,.12),s.setTargetAtTime(e.k,n+t,.8)},duck(i=.35,t=1){if(!$s)return;let e=Ve.currentTime;$s.gain.cancelScheduledValues(e),$s.gain.setTargetAtTime(i,e,.05),$s.gain.setTargetAtTime(1,e+t,.5)},room(i){Js&&Js.gain.setTargetAtTime(i,Ve.currentTime,.2)},battle(){return Ve?Zs&&Zs!=="want"?Zs:Zs=Ip("battle").catch(i=>{Zs=null,console.warn("결투 소리 받기 실패",i)}):(Zs="want",Bu("battle").catch(()=>{}),Promise.resolve())},prefetch(i="core"){Ms&&Bu(i).catch(()=>{})},unlock(){try{Uu()}catch{}},get on(){return Ms},set(i){Ms=!!i,bs&&(bs.gain.value=Ms?.9:0),Ms||Object.keys(ys).forEach(t=>this.stop(t,.05))},drums(i=.5){this.loop("drums",i,1.5)},stopDrums(){this.stop("drums",1.2)},quiet(){Object.keys(ys).forEach(i=>this.stop(i,1)),this.room(0)}};document.addEventListener("visibilitychange",()=>{Ve&&(document.hidden?Ve.suspend().catch(()=>{}):Ve.resume().catch(()=>{}))});var re=(i=0,t=0,e=0)=>new U(i,t,e),Ks=i=>i[Math.floor(Math.random()*i.length)],Qe=(i,t)=>i+Math.random()*(t-i),ku=(i,t,e)=>Math.max(t,Math.min(e,i));Object.assign(Yr,{kneel:{thigh_l:[-8,0,4],thigh_r:[-8,0,-4],calf_l:[98,0,0],calf_r:[98,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[8],spine_02:[8],spine_03:[6],neck_01:[-12],head:[-14]},bow:{thigh_l:[-62,0,6],thigh_r:[-62,0,-6],calf_l:[140,0,0],calf_r:[140,0,0],foot_l:[30,0,0],foot_r:[30,0,0],spine_01:[22],spine_02:[20],spine_03:[16],neck_01:[8],head:[-8]},mount:{pelvis:[14],thigh_l:[-46,0,26],thigh_r:[-46,0,-26],calf_l:[118,0,0],calf_r:[118,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[8],head:[6]},groin:{pelvis:[18],thigh_l:[-52,0,2],thigh_r:[-44,0,-2],calf_l:[64,0,0],calf_r:[60,0,0],foot_l:[-26],foot_r:[-30],spine_01:[22],spine_02:[20],spine_03:[14],neck_01:[10],head:[-8]},grab:{pelvis:[4,-14],thigh_l:[-34,0,4],calf_l:[34],thigh_r:[22,0,-6],calf_r:[24],foot_r:[-30],spine_01:[6],spine_02:[4],spine_03:[2],neck_01:[2],head:[-4]},butt0:{pelvis:[-6,-8],thigh_l:[-30,0,4],calf_l:[34],thigh_r:[26,0,-6],calf_r:[18],foot_r:[-34],spine_01:[-12],spine_02:[-10],spine_03:[-8],neck_01:[-16],head:[-14]},butt1:{pelvis:[10,0],thigh_l:[-44,0,4],calf_l:[38],thigh_r:[30,0,-6],calf_r:[14],foot_r:[-40],spine_01:[18],spine_02:[14],spine_03:[10],neck_01:[26],head:[14]},ram0:{pelvis:[24,24],thigh_l:[-56,0,4],calf_l:[62],thigh_r:[18,0,-6],calf_r:[44],foot_r:[-44],spine_01:[14],spine_02:[10],spine_03:[6],neck_01:[-14],head:[-16]},ram1:{pelvis:[36,42],thigh_l:[-62,0,4],calf_l:[40],thigh_r:[36,0,-6],calf_r:[16],foot_r:[-50],spine_01:[16],spine_02:[10],spine_03:[6,10],neck_01:[-10,-18],head:[-16,-14]},dive:{pelvis:[62,0],thigh_l:[-52,0,6],calf_l:[60],thigh_r:[14,0,-6],calf_r:[24],foot_r:[-46],spine_01:[8],spine_02:[4],spine_03:[2],neck_01:[-22],head:[-22]},fold:{pelvis:[22],thigh_l:[-40,0,4],calf_l:[48],thigh_r:[8,0,-4],calf_r:[34],foot_r:[-34],spine_01:[24],spine_02:[20],spine_03:[14],neck_01:[8],head:[2]},drag:{pelvis:[16],thigh_l:[-38,0,5],calf_l:[42],thigh_r:[10,0,-5],calf_r:[28],foot_r:[-32],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[14],head:[6]},reel:{pelvis:[-10,-10],thigh_l:[-26,0,8],calf_l:[22],thigh_r:[26,0,-8],calf_r:[22],foot_r:[-36],spine_01:[-10],spine_02:[-10],spine_03:[-8],neck_01:[-18],head:[-14]}});var an=i=>["upperarm_"+i,"lowerarm_"+i,"hand_"+i],Pp=i=>["thigh_"+i,"calf_"+i,"foot_"+i],co=null,Gv=async()=>{if(co)return co;try{let i=await Ui("crowd.webp").p;i.minFilter=tn,i.generateMipmaps=!1,co={t:i,n:8,f:12,ar:168/202}}catch{co=null}return co},Uc=class{constructor(t,e){this.cv=t,this.o=e,this.q=e.q||"high",this.now=0,this.ts=1,this.slow=0,this.queue=[],this.run=!1,this.dead=!1,this.shake=0,this.zoom=0,this.parts=[],this.focus=re(),this.fx=[]}async init(){let t=this.o;if(await Promise.all([Gn(),_i()]),this.dead)return;let e=this.r=new Wr({canvas:this.cv,antialias:this.q!=="low",powerPreference:"high-performance"});e.shadowMap.enabled=this.q!=="low",e.shadowMap.type=qi,e.toneMapping=Os,e.toneMappingExposure=1.08;let n=async(h,u,f)=>{let d=await Ji(h,{q:this.q,vis:u}),p=new xi(d);return p.scale=Math.max(.2,(h.cm||170)/100),p.h=h,p.side=f,p.yaw=f<0?Math.PI/2:-Math.PI/2,p.slowK=ku(Math.pow((h.cm||170)/175,-.22),.72,1.3),p.wk=h.weapon&&h.weapon.kind!=="tank"?h.weapon.kind:null,p.int=h.st&&h.st.int||50,p.brk={arm:[0,0],leg:[0,0]},p.dir=-f,d.root.traverse(_=>{_.isMesh&&(_.receiveShadow=!0)}),p},[s,r]=await Promise.all([n(t.me,t.visA,-1),n(t.foe,t.visB,1)]);if(this.dead)return;this.A=s,this.B=r,s.foe=r,r.foe=s;let a=Math.max(s.scale,r.scale),o=Math.min(s.scale,r.scale);this.big=a,this.RR=Math.max(1.6,a)*1.12;let l=this.s=new Un,c=await Gv();return l.environment=Lc(e,{sky:"#8fa3b8",hor:"#e0b690"}),l.environmentIntensity=.34,this.arena=Rp(l,this.RR,this.q,t.weather||"clear",c),l.add(s.f.root,r.f.root),this.cam=new We(30,1,.05*a,this.RR*140),this.camP=re(0,1,5),this.camT=re(0,.8,0),this.gap0=(s.scale+r.scale)*.27+.05*a,this.home=[-this.gap0/2,this.gap0/2],s.home=this.home[0],r.home=this.home[1],[s,r].forEach(h=>{h.look=re(),h.lookW=0,h.x0=h.side*this.RR*2.15,h.base.set(h.x0,0,0),h.vx=0,h.tx=null}),this.makeFx(),this.resize(),this.warm(),this.ok=!0,this}warm(){this.step(0);try{this.r.compile(this.s,this.cam)}catch{}this.render()}resize(){let t=this.cv.clientWidth||360,e=this.cv.clientHeight||420,n=Math.min(this.q==="high"?2:this.q==="mid"?1.5:1,window.devicePixelRatio||1);this.W===t&&this.Hh===e||(this.W=t,this.Hh=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}after(t,e){let n={t:this.now+t,fn:e};return this.queue.push(n),n}tween(t,e,n){this.fx.push({t:0,d:Math.max(.001,t),fn:e,done:n})}start(){this.run=!0;let t=performance.now(),e=n=>{if(!this.run||this.dead)return;if(this.raf=requestAnimationFrame(e),!this.cv.isConnected){this.dispose();return}let s=Math.min(.05,(n-t)/1e3);t=n,this.resize(),this.step(s),this.render()};this.raf=requestAnimationFrame(e)}step(t){if(!this.ok&&t)return;this.slow>0&&(this.slow-=t,this.slow<=0&&(this.ts=1));let e=t*this.ts*(this.rate||1);this.now+=e,this.real=(this.real||0)+t;for(let r=0;r<this.queue.length;r++)if(this.queue[r].t<=this.now){let a=this.queue.splice(r,1)[0];r--,a.fn()}for(let r=0;r<this.fx.length;r++){let a=this.fx[r];a.t+=e;let o=Math.min(1,a.t/a.d);a.fn(o),o>=1&&(this.fx.splice(r,1),r--,a.done&&a.done())}let{A:n,B:s}=this;[n,s].forEach(r=>{var o;let a=r.foe;if(r.tx!=null){let l=r.tx-r.base.x,c=(r.spd||2.4)*r.scale*.6*e;Math.abs(l)<=c?(r.base.x=r.tx,r.tx=null):r.base.x+=Math.sign(l)*c}r.lie||(a.wposH=null),r.look.copy(a.base).setY(a.scale*.85),r.lookT=(o=r.lookT)!=null?o:1,r.lookW+=(r.lookT-r.lookW)*Math.min(1,e*6)}),[n,s].forEach(r=>{r.onStep&&r.onStep(e),r.update(e)}),[n,s].forEach(r=>{r.post&&r.post(e)}),this.arena.update(this.real,t),this.particles(e),this.camera(t)}render(){this.r&&!this.dead&&this.r.render(this.s,this.cam)}camera(t){var u;let{A:e,B:n}=this,s=this.big,r=e.base.x+(e.off,0),a=n.base.x,o,l,c=s*1.12;if(this.mode==="run"){let f=je(this.now/this.introD),d=re(dn.lerp(-this.RR*3.6,0,f),dn.lerp(this.RR*1.5,s*.72,f),dn.lerp(this.dist(s*1.4,this.RR*4.6)*.92,this.dist(s*1.14,this.gap0+s*.62),f));this.camP.copy(d),this.camT.set(0,dn.lerp(s*.42,s*.53,f),0)}else{let f=C=>C.gone?C.home:C.base.x+(C.lie&&!this.mt?C.side*C.scale*.55:0),d=f(e),p=f(n),_=this.fcx!=null?this.fcx:(d+p)/2,m=Math.max(this.gap0+s*.62,Math.min(this.RR*3.2,Math.abs(p-d)+s*.6)),g=1-.2*this.zoom,y=this.dist(s*1.14,m)*g,v=(this.orbit||0)+Math.sin(this.real*.23)*.1,x=re(_+Math.sin(v)*y,s*(.66+(this.camH||0)),Math.cos(v)*y),E=re(_,s*(((u=this.lowT)!=null?u:.53)-(this.lift||0)*y/s),0),w=1-Math.exp(-t*(this.camK||3.2));this.camP.lerp(x,w),this.camT.lerp(E,w),this.zoom=Math.max(0,this.zoom-t*.9)}this.shake=Math.max(0,this.shake-t*2.6);let h=this.shake*this.shake*s*.05;this.cam.position.set(this.camP.x+Qe(-h,h),this.camP.y+Qe(-h,h),this.camP.z),this.cam.lookAt(this.camT.x+Qe(-h,h)*.5,this.camT.y+Qe(-h,h)*.5,this.camT.z)}dist(t,e){let n=Math.tan(this.cam.fov*Math.PI/360);return Math.max(t/2/n,e/2/(n*this.cam.aspect))*1.06}project(t,e=1.05){let n=t.lie?t.wpos("spine_03").add(re(0,t.scale*.25,0)):re(t.wpos("head").x,Math.max(t.scale*.3,t.wpos("head").y+t.scale*.12),0);return n.project(this.cam),{x:(n.x+1)/2*this.W,y:(1-n.y)/2*this.Hh}}makeFx(){let t=this.q==="low"?160:420,e=new be;this.pn=t,this.pp=new Float32Array(t*3).fill(-99),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),e.setAttribute("position",new Me(this.pp,3)),e.setAttribute("col",new Me(this.pc,4)),e.setAttribute("sz",new Me(this.ps,1));let n=new Ke({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*k/-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,c.a<.5?0.:.55,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}"});this.pm=n;let s=new Ls(e,n);s.frustumCulled=!1,s.renderOrder=6,this.s.add(s),this.pts=s,this.pl=Array.from({length:t},()=>({l:0,v:re()})),this.pi=0,this.decals=[];let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff";for(let o=0;o<26;o++){let l=Qe(0,6.28),c=Math.pow(Math.random(),1.5)*46;a.beginPath(),a.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,Qe(2,18)*(1-c/64),0,7),a.fill()}this.dt=new oi(r),this.dm=new ie({color:"#3a0503",alphaMap:this.dt,transparent:!0,roughness:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}emit(t,e){var n,s;for(let r=0;r<e.n;r++){let a=this.pi=(this.pi+1)%this.pn,o=this.pl[a];o.m=o.l=Qe(.6,1.2)*(e.life||.7),o.v.set(Qe(-1,1),Qe(-1,1),Qe(-1,1)).multiplyScalar(e.spread||1).add(e.v||re()).multiplyScalar(this.big*.55),o.g=(n=e.g)!=null?n:9,o.kind=e.kind,o.a=(s=e.a)!=null?s:1,o.grow=e.grow||0,this.pp.set([t.x,t.y,t.z],a*3);let l=e.c,c=Qe(.75,1.2);this.pc.set([l[0]*c,l[1]*c,l[2]*c,o.a],a*4),this.ps[a]=(e.s||.03)*Qe(.5,1.5)*this.big}}blood(t,e,n=16){this.emit(t,{n:n*2,c:[.3,.012,.008],s:.011,v:re(e*1.6,.9,.3),spread:1.1,kind:"b",life:.9}),this.emit(t,{n:Math.ceil(n/3),c:[.3,.02,.01],s:.13,v:re(e*.7,.2,0),spread:.35,a:.3,g:1,life:.3})}dust(t,e=10,n=1){this.emit(re(t,.03*this.big,0),{n:e,c:this.o.weather==="snow"?[.8,.83,.87]:[.42,.34,.25],s:.3*n,v:re(0,.5,0),spread:.9,a:.2,g:-.1,life:1.1,grow:1.2})}decal(t,e,n){if(this.decals.length>26)return;let s=new fe(new qe(1,1),this.dm);return s.rotation.set(-Math.PI/2,0,Qe(0,6.28)),s.position.set(t,.003*this.big+this.decals.length*2e-4,e),s.scale.setScalar(n),s.receiveShadow=!0,this.s.add(s),this.decals.push(s),s}particles(t){this.pm.uniforms.k.value=this.Hh*Math.min(2,window.devicePixelRatio||1)/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n=0;n<this.pn;n++){let s=this.pl[n];if(s.l<=0)continue;s.l-=t,s.v.y-=s.g*t*this.big*.55;let r=n*3;this.pp[r]+=s.v.x*t,this.pp[r+1]+=s.v.y*t,this.pp[r+2]+=s.v.z*t,s.grow&&(this.ps[n]*=1+t*s.grow,s.v.multiplyScalar(1-t*1.5)),s.kind==="b"&&this.pp[r+1]<.004&&(Math.random()<.35&&this.decal(this.pp[r],this.pp[r+2],this.big*Qe(.03,.09)),s.l=0),this.pc[n*4+3]=s.a*Math.min(1,s.l/s.m*2),s.l<=0&&(this.pp[r+1]=-99)}let e=this.pts.geometry.attributes;e.position.needsUpdate=e.col.needsUpdate=e.sz.needsUpdate=!0}stop(t=.07,e=.04){this.ts=e,this.slow=t}snd(t,e=1,n,s={}){if(this.dead)return;let r=n?(n.base.x-(this.cam?this.cam.position.x:0))/(this.big||1):0;Ni.play(t,e,Object.assign({pan:r*.9},s))}cry(t,e,n=1){let s=this.now;if(t.vo&&s-t.vo<.55&&e!=="groan")return;t.vo=s;let r=t.h||{},a=r.g&&r.g.sex==="f";this.snd(e,n,t,{rate:Math.max(.72,Math.min(1.7,(a?1.3:1)*Math.pow(178/(r.cm||178),.45)))})}crowd(t,e=.8){let n=this.now;this.cw&&n-this.cw<1.4&&t==="ooh"||(this.cw=n,Ni.play(t,e),Ni.swell(t==="cheer"?.6:.35,t==="cheer"?3:1.4))}guard(t,e=.25){if(!(t.ko||t.beg||t.gone)&&(t.ik.length=0,t.slump=t.tired?.5:0,t.lowSet=null,t.y=0,t.lie=0,t.onStep=t.post=null,t.f.root.rotation.z=0,t.lookT=1,t.play(t.hurt?"hurt":"guard",{fade:e,speed:t.hurt?.8:.6}),t.breath=2.2,t.breathA=t.tired?3:1.2,t.wk&&!t.hurt&&!t.brk.arm[t.f.stump.arm[0]?1:0])){let n=t.f.stump.arm[0]?"l":"r",s={chain:an(n),target:re(),w:0,g:1};t.ik=[s],t.onStep=r=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.1)*.008;s.target.set(a.x+t.dir*t.scale*(.15+o),a.y-t.scale*(.055-o),(n==="r"?1:-1)*t.dir*t.scale*.095),s.w=Math.min(.92,s.w+r*4)}}}toHome(t,e=2.6){t.tx=t.home,t.spd=e}intro(t){this.mode="run",this.introD=t;let{A:e,B:n}=this;[e,n].forEach(s=>{let r=s.int<=10;s.play("run",{fade:0,root:0,speed:r?1.25:s.slowK*1.05}),s.t=Math.random(),r&&(s.slump=1.5),s.lookT=.6;let a=s.side*this.gap0*1.05;this.tween(t,o=>{s.base.x=dn.lerp(s.x0,a,o);let l=Math.floor(this.now/.34);s.st0!==l&&(s.st0=l,this.snd(this.o.weather==="snow"?"snow":"step",.9,s),this.dust(s.base.x,2,.6))})}),this.after(t,()=>{this.mode==="run"&&this.settle()})}settle(){this.mode=null,[this.A,this.B].forEach(t=>{t.name==="run"&&!t.busy&&this.guard(t,.2)})}sp(t,e){let n={head:"head",chest:"spine_03",gut:"spine_01",knee:"calf_l",groin:"pelvis"}[e]||"spine_03",s=t.wpos(n);return e==="head"&&(s.y+=t.scale*.045),e==="chest"&&(s.y+=t.scale*.03),s}strike(t,e,n,s={}){let r=t.foe,a=Oe.clips[e],o=(s.speed||1)*t.slowK,l=s.t0||0,c=(a.c-l)/o,h=s.end||a.e,u=/^hand/.test(h)?an(h.slice(-1)):Pp(h.slice(-1)),f=Eu(t,e),d=r.scale*(n==="head"?.052:.07),p=t.wk&&s.weapon?t.scale*.2:t.scale*.018,_=this.sp(r,n),m=_.x-t.dir*(f.z+d+p);t.busy=!0,t.play(e,{fade:Math.min(.14,c*.5),t:l,speed:o});let g=t.base.x,y=s.miss?m-t.dir*t.scale*.06:m;t.tx=null,this.tween(c,w=>{t.base.x=dn.lerp(g,y,je(w))});let v={chain:u,target:_.clone(),w:0};s.weapon&&t.wk||t.ik.push(v);let x=.13/o;t.onStep=()=>{let w=t.t-a.c;if(s.miss)v.target.set(_.x+t.dir*t.scale*.1,_.y,0);else{let S=this.sp(r,n);v.target.set(S.x-t.dir*(d+t.scale*.012),S.y,S.z*.6)}let C=Math.abs(_.y-f.y)/t.scale,M=ku(.35+C*2,.45,1)*(s.miss?.5:1);v.w=w<0?je(1+w/(x*o*1.4))*M:je(1-w/.2)*M},this.after(Math.max(0,c-.13),()=>{this.snd(s.weapon&&t.wk?"swing":"whoosh",s.miss?.9:.55,t),(s.crit||Math.random()<.3)&&this.cry(t,"effort",s.crit?1:.7)}),this.after(c,()=>{s.onHit&&s.onHit(this.sp(r,n)),s.miss||this.stop(s.crit?.13:.06)});let E=Math.max(.15,(a.dur-a.c)/o-.12);return this.after(c+E,()=>{t.busy=!1,!t.ko&&!t.beg&&!t.gone&&(this.guard(t,.28),this.toHome(t))}),c}react(t,e,n,s,r={}){if(t.ko)return;let a=e==="head"?"head":e==="knee"?"leg":e==="gut"||e==="groin"?"gut":"chest";t.hit(a,n*(a==="head"?1.05:1),Qe(-1,1));let o=t.scale*.1*n*ku(t.foe.scale/t.scale,.3,2.2);t.busy||n>1.15&&(t.busy=!0,t.ik.length=0,t.onStep=null,t.play(a==="gut"?"fold":"reel",{fade:.1}),this.after(.42,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.4)}));let l=t.base.x;t.tx=null,this.tween(.26,c=>{t.base.x=l+s*o*(1-Math.pow(1-c,2))},()=>{!t.ko&&!t.beg&&!t.gone&&!t.lie&&this.toHome(t,1.6)})}gore(t,e,n,s){var o;let r=t.f.u,a=Math.max(0,(o=t.hpf)!=null?o:1);t.wound=Math.min(1,(t.wound||0)+n/Math.max(60,t.h.maxhp||150)*.9+(s?.08:0)),e==="head"&&(r.uBloodF.value=Math.min(.72,r.uBloodF.value+.09+(s?.2:0))),r.uBlood.value=Math.min(.5,t.wound*.6),r.uDirt.value=Math.min(.7,r.uDirt.value+.015),r.uWet.value=Math.min(1,r.uWet.value+.05)}event(t,e){let{A:n,B:s}=this,r=t.by==="A"?n:t.by==="B"?s:null,a=t.target==="A"?n:t.target==="B"?s:null,o=()=>e&&e();if(this.mode==="run"&&t.kind!=="info"&&t.kind!=="weather"&&t.kind!=="charge"&&this.settle(),a&&t.dmg!=null){let c=a===n?this.o.me.maxhp:this.o.foe.maxhp;a.hpf=(a===n?t.hpA:t.hpB)/c}if(r&&a&&r!==a&&(["hit","crit","counter","miss"].includes(t.kind)||t.kind==="kill"&&t.move))return this.attack(t,r,a,o);switch(t.kind){case"info":case"weather":return o(),t.kind==="info"?.75:1.15;case"charge":return this.charge(t,r,a,o);case"gp":return this.pound(t,r,a,o);case"escape":return this.escape(t,r,a,o);case"hair":return this.hair(t,r,a,o);case"tangle":return this.tangle(t,r,a,o);case"sand":case"stone":return this.throwIt(t,r,a,o);case"self":return a.busy=!0,a.ik.length=0,a.onStep=null,a.lookT=0,a.tx=null,a.play("slip",{fade:.12,t:.28,speed:1.15,root:.5,end:1.25}),this.after(.62,()=>{o(),this.snd("fall",.9,a),this.cry(a,"hurt",.8),this.crowd("ooh",.5),this.shake=.6,this.dust(a.base.x,12),a.f.u.uDirt.value=Math.min(1,a.f.u.uDirt.value+.3),a.lie=1}),this.after(1.25,()=>this.rise(a)),2.5;case"stun":return o(),t.groin?this.groin(a,1.3):(a.play("hurt",{fade:.25}),a.hit("head",.5,Qe(-1,1)),a.slump=.8,this.after(1,()=>this.guard(a,.3))),1.25;case"tired":return o(),this.cry(a,"groan",.5),a.tired=1,a.play("hurt",{fade:.3}),a.breath=9,a.breathA=5,this.after(1.25,()=>{a.tired=0,this.guard(a,.35)}),1.45;case"blind":return o(),this.eyes(a,1.1),1.25;case"env":return o(),a.hit("gut",.35),t.word==="덜덜"&&(a.tremble=1),this.after(.8,()=>a.tremble=0),t.word==="뚝"&&this.blood(a.wpos("spine_03"),a.side,6),.85;case"bolt":return o(),Ni.play("thunder"),this.flash=1,a.tremble=3,a.busy=!0,a.play("reel",{fade:.06}),this.shake=1,this.emit(a.wpos("head"),{n:40,c:[1.6,1.7,2.2],s:.035,spread:2.4,life:.4}),a.f.u.uDirt.value=1,this.after(1.1,()=>{a.tremble=0,a.busy=!1,this.guard(a,.4)}),1.7;case"guts":return o(),this.cry(a,"effort",1),a.play("hurt",{fade:.15}),a.hit("gut",1.1),this.zoom=1,this.after(.85,()=>{a.hit("chest",-.6),this.guard(a,.3)}),1.5;case"peace":return o(),this.crowd("ooh",.7),[n,s].forEach(c=>{c.gone=!1,c.ik.length=0,c.busy=!0,c.play("idle",{fade:.5})}),t.broken?this.after(.8,()=>[n,s].forEach(c=>{c.yaw=c.side<0?-Math.PI/2:Math.PI/2,c.lookT=0,c.play("limp",{fade:.4,root:0}),c.tx=c.side*this.RR*2,c.spd=.8})):this.after(.6,()=>[n,s].forEach(c=>{c.ik.push({chain:an("r"),target:re(),w:0});let h=c.ik[0];c.onStep=()=>{let u=c.foe.wpos("upperarm_l");h.target.copy(u),h.w=Math.min(.9,h.w+.03)},c.tx=c.side*(n.scale+s.scale)*.13,c.spd=1})),2.6;case"flee":return this.flee(r,o);case"kill":{if(this.mt){let c=a;return o(),c.ko=1,c.ik.length=0,c.tremble=0,c.play("fallback",{fade:.3,t:1.9}),this.after(.5,()=>this.dismount(!0)),this.pool(c),this.arena.cheer(1.2),1.8}return!r&&/벼락/.test(t.text||"")&&(this.flash=1,this.emit(a.wpos("head"),{n:50,c:[1.6,1.7,2.2],s:.035,spread:2.6,life:.4})),o(),this.die(a,a.side,.6),2.2}default:return o(),1}}attack(t,e,n,s){let r=t.kind==="kill",a=t.kind==="crit",o=t.kind==="miss",l=t.kind==="counter",c=t.weapon&&e.wk,h=c?"w":t.move||"punch",u=t.part||"",f={head:"head",kick:"chest",slam:"chest",bite:"chest",w:"chest",punch:Math.random()<.72?"head":"gut"}[h]||"chest";/턱|코|얼굴|이마/.test(u)?f="head":/명치/.test(u)?f="gut":/무릎|다리/.test(u)?f="knee":/낭심/.test(u)?f="groin":/팔|갈비/.test(u)&&(f="chest"),h==="w"&&Math.random()<.5&&(f="head"),n.scale<e.scale*.55&&(f==="gut"||f==="chest")&&(f="head"),n.scale>e.scale*1.9&&f==="head"&&(f="gut"),n.scale>e.scale*2.6&&(f="knee");let d=(a||r?1.45:.85)*(h==="slam"||h==="w"?1.2:1),p=a||r,_=E=>{if(s(),o)return;let w=e.wk==="club"||e.wk==="maul";if(h==="w"?w?this.snd("heavy",1.05,n):this.snd("blade",p?1:.8,n):p||h==="slam"||h==="head"?this.snd("heavy",p?1:.8,n):this.snd("punch",.85,n),(t.brk||/뼈|무릎/.test(u))&&this.snd("bone",.9,n),(p||h==="bite")&&this.snd("splat",.7,n),(p||r||Math.random()<.42)&&this.cry(n,r?"groan":"hurt",p?1:.75),(p||t.brk)&&this.crowd("ooh",t.brk?.9:.65),this.blood(E,e.dir,(p?26:9)*(h==="w"?1.5:1)),this.gore(n,f,t.dmg||10,a),this.shake=Math.max(this.shake,p?1:.45),p&&(this.zoom=1),t.brk&&this.breakLimb(n,t.brk),r){this.beggar(t)?this.beg(n):(this.stop(.5,.22),this.die(n,e.dir,d));return}if(t.groin){this.react(n,"gut",1,e.dir),this.after(.18,()=>this.groin(n,1.9));return}this.react(n,f,d,e.dir),this.arena.cheer(p?1:.25)};if(o&&this.after(.12,()=>this.dodge(n)),h==="head")return this.butt(e,n,_,o,p);if(h==="slam")return this.ram(e,n,_,o,p);if(h==="bite")return this.bite(e,n,_,o);let m,g={miss:o,crit:p,onHit:_,weapon:!!c},y=e.f.stump.arm,v=e.f.stump.leg;if(h==="w")m=Ks(["chop","slash","slash2"]),g.end="hand_"+(y[0]?"l":"r"),g.speed=1.1,g.t0=m==="chop"?0:m==="slash"?.12:.05;else if(h==="kick")m=v[1]?"kickr":v[0]?"kickl":Ks(["kickl","kickr"]),g.t0=.12,g.speed=1.12;else if(m=Ks(l?["cross2","hookl"]:p?["hook","cross","cross2"]:["jab","jab","cross","cross2","hookl","combo"]),y[0]&&/cross|hook$|combo/.test(m)&&(m="jab"),y[1]&&/jab|hookl/.test(m)&&(m="cross2"),m==="hook"&&(g.t0=.22),m==="combo"&&!o){let E=Oe.clips.combo;this.after(E.c2/e.slowK,()=>{if(!e.busy||n.ko||n.beg)return;let w=this.sp(n,"head");this.blood(w,e.dir,6),n.hit("head",.7,Qe(-1,1)),this.shake=.4,this.stop(.05)})}return this.strike(e,m,f,g)+(p?1.15:l?.75:.62)+(r?1.2:0)+(t.groin?1.2:0)}dodge(t){if(t.busy||t.ko||t.beg)return;this.snd("step",.7,t),t.busy=!0;let e=t.base.x;Math.random()<.45&&!t.f.stump.leg.some(n=>n)?t.play("duck",{fade:.12,t:.12,speed:1.7,end:1.1}):t.play("reel",{fade:.12}),this.tween(.3,n=>{t.base.x=e+t.side*t.scale*.13*je(n)}),this.after(.6,()=>{t.busy=!1,t.ko||(this.guard(t,.3),this.toHome(t))})}hold(t,e,n,s){t.ik=[{chain:an("l"),target:re(),w:0,b:n},{chain:an("r"),target:re(),w:0,b:s}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=r=>{t.ik.forEach(a=>{let o=e.wpos(a.b[0]);a.target.set(o.x-t.dir*e.scale*(a.b[2]||0),o.y+e.scale*(a.b[1]||0),o.z),a.w=Math.min(a.mx||1,a.w+r*7)})}}near(t,e,n,s){let r=t.base.x,a=e.base.x-t.dir*n;t.tx=null,this.tween(s,o=>t.base.x=dn.lerp(r,a,je(o)))}butt(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;return this.near(t,e,a*.29,.34),t.play("butt0",{fade:.3}),s||this.hold(t,e,["upperarm_r",.02],["upperarm_l",.02]),this.after(.42,()=>{t.play("butt1",{fade:.13}),this.near(t,e,a*(s?.26:.2),.12),this.after(.1,()=>{let o=this.sp(e,"head");n(o),s||this.stop(r?.13:.07),t.hit("head",.35)}),this.after(.42,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),r?1.75:1.35}ram(t,e,n,s,r){t.busy=!0;let a=(t.scale+e.scale)/2;t.play("ram0",{fade:.2}),t.ik=[{chain:an("l"),target:re(),w:.8},{chain:an("r"),target:re(),w:.8}],t.onStep=()=>{let l=t.wpos("spine_03");t.ik[0].target.set(l.x+t.dir*t.scale*.13,l.y-t.scale*.05,-t.side*t.scale*-.03),t.ik[1].target.set(l.x+t.dir*t.scale*.12,l.y-t.scale*.09,t.side*t.scale*-.03)};let o=t.base.x;return this.tween(.22,l=>t.base.x=o+t.side*t.scale*.12*je(l),()=>{this.cry(t,"effort"),t.play("ram1",{fade:.13}),this.near(t,e,a*(s?.02:.2),.17),this.dust(t.base.x,5),this.after(.15,()=>{let l=this.sp(e,"chest");n(l),s||(this.stop(r?.13:.08),this.dust(e.base.x,6))}),this.after(.5,()=>{t.busy=!1,this.guard(t,.35),this.toHome(t)})}),r?1.8:1.4}bite(t,e,n,s){t.busy=!0;let r=(t.scale+e.scale)/2;return this.near(t,e,r*.24,.32),t.play("grab",{fade:.25}),s||this.hold(t,e,["upperarm_r",0],["upperarm_l",0]),this.after(.42,()=>{t.play("butt1",{fade:.2}),this.after(.14,()=>{if(n(this.sp(e,"chest").setY(this.sp(e,"head").y-e.scale*.09)),!s)for(let a=1;a<4;a++)this.after(a*.13,()=>{t.hit("head",.5,a%2?1:-1),e.hit("chest",.35,a%2?1:-1)})}),this.after(.75,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}),1.6}groin(t,e){this.cry(t,"groan",1),this.crowd("ooh",.9),t.busy=!0,t.tx=null,t.play("groin",{fade:.16}),t.ik=[{chain:an("l"),target:re(),w:0},{chain:an("r"),target:re(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.lookT=0,t.tremble=.3,t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("pelvis");s.target.set(a.x+t.dir*t.scale*.1,a.y-t.scale*.02,(r?-1:1)*t.scale*.02*-t.side),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,t.tremble=0,!t.ko&&!t.beg&&this.guard(t,.4)})}eyes(t,e){t.busy=!0,t.play("hurt",{fade:.15}),t.lookT=0,t.ik=[{chain:an("l"),target:re(),w:0},{chain:an("r"),target:re(),w:0}],t.wk&&t.ik.splice(t.f.stump.arm[0]?0:1,1),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("head");s.target.set(a.x+t.dir*t.scale*(.085+.008*Math.sin(this.now*22+r)),a.y+t.scale*(.03+.008*Math.sin(this.now*19)),(r?-1:1)*-t.side*t.scale*.03),s.w=Math.min(1,s.w+n*6)}),this.after(e,()=>{t.busy=!1,!t.ko&&!t.beg&&this.guard(t,.3)})}rise(t){t.ko||(t.lie=1,t.play("getup",{fade:.35,t:.55,speed:2.6,root:.3,end:3.45}),this.after(1.05,()=>{t.busy=!1,t.lie=0,this.guard(t,.3),this.toHome(t)}))}charge(t,e,n,s){let r=Math.max(.05,(this.introD||0)-this.now);e.busy=!0;let a=()=>{this.mode==="run"&&(this.mode=null),n.name==="run"&&this.guard(n,.18);let c=(e.scale+n.scale)/2;if(t.move==="fly"&&!e.f.stump.leg.some(h=>h)){let h=Oe.clips.fly,u=1*e.slowK,f=0,d=(h.c-f)/u,p=Eu(e,"fly");p.z-=Oe.clips.fly.r[Math.round(h.c*30)*4+2]/4e3*e.f.leg*e.scale/e.f.H;let _=this.sp(n,n.scale>e.scale*1.5?"gut":"chest");e.play("fly",{fade:.12,t:f,speed:u,root:0}),e.lookT=.3;let m=e.base.x,g=_.x-e.dir*(p.z+n.scale*.06)+(t.hit?0:e.dir*e.scale*.25),y={chain:Pp("r"),target:_.clone(),w:0};return t.hit&&(e.ik=[y]),e.onStep=()=>{let v=e.t-h.c;y.target.copy(this.sp(n,"chest")),y.w=v<0?je(1+v/.2)*.85:je(1-v/.15)*.85},this.tween(d,v=>e.base.x=dn.lerp(m,g,v)),t.hit||this.after(d-.2,()=>this.dodge(n)),this.after(d,()=>{s(),this.snd(t.hit?"heavy":"whoosh",1,n),t.hit?(this.cry(n,"hurt"),this.crowd("ooh",.8),this.blood(_,e.dir,14),this.gore(n,"chest",t.dmg||12,1),this.shake=1,this.zoom=.8,this.stop(.16),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext)):this.crash(e,t)}),this.after(d+(h.dur-h.c)/u-.1,()=>{t.hit&&(e.busy=!1,this.guard(e,.3),this.toHome(e))}),d+(t.hit?1.95:2.4)}return t.move==="takedown"?(e.play("dive",{fade:.2}),this.near(e,n,c*.22,.28),e.ik=[{chain:an("l"),target:re(),w:0},{chain:an("r"),target:re(),w:0}],e.onStep=h=>e.ik.forEach((u,f)=>{let d=n.wpos("pelvis");u.target.set(d.x-e.dir*n.scale*.02,d.y+n.scale*.02,(f?1:-1)*e.dir*n.scale*.09),u.w=Math.min(1,u.w+h*6)}),this.after(.3,()=>{if(t.hit)this.shake=.9,this.snd("heavy",.85,n),this.cry(e,"effort"),this.mount(e,n),this.after(.42,s);else{s(),n.hit("gut",.6),e.hit("chest",.8);let h=e.base.x;this.tween(.35,u=>e.base.x=h+e.side*e.scale*.3*je(u)),this.after(.4,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}}),t.hit?1.35:1.4):(e.play("ram1",{fade:.18}),this.near(e,n,c*(t.hit?.2:-.35),.26),t.hit||this.after(.05,()=>this.dodge(n)),this.after(.24,()=>{s(),this.snd(t.hit?"heavy":"whoosh",1,n),t.hit?(this.cry(n,"hurt"),this.crowd("ooh",.8),this.shake=1,this.zoom=.8,this.stop(.16),this.dust(n.base.x,14),this.gore(n,"chest",t.dmg||12,1),this.blood(this.sp(n,"head"),e.dir,8),this.arena.cheer(1),this.down(n,e.dir,!this.lethalNext),this.after(.45,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})):this.crash(e,t)}),t.hit?2.2:2.6)},o=0,l=Math.max(0,r-.32);return this.after(l,()=>{o=a()}),l+(t.move==="takedown"?1.4:t.hit?2.35:2.75)}crash(t,e){t.ik.length=0,t.onStep=null,t.lookT=0,t.play("slip",{fade:.12,t:.62,speed:1.1,root:.25,end:1.3}),t.lie=1,this.shake=.7,this.dust(t.base.x,14),t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.4);let n=t.base.x;this.after(.95,()=>{this.rise(t)})}down(t,e,n=!0){t.busy=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.tx=null;let s=t.base.x;t.play("fallback",{fade:.1,t:.12,speed:1.5,root:0,end:1.2}),this.tween(.55,r=>{t.base.x=s+e*t.scale*.42*(1-Math.pow(1-r,2)),t.y=Math.sin(r*Math.PI)*t.f.leg*.22},()=>{this.snd("fall",.9,t),this.dust(t.base.x+e*t.scale*.3,14),this.shake=Math.max(this.shake,.6),t.lie=1,t.f.u.uDirt.value=Math.min(1,t.f.u.uDirt.value+.3)}),this.after(.85,()=>{!t.ko&&n&&this.rise(t)})}die(t,e,n=1){if(!t.ko){if(t.ko=1,t.busy=!0,t.ik.length=0,t.onStep=null,t.tremble=0,t.lookT=0,t.lookW*=.3,t.tx=null,t.slump=0,t.lie)t.play("fallback",{fade:.4,t:1.95});else if(t.kn){t.play("fallback",{fade:.28,t:.52,speed:.9,root:0});let s=t.base.x;this.tween(.5,r=>{t.base.x=s+e*t.scale*.16*r},()=>{t.lie=1,this.shake=.6,this.dust(t.base.x+e*t.scale*.25,10)})}else{let s=t.base.x,r=Math.random()<.3;t.play(r?"slip":"fallback",{fade:.12,t:r?.42:.1,speed:r?1:1.2,root:0}),this.tween(.62,a=>{t.base.x=s+e*t.scale*(.2+.22*n)*(1-Math.pow(1-a,2)),t.y=Math.sin(a*Math.PI)*t.f.leg*.13*n},()=>{t.lie=1,this.snd("fall",1.1,t),this.shake=.8,this.dust(t.base.x+e*t.scale*.25,18)}),t.f.wpn&&this.dropWeapon(t,e),r&&this.after(1.25,()=>t.play("fallback",{fade:.8,t:1.95,root:0}))}this.after(.95,()=>this.pool(t)),this.arena.cheer(1.6),this.after(.35,()=>this.crowd("cheer",1)),this.tween(1.6,s=>{this.orbit=t.side*.34*je(s),this.lowT=.53-.14*je(s)})}}pool(t){let e=t.wpos("spine_03"),n=t.wpos("head"),s=this.decal(dn.lerp(e.x,n.x,.6),e.z+t.scale*.03,.01);s&&this.tween(4,r=>s.scale.setScalar(t.scale*.62*Math.sqrt(r)+.01)),t.f.u.uPale.value=.35}dropWeapon(t,e){let n=t.f.wpn;n.updateWorldMatrix(!0,!1),this.after(.45,()=>this.snd("clash",.3,t));let s=re(),r=new Be,a=re();n.matrixWorld.decompose(s,r,a),this.s.add(n),n.position.copy(s),n.quaternion.copy(r),n.scale.copy(a),t.f.wpn=null;let o=re(e*Qe(.4,1),2.1,Qe(.2,.8)).multiplyScalar(t.scale*.7),l=re(0,0,-e).normalize(),c=9.8*t.scale*.5,h=Qe(6,10),u=!1,f=this.now;this.tween(2,()=>{let d=Math.min(.05,this.now-f);if(f=this.now,!u&&(o.y-=c*d,n.position.addScaledVector(o,d),n.quaternion.premultiply(new Be().setFromAxisAngle(l,h*d)),n.position.y<t.scale*.02))if(n.position.y=t.scale*.02,o.y<-1*t.scale*.4)o.y*=-.28,o.x*=.5,o.z*=.5,h*=.4;else{u=!0;let p=re(0,1,0).applyQuaternion(n.quaternion);p.y=0,p.normalize(),n.quaternion.setFromRotationMatrix(new Kt().makeBasis(re().crossVectors(p,re(0,1,0)).normalize(),p,re(0,-1,0).multiplyScalar(-1)))}})}breakLimb(t,e){let n=e.i?"l":"r";t.brk[e.t][e.i]=1;let s=(e.t==="arm"?"lowerarm_":"calf_")+n,r=t.f.bone(s),a=t.post;t.limp=(t.limp||[]).concat([[e.t,n]]),t._lu||(t._lu=t.update,t.update=o=>{if(t._lu.call(t,o),!t.ko){for(let[l,c]of t.limp)if(l==="arm"){let h=t.f.bone("upperarm_"+c),u=t.f.bone("lowerarm_"+c),f=Math.sin(this.now*3)*.08;h.quaternion.slerp(new Be().setFromEuler(new Ue(f,0,(c==="l"?-1:1)*.62)),.85),u.quaternion.slerp(new Be().setFromEuler(new Ue(.5,0,(c==="l"?1:-1)*.5)),.85),h.updateMatrixWorld(!0)}}}),e.t==="leg"&&(t.hurt=1)}mount(t,e){this.mt={a:t,t:e};let n=e.scale;e.busy=t.busy=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.lie=1;let s=e.base.x;e.play("fallback",{fade:.12,t:.2,speed:1.9,root:0,end:1.25}),this.tween(.4,r=>e.base.x=s+t.dir*n*.2*je(r),()=>{this.dust(e.base.x+t.dir*n*.3,14),this.shake=.8}),this.after(.25,()=>{t.ik.length=0,t.onStep=null,t.play("mount",{fade:.25}),t.lowSet=["foot_l","foot_r","calf_l","calf_r","ball_l","ball_r"];let r=t.base.x;this.tween(.28,a=>{let o=e.wpos("pelvis").x;t.base.x=dn.lerp(r,o+t.dir*t.scale*.02,je(a))}),t.lookT=0}),this.after(.55,()=>{this.mt&&(e.ik=[{chain:an("l"),target:re(),w:0},{chain:an("r"),target:re(),w:0}],e.onStep=r=>e.ik.forEach((a,o)=>{let l=e.wpos("head");a.target.set(l.x-t.dir*n*-.02,l.y+n*(.1+.012*Math.sin(this.now*13+o*2)),(o?-1:1)*n*.05),a.w=Math.min(.95,a.w+r*5)}),t.ik=[{chain:an("l"),target:re(),w:.8},{chain:an("r"),target:re(),w:.8}],t.gs=0,t.onStep=()=>{let r=t.wpos("spine_03"),a=e.wpos("head");t.ik.forEach((o,l)=>{var d,p;let c=this.now-((p=(d=t.gt)==null?void 0:d[l])!=null?p:-9),h=re(r.x+t.dir*t.scale*.1,r.y+t.scale*.13,(l?1:-1)*t.scale*.1*t.dir),u=re(a.x-t.dir*0,a.y+n*.06,a.z),f=c<0?0:c<.16?je(c/.16):c<.42?1-je((c-.16)/.26):0;o.target.lerpVectors(h,u,f)})})}),this.fcx=e.base.x,this.lowT=.36}pound(t,e,n,s){if(!this.mt)return s(),.6;let r=2;e.gt=e.gt||[];for(let a=0;a<r;a++)this.after(a*.3,()=>{e.gs^=1,e.gt[e.gs]=this.now,e.hit("gut",.35,e.gs?1:-1),this.after(.15,()=>{a===0&&s(),this.snd("punch",.9,n),Math.random()<.4&&this.cry(n,"hurt",.7);let o=n.wpos("head").add(re(0,n.scale*.05,0));this.blood(o,e.dir,9),n.hit("head",.7,e.gs?1:-1),this.gore(n,"head",(t.dmg||10)/r,0),this.shake=.55,this.stop(.045),this.arena.cheer(.5)})});return .78}dismount(){let t=this.mt;if(!t)return;this.mt=null,this.fcx=null,this.lowT=void 0;let{a:e,t:n}=t;e.ik.length=0,e.onStep=null,e.lowSet=null,e.busy=!1,this.guard(e,.45);let s=n.wpos("pelvis").x;e.tx=s+e.side*(e.scale+n.scale)*.3,e.spd=2.5,e.home=e.tx}escape(t,e,n,s){if(s(),!this.mt)return 1;let r=e,a=n;return r.ik.length=0,r.onStep=null,this.shake=.5,a.home=a===this.A?this.home[0]:this.home[1],r.home=r===this.A?this.home[0]:this.home[1],this.dismount(),a.home=a===this.A?this.home[0]:this.home[1],this.toHome(a,3),this.rise(r),1.35}hair(t,e,n,s){s(),this.snd("block",.8,n),this.cry(n,"hurt",.8),this.tg={a:e,t:n},e.busy=n.busy=!0;let r=(e.scale+n.scale)/2;this.near(e,n,r*.43,.3),e.play("grab",{fade:.25}),this.hold(e,n,["head",.05,.02],["head",.07,-.01]),n.play("drag",{fade:.3}),n.lookT=0,this.after(.35,()=>{this.hold(n,e,["lowerarm_r",0],["lowerarm_l",0]),n.ik.forEach(o=>o.mx=.75),this.shake=.5});let a=e.base.x;return 1.35}tangle(t,e,n,s){this.tg||this.hair(t,e,n,()=>{});let r=Ks([-1,1]),{A:a,B:o}=this,l=a.base.x,c=o.base.x;this.tween(.4,u=>{let f=Math.sin(u*Math.PI)*r*.07*this.big;a.base.x=l+f,o.base.x=c+f}),this.after(.16,()=>{s(),this.snd("punch",.75,n),this.snd("block",.6,n),e.hit("gut",.5,r),n.hit("head",1,r),this.blood(this.sp(n,"head"),e.dir,5),this.gore(n,"head",t.dmg||5,0),this.shake=.4}),clearTimeout(0);let h=this.tgId=(this.tgId||0)+1;return this.after(1.05,()=>{this.tgId===h&&this.untangle()}),.95}untangle(){this.tg&&(this.tg=null,[this.A,this.B].forEach(t=>{t.busy=!1,!t.ko&&!t.beg&&(this.guard(t,.3),this.toHome(t))}))}throwIt(t,e,n,s){e.busy=!0;let r=t.kind==="sand",a=Oe.clips.throwr;return e.ik.length=0,e.play("duck",{fade:.2,t:.25,speed:1.6,end:.75}),this.after(.42,()=>{r&&this.dust(e.base.x+e.dir*e.scale*.12,5,.7),e.play("throwr",{fade:.16,t:.1,speed:1.25})}),this.after(.42+(a.c-.1)/1.25,()=>{let o=e.wpos("hand_r"),l=this.sp(n,"head");if(t.hit||(l.x+=e.dir*n.scale*.3,l.y+=n.scale*.12,this.dodge(n)),r)this.emit(o,{n:60,c:[.55,.43,.28],s:.02,v:l.clone().sub(o).multiplyScalar(2.6/(this.big*.55)).add(re(0,.6,0)),spread:.38,g:4,life:.5}),this.emit(o,{n:10,c:[.5,.4,.28],s:.16,v:l.clone().sub(o).multiplyScalar(2/(this.big*.55)),spread:.25,g:1,life:.6,a:.3}),this.after(.32,()=>{s(),t.hit&&(n.hit("head",.8),this.eyes(n,1))});else{let c=new fe(new Fs(e.scale*.028),new ie({color:"#77736b",roughness:1}));c.castShadow=!0,this.s.add(c),this.tween(.26,h=>{c.position.lerpVectors(o,l,h),c.position.y+=Math.sin(h*Math.PI)*e.scale*.07,c.rotation.x+=.4},()=>{if(s(),t.hit){this.snd("punch",1,n),this.cry(n,"hurt"),this.blood(l,e.dir,14),this.gore(n,"head",t.dmg||8,1),this.react(n,"head",t.stun?1.4:.9,e.dir),this.shake=.5,this.stop(.06);let h=re(-e.dir*.6*e.scale,.5*e.scale,.3*e.scale),f=this.now;this.tween(1.2,()=>{let d=this.now-f;f=this.now,h.y-=6*e.scale*d,c.position.addScaledVector(h,d),c.position.y<e.scale*.02&&(c.position.y=e.scale*.02,h.set(0,0,0))})}})}}),this.after(1.35,()=>{e.busy=!1,this.guard(e,.3)}),1.95}flee(t,e){this.crowd("ooh",1),this.mt&&this.dismount(),e(),t.gone=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.busy=!0;let n=t.yaw,s=n+Math.PI;this.tween(.3,a=>t.yaw=dn.lerp(n,s,je(a))),t.play("run",{fade:.2,root:0,speed:1.2*t.slowK}),t.tx=t.side*this.RR*6,t.spd=6.4,this.fcx=0;let r=t.foe;return this.after(.5,()=>{r.play("cheer",{fade:.3,t:.1}),r.lookT=1,this.arena.cheer(1.2)}),2.4}beggar(t){let e=this.o.mercy;return e&&t.target===(e===!0?"B":e)}beg(t){if(t.ko)return;this.cry(t,"groan",.9),this.after(.3,()=>this.crowd("gasp",.8)),t.beg=1,t.busy=!0,t.tx=null,t.ik.length=0,t.onStep=null,this.mt&&this.dismount(),t.play("reel",{fade:.1}),this.after(.35,()=>{t.play("kneel",{fade:.45}),t.kn=1,this.after(.4,()=>this.dust(t.base.x,6)),t.tremble=0,t.lookT=1,t.ik=[{chain:an("l"),target:re(),w:0},{chain:an("r"),target:re(),w:0}],t.wk&&t.f.wpn&&this.dropWeapon(t,t.side),t.onStep=n=>t.ik.forEach((s,r)=>{let a=t.wpos("spine_03"),o=Math.sin(this.now*2.6)*.02;s.target.set(a.x+t.dir*t.scale*(.2+o),a.y+t.scale*(.07+o),(r?-1:1)*-t.side*t.scale*.016),s.w=Math.min(1,s.w+n*3)})});let e=t.foe;this.after(1,()=>{e.busy||(e.tx=t.base.x-e.dir*(e.scale+t.scale)*.27,e.spd=1.1),this.camH=.05,this.zoom=0})}mercy(t,e){let n=this.A.beg?this.A:this.B,s=n.foe;if(!n.beg){e&&e();return}if(n.tremble=0,t){n.beg=0,n.ik.length=0,n.onStep=null,s.play("idle",{fade:.4}),n.play("bow",{fade:.4}),this.after(1.1,()=>{this.flee(n,()=>{}),e&&e()});return}s.ik.length=0;let r=s.wk?"chop":"hook";this.strike(s,r,"head",{weapon:!!s.wk,crit:!0,onHit:a=>{n.beg=0,this.blood(a,s.dir,50),this.gore(n,"head",80,1),this.shake=1.2,this.stop(.6,.2),this.die(n,s.dir,.5),e&&e()}})}cut(t=[]){this.queue.length=0,this.fx.length=0,this.mode=null,this.mt=this.tg=null,this.fcx=null,this.lowT=void 0,this.ts=1,this.slow=0,[this.A,this.B].forEach(e=>{e.ko=e.beg=0,e.busy=!1,e.gone=!1,e.ik.length=0,e.onStep=e.post=null,e.tx=null,e.lowSet=null,e.tremble=0,e.tired=0,e.slump=0,e.lie=0,e.kn=0,e.y=0,e.yaw=e.side<0?Math.PI/2:-Math.PI/2,e.home=e===this.A?this.home[0]:this.home[1],e.base.set(e.home,0,0)}),t.forEach(e=>{let n=e.target==="A"?this.A:e.target==="B"?this.B:null;n&&(e.brk&&this.breakLimb(n,e.brk),e.dmg&&e.hpA!=null&&(n.hpf=n===this.A?e.hpA/this.o.me.maxhp:e.hpB/this.o.foe.maxhp,this.gore(n,e.part==="턱"||/얼굴|코|이마/.test(e.part||"")?"head":"chest",e.dmg,e.kind==="crit")))}),[this.A,this.B].forEach(e=>this.guard(e,0)),this.camP.set(0,this.big*.66,this.dist(this.big*1.14,this.gap0+this.big*.75))}win(t){let e=t==="A"?this.A:this.B;if(e.ko||e.gone)return;e.busy=!0,e.ik.length=0,e.onStep=null,e.slump=0,e.lookT=0,this.arena.cheer(2),this.crowd("cheer",1.15),Ni.play(t==="A"?"win":"lose",.95),Ni.stopDrums();let n=e.yaw,s=e.side<0?.5:-.5;this.after(.35,()=>{this.tween(.7,r=>e.yaw=dn.lerp(n,s,je(r))),e.play(Ks(["flex","cheer"]),{fade:.4,t:.2,onEnd:()=>e.play("idle",{fade:.6})}),this.camK=1.6,this.fcx=e.base.x*.55+(e.foe.lie?e.foe.base.x*.45:0)})}dispose(){if(!this.dead){this.dead=!0,this.run=!1,cancelAnimationFrame(this.raf);try{[this.A,this.B].forEach(t=>t&&t.f.dispose()),this.arena&&this.arena.dispose(),this.s&&this.s.environment&&this.s.environment.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss())}catch{}}}};var Dp=(i,t,e)=>JSON.stringify([e==="low"?1:0,i.g,i.outfit||{},i.weapon&&i.weapon.kind,!!t]),Nc=class{constructor(){this.views=new Set,this.cache=new Map,this.busy=!1,this.last=0}init(){if(this.r)return;let t=this.r=new Wr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0});t.outputColorSpace=Ge,t.toneMapping=Os,t.toneMappingExposure=1.16,t.shadowMap.enabled=!0,t.shadowMap.type=qi;let e=this.s=new Un;e.environment=Lc(t,{sky:"#7f93ab",hor:"#e2b48a"}),e.environmentIntensity=.42;let n=this.k=new hn("#ffe9d0",2.7);n.position.set(-1.7,2.5,1.9),n.castShadow=!0,n.shadow.mapSize.setScalar(1024),Object.assign(n.shadow.camera,{left:-.8,right:.8,top:1.35,bottom:-.2,near:.1,far:7}),n.shadow.bias=-8e-4,n.shadow.normalBias=.006,n.shadow.radius=3;let s=new hn("#ff8f4a",1.9);s.position.set(1.8,1.3,-1.7);let r=new hn("#8fb4e8",1.1);r.position.set(-2,1,-2),e.add(n,s,r,new ui("#c6d0de","#5a4230",1.05));let a=new fe(new qe(4,4),new Va({opacity:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,e.add(a),this.floor=a,this.c=new We(22,1,.05,30)}async fighter(t,e,n,s){let r=Dp(t,e,s);if(this.cache.has(r)){let o=this.cache.get(r);return this.cache.delete(r),this.cache.set(r,o),o}let a=(async()=>{await Promise.all([Gn(),_i()]);let o=await Ji(t,{q:s||"high",vis:n}),l=new xi(o);return l.scale=1,l.play("idle",{fade:0}),l.lookW=0,e&&(o.u.uPale.value=.8,o.u.uDirt.value=.5),l})();for(this.cache.set(r,a),a.catch(()=>this.cache.delete(r));this.cache.size>4;){let o=this.cache.keys().next().value,l=this.cache.get(o);this.cache.delete(o),Promise.resolve(l).then(c=>{[...this.views].some(h=>h.a===c)||c.f.dispose()}).catch(()=>{})}return a}mount(t,e){let n=Object.assign({cv:t,yaw:e.mode==="bust"||e.mode==="thumb"?.28:.35,t:0},e);if(t._s=n,this.views.add(n),e.mode==="idle"||e.mode==="birth"){let s=null,r=0,a=0;t.style.touchAction="pan-y",t.addEventListener("pointerdown",l=>{s=l.clientX,r=n.yaw,a=0}),t.addEventListener("pointermove",l=>{if(s==null)return;let c=l.clientX-s;a=Math.max(a,Math.abs(c)),n.yaw=r+c*.012});let o=()=>{s!=null&&a<6&&n.a&&e.mode==="idle"&&(n.a.play("flex",{fade:.25,t:.15,speed:1.1,onEnd:()=>n.a&&n.a.play("idle",{fade:.5})}),n.onShout&&n.onShout()),s=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",()=>{s=null}),t.addEventListener("pointerleave",()=>{s=null})}if(e.mode==="thumb"&&window.IntersectionObserver){n.wait=!0;let s=new IntersectionObserver(r=>{r.some(a=>a.isIntersecting)&&(n.wait=!1,s.disconnect())},{rootMargin:"150px"});s.observe(t)}return!n.wait&&e.mode!=="thumb"&&this.load(n),n}async load(t){if(!t.loading){t.loading=!0;try{t.a=await this.fighter(t.h,t.dead,t.vis,t.mode==="thumb"?"low":"high"),t.cv.classList.add("ready"),t.onReady&&t.onReady()}catch(e){console.warn("전사 그리기 실패",e),t.failed=!0,t.onFail&&t.onFail(e)}}}warm(t){let e=document.createElement("canvas");this.draw({cv:e,stage:t,w:64,hh:96,yaw:0,mode:"roll"},performance.now(),.001)}roll(t,e){let n={cv:t,stage:e,a:e.a,h:e.d.h,yaw:0,mode:"roll",ms:16};t._s=n,t.classList.add("ready"),this.views.add(n);let s=null,r=0;return t.style.touchAction="pan-y",t.addEventListener("pointerdown",a=>{s=a.clientX,r=e.drag}),t.addEventListener("pointermove",a=>{s!=null&&(e.drag=r-(a.clientX-s)*.01)}),["pointerup","pointercancel","pointerleave"].forEach(a=>t.addEventListener(a,()=>{s=null})),n}adopt(t,e){this.cache.set(Dp(t,!1),Promise.resolve(e))}draw(t,e,n){this.init(),t.stage&&(t.stage.tick(n),t.a=t.stage.actor);let s=t.cv,r=Math.min(t.stage?t.lo||1.6:2,window.devicePixelRatio||1),a=Math.max(2,Math.round((t.w||s.clientWidth)*(t.w?1:r))),o=Math.max(2,Math.round((t.hh||s.clientHeight)*(t.w?1:r)));if(a<8||o<8)return!1;let l=t.a,c=t.mode==="bust"||t.mode==="thumb";if((this.W!==a||this.Hh!==o)&&(this.r.setSize(a,o,!1),this.W=a,this.Hh=o),(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),l.yaw=t.yaw,l.base.set(0,0,0),l.scale=t.stage?t.stage.h:1,l.cu!==e?(l.update(n),l.cu=e):(l.f.root.rotation.y=t.yaw,l.f.root.updateMatrixWorld(!0)),t.stage)return t.stage.render(this.r,a,o),s.getContext("2d").drawImage(this.r.domElement,0,0),t.drawn=!0,!0;let h=this.c;if(h.aspect=a/o,c){let f=l.wpos("head"),d=t.mode==="thumb";h.fov=16;let p=(d?1.02:1.55)*Math.max(1,.8/h.aspect);h.position.set(f.x*.6,f.y+.02,p),h.lookAt(f.x*.75,f.y-(d?0:.055),0),this.floor.visible=!1}else{h.fov=20;let f=1.24,d=f/2/Math.tan(h.fov*Math.PI/360)*Math.max(1,.62/f/h.aspect);h.position.set(0,.62,d),h.lookAt(0,.53,0),this.floor.visible=!0}h.updateProjectionMatrix(),this.s.add(l.f.root),this.r.render(this.s,h),this.s.remove(l.f.root);let u=s.getContext("2d");return u.clearRect(0,0,a,o),u.drawImage(this.r.domElement,0,0),t.drawn=!0,!0}tick(t){if(this.paused)return;let e=Math.min(.06,(t-this.last)/1e3),n=!1;for(let a of this.views)a.stage&&(n=!0);let s=Math.min(.16,(t-this.last)/1e3);if(e<(n?.012:.028))return;this.last=t;let r=0;for(let a of this.views){if(!a.cv.isConnected){this.views.delete(a),a.stage&&a.stage.close&&a.stage.close();continue}if(a.failed||a.wait)continue;if(!a.a){a.mode==="thumb"&&!a.loading&&!this.busy&&(this.busy=!0,this.load(a).finally(()=>{this.busy=!1}));continue}if(a.mode==="thumb"){!a.drawn&&r++<1&&this.draw(a,t,.001)&&(a.a=null,this.views.delete(a));continue}if(a.static&&a.drawn)continue;let o=a.cv.getBoundingClientRect();o.bottom<-40||o.top>innerHeight+40||(a.stage&&(a.ms+=(Math.min(120,s*1e3)-a.ms)*.06,a.ms>38&&!a.lo&&++a.n>50&&(a.lo=1.05),a.n=a.n||0),this.draw(a,t,a.stage?Math.min(.1,s):e))}}async bust(t,e,n,s){let r=await this.fighter(t,!1,s,"high"),a=document.createElement("canvas");return this.draw({cv:a,a:r,w:e,hh:n,yaw:.28,mode:"bust"},performance.now(),.001),a}async thumb(t,e,n){await Promise.all([Gn(),_i()]);let s=await Ji(t,{q:"low",vis:n});try{let r=new xi(s);if(r.scale=1,r.play("idle",{fade:0}),r.lookW=0,e&&(s.u.uPale.value=.8,s.u.uDirt.value=.5),this.paused)return null;let a=document.createElement("canvas");return this.draw({cv:a,a:r,w:132,hh:154,yaw:.28,mode:"thumb"},performance.now(),.001),a.toDataURL("image/webp",.88)}finally{s.dispose()}}free(){this.paused=!0;for(let[,t]of this.cache)Promise.resolve(t).then(e=>e.f.dispose()).catch(()=>{});this.cache.clear(),this.views.forEach(t=>t.stage&&t.stage.close&&t.stage.close()),this.views.clear(),this.r&&(this.r.dispose(),this.r.forceContextLoss(),this.r=null,this.s=null,this.W=0)}resume(){this.paused=!1}};var bn=(i=0,t=0,e=0)=>new U(i,t,e),ue=(i,t)=>i+Math.random()*(t-i),$r=Ns,Wv=i=>()=>(i=i*16807%2147483647)/2147483647,Jr=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new oi(s);return n&&(r.colorSpace=Ge),r.anisotropy=8,r},Xv=[[[.3,0,.3,1],[.3,.62,.78,.12],[.3,.86,.86,.36]],[[.24,1,.24,0],[.24,0,.76,.34],[.76,.34,.76,1]],[[.3,0,.3,1],[.3,.24,.76,.5],[.76,.5,.3,.76]],[[.3,0,.3,1],[.3,0,.78,.3],[.3,.3,.78,.6]],[[.26,0,.26,1],[.26,0,.74,.24],[.74,.24,.26,.48],[.26,.48,.78,1]],[[.74,.08,.28,.5],[.28,.5,.74,.92]],[[.16,.08,.84,.92],[.84,.08,.16,.92]],[[.3,0,.3,1],[.3,0,.76,.24],[.76,.24,.3,.48]],[[.26,0,.26,1],[.26,0,.72,.24],[.72,.24,.26,.48],[.26,.52,.72,.76],[.72,.76,.26,1]],[[.18,0,.18,1],[.82,0,.82,1],[.18,0,.82,.44],[.82,0,.18,.44]],[[.34,0,.34,1],[.34,0,.76,.3]]],Lp=(i,t,e,n,s)=>{i.strokeStyle=s,i.lineWidth=n,i.lineCap="square",i.lineJoin="miter",t.forEach(([r,a,o,l])=>{i.beginPath(),i.moveTo(r*e,a*e),i.lineTo(o*e,l*e),i.stroke()})},qv=.62;function Fp(i){let t={uT:{value:0},uHeat:{value:.6},uPart:{value:-1},uHot:{value:0}},e=new ie({color:"#4b443e",roughness:.93,metalness:.02});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform float uT,uHeat,uPart,uHot;float gC=0.,gN=0.;
`+ao+`
vec3 h33(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float crk(vec3 x){vec3 i=floor(x),f=fract(x);float a=9.,b=9.;for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int l=-1;l<=1;l++){vec3 g=vec3(l,j,k),q=g+h33(i+g)*.9-f;float d=dot(q,q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}`).replace("#include <map_fragment>",`#include <map_fragment>
      vec3 r=vR; gN=fbm(r*7.); vec3 w=vec3(vn(r*3.1),vn(r*3.1+7.),vn(r*3.1+13.))-.5; float a=crk(r*.95+w*.42), wd=.35+.65*vn(r*.8+9.);
      float c1=smoothstep(.085*wd,.0,a), c2=smoothstep(.05,.0,crk(r*2.3+w*.5+4.))*.42*smoothstep(.42,.62,vn(r*.8+3.)); gC=max(c1,c2);
      diffuseColor.rgb*=.5+.85*gN; diffuseColor.rgb*=1.-.85*smoothstep(.0,.7,gC);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float hh=gN*.5-gC*.6; vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition); float hx=dFdx(hh), hy=dFdy(hh); vec3 r1=cross(dy,normal), r2=cross(normal,dx); float det=dot(dx,r1); vec3 gr=sign(det)*(hx*r1+hy*r2); normal=normalize(abs(det)*normal-gr*.012); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float ax=abs(vR.x), on=uPart<.5?step(ax,2.)*smoothstep(-.4,.4,vR.y)*step(vR.y,6.2):uPart<1.5?smoothstep(1.6,2.2,ax)*step(1.5,vR.y):uPart<2.5?smoothstep(1.,.2,vR.y):uPart<3.5?1.:0.; on*=step(-.5,uPart);
      float pul=.75+.25*sin(uT*2.4+vR.y*.9)+.25*vn(vec3(vR.xy*1.5,uT*1.3)); float hot=on*uHot;
      totalEmissiveRadiance+=vec3(2.6,.62,.10)*gC*gC*pul*(uHeat+hot*2.2)+vec3(1.5,.26,.03)*hot*(.10+.5*pow(gN,3.));`)},e.customProgramCacheKey=()=>"stone2",e}var Oc=class{constructor(t,e={}){this.gold=!!e.gold;let n=this.s=new Un;n.environment=t,n.environmentIntensity=.16;let s=new yt("#0b0706");n.background=s,n.fog=new ya("#150c08",.13),this.t=0,this.flash=0,this.heat=.35,this.heatT=.35,this.spin=0,this.spinV=.05,this.free=[];let r=Wv(77),a=A=>(this.free.push(A),A),o=this.k=new hn("#dfe6ff",2.1);o.position.set(-1.1,3.1,1.7),o.castShadow=!0,o.shadow.mapSize.setScalar(1024),Object.assign(o.shadow.camera,{left:-.95,right:.95,top:1.45,bottom:-.4,near:.1,far:7}),o.shadow.bias=-8e-4,o.shadow.normalBias=.006,o.shadow.radius=3;let l=this.rim=new hn("#ff8238",2.3);l.position.set(1.7,1.1,-1.8);let c=this.rim2=new hn("#7fa6e6",1.5);c.position.set(-2,1.6,-1.7),this.hemi=new ui("#6d7890","#6b3417",.62),this.fire=new ds("#ff6a1c",1.6,3.4,1.8),this.fire.position.set(0,.1,.55),this.fill=new ds("#ffc48a",.55,3,1.6),this.fill.position.set(.7,1.05,1.25),n.add(o,l,c,this.hemi,this.fire,this.fill);let h=a(Jr(1024,1024,(A,T)=>{A.fillStyle="#5a5049",A.fillRect(0,0,T,T);for(let F=0;F<700;F++){let B=r()*T,L=r()*T,D=8+r()*70,O=r()<.5,k=A.createRadialGradient(B,L,0,B,L,D);k.addColorStop(0,O?"rgba(130,116,100,.16)":"rgba(20,14,10,.2)"),k.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=k,A.fillRect(B-D,L-D,D*2,D*2)}for(let F=0;F<9e3;F++){let B=r();A.fillStyle=B<.5?`rgba(12,8,6,${.1+r()*.3})`:`rgba(170,155,135,${.05+r()*.2})`;let L=.6+r()*2.4;A.fillRect(r()*T,r()*T,L,L)}A.translate(T/2,T/2);let N=T/2/1.6;A.strokeStyle="rgba(8,5,4,.92)",[[.44,7],[.47,3],[.79,7],[.83,3],[1.12,5]].forEach(([F,B])=>{A.lineWidth=B,A.beginPath(),A.arc(0,0,F*N,0,7),A.stroke()});for(let F=0;F<11;F++)A.save(),A.rotate((F+.5)/11*Math.PI*2),A.lineWidth=4,A.beginPath(),A.moveTo(0,.47*N),A.lineTo(0,.79*N),A.stroke(),A.restore();for(let F=0;F<16;F++)A.save(),A.rotate(F/16*Math.PI*2+.1),A.lineWidth=5,A.beginPath(),A.moveTo(0,.83*N),A.lineTo(r()*20-10,1.6*N),A.stroke(),A.restore();A.lineWidth=5;for(let F=0;F<3;F++)A.save(),A.rotate(F*Math.PI*2/3),A.beginPath(),A.ellipse(0,.17*N,.13*N,.26*N,0,0,7),A.stroke(),A.restore();A.strokeStyle="rgba(10,6,4,.6)";for(let F=0;F<26;F++){let B=r()*6.28,L=N*(.5+r()*1),D=Math.cos(B)*L,O=Math.sin(B)*L;A.lineWidth=1+r()*1.6,A.beginPath(),A.moveTo(D,O);for(let k=0;k<6;k++)D+=(r()-.5)*60,O+=(r()-.5)*60,A.lineTo(D,O);A.stroke()}})),u=new fe(a(new Pa(1.6,64)),a(new ie({map:h,bumpMap:h,bumpScale:5,roughness:.82})));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,n.add(u);let f=new fe(a(new Ha(1.59,9,64)),a(new ie({color:"#2a211b",roughness:1})));f.rotation.x=-Math.PI/2,n.add(f);let d=a(Jr(512,512,(A,T)=>{A.translate(T/2,T/2);let N=T/2/.95;for(let[B,L,D]of[[.455,14,.22],[.455,4,1],[.81,18,.22],[.81,5,1]])A.strokeStyle=`rgba(255,255,255,${D})`,A.lineWidth=L,A.beginPath(),A.arc(0,0,B*N,0,7),A.stroke();let F=A.createRadialGradient(0,0,.1*N,0,0,.9*N);F.addColorStop(0,"rgba(255,255,255,.16)"),F.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=F,A.fillRect(-T/2,-T/2,T,T)},!1)),p=(A,T,N)=>new fe(N,a(new vn({map:A,color:T,transparent:!0,blending:$r,depthWrite:!1,fog:!1}))),_=this.C=new yt(this.gold?"#ffb52e":"#ff6418");this.line=p(d,_,a(new qe(1.9,1.9))),this.line.rotation.x=-Math.PI/2,this.line.position.y=.004,n.add(this.line),this.ring=new we,n.add(this.ring),this.lift=0,this.liftT=0,this.out=0,this.runes=Xv.map((A,T)=>{let N=a(Jr(128,128,B=>{B.translate(32,32),B.shadowColor="#fff",B.shadowBlur=16,Lp(B,A,64,9,"rgba(255,255,255,.55)"),B.shadowBlur=0,Lp(B,A,64,6,"#fff")},!1)),F=new Ds(a(new ls({map:N,color:_.clone(),transparent:!0,blending:$r,depthWrite:!1,fog:!1})));return F.scale.setScalar(.15),F.renderOrder=5,F.userData={k:.12,on:0,a:T/11*Math.PI*2},this.ring.add(F),F});let m=a(new ie({color:"#5b5048",roughness:1,bumpMap:h,bumpScale:6}));for(let A=0;A<13;A++){let T=A/13*Math.PI*2+.18,N=2.35+r()*.75,F=a(new ve(.13+r()*.05,.25+r()*.06,1.6+r()*1.2,7,5)),B=F.attributes.position;for(let D=0;D<B.count;D++){let O=B.getY(D);B.setXYZ(D,B.getX(D)*(.9+r()*.25),O+(r()-.5)*.05,B.getZ(D)*.62*(.9+r()*.2))}F.computeVertexNormals();let L=new fe(F,m);L.position.set(Math.sin(T)*N,.95,Math.cos(T)*N),L.rotation.set((r()-.5)*.12,T,(r()-.5)*.14),n.add(L),(this.stones=this.stones||[]).push(L)}let g=a(new ie({color:"#2b2522",metalness:.7,roughness:.55}));this.fires=[-1,1].map(A=>{let T=new we,N=new fe(a(new he(.15,18,8,0,6.3,1.35,1.3)),g);N.material.side=de,N.position.y=.5,T.add(N);for(let B=0;B<3;B++){let L=new fe(a(new ve(.011,.014,.56,6)),g),D=B*2.09+.4;L.position.set(Math.cos(D)*.1,.24,Math.sin(D)*.1),L.rotation.set(Math.sin(D)*.2,0,-Math.cos(D)*.2),T.add(L)}let F=[Dc(.26),Dc(.19)];return F.forEach((B,L)=>{B.position.set(L*.03,.67-L*.05,L*.02),T.add(B)}),T.position.set(A*1.08,0,-.85),n.add(T),(this.pits=this.pits||[]).push(T),F}).flat();let y=a(Jr(64,256,(A,T,N)=>{let F=A.createLinearGradient(0,0,0,N);F.addColorStop(0,"rgba(255,255,255,.5)"),F.addColorStop(.75,"rgba(255,255,255,.16)"),F.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=F,A.fillRect(0,0,T,N);let B=A.createLinearGradient(0,0,T,0);B.addColorStop(0,"rgba(0,0,0,1)"),B.addColorStop(.5,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(0,0,0,1)"),A.globalCompositeOperation="destination-out",A.fillStyle=B,A.fillRect(0,0,T,N)},!1));this.beam=[0,1,2].map(A=>{let T=p(y,new yt("#8fb0ea"),a(new qe(1.5-A*.35,4.2)));return T.material.side=de,T.position.set((A-1)*.1,2.05,-.25-A*.12),n.add(T),T}),this.beamK=.16,this.beamT=.16;let v=a(Jr(128,128,A=>{let T=A.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.25,"rgba(255,255,255,.45)"),T.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=T,A.fillRect(0,0,128,128)},!1));this.glow=new Ds(a(new ls({map:v,color:_,blending:$r,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,opacity:0}))),this.glow.renderOrder=7,n.add(this.glow),this.back=new Ds(a(new ls({map:v,color:"#c24a12",blending:$r,transparent:!0,depthWrite:!1,fog:!1,opacity:.2}))),this.back.position.set(0,.55,-1.1),this.back.scale.set(3.4,2.6,1),n.add(this.back);let x=a(Jr(256,256,A=>{let T=A.createRadialGradient(128,128,70,128,128,126);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(.72,"rgba(255,255,255,.35)"),T.addColorStop(.9,"rgba(255,255,255,1)"),T.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=T,A.fillRect(0,0,256,256)},!1)),E=a(new qe(1,1));this.waves=[0,1,2,3].map(()=>{let A=p(x,_.clone(),E);return A.material.side=de,A.rotation.x=-Math.PI/2,A.visible=!1,A.userData={l:0},n.add(A),A}),this.wi=0;let w=this.N=90,C=a(new Fs(1,0)),M=a(new ie({color:"#4b423b",roughness:1,emissive:"#ff5a10",emissiveIntensity:0,flatShading:!0}));this.chips=new Ci(C,M,w),this.chips.frustumCulled=!1,this.chips.castShadow=!0,this.cp=Array.from({length:w},()=>({p:bn(0,-9,0),v:bn(),r:bn(),w:bn(),s:0,l:0})),this.chips.visible=!1,n.add(this.chips),this.chipHot=0;let S=(A,T,N)=>{let F=a(new be),B={n:A,i:0,p:new Float32Array(A*3).fill(-99),c:new Float32Array(A*4),s:new Float32Array(A),l:Array.from({length:A},()=>({l:0,v:bn()}))};return F.setAttribute("position",new Me(B.p,3)),F.setAttribute("col",new Me(B.c,4)),F.setAttribute("sz",new Me(B.s,1)),B.m=a(new Ke({transparent:!0,depthWrite:!1,blending:T,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(260.,sz*k/max(.05,-p.z));gl_Position=projectionMatrix*p;}",fragmentShader:N})),B.o=new Ls(F,B.m),B.o.frustumCulled=!1,n.add(B.o),B.g=F,B};this.sp=S(e.low?260:520,$r,"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);gl_FragColor=vec4(c.rgb*(a*a+smoothstep(.45,.0,d)*1.6),1.)*c.a;}"),this.sp.o.renderOrder=6,this.sk=S(e.low?26:46,Wi,"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb,a);}"),this.sk.o.renderOrder=4,this.bolt=new fe(a(new be),a(new vn({color:new yt(2.6,2.8,3.4),blending:$r,transparent:!0,depthWrite:!1,side:de,fog:!1}))),this.bolt.visible=!1,this.bolt.frustumCulled=!1,n.add(this.bolt);for(let A=0;A<60;A++)this.update(.1)}put(t,e,n){var a;let s=t.i=(t.i+1)%t.n,r=t.l[s];r.l=r.m=n.life,r.v.copy(n.v),r.g=n.g||0,r.d=n.d||0,r.a=(a=n.a)!=null?a:1,r.w=n.w||0,r.gr=n.gr||0,t.p.set([e.x,e.y,e.z],s*3),t.c.set([n.c[0],n.c[1],n.c[2],n.life>1.5?0:r.a],s*4),t.s[s]=n.s}sparks(t,e=30,n=1,s=.6,r=1){let a=this.gold;for(let o=0;o<e;o++){let l=ue(0,6.28),c=ue(-.2,1),h=ue(.3,1.9)*n;this.put(this.sp,t,{v:bn(Math.cos(l)*h*(1-c*.4),c*h+s*n,Math.sin(l)*h*(1-c*.4)),life:ue(.25,.95),g:3.2,d:1.1,c:a&&o%2?[1.9,1.25,.35]:[2,ue(.45,.95),.14],s:ue(.008,.022)*r})}}wave(t=.012,e=1,n){let s=this.waves[this.wi=(this.wi+1)%4];return s.visible=!0,s.userData={l:1,k:e,v:!!n},s.position.set(0,t,n?-.12:0),n||s.rotation.set(-Math.PI/2,0,0),s.scale.setScalar(.2),s}burst(t,e=.9,n=1){this.glow.position.copy(t),this.gl=n,this.gs=e}rune(t,e=1){let n=this.runes[t];n&&(n.userData.on=e,n.userData.k=3.2)}shards(t,e=90,n=1){let s=["head","neck_01","spine_03","spine_02","spine_01","pelvis","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r","thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r"].map(r=>t.wpos(r));this.chips.visible=!0,this.chipHot=1;for(let r=0;r<Math.min(e,this.N);r++){let a=this.cp[r],o=s[r%s.length],l=ue(0,6.28),c=ue(.02,.07);a.p.copy(o).add(bn(Math.cos(l)*c,ue(-.05,.06),Math.sin(l)*c)),a.v.set(Math.cos(l)*ue(.4,1.9)*n,ue(.3,2.1)*n,Math.sin(l)*ue(.4,1.9)*n+.3),a.r.set(ue(0,6),ue(0,6),ue(0,6)),a.w.set(ue(-9,9),ue(-9,9),ue(-9,9)),a.s=Math.pow(Math.random(),2)*.026+.006,a.l=1}}strike(t=0,e=-.32){let n=[],s=(r,a,o,l)=>{let c=l?7:15,h=r.clone();for(let u=1;u<=c;u++){let f=u/c,d=r.clone().lerp(a,f);u<c&&d.add(bn(ue(-.11,.11),ue(-.03,.03),ue(-.05,.05)).multiplyScalar(l?.6:1));let p=o*(l?1-(u-1)/c:1),_=o*(l?1-f:1);n.push(h.x-p,h.y,h.z,h.x+p,h.y,h.z,d.x+_,d.y,d.z,h.x-p,h.y,h.z,d.x+_,d.y,d.z,d.x-_,d.y,d.z),!l&&u>3&&Math.random()<.42&&s(d,d.clone().add(bn(ue(-.7,.7),ue(-.7,-.25),ue(-.2,.1))),o*.45,1),h=d}};s(bn(t+ue(-.25,.25),4.2,e),bn(t,0,e),.011,0),this.bolt.geometry.setAttribute("position",new jt(n,3)),this.bolt.visible=!0,this.bl=.42,this.flash=1}update(t){let e=this.t+=t,n=1-Math.exp(-t*3.2);this.heat+=(this.heatT-this.heat)*n,this.beamK+=(this.beamT-this.beamK)*n,this.flash=Math.max(0,this.flash-t*2.6);let s=this.heat,r=.86+.14*Math.sin(e*11)+.1*Math.sin(e*17.3+1),a=this.flash;this.spin+=this.spinV*t,this.lift+=(this.liftT-this.lift)*(1-Math.exp(-t*2)),this.blow&&(this.out+=t*4.5),this.line.material.opacity=Math.min(1,.12+s*.75)*(.9+.1*r),this.runes.forEach((o,l)=>{let c=o.userData;c.k+=((c.on?1.25:.1)-c.k)*(1-Math.exp(-t*4));let h=this.blow?Math.max(0,1-this.out*.55):1,u=qv*(1-.12*this.lift)+this.out,f=.15*(1+.35*Math.min(1,c.k/3));o.position.set(Math.sin(c.a+this.spin)*u,.12+this.lift*.5+Math.sin(e*1.7+l*1.3)*.018+this.lift*.12*Math.sin(c.a*2+this.spin*2),Math.cos(c.a+this.spin)*u),o.scale.setScalar(f),o.material.color.copy(this.C).multiplyScalar(c.k*(c.on?.95+.25*Math.sin(e*3+l):1)*h)}),this.fire.intensity=((1+s*2.3)*r+a*3)*(1-.72*(this.near||0)),this.fill.intensity=.55-.3*(this.near||0),this.fire.color.set("#ff6a1c"),this.rim.intensity=1.5+s*1.5+a*3,this.k.intensity=2.1-(this.near||0)*.55+a*9,this.rim2.intensity=1.4+a*8,this.back.material.opacity=.12+s*.2+a*.5,this.back.material.color.set(a>.3?"#8fa8e8":this.gold?"#c77a16":"#c24a12"),this.beam.forEach((o,l)=>{o.material.opacity=this.beamK*(.8+.2*Math.sin(e*.7+l*2))}),this.fires.forEach(o=>{o.material.uniforms.t.value=e}),this.gl=Math.max(0,(this.gl||0)-t*3.4),this.glow.material.opacity=this.gl*this.gl,this.glow.scale.setScalar((this.gs||1)*(1.3-this.gl*.4));for(let o of this.waves){let l=o.userData;if(l.l<=0)continue;l.l-=t*1.5;let c=1-Math.max(0,l.l);o.scale.setScalar(.25+Math.pow(c,.55)*3.6*l.k),o.material.color.copy(this.C).multiplyScalar(Math.max(0,l.l)*2.2*Math.min(1,l.k)),l.l<=0&&(o.visible=!1)}if(this.bl>0){this.bl-=t;let o=this.bl>.3||this.bl>.16&&this.bl<.24||this.bl>.04&&this.bl<.1;this.bolt.visible=o&&this.bl>0}if(this.chips.visible){this.chipHot=Math.max(0,this.chipHot-t*.8),this.chips.material.emissiveIntensity=this.chipHot*1.4;let o=new Kt,l=new Be,c=new Ue,h=bn();this.cp.forEach((u,f)=>{u.l>0&&(u.v.y-=6.2*t,u.p.addScaledVector(u.v,t),u.r.addScaledVector(u.w,t),u.p.y<u.s*.6&&(u.p.y=u.s*.6,u.v.y<-.5?(u.v.y*=-.3,u.v.x*=.55,u.v.z*=.55,u.w.multiplyScalar(.5)):(u.v.set(0,0,0),u.w.set(0,0,0)))),l.setFromEuler(c.set(u.r.x,u.r.y,u.r.z)),o.compose(u.p,l,h.setScalar(u.s||1e-4)),this.chips.setMatrixAt(f,o)}),this.chips.instanceMatrix.needsUpdate=!0}for(this.eb=(this.eb||0)+t*(9+s*46)*(this.up||1);this.eb>1;){this.eb--;let o=ue(0,6.28),l=ue(.2,1.15),c=this.gold&&Math.random()<.5;this.put(this.sp,bn(Math.cos(o)*l,.02,Math.sin(o)*l),{v:bn(ue(-.05,.05),ue(.12,.5)*(this.up||1),ue(-.05,.05)),life:ue(1.6,3.4)/Math.sqrt(this.up||1),w:ue(.4,1.3),c:c?[1.5,1,.3]:[1.6,ue(.35,.7),.1],s:ue(.005,.015)})}for(this.sb=(this.sb||0)+t*7;this.sb>1;){this.sb--;let o=ue(0,6.28),l=ue(.5,1.7);this.put(this.sk,bn(Math.cos(o)*l,ue(.02,.2),Math.sin(o)*l-.3),{v:bn(ue(-.08,.08),ue(.03,.14),ue(-.03,.05)),life:ue(3,6),c:[.17+s*.06,.115,.09],a:.13,s:ue(.45,1.1),gr:.12})}for(let o of[this.sp,this.sk]){for(let c=0;c<o.n;c++){let h=o.l[c];if(h.l<=0)continue;h.l-=t;let u=c*3;h.d&&h.v.multiplyScalar(Math.max(0,1-t*h.d)),h.v.y-=h.g*t;let f=h.w?Math.sin(e*2.3+c)*h.w*.12:0;o.p[u]+=(h.v.x+f)*t,o.p[u+1]+=h.v.y*t,o.p[u+2]+=h.v.z*t,h.g&&o.p[u+1]<.006&&(o.p[u+1]=.006,h.v.y*=-.35),h.gr&&(o.s[c]*=1+t*h.gr);let d=h.l/h.m;o.c[c*4+3]=h.a*Math.min(1,d*2.2)*(h.m>1.5?Math.min(1,(1-d)*5):1),h.l<=0&&(o.p[u+1]=-99)}let l=o.g.attributes;l.position.needsUpdate=l.col.needsUpdate=l.sz.needsUpdate=!0}}clear(t){this.waves.forEach(s=>{s.userData.v&&s.rotation.set(0,t,0)});let e=Math.sin(t),n=Math.cos(t);this.stones.concat(this.pits).forEach(s=>{let r=Math.hypot(s.position.x,s.position.z);s.visible=(s.position.x*e+s.position.z*n)/r<.35})}size(t,e){let n=t/(2*Math.tan(e*Math.PI/360));this.sp.m.uniforms.k.value=n,this.sk.m.uniforms.k.value=n}dispose(){this.free.forEach(t=>t.dispose()),this.fires.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.k.shadow.map&&this.k.shadow.map.dispose()}};var Ki=(i=0,t=0,e=0)=>new U(i,t,e),js=()=>new Promise(i=>setTimeout(i,12)),Yv=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Kr=(i,t,e)=>i+(t-i)*e,Zv=[.065,.065,.07,.08,.1,.13,.19],$v=[.065,.07,.09,.125,.18],Jv=[.1,.1,.13,.17,.24],Mi={intro:{h:2.5,y:.5,a:[-.9,-.3],c:-.28},body:{h:1.62,y:.55,a:[.75,.15],c:-.2,k:.5},arm:{h:1.12,y:.7,a:[-.85,-.35],c:-.08,k:.46},leg:{h:1.18,y:.33,a:[.75,.3],c:-.2,k:.46},tall:{h:1.95,y:.56,a:[.1,-.15],c:-.42,k:.52},skin:{h:1.06,y:.74,a:[-.5,-.1],c:.02,k:.62},face:{h:.47,hd:-.01,a:[.55,.2],c:0,k:.4},eye:{h:.27,hd:.035,a:[.12,-.05],c:0,k:.4},nose:{h:.3,hd:.015,a:[1,.72],c:-.02,k:.36},mouth:{h:.27,hd:-.03,a:[-.42,-.2],c:-.015,k:.36},ear:{h:.4,hd:.01,a:[-1,-1.25],c:0,k:.36},hair:{h:.72,hd:0,a:[-.9,.5],c:.05,k:.62},rise:{h:2.3,y:.52,a:[.5,-.2],c:-.1},boom:{h:1.5,y:.56,a:[-.12,.12],c:-.36},end:{h:1.72,y:.53,a:[.12,.3],c:-.2}};async function Up(i,t){await Promise.all([Gn(),_i()]),await js();let e=async r=>{let a=await Ji(r,{q:"high",vis:{}});await js();let o=new xi(a);return o.scale=1,o.lookW=0,o.play("idle",{fade:0}),o},n=new zu(i);n.a=await e(i.h);for(let r of i.hairs)n.hair.push(await e(r));let s=n.a.f;n.k0=Du(s,i.g0),await js();for(let r of i.steps)if(i.rush&&i.rush()&&r.cands.length>2&&(r.cands.length=2),r.geo)for(let a of[...r.cands,r.fin])a.k=Du(s,a.g),await js();if(i.steps.forEach(r=>r.cands.concat(r.fin).forEach(a=>{a.g.eyeColor&&(a.tex=s.eyeTex(a.g.eyeColor).t)})),t&&!t.paused){n.open(t),n.reset(),t.warm(n),await js(),n.flesh(!0),t.warm(n),await js();for(let r of n.hair)n.show=r,t.warm(n),await js();n.show=null}return n.reset(),n}var zu=class{constructor(t){this.d=t,this.own=!0,this.hair=[],this.i=-1,this.done=!1,this.h=.9,this.ht=.9,this.cam=new We(32,1,.03,40),this.sh=0,this.pun=0,this.drag=0,this.ct=0,this.shot=Mi.intro,this.look=Ki(0,.5,0),this.H=2.5,this.A=-.9,this.Cy=-.28,this.shift=.09,this.shiftT=.09,this.calm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.now=0,this.q=[]}get actor(){return this.show||this.a}open(t){t.init(),this.rit=new Oc(t.s.environment,{gold:this.d.gold}),this.stone=Fp()}get F(){return this.fin}reset(){let t=this.a.f,e=t.u;if(!this.fin){let n=t.meshes.find(s=>s.userData.it&&s.userData.it.id==="low-poly");this.fin={tint:e.uTint.value.clone(),scalp:e.uScalp.value,stub:e.uStub.value,tat:e.uTat.value,scar:e.uScar.value,eye:n,eyeMap:n&&n.material.map,skin:t.skin.material},this.cloth=t.meshes.filter(s=>s!==t.skin&&s!==n&&s.userData.tag!=="hair"&&s.material.color).map(s=>({m:s,c:s.material.color.clone(),lash:!!s.userData.it&&/lash|brow|teeth/.test(s.userData.it.id)}))}this.ka=this.kb=this.k0,this.t=1,oo(t,this.k0,this.k0,1),e.uTat.value=0,e.uScar.value=0,e.uScalp.value=0,e.uStub.value=0,e.uPale.value=0,this.hairOn(!1),t.stumps.forEach(n=>this.stump(n,!1)),this.flesh(!1)}flesh(t){let e=this.a.f,n=this.fin;this.isFlesh=t,e.skin.material=t||!this.stone?n.skin:this.stone,this.cloth.forEach(s=>{s.lash?s.m.visible=t:t?s.m.material.color.copy(s.c):s.m.material.color.copy(s.c).multiplyScalar(.4).lerp(new yt("#211a16"),.5)}),n.eye&&n.eye.material.color.set(t?"#ffffff":"#14100e")}hairOn(t){let e=this.a.f;e.meshes.forEach(n=>{n.userData.tag==="hair"&&(n.visible=t)}),e.extra.visible=t}stump(t,e){t.b.scale.setScalar(e?.001:1),t.add.forEach(n=>n.visible=e)}after(t,e){this.q.push({t:this.now+t,f:e})}play(t){this.cb=t,this.run=!0;let e=this.rit;e.heatT=.45,this.go("intro"),this.a.slump=.55,this.after(.5,()=>{this.shake(.5),e.wave(),t.fx("crack")}),this.after(.95,()=>{this.shake(.7),e.wave(.012,1.2),e.sparks(Ki(0,.1,.1),24,.7),t.fx("crack")}),this.after(1.25,()=>this.next())}go(t){this.shot=Mi[t],this.ct=0}shake(t){this.calm||(this.sh=Math.max(this.sh,t))}at(){let t=this.actor,e=this.s&&this.s.key;return e==="arm"?t.wpos("lowerarm_l").lerp(t.wpos("lowerarm_r"),Math.random()<.5?0:1):e==="leg"?t.wpos("calf_l").lerp(t.wpos("calf_r"),.5):Mi[e]&&Mi[e].hd!=null?t.wpos("head").add(Ki(0,Mi[e].hd,.06)):t.wpos("spine_03")}to(t,e){let n=this.a.f,s=n.u;t.k&&(this.ka=this.kb,this.kb=t.k,e>.12?(this.t=0,this.td=Math.min(.1,e*.5)):(this.t=1,oo(n,t.k,t.k,1))),this.isFlesh&&!this.skinSet&&s.uTint.value.copy(n.tintOf(t.g.skin)),t.tex&&this.fin.eye&&!this.eyeSet&&(this.fin.eye.material.map=t.tex),!this.tallSet&&t.tall&&(this.ht=t.tall,e<.12&&(this.h=Kr(this.h,t.tall,.75)))}next(){this.i++;let t=this.s=this.d.steps[this.i],e=this.rit;if(!t){this.finale();return}this.go(t.key),this.beat=t.hair?Jv:t.geo&&Mi[t.key].hd!=null?$v:Zv,this.j=0,this.cb.step(this.i,t),e.heatT=.45+this.i*.035,e.spinV=.25+this.i*.05,this.stone.userData.u.uPart.value=this.i,t.skin?(e.shards(this.a,90,1.05),this.flesh(!0),e.burst(this.a.wpos("spine_03"),2.2,1.25),e.sparks(this.a.wpos("spine_02"),90,1.5,.4),e.wave(.012,1.5),e.wave(.6,.75,1),this.shake(1.5),this.a.slump=0,this.a.hit("chest",1.6,.6),this.a.u,this.cb.fx("shatter"),this.nc=.34):this.nc=.14,this.st="spin"}lock(){let t=this.a.f,e=t.u,n=this.s,s=this.fin,r=this.rit,a=n.key;this.show=null,a==="skin"&&(this.skinSet=!0,e.uTint.value.copy(s.tint),e.uTat.value=s.tat),a==="tall"&&(this.tallSet=!0),a==="face"&&(e.uScar.value=s.scar),a==="arm"&&t.stumps.forEach(c=>c.arm&&this.stump(c,!0)),a==="leg"&&t.stumps.forEach(c=>!c.arm&&this.stump(c,!0)),a==="eye"&&(this.eyeSet=!0,s.eye&&(s.eye.material.map=s.eyeMap)),n.hair&&(this.hairOn(!0),e.uScalp.value=s.scalp,e.uStub.value=s.stub);let o=this.at(),l=Mi[a].h;r.rune(this.i),r.burst(o,l*.9,1),r.sparks(o,l<.6?34:52,l<.6?.42:1,.25,l<.6?.42:1),r.wave(.012,a==="tall"?1.5:1),a==="tall"&&r.wave(.012,.7),this.pun=1,this.shake(l<.6?.35:1),this.stone.userData.u.uHot.value=1.6,this.a.hit(l<.6?"head":a==="leg"?"leg":"chest",l<.6?.16:.7,this.i%2?.5:-.5),this.st="hold",this.nc=Mi[a].k,this.cb.lock(this.i,n)}finale(){let t=this.rit;this.s=null,this.st="fin",this.go("rise"),t.heatT=1.25,t.up=2.6,t.beamT=.5,t.liftT=1,this.cb.fx("rise"),this.shiftT=.04;let e=2.15;for(let n=0;n<7;n++)this.after(.25+n*.27,()=>{t.wave(.012,.5+n*.12),this.shake(.12+n*.07),t.spinV=1+n*1.1});this.after(e-.5,()=>{this.a.slump=.9,this.a.play("hurt",{fade:.4,speed:.5})}),this.after(e,()=>{this.go("boom"),this.H*=.8,t.strike(),t.shards(this.a,60,1.5),t.wave(.012,1.9),t.wave(.6,1.1,1),t.blow=1,t.sparks(Ki(0,.08,0),150,2,.9),t.burst(Ki(0,.6,.1),3.2,1.4),this.shake(2.4),this.a.slump=0,this.a.hit("chest",1.2),this.cb.fx("boom"),this.hero()}),this.after(e+.22,()=>{t.strike(Kv(),-.7)}),this.after(e+.5,()=>{this.cb.fx("roar"),this.shake(.8),t.wave(.8,.9,1)}),this.after(e+1,()=>{t.heatT=.8,t.up=1.2,t.spinV=.35,t.beamT=.26}),this.after(e+1.75,()=>{this.go("end"),this.st="end",this.cb.done()})}hammer(t=1){let e=this.rit;e.wave(.012,.8*t),e.sparks(Ki(0,.02,.5),34,1.1*t,.5),e.flash=Math.max(e.flash,.12),this.shake(.75*t),this.pun=.7}finish(){let t=this.a.f,e=t.u,n=this.fin,s=this.d.steps.filter(o=>o.geo).pop(),r=this.st!=="end",a=this.rit;this.q=[],this.show=null,s.fin.k&&(oo(t,s.fin.k,s.fin.k,1),this.ka=this.kb=s.fin.k),this.t=1,this.flesh(!0),e.uTint.value.copy(n.tint),e.uTat.value=n.tat,e.uScar.value=n.scar,e.uScalp.value=n.scalp,e.uStub.value=n.stub,n.eye&&(n.eye.material.map=n.eyeMap),this.hairOn(!0),t.stumps.forEach(o=>this.stump(o,!0)),this.run=!1,this.done=!0,this.ht=1,this.st="end",this.go("end"),this.shiftT=.17,a&&(a.heatT=.75,a.up=1,a.spinV=.3,a.beamT=.26,a.blow=1,a.runes.forEach(o=>o.userData.on=1),r?(this.h=1,this.a.slump=0,this.hero(),this.after(3.4,()=>this.a.play("idle",{fade:.9})),a.strike(),a.wave(.012,1.7),a.sparks(Ki(0,.08,0),120,1.8,.8),a.shards(this.a,60,1.3),this.shake(1.8),this.H=2,this.A=.1):(this.hammer(1.3),this.after(1.8,()=>this.a.play("idle",{fade:.9}))))}hero(){this.a.play("cheer",{fade:.2,t:.12,speed:.62,end:1.32})}tick(t){this.now+=t;for(let n=0;n<this.q.length;n++)if(this.q[n].t<=this.now){let s=this.q[n].f;this.q.splice(n--,1),s()}(this.st==="fin"||this.st==="end")&&(this.ht=1),this.h+=(this.ht-this.h)*(1-Math.exp(-t*13)),this.t<1&&(this.t=Math.min(1,this.t+t/this.td),oo(this.a.f,this.ka,this.kb,Yv(this.t)));let e=this.stone&&this.stone.userData.u;if(e&&(e.uT.value=this.now,e.uHot.value+=((this.st==="spin"?.75:0)-e.uHot.value)*(1-Math.exp(-t*5)),e.uHeat.value=.35+.25*Math.sin(this.now*2.1)+(this.i<0?.5*Math.min(1,this.now):.35)),this.run&&(this.st==="spin"||this.st==="hold")&&(this.nc-=t,this.nc<=0))if(this.st==="hold")this.next();else{let n=this.s,s=this.beat.length;if(this.j>s)this.lock();else{let r=this.j===s,a=r?n.fin:n.cands[(this.j+(this.j/n.cands.length|0))%n.cands.length],o=r?.17:this.beat[this.j];if(n.hair){if(!r&&this.hair.length?this.show=this.hair[this.j%this.hair.length]:this.show=null,r){this.j++,this.lock();return}}else this.to(a,o);!n.hair&&this.j%2===0&&this.a.hit("chest",.12,this.j%4?1:-1),this.cb.spin(a,this.j,r),this.j++,this.nc=o}}this.sh=Math.max(0,this.sh-t*3.4*Math.max(.35,this.sh)),this.pun=Math.max(0,this.pun-t*4.5),this.ct+=t,this.rit&&this.rit.update(t)}render(t,e,n){let s=this.cam,r=this.actor,a=this.rit,o=this.shot,l=Math.min(.1,this.now-(this.ln||0));this.ln=this.now;let c=o===Mi.boom?11:o.hd!=null?7.5:5,h=1-Math.exp(-l*c),u=1-Math.exp(-this.ct*.9),f=r.scale;r.f.root.parent!==a.s&&([this.a,...this.hair].forEach(x=>{x.f.root.parent===a.s&&a.s.remove(x.f.root)}),a.s.add(r.f.root));let d=o.hd!=null?r.wpos("head").add(Ki(0,(o.hd+.03)*f,.02*f)):Ki(0,o.y*(o===Mi.tall?1:f),0);o.hd!=null&&(d.y=Math.max(.1,d.y)),this.look.lerp(d,h),this.H=Kr(this.H,o.h*(o.hd!=null?f:1),h),this.A=Kr(this.A,Kr(o.a[0],o.a[1],u),h),this.Cy=Kr(this.Cy,o.c*(o.hd!=null?f:1),h);let p=o.hd!=null?.03:this.shiftT;a.near=Kr(a.near||0,o.hd!=null?1:o===Mi.skin?.5:0,h),a.clear(this.A+this.drag),this.shift+=(p-this.shift)*(1-Math.exp(-l*4)),s.aspect=e/n;let _=o.hd!=null?.6:.5,m=this.H/2/Math.tan(s.fov*Math.PI/360)*Math.max(1,_/s.aspect)*(1-.07*this.pun*this.pun),g=this.A+this.drag,y=this.now*37,v=this.sh*this.sh*.012*Math.min(1.6,m);s.position.set(this.look.x+Math.sin(g)*m,Math.max(.045,this.look.y+this.Cy*Math.min(1,m/2.6)),this.look.z+Math.cos(g)*m),s.position.x+=Math.sin(y)*v,s.position.y+=Math.sin(y*1.31+1)*v,s.lookAt(this.look.x+Math.sin(y*.9)*v*.5,this.look.y+Math.cos(y*1.1)*v*.5,this.look.z),s.rotateZ(Math.sin(y*.7)*v*.6),s.setViewOffset(e,n,0,Math.round(this.shift*n),e,n),s.updateProjectionMatrix(),a.beam.forEach(x=>x.rotation.y=g),a.size(n,s.fov),t.render(a.s,s)}close(){if(!this.rit)return;let t=this.rit;[this.a,...this.hair].forEach(e=>{e.f.root.parent===t.s&&t.s.remove(e.f.root)}),t.dispose(),this.stone.dispose(),this.rit=null}dispose(t){this.hair.forEach(e=>{e.f.root.removeFromParent(),e.f.dispose()}),this.hair=[],t||(this.fin&&(this.a.f.skin.material=this.fin.skin),this.a.f.dispose(),this.close())}},Kv=()=>(Math.random()<.5?-1:1)*(.45+Math.random()*.3);var bi=(i=0,t=0,e=0)=>new U(i,t,e),Hu=Math.PI/180,jv=["#e0a83a","#b9c3cc","#b8703a"],Qv=["#7d1712","#23354f","#3d4a26"],Rn=.285;function ty(i,t){let e=_s(),n=Yr.idle._o;e.q.forEach((a,o)=>a.copy(n.q[o]));let s=(a,o,l=0,c=0)=>e.q[Oe.bones.indexOf(a)].setFromEuler(new Ue(o*Hu,l*Hu,c*Hu,"YXZ")),r=t?1:15;return s("pelvis",-7),s("spine_01",2),s("spine_02",4),s("spine_03",4,[0,5,-5][i]),s("neck_01",3),s("head",2,[0,7,-7][i],[0,-2,2][i]),s("thigh_l",-80,r),s("thigh_r",-80,-r),s("calf_l",86),s("calf_r",86),s("foot_l",1),s("foot_r",1),e.r=[0,1,0,0],{_o:e}}function ey(i){let t=new we,e=He(jv[i],.3),n=vi(["#4a2a16","#3c2a1e","#4b3019"][i]),s=vi("#2a180d"),r=new ie({color:Qv[i],roughness:.92}),a=Ee("fur",["#5b4634","#6d655c","#4c3a28"][i],{rough:1,bump:3}),o=(u,f,d,p,_,m)=>t.add(ot(new ke(u,f,d),_,p,m)),l=[1.12,1,.96][i];o(.46,.05,.27,[0,Rn-.035,-.085],n),o(.42,Rn-.06,.22,[0,(Rn-.06)/2,-.09],s),o(.47,.03,.3,[0,.015,-.08],n),o(.4,.018,.25,[0,Rn-.003,-.082],a),o(.45,.014,.012,[0,Rn-.036,.052],e),o(.44,.01,.01,[0,.034,.07],e);let c=new Bn;c.moveTo(-.2,Rn-.05),c.lineTo(-.2,l-.2),c.quadraticCurveTo(-.17,l-.05,0,l),c.quadraticCurveTo(.17,l-.05,.2,l-.2),c.lineTo(.2,Rn-.05);let h=(u,f,d,p)=>{let _=new Bn(c.getPoints(18).map(m=>new pt(m.x*u,Rn+(m.y-Rn)*(u+(1-u)*.45))));t.add(ot(new ci(_,{depth:f,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),p,[0,0,d]))};return h(1.06,.022,-.236,e),h(1,.034,-.226,n),h(.76,.012,-.19,r),[-1,1].forEach(u=>{let f=u*.222;t.add(ot(new ve(.021,.027,l-.1,12),n,[f,(l-.1)/2,-.2])),[.12,Rn+.12,l-.2].forEach(_=>t.add(ot(new $e(.026,.007,8,18),e,[f,_,-.2],[Math.PI/2,0,0])));let d=new Yn([bi(f,l-.11,-.2),bi(f+u*.012,l-.05,-.2),bi(f+u*.045,l-.01,-.185),bi(f+u*.08,l-.03,-.165),bi(f+u*.07,l-.068,-.155),bi(f+u*.045,l-.055,-.155)]);t.add(ot(new hi(d,26,.015,9),e)),t.add(ot(new he(.018,12,10),e,[f+u*.045,l-.055,-.155]));let p=Rn+.155;o(.052,.03,.33,[u*.226,p,-.045],n),t.add(ot(new ve(.03,.03,.056,18),n,[u*.226,p-.004,.12],[0,0,Math.PI/2])),t.add(ot(new ve(.018,.018,.06,16),e,[u*.226,p-.004,.12],[0,0,Math.PI/2])),o(.036,.19,.036,[u*.226,Rn+.055,.03],s),[.1,0,-.1].forEach(_=>t.add(ot(new he(.008,8,6),e,[u*.253,p,_])))}),i===0&&(t.add(ot(new ve(.062,.062,.018,28),n,[0,l-.035,-.172],[Math.PI/2,0,0])),t.add(ot(new $e(.062,.009,8,30),e,[0,l-.035,-.168])),t.add(ot(new he(.022,16,10),e,[0,l-.035,-.166]))),t}async function Np(i,t,e,n){await Promise.all([Gn(),_i()]),i.init();let s=i.r,r=new Un;r.environment=i.s.environment,r.environmentIntensity=.5;let a=[],o=new hn("#ffe3bd",3);o.position.set(-1.6,3,2.6),o.castShadow=!0,o.shadow.mapSize.setScalar(2048),Object.assign(o.shadow.camera,{left:-1.3,right:1.3,top:1.6,bottom:-.6,near:.1,far:8}),o.shadow.bias=-6e-4,o.shadow.normalBias=.008,o.shadow.radius=3;let l=new hn("#ff8a3c",2.2);l.position.set(2.4,1.6,-1.6);let c=new hn("#ff9a50",1.6);c.position.set(-2.6,1.4,-1.4),r.add(o,l,c,new ui("#d8c6ae","#4a3020",.9));let h=[0,-.62,.62],u=[.2,.1,.03],f=[.1,-.04,-.04],d=Ee("leather","#6b625a",{rough:1,bump:3}),p=(x,E,w,C,M)=>{r.add(ot(new ke(C,E+.25,M),d,[x,(E-.25)/2,w]))};for(let x=0;x<3;x++){p(h[x],u[x],f[x]+.1,.6,.84),x===0&&p(0,u[0]*.5,f[0]+.24,.6,.84);let E=ey(x);E.position.set(h[x],u[x],f[x]),r.add(E)}for(let x=0;x<Math.min(3,t.length);x++){let{h:E,vis:w,dead:C}=t[x];try{let M=await Ji(E,{q:"high",vis:w,sit:1,fist:.45});a.push(M);let S=new xi(M);S.lookW=0,S.scale=1,C&&(M.u.uPale.value=.8,M.u.uDirt.value=.5);let A=ty(x,M.F);S.base.set(h[x],u[x],f[x]),S.play(A,{fade:0}),S.update(.001);let T=S.wpos("pelvis").y-u[x]-.058,N=S.wpos("pelvis").z-f[x];S.y=0,S.base.set(h[x],u[x]+Rn-T,f[x]-.075-N);let F=u[x]+Rn+.2;["l","r"].forEach((D,O)=>{if(M.stump.arm[D==="r"?0:1])return;let k=D==="l"?1:-1;S.ik.push({chain:["upperarm_"+D,"lowerarm_"+D,"hand_"+D],target:bi(h[x]+k*.222,F,f[x]+.055),w:1})}),S.play(A,{fade:0}),S.update(.001),S.update(.001),["l","r"].forEach(D=>{if(M.stump.arm[D==="r"?0:1])return;let O=Ct=>bi(...M.heads[M.boneIndex(Ct+"_"+D)]),k=O("hand"),G=O("index_01"),Z=O("pinky_01"),it=G.clone().add(Z).multiplyScalar(.5).sub(k).normalize(),Q=G.clone().sub(Z);Q.addScaledVector(it,-Q.dot(it)).normalize();let gt=(Ct,Ut)=>new Kt().makeBasis(Ct,Ut,bi().crossVectors(Ct,Ut)),Ht=D==="l"?-1:1,At=bi(0,-.3,1).normalize(),q=gt(it,Q),$=gt(At,bi(Ht,0,0)),nt=new Be().setFromRotationMatrix($.multiply(q.invert())),Mt=M.bone("hand_"+D),wt=Mt.parent.getWorldQuaternion(new Be).invert();Mt.quaternion.copy(wt.multiply(nt)),Mt.updateMatrixWorld(!0)});let B=Math.min(...["foot_l","foot_r"].map(D=>S.wpos(D).y))-M.radius.foot_l/M.H;if(B>u[x]+.03){let D=(S.wpos("foot_l").z+S.wpos("foot_r").z)/2;r.add(ot(new ke(.3,B-u[x],.24),vi("#3a2415"),[h[x],(B+u[x])/2,D+.05]))}let L=E.weapon&&E.weapon.kind;if(M.wpn){M.wpn.visible=!1;let D=Pc(L),O=new Nn().setFromObject(D),k=.055,G=new we;D.scale.setScalar(k),D.position.y=-O.min.y*k,L==="sword"&&(D.rotation.x=Math.PI,D.position.y=O.max.y*k),G.add(D);let Z=x===1?-1:1;G.position.set(h[x]+Z*.272,u[x],f[x]+.2),G.rotation.set(-.13,-Math.PI/2+Z*.35,0,"YXZ"),x===0&&(G.position.z+=.02),r.add(G)}r.add(M.root)}catch(M){console.warn("왕좌 그리기 실패",M)}}let _=new We(17,e/n,.1,30),m=1.62,g=2.08,y=Math.max(m,g/(e/n))/2/Math.tan(17*Math.PI/360);_.position.set(0,1.02,y),_.lookAt(0,.62,0),s.setSize(e,n,!1),i.W=i.Hh=0,s.render(r,_);let v=document.createElement("canvas");return v.width=e,v.height=n,v.getContext("2d").drawImage(s.domElement,0,0),r.traverse(x=>{x.isMesh&&!a.some(E=>E.meshes.includes(x))&&x.geometry.dispose()}),a.forEach(x=>x.dispose()),o.shadow.map&&o.shadow.map.dispose(),v}var Op=document.currentScript,ny=Op?Op.src:"",Bc=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(ny);ap((Bc&&Bc[1]||"./")+"human/",Bc&&Bc[2]);var Vu=!1;try{let i=document.createElement("canvas"),t=i.getContext("webgl2");Vu=!!t;let e=t&&t.getExtension("WEBGL_lose_context");e&&e.loseContext()}catch{}var Qs=new Nc;window.BDE={ok:Vu,Battle:Uc,Sound:Ni,studio:Qs,vis:()=>({}),load:()=>Promise.all([Gn(),_i()]),mount:(i,t)=>Qs.mount(i,Object.assign({vis:window.BDE.vis(t.h)},t)),bust:(i,t,e)=>Qs.bust(i,t,e,window.BDE.vis(i)),prepBirth:i=>Up(i,Qs),thumb:(i,t)=>Qs.thumb(i,t,window.BDE.vis(i)),thrones:(i,t,e)=>Np(Qs,i.map(n=>({h:n.h,dead:n.dead,vis:window.BDE.vis(n.h)})),t,e),tick:i=>{if(Vu)try{Qs.tick(i)}catch(t){console.error(t)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
