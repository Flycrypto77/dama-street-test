(()=>{var X_=Object.defineProperty;var q_=(i,t)=>{for(var e in t)X_(i,e,{get:t[e],enumerable:!0})};var mp={};q_(mp,{_debug:()=>ZT,animate:()=>BT,cheer:()=>kT,getQuality:()=>qT,init:()=>LT,intro:()=>AT,introBusy:()=>RT,isMuted:()=>L_,isReady:()=>WT,promote:()=>GT,puff:()=>HT,react:()=>zT,setActive:()=>VT,setArena:()=>NT,setMuted:()=>I_,setQuality:()=>XT,sound:()=>YT,supported:()=>IT,update:()=>UT});var f0=0,nd=1,p0=2;var fr=1,m0=2,So=3,Us=0,En=1,Je=2,pr=0,Eo=1,on=2,id=3,sd=4,g0=5;var mr=100,_0=101,x0=102,y0=103,v0=104,M0=200,S0=201,E0=202,b0=203,rd=204,od=205,T0=206,w0=207,A0=208,R0=209,C0=210,P0=211,I0=212,L0=213,D0=214,cc=0,hc=1,uc=2,eo=3,dc=4,fc=5,pc=6,mc=7,Gc=0,N0=1,U0=2,Bi=0,ad=1,ld=2,cd=3,Ga=4,hd=5,ud=6,dd=7;var fd=300,gr=301,bo=302,Vc=303,Wc=304,ii=1e3,Di=1001,gc=1002,gn=1003,O0=1004;var Va=1005;var Vn=1006,Xc=1007;var hs=1008;var Zn=1009,pd=1010,md=1011,To=1012,qc=1013,Ai=1014,mi=1015,Ri=1016,Yc=1017,Zc=1018,_r=1020,gd=35902,_d=35899,xd=1021,yd=1022,Ci=1023,rs=1026,us=1027,Jc=1028,$c=1029,Os=1030,Kc=1031;var Qc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,jc=35840,th=35841,eh=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37488,ah=37489,Za=37490,lh=37491,ch=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,_h=37816,xh=37817,yh=37818,vh=37819,Mh=37820,Sh=37821,Eh=36492,bh=36494,Th=36495,wh=36283,Ah=36284,Ja=36285,Rh=36286;var ha=2300,_c=2301,oc=2302,Vu=2303,Wu=2400,Xu=2401,qu=2402;var F0=3200;var $a=0,B0=1,ds="",Mn="srgb",ua="srgb-linear",da="linear",Le="srgb";var ac=7680;var z0=519,k0=512,H0=513,G0=514,vd=515,V0=516,W0=517,Md=518,Sd=519,Ed=35044;var bd="300 es",fi=2e3,no=2001;function Y_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function X0(){let i=io("canvas");return i.style.display="block",i}var Ap={},so=null;function fa(...i){let t="THREE."+i.shift();so?so("log",t,...i):console.log(t,...i)}function q0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=q0(i);let t="THREE."+i.shift();if(so)so("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=q0(i);let t="THREE."+i.shift();if(so)so("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function or(...i){let t=i.join(" ");t in Ap||(Ap[t]=!0,Kt(...i))}function Y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Z0={[cc]:cc,[uc]:pc,[dc]:dc,[eo]:fc,[hc]:hc,[pc]:uc,[mc]:mc,[fc]:eo},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rp=1234567,oa=Math.PI/180,ro=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function J_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $_(i,t,e){return i!==t?(e-i)/(t-i):0}function aa(i,t,e){return(1-e)*i+e*t}function K_(i,t,e,n){return aa(i,t,1-Math.exp(-e*n))}function Q_(i,t=1){return t-Math.abs(Td(i,t*2)-t)}function j_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ex(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nx(i,t){return i+Math.random()*(t-i)}function ix(i){return i*(.5-Math.random())}function sx(i){i!==void 0&&(Rp=i);let t=Rp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rx(i){return i*oa}function ox(i){return i*ro}function ax(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rd(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ka={DEG2RAD:oa,RAD2DEG:ro,generateUUID:fs,clamp:pe,euclideanModulo:Td,mapLinear:J_,inverseLerp:$_,lerp:aa,damp:K_,pingpong:Q_,smoothstep:j_,smootherstep:tx,randInt:ex,randFloat:nx,randFloatSpread:ix,seededRandom:sx,degToRad:rx,radToDeg:ox,isPowerOfTwo:ax,ceilPowerOfTwo:lx,floorPowerOfTwo:wd,setQuaternionFromProperEuler:cx,normalize:Rd,denormalize:Ad},Nd=class Nd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;var dt=Nd,pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yu.copy(this).projectOnVector(t),this.sub(yu)}reflect(t){return this.sub(yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var U=Ud,yu=new U,Cp=new pi,Od=class Od{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],M=s[4],y=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*_+a*x+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*y+l*v,r[1]=c*_+h*x+u*S,r[4]=c*m+h*M+u*b,r[7]=c*g+h*y+u*v,r[2]=d*_+f*x+p*S,r[5]=d*m+f*M+p*b,r[8]=d*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Od.prototype.isMatrix3=!0;var re=Od,vu=new re,Pp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ip=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hx(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:da,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Me=hx();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=io("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ux=0,oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var dx=0,Su=new U,Nn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=Vn,o=hs,a=Ci,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=fs(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=fd;Nn.DEFAULT_ANISOTROPY=1;var Fd=class Fd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,S=(g+1)/2,b=(h+d)/4,v=(u+_)/4,E=(p+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fd.prototype.isVector4=!0;var Ge=Fd,yc=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pa=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hc=class Hc{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fx,t,px)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ts.crossVectors(n,ei),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ts.crossVectors(n,ei)),Ts.normalize(),Ll.crossVectors(ei,Ts),s[0]=Ts.x,s[4]=Ll.x,s[8]=ei.x,s[1]=Ts.y,s[5]=Ll.y,s[9]=ei.y,s[2]=Ts.z,s[6]=Ll.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],M=n[7],y=n[11],S=n[15],b=s[0],v=s[4],E=s[8],C=s[12],A=s[1],P=s[5],N=s[9],H=s[13],w=s[2],L=s[6],B=s[10],O=s[14],k=s[3],I=s[7],V=s[11],W=s[15];return r[0]=o*b+a*A+l*w+c*k,r[4]=o*v+a*P+l*L+c*I,r[8]=o*E+a*N+l*B+c*V,r[12]=o*C+a*H+l*O+c*W,r[1]=h*b+u*A+d*w+f*k,r[5]=h*v+u*P+d*L+f*I,r[9]=h*E+u*N+d*B+f*V,r[13]=h*C+u*H+d*O+f*W,r[2]=p*b+_*A+m*w+g*k,r[6]=p*v+_*P+m*L+g*I,r[10]=p*E+_*N+m*B+g*V,r[14]=p*C+_*H+m*O+g*W,r[3]=x*b+M*A+y*w+S*k,r[7]=x*v+M*P+y*L+S*I,r[11]=x*E+M*N+y*B+S*V,r[15]=x*C+M*H+y*O+S*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*f-c*d,M=a*f-c*u,y=a*d-l*u,S=o*f-c*h,b=o*d-l*h,v=o*u-a*h;return e*(_*x-m*M+g*y)-n*(p*x-m*S+g*b)+s*(p*M-_*S+g*v)-r*(p*y-_*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*a-n*o,M=e*l-s*o,y=e*c-r*o,S=n*l-s*a,b=n*c-r*a,v=s*c-r*l,E=h*_-u*p,C=h*m-d*p,A=h*g-f*p,P=u*m-d*_,N=u*g-f*_,H=d*g-f*m,w=x*H-M*N+y*P+S*A-b*C+v*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return t[0]=(a*H-l*N+c*P)*L,t[1]=(s*N-n*H-r*P)*L,t[2]=(_*v-m*b+g*S)*L,t[3]=(d*b-u*v-f*S)*L,t[4]=(l*A-o*H-c*C)*L,t[5]=(e*H-s*A+r*C)*L,t[6]=(m*y-p*v-g*M)*L,t[7]=(h*v-d*y+f*M)*L,t[8]=(o*N-a*A+c*E)*L,t[9]=(n*A-e*N-r*E)*L,t[10]=(p*b-_*y+g*x)*L,t[11]=(u*y-h*b-f*x)*L,t[12]=(a*C-o*P-l*E)*L,t[13]=(e*P-n*C+s*E)*L,t[14]=(_*M-p*S-m*x)*L,t[15]=(h*S-u*M+d*x)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,x=l*c,M=l*h,y=l*u,S=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*S,s[1]=(f+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+M)*v,s[9]=(m-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===fi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===no)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===fi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===no)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hc.prototype.isMatrix4=!0;var Se=Hc,Or=new U,Mi=new Se,fx=new U(0,0,0),px=new U(1,1,1),Ts=new U,Ll=new U,ei=new U,Lp=new Se,Dp=new pi,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mx=0,Np=new U,Fr=new pi,Qi=new Se,Dl=new U,$o=new U,gx=new U,_x=new pi,Up=new U(1,0,0),Op=new U(0,1,0),Fp=new U(0,0,1),Bp={type:"added"},xx={type:"removed"},Br={type:"childadded",child:null},Eu={type:"childremoved",child:null},nn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ui,n=new pi,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new re}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Up,t)}rotateY(t){return this.rotateOnAxis(Op,t)}rotateZ(t){return this.rotateOnAxis(Fp,t)}translateOnAxis(t,e){return Np.copy(t).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Up,t)}translateY(t){return this.translateOnAxis(Op,t)}translateZ(t){return this.translateOnAxis(Fp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dl.copy(t):Dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt($o,Dl,this.up):Qi.lookAt(Dl,$o,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bp),Br.child=t,this.dispatchEvent(Br),Br.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xx),Eu.child=t,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bp),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,_x,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yx={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function bu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Td(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=J0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Me.workingToColorSpace(In.copy(this),t),Math.round(pe(In.r*255,0,255))*65536+Math.round(pe(In.g*255,0,255))*256+Math.round(pe(In.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Mn){Me.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Nl);let n=aa(ws.h,Nl.h,e),s=aa(ws.s,Nl.s,e),r=aa(ws.l,Nl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Jt;Jt.NAMES=J0;var ma=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new U,ji=new U,Tu=new U,ts=new U,zr=new U,kr=new U,zp=new U,wu=new U,Au=new U,Ru=new U,Cu=new Ge,Pu=new Ge,Iu=new Ge,is=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),ji.subVectors(n,e),Tu.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(ji),l=Si.dot(Tu),c=ji.dot(ji),h=ji.dot(Tu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cu.setScalar(0),Pu.setScalar(0),Iu.setScalar(0),Cu.fromBufferAttribute(t,e),Pu.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cu,r.x),o.addScaledVector(Pu,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),ji.subVectors(t,e),Si.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),kr.subVectors(r,n),wu.subVectors(t,n);let l=zr.dot(wu),c=kr.dot(wu);if(l<=0&&c<=0)return e.copy(n);Au.subVectors(t,s);let h=zr.dot(Au),u=kr.dot(Au);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(zr,o);Ru.subVectors(t,r);let f=zr.dot(Ru),p=kr.dot(Ru);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(kr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return zp.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(zp,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(zr,o).addScaledVector(kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(t.matrixWorld),this.union(Ul)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ko),Ol.subVectors(this.max,Ko),Hr.subVectors(t.a,Ko),Gr.subVectors(t.b,Ko),Vr.subVectors(t.c,Ko),As.subVectors(Gr,Hr),Rs.subVectors(Vr,Gr),er.subVectors(Hr,Vr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-er.z,er.y,As.z,0,-As.x,Rs.z,0,-Rs.x,er.z,0,-er.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-er.y,er.x,0];return!Lu(e,Hr,Gr,Vr,Ol)||(e=[1,0,0,0,1,0,0,0,1],!Lu(e,Hr,Gr,Vr,Ol))?!1:(Fl.crossVectors(As,Rs),e=[Fl.x,Fl.y,Fl.z],Lu(e,Hr,Gr,Vr,Ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,Ul=new Oi,Hr=new U,Gr=new U,Vr=new U,As=new U,Rs=new U,er=new U,Ko=new U,Ol=new U,Fl=new U,nr=new U;function Lu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new U,Bl=new dt,vx=0,Dn=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ed,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.array)}};var ga=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mx=new Oi,Qo=new U,Du=new U,os=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(Du)),this.expandByPoint(Qo.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sx=0,di=new Se,Nu=new nn,Wr=new U,ni=new Oi,jo=new Oi,mn=new U,Ye=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y_(t)?_a:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ni.min,jo.min),ni.expandByPoint(mn),mn.addVectors(ni.max,jo.max),ni.expandByPoint(mn)):(ni.expandByPoint(jo.min),ni.expandByPoint(jo.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),mn.add(Wr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let h=new U,u=new U,d=new U,f=new dt,p=new dt,_=new dt,m=new U,g=new U;function x(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[P].add(m),l[C].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let P=M[C],N=P.start,H=P.count;for(let w=N,L=N+H;w<L;w+=3)x(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let y=new U,S=new U,b=new U,v=new U;function E(C){b.fromBufferAttribute(s,C),v.copy(b);let A=a[C];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),S.crossVectors(v,A);let N=S.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Dn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ed,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new U,co=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ch(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.data.array)}},Uu=new U,Ex=new U,bx=new re,Yn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uu.subVectors(n,e).cross(Ex.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bx.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tx=0,bi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Eo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=od,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sn=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,ta=new U,qr=new U,Yr=new U,Zr=new dt,ea=new dt,$0=new Se,zl=new U,na=new U,kl=new U,Hp=new dt,Ou=new dt,Gp=new dt,Un=class extends nn{constructor(t=new Sn){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new Ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new co(n,3,0,!1)),Xr.setAttribute("uv",new co(n,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),$0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Hl(zl.set(-.5,-.5,0),Yr,o,qr,s,r),Hl(na.set(.5,-.5,0),Yr,o,qr,s,r),Hl(kl.set(.5,.5,0),Yr,o,qr,s,r),Hp.set(0,0),Ou.set(1,0),Gp.set(1,1);let a=t.ray.intersectTriangle(zl,na,kl,!1,ta);if(a===null&&(Hl(na.set(-.5,.5,0),Yr,o,qr,s,r),Ou.set(0,1),a=t.ray.intersectTriangle(zl,kl,na,!1,ta),a===null))return;let l=t.ray.origin.distanceTo(ta);l<t.near||l>t.far||e.push({distance:l,point:ta.clone(),uv:is.getInterpolation(ta,zl,na,kl,Hp,Ou,Gp,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Hl(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*Zr.x-s*Zr.y,ea.y=s*Zr.x+r*Zr.y):ea.copy(Zr),i.copy(t),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4($0)}var ns=new U,Fu=new U,Gl=new U,Vl=new U,ho=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fu.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gl),a=Vl.dot(this.direction),l=-Vl.dot(Gl),c=Vl.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(Gl,d),f}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,E,C,A,P,N,H,w,L,B,O,k;if(y>=S&&y>=b?(C=l,N=u,L=p,k=g,l>=0?(v=c,E=h,A=d,P=f,H=_,w=m,B=x,O=M):(v=h,E=c,A=f,P=d,H=m,w=_,B=M,O=x)):S>=b?(C=c,N=d,L=_,k=x,c>=0?(v=h,E=l,A=f,P=u,H=m,w=p,B=M,O=g):(v=l,E=h,A=u,P=f,H=p,w=m,B=g,O=M)):(C=h,N=f,L=m,k=M,h>=0?(v=l,E=c,A=u,P=d,H=p,w=_,B=g,O=x):(v=c,E=l,A=d,P=u,H=_,w=p,B=x,O=g)),C===0)return null;let I=v/C,V=E/C,W=1/C,Q=A-I*N,gt=P-V*N,X=H-I*L,ut=w-V*L,Rt=B-I*k,Dt=O-V*k,at=Rt*ut-Dt*X,Ut=Q*Dt-gt*Rt,Ie=X*gt-ut*Q;if(s){if(at<0||Ut<0||Ie<0)return null}else if((at<0||Ut<0||Ie<0)&&(at>0||Ut>0||Ie>0))return null;let Vt=at+Ut+Ie;if(Vt===0)return null;let ie=W*(at*N+Ut*L+Ie*k);return(Vt>0?ie<0:ie>0)?null:this.at(ie/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vp=new Se,ir=new ho,Wl=new os,Wp=new U,Xl=new U,ql=new U,Yl=new U,Bu=new U,Zl=new U,Xp=new U,Jl=new U,J=class extends nn{constructor(t=new Ye,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bu.fromBufferAttribute(u,t),o?Zl.addScaledVector(Bu,h):Zl.addScaledVector(Bu.sub(e),h))}e.add(Zl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Wl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Wl,Wp)===null||ir.origin.distanceToSquared(Wp)>(t.far-t.near)**2))&&(Vp.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let b=a.getX(y),v=a.getX(y+1),E=a.getX(y+2);s=$l(this,g,t,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=$l(this,o,t,n,c,h,u,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let b=y,v=y+1,E=y+2;s=$l(this,g,t,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=m,M=m+1,y=m+2;s=$l(this,o,t,n,c,h,u,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wx(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jl);return c<e.near||c>e.far?null:{distance:c,point:Jl.clone(),object:i}}function $l(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Xl),i.getVertexPosition(l,ql),i.getVertexPosition(c,Yl);let h=wx(i,t,e,n,Xl,ql,Yl,Xp);if(h){let u=new U;is.getBarycoord(Xp,Xl,ql,Yl,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=is.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};is.getNormal(Xl,ql,Yl,d.normal),h.face=d,h.barycoord=u}return h}var ya=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends Dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new Se,qp=new Se,Kl=[],Yp=new Oi,Ax=new Se,ia=new J,sa=new os,Ti=class extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ax)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),Yp.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Yp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),sa.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),qp.multiplyMatrices(n,Jr),ia.matrixWorld=qp,ia.raycast(t,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,e.push(l)}Kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Jc,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new os,Rx=new dt(.5,.5),Ql=new U,Ps=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-p,S-x).normalize(),s[1].setComponents(c+o,f+h,g+p,S+x).normalize(),s[2].setComponents(c+a,f+u,g+_,S+M).normalize(),s[3].setComponents(c-a,f-u,g-_,S-M).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,S-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-y).normalize(),e===fi)s[5].setComponents(c+l,f+d,g+m,S+y).normalize();else if(e===no)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=Rx.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ql.x=s.normal.x>0?t.max.x:t.min.x,Ql.y=s.normal.y>0?t.max.y:t.min.y,Ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zp=new Se,Mc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(Zp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fo=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jp=new Se,Yu=new ho,jl=new os,tc=new U,va=class extends nn{constructor(t=new Ye,e=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,t.ray.intersectsSphere(jl)===!1)return;Jp.copy(s).invert(),Yu.copy(t.ray).applyMatrix4(Jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);tc.fromBufferAttribute(u,m),$p(tc,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)tc.fromBufferAttribute(u,p),$p(tc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $p(i,t,e,n,s,r,o){let a=Yu.distanceSqToPoint(i);if(a<e){let l=new U;Yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ma=class extends Nn{constructor(t=[],e=gr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends Nn{constructor(t,e,n=Ai,s,r,o,a=gn,l=gn,c,h=rs,u=1){if(h!==rs&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends as{constructor(t,e=Ai,n=gr,s,r,o=gn,a=gn,l,c=rs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(_,m,g,x,M,y,S,b,v,E,C){let A=y/v,P=S/E,N=y/2,H=S/2,w=b/2,L=v+1,B=E+1,O=0,k=0,I=new U;for(let V=0;V<B;V++){let W=V*P-H;for(let Q=0;Q<L;Q++){let gt=Q*A-N;I[_]=gt*x,I[m]=W*M,I[g]=w,c.push(I.x,I.y,I.z),I[_]=0,I[m]=0,I[g]=b>0?1:-1,h.push(I.x,I.y,I.z),u.push(Q/v),u.push(1-V/E),O+=1}}for(let V=0;V<E;V++)for(let W=0;W<v;W++){let Q=d+W+L*V,gt=d+W+L*(V+1),X=d+(W+1)+L*(V+1),ut=d+(W+1)+L*V;l.push(Q,gt,ut),l.push(gt,X,ut),k+=6}a.addGroup(f,k,C),f+=k,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class i extends Ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,_=s+1,m=new U,g=new U;for(let x=0;x<=p;x++){let M=0,y=0,S=0,b=0;if(x<=n){let C=x/n,A=C*Math.PI/2;y=-h-t*Math.cos(A),S=t*Math.sin(A),b=-t*Math.cos(A),M=C*u}else if(x<=n+r){let C=(x-n)/r;y=-h+C*e,S=t,b=0,M=u+C*d}else{let C=(x-n-r)/n,A=C*Math.PI/2;y=h+t*Math.sin(A),S=t*Math.cos(A),b=t*Math.sin(A),M=u+d+C*u}let v=Math.max(0,Math.min(1,M/f)),E=0;x===0?E=.5/s:x===p&&(E=-.5/s);for(let C=0;C<=s;C++){let A=C/s,P=A*Math.PI*2,N=Math.sin(P),H=Math.cos(P);g.x=-S*H,g.y=y,g.z=S*N,a.push(g.x,g.y,g.z),m.set(-S*H,b,S*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+E,v)}if(x>0){let C=(x-1)*_;for(let A=0;A<s;A++){let P=C+A,N=C+A+1,H=x*_+A,w=x*_+A+1;o.push(P,N,H),o.push(N,w,H)}}}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_n=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function x(){let y=new U,S=new U,b=0,v=(e-t)/n;for(let E=0;E<=r;E++){let C=[],A=E/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,w=H*l+a,L=Math.sin(w),B=Math.cos(w);S.x=P*L,S.y=-A*n+m,S.z=P*B,u.push(S.x,S.y,S.z),y.set(L,v,B).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-A),C.push(p++)}_.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let A=_[C][E],P=_[C+1][E],N=_[C+1][E+1],H=_[C][E+1];(t>0||C!==0)&&(h.push(A,P,H),b+=3),(e>0||C!==r-1)&&(h.push(P,N,H),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let S=p,b=new dt,v=new U,E=0,C=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let w=N/s*l+a,L=Math.cos(w),B=Math.sin(w);v.x=C*B,v.y=m*A,v.z=C*L,u.push(v.x,v.y,v.z),d.push(0,A,0),b.x=L*.5+.5,b.y=B*.5*A+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let H=S+N,w=P+N;y===!0?h.push(w,w+1,H):h.push(w+1,w,H),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Se;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},po=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sc=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kp=new U,Qp=new U,zu=new Cd,ku=new Cd,Hu=new Cd,mo=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qp.subVectors(s[0],s[1]).add(s[0]),c=Qp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),zu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),ku.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),Hu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ku.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zu.calc(l),ku.calc(l),Hu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cx(i,t){let e=1-i;return e*e*t}function Px(i,t){return 2*(1-i)*i*t}function Ix(i,t){return i*i*t}function la(i,t,e,n){return Cx(i,t)+Px(i,e)+Ix(i,n)}function Lx(i,t){let e=1-i;return e*e*e*t}function Dx(i,t){let e=1-i;return 3*e*e*i*t}function Nx(i,t){return 3*(1-i)*i*i*t}function Ux(i,t){return i*i*i*t}function ca(i,t,e,n,s){return Lx(i,t)+Dx(i,e)+Nx(i,n)+Ux(i,s)}var wa=class extends ri{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends ri{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y),ca(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends ri{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends ri{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ri{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ri{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y),la(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(jp(a,l.x,c.x,h.x,u.x),jp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:mo,CubicBezierCurve:wa,CubicBezierCurve3:Ec,EllipseCurve:po,LineCurve:Aa,LineCurve3:bc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),wc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends wc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ra(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wa(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new po(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ls=class extends Ia{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}};function Ox(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=K0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function K0(i,t,e,n,s){let r;if(s===Qx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=t0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=t0(o/n|0,i[o],i[o+1],r);return r&&go(r,r.next)&&(Na(r),r=r.next),r}function lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||qe(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bx(i,n,s,r):Fx(i)){t.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zx(lr(i),t),La(i,t,e,n,s,r,2)):o===2&&kx(i,t,e,n,s,r):La(lr(i),t,e,n,s,r,1);break}}}function Fx(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ra(s,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),g=Zu(f,p,t,e,n),x=Zu(_,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ra(a,h,l,u,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ra(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ra(a,h,l,u,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ra(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!go(n,s)&&j0(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return lr(e)}function kx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jx(o,a)){let l=tm(o,a);o=lr(o,o.next),l=lr(l,l.next),La(o,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=K0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zx(c))}s.sort(Gx);for(let r=0;r<s.length;r++)e=Vx(s[r],e);return e}function Gx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vx(i,t){let e=Wx(i,t);if(!e)return t;let n=tm(e,i);return lr(n,n.next),lr(e,e.next)}function Wx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(go(i,e))return e;do{if(go(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Q0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xx(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function qx(i,t,e,n){let s=i;do s.z===0&&(s.z=Zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yx(s)}function Yx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Q0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ra(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Q0(i,t,e,n,s,r,o,a)}function Jx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$x(i,t)&&(Da(i,t)&&Da(t,i)&&Kx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||go(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function j0(i,t,e,n){let s=nc(qe(i,t,e)),r=nc(qe(i,t,n)),o=nc(qe(e,n,i)),a=nc(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&ec(i,e,t)||r===0&&ec(i,n,t)||o===0&&ec(e,i,n)||a===0&&ec(e,t,n))}function ec(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function nc(i){return i>0?1:i<0?-1:0}function $x(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Kx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tm(i,t){let e=Ju(i.i,i.x,i.y),n=Ju(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function t0(i,t,e,n){let s=Ju(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ju(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $u=class{static triangulate(t,e,n=2){return Ox(t,e,n)}},rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];e0(t),n0(n,t);let o=t.length;e.forEach(e0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,n0(n,e[l]);let a=$u.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function e0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function n0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends Ye{constructor(t=new ls([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:jx,M,y=!1,S,b,v,E;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,nt),b=new U,v=new U,E=new U}d||(m=0,f=0,p=0,_=0);let C=a.extractPoints(c),A=C.shape,P=C.holes;if(!rr.isClockWise(A)){A=A.reverse();for(let nt=0,tt=P.length;nt<tt;nt++){let j=P[nt];rr.isClockWise(j)&&(P[nt]=j.reverse())}}function H(nt){let j=10000000000000001e-36,ht=nt[0];for(let lt=1;lt<=nt.length;lt++){let vt=lt%nt.length,xt=nt[vt],Yt=xt.x-ht.x,Zt=xt.y-ht.y,kt=Yt*Yt+Zt*Zt,F=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(ht.x),Math.abs(ht.y)),ce=j*F*F;if(kt<=ce){nt.splice(vt,1),lt--;continue}ht=xt}}H(A),P.forEach(H);let w=P.length,L=A;for(let nt=0;nt<w;nt++){let tt=P[nt];A=A.concat(tt)}function B(nt,tt,j){return tt||jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(tt,j)}let O=A.length;function k(nt,tt,j){let ht,lt,vt,xt=nt.x-tt.x,Yt=nt.y-tt.y,Zt=j.x-nt.x,kt=j.y-nt.y,F=xt*xt+Yt*Yt,ce=xt*kt-Yt*Zt;if(Math.abs(ce)>Number.EPSILON){let Lt=Math.sqrt(F),te=Math.sqrt(Zt*Zt+kt*kt),ft=tt.x-Yt/Lt,He=tt.y+xt/Lt,Wt=j.x-kt/te,$t=j.y+Zt/te,D=((Wt-ft)*kt-($t-He)*Zt)/(xt*kt-Yt*Zt);ht=ft+xt*D-nt.x,lt=He+Yt*D-nt.y;let T=ht*ht+lt*lt;if(T<=2)return new dt(ht,lt);vt=Math.sqrt(T/2)}else{let Lt=!1;xt>Number.EPSILON?Zt>Number.EPSILON&&(Lt=!0):xt<-Number.EPSILON?Zt<-Number.EPSILON&&(Lt=!0):Math.sign(Yt)===Math.sign(kt)&&(Lt=!0),Lt?(ht=-Yt,lt=xt,vt=Math.sqrt(F)):(ht=xt,lt=Yt,vt=Math.sqrt(F/2))}return new dt(ht/vt,lt/vt)}let I=[];for(let nt=0,tt=L.length,j=tt-1,ht=nt+1;nt<tt;nt++,j++,ht++)j===tt&&(j=0),ht===tt&&(ht=0),I[nt]=k(L[nt],L[j],L[ht]);let V=[],W,Q=I.concat();for(let nt=0,tt=w;nt<tt;nt++){let j=P[nt];W=[];for(let ht=0,lt=j.length,vt=lt-1,xt=ht+1;ht<lt;ht++,vt++,xt++)vt===lt&&(vt=0),xt===lt&&(xt=0),W[ht]=k(j[ht],j[vt],j[xt]);V.push(W),Q=Q.concat(W)}let gt;if(m===0)gt=rr.triangulateShape(L,P);else{let nt=[],tt=[];for(let j=0;j<m;j++){let ht=j/m,lt=f*Math.cos(ht*Math.PI/2),vt=p*Math.sin(ht*Math.PI/2)+_;for(let xt=0,Yt=L.length;xt<Yt;xt++){let Zt=B(L[xt],I[xt],vt);Ut(Zt.x,Zt.y,-lt),ht===0&&nt.push(Zt)}for(let xt=0,Yt=w;xt<Yt;xt++){let Zt=P[xt];W=V[xt];let kt=[];for(let F=0,ce=Zt.length;F<ce;F++){let Lt=B(Zt[F],W[F],vt);Ut(Lt.x,Lt.y,-lt),ht===0&&kt.push(Lt)}ht===0&&tt.push(kt)}}gt=rr.triangulateShape(nt,tt)}let X=gt.length,ut=p+_;for(let nt=0;nt<O;nt++){let tt=d?B(A[nt],Q[nt],ut):A[nt];y?(v.copy(S.normals[0]).multiplyScalar(tt.x),b.copy(S.binormals[0]).multiplyScalar(tt.y),E.copy(M[0]).add(v).add(b),Ut(E.x,E.y,E.z)):Ut(tt.x,tt.y,0)}for(let nt=1;nt<=h;nt++)for(let tt=0;tt<O;tt++){let j=d?B(A[tt],Q[tt],ut):A[tt];y?(v.copy(S.normals[nt]).multiplyScalar(j.x),b.copy(S.binormals[nt]).multiplyScalar(j.y),E.copy(M[nt]).add(v).add(b),Ut(E.x,E.y,E.z)):Ut(j.x,j.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let tt=nt/m,j=f*Math.cos(tt*Math.PI/2),ht=p*Math.sin(tt*Math.PI/2)+_;for(let lt=0,vt=L.length;lt<vt;lt++){let xt=B(L[lt],I[lt],ht);Ut(xt.x,xt.y,u+j)}for(let lt=0,vt=P.length;lt<vt;lt++){let xt=P[lt];W=V[lt];for(let Yt=0,Zt=xt.length;Yt<Zt;Yt++){let kt=B(xt[Yt],W[Yt],ht);y?Ut(kt.x,kt.y+M[h-1].y,M[h-1].x+j):Ut(kt.x,kt.y,u+j)}}}Rt(),Dt();function Rt(){let nt=s.length/3;if(d){let tt=0,j=O*tt;for(let ht=0;ht<X;ht++){let lt=gt[ht];Ie(lt[2]+j,lt[1]+j,lt[0]+j)}tt=h+m*2,j=O*tt;for(let ht=0;ht<X;ht++){let lt=gt[ht];Ie(lt[0]+j,lt[1]+j,lt[2]+j)}}else{for(let tt=0;tt<X;tt++){let j=gt[tt];Ie(j[2],j[1],j[0])}for(let tt=0;tt<X;tt++){let j=gt[tt];Ie(j[0]+O*h,j[1]+O*h,j[2]+O*h)}}n.addGroup(nt,s.length/3-nt,0)}function Dt(){let nt=s.length/3,tt=0;at(L,tt),tt+=L.length;for(let j=0,ht=P.length;j<ht;j++){let lt=P[j];at(lt,tt),tt+=lt.length}n.addGroup(nt,s.length/3-nt,1)}function at(nt,tt){let j=nt.length;for(;--j>=0;){let ht=j,lt=j-1;lt<0&&(lt=nt.length-1);for(let vt=0,xt=h+m*2;vt<xt;vt++){let Yt=O*vt,Zt=O*(vt+1),kt=tt+ht+Yt,F=tt+lt+Yt,ce=tt+lt+Zt,Lt=tt+ht+Zt;Vt(kt,F,ce,Lt)}}}function Ut(nt,tt,j){l.push(nt),l.push(tt),l.push(j)}function Ie(nt,tt,j){ie(nt),ie(tt),ie(j);let ht=s.length/3,lt=x.generateTopUV(n,s,ht-3,ht-2,ht-1);qt(lt[0]),qt(lt[1]),qt(lt[2])}function Vt(nt,tt,j,ht){ie(nt),ie(tt),ie(ht),ie(tt),ie(j),ie(ht);let lt=s.length/3,vt=x.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);qt(vt[0]),qt(vt[1]),qt(vt[3]),qt(vt[1]),qt(vt[2]),qt(vt[3])}function ie(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function qt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ty(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new i(n,t.options)}},jx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-u),new dt(d,1-p),new dt(_,1-g)]:[new dt(a,1-l),new dt(h,1-u),new dt(f,1-p),new dt(m,1-g)]}};function ty(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cr=class i extends Ye{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new dt,f=new U,p=new U,_=new U,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let M=n+x*h*s,y=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);let v=l[3*b+0]*y,E=l[3*b+1],C=l[3*b+0]*S;c.push(v,E,C)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,S=y,b=y+t.length,v=y+t.length+1,E=y+1;r.push(S,b,E),r.push(v,E,b)}this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ee=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*d-o;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let M=x+c*g,y=x+c*(g+1),S=x+1+c*(g+1),b=x+1+c*g;f.push(M,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new U,p=new dt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,M=x,y=x+n+1,S=x+n+2,b=x+1;a.push(M,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _e=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],M=g/n,y=o+M*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let C=E/e,A=s+C*r;u.x=-b*Math.cos(A),u.y=S,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-M),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let M=h[g][x+1],y=h[g][x],S=h[g+1][x],b=h[g+1][x+1];(g!==0||o>0)&&f.push(M,y,b),(g!==n-1||l<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ne=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xo=class i extends Ye{constructor(t=new Ca(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new dt,h=new U,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),g()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],S=o.binormals[M];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,E=Math.sin(v),C=-Math.cos(v);l.x=C*y.x+E*S.x,l.y=C*y.y+E*S.y,l.z=C*y.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let S=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),v=(s+1)*M+y,E=(s+1)*(M-1)+y;p.push(S,b,E),p.push(b,v,E)}}function x(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(i0(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(i0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function i0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ey(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var em={clone:xr,merge:On},ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ny,this.fragmentShader=iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=ey(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends Fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cs=class extends xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ua=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rc=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ic(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,a=2*e-n;break;case qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*n-e;break;case qu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+x*o[c+S]+M*o[l+S]+y*o[u+S];return r}},Ic=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Lc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,x=u[g],M=u[g+1],y=t*d+p*2,S=h[y],b=h[y+1],v=ry(n,e,x,S,s);r[p]=nm(v,_,M,b,m)}return r}};function nm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sy(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ry(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=nm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sy(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ic(t.settings)&&(n.settings={inTangents:$r(t.settings.inTangents,Array),outTangents:$r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ic(this.settings)&&(s0(this.settings.inTangents,t),s0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ic(this.settings)&&(r0(this.settings.inTangents,t),r0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Z_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function s0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function r0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=_c;var Ds=class extends oi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ha;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="color";var Uc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="number";var Oc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oa=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends oi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ha;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Fc.prototype.ValueTypeName="vector";var lc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(o0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!o0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function o0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Bc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new Bc,yo=class{constructor(t){this.manager=t!==void 0?t:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new WeakMap,zc=class extends yo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=lc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Kr.get(o);u===void 0&&(u=[],Kr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=io("img");function l(){h(),e&&e(this);let u=Kr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),lc.remove(`image:${t}`);let d=Kr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),lc.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var hr=class extends yo{constructor(t){super(t)}load(t,e,n,s){let r=new Nn,o=new zc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},vo=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fa=class extends vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gu=new Se,a0=new U,l0=new U,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;a0.setFromMatrixPosition(t.matrixWorld),e.position.copy(a0),l0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(l0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===no||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sc=new U,rc=new pi,Li=new U,za=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sc,rc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(sc,rc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new U,c0=new dt,h0=new dt,Ln=class extends za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,c0,h0),e.subVectors(h0,c0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ku=class extends Ba{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends vo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ka=class extends za{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends Ba{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=-90,jr=1,Mo=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Qr,jr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Qr,jr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(Qr,jr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(Qr,jr,t,e);a.layers=this.layers,this.add(a);let l=new Ln(Qr,jr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Qr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},kc=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Id="\\[\\]\\.:\\/",oy=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",ay="[^"+Id.replace("\\.","")+"]",ly=/((?:WC+[\/:])*)/.source.replace("WC",Ld),cy=/(WCOD+)?/.source.replace("WCOD",ay),hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),dy=new RegExp("^"+ly+cy+hy+uy+"$"),fy=["material","materials","bones","map"],ju=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oy,"")}static parseTrackName(t){let e=dy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ju;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $T=new Float32Array(1);var u0=new Se,Ha=class{constructor(t,e,n=0,s=1/0){this.ray=new ho(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return u0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u0),this}intersectObject(t,e=!0,n=[]){return td(t,this,n,e),n.sort(d0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)td(t[s],this,n,e);return n.sort(d0),n}};function d0(i,t){return i.distance-t.distance}function td(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)td(r[o],t,e,!0)}}var Bd=class Bd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bd.prototype.isMatrix2=!0;var ed=Bd;function Dd(i,t,e,n){let s=py(n);switch(e){case xd:return i*t;case Jc:return i*t/s.components*s.byteLength;case $c:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case yd:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case Qc:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:case nh:return Math.max(i,16)*Math.max(t,8)/4;case jc:case eh:return Math.max(i,8)*Math.max(t,8)/2;case ih:case sh:case oh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rh:case Za:case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eh:case bh:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case Rh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function py(i){switch(i){case Zn:case pd:return{byteLength:1,components:1};case To:case md:case Ri:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case Ai:case qc:case mi:return{byteLength:4,components:1};case gd:case _d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yy(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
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
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wy=`#ifdef USE_AOMAP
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
#endif`,Ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ry=`#ifdef USE_BATCHING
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
#endif`,Cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ny=`#ifdef USE_BUMPMAP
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
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vy=`#define PI 3.141592653589793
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
} // validated`,Wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",$y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ky=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,x1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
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
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:vy,alphahash_pars_fragment:My,alphamap_fragment:Sy,alphamap_pars_fragment:Ey,alphatest_fragment:by,alphatest_pars_fragment:Ty,aomap_fragment:wy,aomap_pars_fragment:Ay,batching_pars_vertex:Ry,batching_vertex:Cy,begin_vertex:Py,beginnormal_vertex:Iy,bsdfs:Ly,iridescence_fragment:Dy,bumpmap_pars_fragment:Ny,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:Oy,clipping_planes_pars_vertex:Fy,clipping_planes_vertex:By,color_fragment:zy,color_pars_fragment:ky,color_pars_vertex:Hy,color_vertex:Gy,common:Vy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:Xy,displacementmap_vertex:qy,emissivemap_fragment:Yy,emissivemap_pars_fragment:Zy,colorspace_fragment:Jy,colorspace_pars_fragment:$y,envmap_fragment:Ky,envmap_common_pars_fragment:Qy,envmap_pars_fragment:jy,envmap_pars_vertex:t1,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:d1,lights_toon_pars_fragment:f1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:_1,lights_fragment_begin:x1,lights_fragment_maps:y1,lights_fragment_end:v1,lightprobes_pars_fragment:M1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:T1,map_fragment:w1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:N1,morphtarget_pars_vertex:U1,morphtarget_vertex:O1,normal_fragment_begin:F1,normal_fragment_maps:B1,normal_pars_fragment:z1,normal_pars_vertex:k1,normal_vertex:H1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:J1,project_vertex:$1,dithering_fragment:K1,dithering_pars_fragment:Q1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:_v,worldpos_vertex:xv,background_vert:yv,background_frag:vv,backgroundCube_vert:Mv,backgroundCube_frag:Sv,cube_vert:Ev,cube_frag:bv,depth_vert:Tv,depth_frag:wv,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Iv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Ov,meshmatcap_vert:Fv,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Gv,meshphysical_vert:Vv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:Jv,shadow_frag:$v,sprite_vert:Kv,sprite_frag:Qv},Pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ki={basic:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:On([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:On([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:On([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:On([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:On([Pt.points,Pt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:On([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:On([Pt.common,Pt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:On([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:On([Pt.sprite,Pt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:On([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:On([Pt.lights,Pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ki.physical={uniforms:On([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Ph={r:0,b:0,g:0},jv=new Se,wm=new re;wm.set(-1,0,0,0,1,0,0,0,1);function tM(i,t,e,n,s,r){let o=new Jt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(x){let M=!1,y=f(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new J(new Ze(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:xr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wm),c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Le,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new J(new Ee(2,2),new Fi({name:"BackgroundMaterial",uniforms:xr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Me.getTransfer(y.colorSpace)!==Le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(Ph,Pd(i)),e.buffers.color.setClear(Ph.r,Ph.g,Ph.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function eM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,N,H,w,L){let B=!1,O=u(P,w,H,N);r!==O&&(r=O,c(r.object)),B=f(P,w,H,L),B&&p(P,w,H,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(P,N,H,w),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,H,w){let L=w.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let O=P.isInstancedMesh===!0?P.id:0,k=B[O];k===void 0&&(k={},B[O]=k);let I=k[H.id];I===void 0&&(I={},k[H.id]=I);let V=I[L];return V===void 0&&(V=d(l()),I[L]=V),V}function d(P){let N=[],H=[],w=[];for(let L=0;L<e;L++)N[L]=0,H[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:w,object:P,attributes:{},index:null}}function f(P,N,H,w){let L=r.attributes,B=N.attributes,O=0,k=H.getAttributes();for(let I in k)if(k[I].location>=0){let W=L[I],Q=B[I];if(Q===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==w}function p(P,N,H,w){let L={},B=N.attributes,O=0,k=H.getAttributes();for(let I in k)if(k[I].location>=0){let W=B[I];W===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),L[I]=Q,O++}r.attributes=L,r.attributesNum=O,r.index=w}function _(){let P=r.newAttributes;for(let N=0,H=P.length;N<H;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let H=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;H[P]=1,w[P]===0&&(i.enableVertexAttribArray(P),w[P]=1),L[P]!==N&&(i.vertexAttribDivisor(P,N),L[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let H=0,w=N.length;H<w;H++)N[H]!==P[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function M(P,N,H,w,L,B,O){O===!0?i.vertexAttribIPointer(P,N,H,L,B):i.vertexAttribPointer(P,N,H,w,L,B)}function y(P,N,H,w){_();let L=w.attributes,B=H.getAttributes(),O=N.defaultAttributeValues;for(let k in B){let I=B[k];if(I.location>=0){let V=L[k];if(V===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let W=V.normalized,Q=V.itemSize,gt=t.get(V);if(gt===void 0)continue;let X=gt.buffer,ut=gt.type,Rt=gt.bytesPerElement,Dt=ut===i.INT||ut===i.UNSIGNED_INT||V.gpuType===qc;if(V.isInterleavedBufferAttribute){let at=V.data,Ut=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Ie=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Vt=0;Vt<I.locationSize;Vt++)g(I.location+Vt,at.meshPerAttribute);P.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Vt=0;Vt<I.locationSize;Vt++)m(I.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Vt=0;Vt<I.locationSize;Vt++)M(I.location+Vt,Q/I.locationSize,ut,W,Ut*Rt,(Ie+Q/I.locationSize*Vt)*Rt,Dt)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<I.locationSize;at++)g(I.location+at,V.meshPerAttribute);P.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<I.locationSize;at++)m(I.location+at);i.bindBuffer(i.ARRAY_BUFFER,X);for(let at=0;at<I.locationSize;at++)M(I.location+at,Q/I.locationSize,ut,W,Q*Rt,Q/I.locationSize*at*Rt,Dt)}}else if(O!==void 0){let W=O[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(I.location,W);break;case 3:i.vertexAttrib3fv(I.location,W);break;case 4:i.vertexAttrib4fv(I.location,W);break;default:i.vertexAttrib1fv(I.location,W)}}}}x()}function S(){C();for(let P in n){let N=n[P];for(let H in N){let w=N[H];for(let L in w){let B=w[L];for(let O in B)h(B[O].object),delete B[O];delete w[L]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let H in N){let w=N[H];for(let L in w){let B=w[L];for(let O in B)h(B[O].object),delete B[O];delete w[L]}}delete n[P.id]}function v(P){for(let N in n){let H=n[N];for(let w in H){let L=H[w];if(L[P.id]===void 0)continue;let B=L[P.id];for(let O in B)h(B[O].object),delete B[O];delete L[P.id]}}}function E(P){for(let N in n){let H=n[N],w=P.isInstancedMesh===!0?P.id:0,L=H[w];if(L!==void 0){for(let B in L){let O=L[B];for(let k in O)h(O[k].object),delete O[k];delete L[B]}delete H[w],Object.keys(H).length===0&&delete n[N]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function nM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ci&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==mi&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function sM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var tl=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:pr});r.uniforms.tEquirect.value=e;let o=new J(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=Vn),new Mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sm=256,rM=3,oM=20,Am=256,Rm=16,aM=3,lM=new U,cM=new Jt,Ao=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new J(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=lM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(cM));let m=new Mo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sm,wd(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===bo?this._setSize(t.image.length===0?sm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rm(t,!1,!1),n=Math.log2(t)-rM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gr||t.mapping===bo?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=uM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-aM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Am*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function rm(i,t,e){return new tl(i,{minFilter:hs,generateMipmaps:t,type:Ri,colorSpace:ua,depthBuffer:e})}function el(i,t,e){return new Fi({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:En,blending:pr,depthTest:!1,depthWrite:!1})}function hM(){return el("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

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
	`)}function uM(){return el("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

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
	`)}function dM(){return el("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oM}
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
	`)}function om(){return el("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function am(){return el("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vc||f===Wc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new tl(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vc||f===Wc,_=f===gr||f===bo;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ao(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Ao(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Vc?d.mapping=gr:f===Wc&&(d.mapping=bo),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function pM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function mM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?_a:ga,y=new M(Math.ceil(x/3)*6,1),S=y.array;if(_!==null){let v=_.array;g=_.version;for(let E=0,C=0;E<x;E+=3){let A=v[E+0],P=v[E+1],N=v[E+2];S[C++]=A,S[C++]=P,S[C++]=P,S[C++]=N,S[C++]=N,S[C++]=A}}else{g=m.version;for(let v=0,E=0;v<x;v+=3){let C=v+0,A=v+1,P=v+2;S[E++]=C,S[E++]=A,S[E++]=A,S[E++]=P,S[E++]=P,S[E++]=C}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function gM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _M(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xM(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*u),v=new pa(b,y,S,u);v.type=mi,v.needsUpdate=!0;let E=M*4;for(let A=0;A<u;A++){let P=m[A],N=g[A],H=x[A],w=y*S*4*A;for(let L=0;L<P.count;L++){let B=L*E;f===!0&&(s.fromBufferAttribute(P,L),b[w+B+0]=s.x,b[w+B+1]=s.y,b[w+B+2]=s.z,b[w+B+3]=0),p===!0&&(s.fromBufferAttribute(N,L),b[w+B+4]=s.x,b[w+B+5]=s.y,b[w+B+6]=s.z,b[w+B+7]=0),_===!0&&(s.fromBufferAttribute(H,L),b[w+B+8]=s.x,b[w+B+9]=s.y,b[w+B+10]=s.z,b[w+B+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new dt(y,S)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var vM={[ad]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function MM(i,t,e,n,s,r){let o=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ye;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new J(h,u),f=new ka(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,M=[],y=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let v=0;v<M.length;v++){let E=M[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let b=o.width,v=o.height;M.length>0&&a===null&&(a=new si(b,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new si(b,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new as(b,v),r===!0&&(c.format=us,c.type=_r)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<M.length;C++){let A=M[C];A.setSize&&A.setSize(b,v),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Bi&&M.length===0)return!1;if(x=b,b!==null){let v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let v=o,E=a;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(S,E,v,b),A.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},Me.getTransfer(p)===Le&&(u.defines.SRGB_TRANSFER="");let C=vM[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cm=new Nn,Pm=new as(1,1),Im=new Ea(1),Lm=new pa,Dm=new vc,Nm=new Ma,lm=[],cm=[],hm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function Ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function SM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function bM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function wM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;dm.set(n),i.uniformMatrix2fv(this.addr,!1,dm),un(e,n)}}function AM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;um.set(n),i.uniformMatrix3fv(this.addr,!1,um),un(e,n)}}function RM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;hm.set(n),i.uniformMatrix4fv(this.addr,!1,hm),un(e,n)}}function CM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function DM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function NM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function UM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function FM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(Pm):r=Cm,e.setTexture2D(t||r,s)}function BM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dm,s)}function zM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(Im):r=Nm,e.setTextureCube(t||r,s)}function kM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lm,s)}function HM(i){switch(i){case 5126:return SM;case 35664:return EM;case 35665:return bM;case 35666:return TM;case 35674:return wM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return IM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return kM}}function GM(i,t){i.uniform1fv(this.addr,t)}function VM(i,t){let e=Ro(t,this.size,2);i.uniform2fv(this.addr,e)}function WM(i,t){let e=Ro(t,this.size,3);i.uniform3fv(this.addr,e)}function XM(i,t){let e=Ro(t,this.size,4);i.uniform4fv(this.addr,e)}function qM(i,t){let e=Ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function YM(i,t){let e=Ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ZM(i,t){let e=Ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function JM(i,t){i.uniform1iv(this.addr,t)}function $M(i,t){i.uniform2iv(this.addr,t)}function KM(i,t){i.uniform3iv(this.addr,t)}function QM(i,t){i.uniform4iv(this.addr,t)}function jM(i,t){i.uniform1uiv(this.addr,t)}function tS(i,t){i.uniform2uiv(this.addr,t)}function eS(i,t){i.uniform3uiv(this.addr,t)}function nS(i,t){i.uniform4uiv(this.addr,t)}function iS(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nh(Pm):o=Cm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sS(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dm,r[o])}function rS(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nh(Im):o=Nm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oS(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function aS(i){switch(i){case 5126:return GM;case 35664:return VM;case 35665:return WM;case 35666:return XM;case 35674:return qM;case 35675:return YM;case 35676:return ZM;case 5124:case 35670:return JM;case 35667:case 35671:return $M;case 35668:case 35672:return KM;case 35669:case 35673:return QM;case 5125:return jM;case 36294:return tS;case 36295:return eS;case 36296:return nS;case 35678:case 36198:case 36298:case 36306:case 35682:return iS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return oS}}var Hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=HM(e.type)}},Gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aS(e.type)}},Vd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function fm(i,t){i.seq.push(t),i.map[t.id]=t}function lS(i,t,e){let n=i.name,s=n.length;for(zd.lastIndex=0;;){let r=zd.exec(n),o=zd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fm(e,c===void 0?new Hd(a,i,t):new Gd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vd(a),fm(e,u)),e=u}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cS=37297,hS=0;function uS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mm=new re;function dS(i){Me._getMatrix(mm,Me.workingColorSpace,i);let t=`mat3( ${mm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uS(i.getShaderSource(t),a)}else return r}function fS(i,t){let e=dS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pS={[ad]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[Ga]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function mS(i,t){let e=pS[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ih=new U;function gS(){Me.getLuminanceCoefficients(Ih);let i=Ih.x.toFixed(4),t=Ih.y.toFixed(4),e=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _S(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function xS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ja(i){return i!==""}function _m(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(i){return i.replace(vS,MS)}function MS(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wd(e)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(i){return i.replace(SS,ES)}function ES(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bS={[fr]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function TS(i){return bS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wS={[bo]:"ENVMAP_MODE_REFRACTION"};function AS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RS={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[N0]:"ENVMAP_BLENDING_MIX",[U0]:"ENVMAP_BLENDING_ADD"};function CS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RS[i.combine]||"ENVMAP_BLENDING_NONE"}function PS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=TS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=AS(e),u=CS(e),d=_S(e),f=xS(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(_=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?me.tonemapping_pars_fragment:"",e.toneMapping!==Bi?mS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,fS("linearToOutputTexel",e.outputColorSpace),gS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=Wd(o),o=_m(o,e),o=xm(o,e),a=Wd(a),a=_m(a,e),a=xm(a,e),o=ym(o),a=ym(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,M=g+m+a,y=pm(s,s.VERTEX_SHADER,x),S=pm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(S)||"",w=P.trim(),L=N.trim(),B=H.trim(),O=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let I=gm(s,y,"vertex"),V=gm(s,S,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+w+`
`+I+`
`+V)}else w!==""?Kt("WebGLProgram: Program Info Log:",w):(L===""||B==="")&&(k=!1);k&&(A.diagnostics={runnable:O,programLog:w,vertexShader:{log:L,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new wo(s,p),E=yS(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,cS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var IS=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qd(t),e.set(t,n)),n}},qd=class{constructor(t){this.id=IS++,this.code=t,this.usedTimes=0}};function LS(i){return i===Os||i===Za||i===Ja}function DS(i,t,e,n,s,r){let o=new ao,a=new Xd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,C,A,P,N){let H=A.fog,w=P.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||L,B),k=d[v.type],I=n.precision;v.precision!==null&&(I=n.getMaxPrecision(v.precision),I!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",I,"instead."));let V=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,W=V!==void 0?V.length:0,Q=0;w.morphAttributes.position!==void 0&&(Q=1),w.morphAttributes.normal!==void 0&&(Q=2),w.morphAttributes.color!==void 0&&(Q=3);let gt,X,ut,Rt;if(k){let Ct=ki[k];gt=Ct.vertexShader,X=Ct.fragmentShader}else{gt=v.vertexShader,X=v.fragmentShader;let Ct=a.getVertexShaderStage(v),De=a.getFragmentShaderStage(v);a.update(v,Ct,De),ut=Ct.id,Rt=De.id}let Dt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Ie=P.isBatchedMesh===!0,Vt=!!v.map,ie=!!v.matcap,qt=!!O,nt=qt&&O.isPMREMTexture===!0,tt=!!v.aoMap,j=!!v.lightMap,ht=!!v.bumpMap&&v.wireframe===!1,lt=!!v.normalMap,vt=!!v.displacementMap,xt=!!v.emissiveMap,Yt=!!v.metalnessMap,Zt=!!v.roughnessMap,kt=v.anisotropy>0,F=v.clearcoat>0,ce=v.diffuseRoughness>0,Lt=v.dispersion>0,te=v.retroreflectivity>0,ft=v.iridescence>0,He=v.sheen>0,Wt=v.transmission>0,$t=kt&&!!v.anisotropyMap,D=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,Y=F&&!!v.clearcoatRoughnessMap,pt=ce&&!!v.diffuseRoughnessMap,rt=ft&&!!v.iridescenceMap,Mt=ft&&!!v.iridescenceThicknessMap,wt=He&&!!v.sheenColorMap,et=He&&!!v.sheenRoughnessMap,it=!!v.specularMap,Et=!!v.specularColorMap,z=!!v.specularIntensityMap,st=Wt&&!!v.transmissionMap,K=Wt&&!!v.thicknessMap,bt=!!v.gradientMap,yt=!!v.alphaMap,St=v.alphaTest>0,Ht=!!v.alphaHash,fe=!!v.extensions,_t=Bi;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Xt=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ue={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:gt,fragmentShader:X,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:I,batching:Ie,batchingColor:Ie&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:ie,envMap:qt,envMapMode:qt&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?Xt.length-1:null,envMapSize:nt?Xt[0].width:null,aoMap:tt,lightMap:j,bumpMap:ht,normalMap:lt,displacementMap:vt,emissiveMap:xt,normalMapObjectSpace:lt&&v.normalMapType===B0,normalMapTangentSpace:lt&&v.normalMapType===$a,packedNormalMap:lt&&v.normalMapType===$a&&LS(v.normalMap.format),metalnessMap:Yt,roughnessMap:Zt,anisotropy:kt,anisotropyMap:$t,clearcoat:F,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ce,diffuseRoughnessMap:pt,dispersion:Lt,retroreflection:te,iridescence:ft,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:He,sheenColorMap:wt,sheenRoughnessMap:et,specularMap:it,specularColorMap:Et,specularIntensityMap:z,transmission:Wt,transmissionMap:st,thicknessMap:K,gradientMap:bt,opaque:v.transparent===!1&&v.blending===Eo&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:St,alphaHash:Ht,combine:v.combine,mapUv:Vt&&f(v.map.channel),aoMapUv:tt&&f(v.aoMap.channel),lightMapUv:j&&f(v.lightMap.channel),bumpMapUv:ht&&f(v.bumpMap.channel),normalMapUv:lt&&f(v.normalMap.channel),displacementMapUv:vt&&f(v.displacementMap.channel),emissiveMapUv:xt&&f(v.emissiveMap.channel),metalnessMapUv:Yt&&f(v.metalnessMap.channel),roughnessMapUv:Zt&&f(v.roughnessMap.channel),anisotropyMapUv:$t&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(v.sheenRoughnessMap.channel),specularMapUv:it&&f(v.specularMap.channel),specularColorMapUv:Et&&f(v.specularColorMap.channel),specularIntensityMapUv:z&&f(v.specularIntensityMap.channel),transmissionMapUv:st&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:yt&&f(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(lt||kt),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!w.attributes.uv&&(Vt||yt),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===En,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:fe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&v.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let E=d[v.type],C;if(E){let A=ki[E];C=em.clone(A.uniforms)}else C=v.uniforms;return C}function M(v,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new PS(i,E,v,s),c.push(C),h.set(E,C)),C}function y(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function NS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function US(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function l(d,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let M=a(d,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,_,m,g){let x=a(d,f,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||US),n.length>1&&n.sort(f||Mm),s.length>1&&s.sort(f||Mm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function OS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sm,i.set(n,[o])):s>=r.length?(o=new Sm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function FS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Jt};break;case"SpotLight":e={position:new U,direction:new U,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function BS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zS=0;function kS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function HS(i){let t=new FS,e=BS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Se,o=new Se;function a(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,M=0,y=0,S=0,b=0,v=0,E=0,C=0,A=0;c.sort(kS);for(let N=0,H=c.length;N<H;N++){let w=c[N],L=w.color,B=w.intensity,O=w.distance,k=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Os?k=w.shadow.map.texture:k=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=L.r*B,u+=L.g*B,d+=L.b*B;else if(w.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(w.sh.coefficients[I],B);A++}else if(w.isSunLight){let I=t.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,W=e.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=k;let Q=V.getViewportCount();for(let gt=0;gt<Q;gt++)n.sunShadowMatrix[_+gt]=V.getMatrix(gt),n.sunShadowCascade[_+gt]=V._cascadeData[gt];_+=Q,p++}n.sun[f]=I,f++}else if(w.isDirectionalLight){let I=t.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,W=e.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=w.shadow.matrix,S++}n.directional[m]=I,m++}else if(w.isSpotLight){let I=t.get(w);I.position.setFromMatrixPosition(w.matrixWorld),I.color.copy(L).multiplyScalar(B),I.distance=O,I.coneCos=Math.cos(w.angle),I.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),I.decay=w.decay,n.spot[x]=I;let V=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,V.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[x]=V.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=k,v++}x++}else if(w.isRectAreaLight){let I=t.get(w);I.color.copy(L).multiplyScalar(B),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=I,M++}else if(w.isPointLight){let I=t.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),I.distance=w.distance,I.decay=w.decay,w.castShadow){let V=w.shadow,W=e.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=I,g++}else if(w.isHemisphereLight){let I=t.get(w);I.skyColor.copy(w.color).multiplyScalar(B),I.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[y]=I,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=A,n.version=zS++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Em(i){let t=new HS(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GS(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Em(i),t.set(s,[a])):r>=o.length?(a=new Em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var VS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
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
}`,XS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],qS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bm=new Se,Qa=new U,kd=new U;function YS(i,t,e){let n=new Ps,s=new dt,r=new dt,o=new Ge,a=new Rc,l=new Cc,c={},h=e.maxTextureSize,u={[Us]:En,[En]:Us,[Je]:Je},d=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:VS,fragmentShader:WS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new J(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(b,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===m0&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=g!==this.type;H&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(L=>L.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,L=b.length;w<L;w++){let B=b[w],O=B.shadow;if(O===void 0){Kt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let k=O.getFrameExtents();s.multiply(k),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,O.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=I,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===So){if(B.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new si(s.x,s.y,{format:Os,type:Ri,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new as(s.x,s.y,mi),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=rs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn}else B.isPointLight?(O.map=new tl(s.x),O.map.depthTexture=new Ea(s.x,Ai)):(O.map=new si(s.x,s.y),O.map.depthTexture=new as(s.x,s.y,Ai)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=rs,this.type===fr?(O.map.depthTexture.compareFunction=I?Md:vd,O.map.depthTexture.minFilter=Vn,O.map.depthTexture.magFilter=Vn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,E);let W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let Q=0;Q<V;Q++){let gt=O.getCamera(Q);if(B.isPointLight){let X=O.camera,ut=O.matrix,Rt=B.distance||X.far;Rt!==X.far&&(X.far=Rt,X.updateProjectionMatrix()),Qa.setFromMatrixPosition(B.matrixWorld),X.position.copy(Qa),kd.copy(X.position),kd.add(XS[Q]),X.up.copy(qS[Q]),X.lookAt(kd),X.updateMatrixWorld(),ut.makeTranslation(-Qa.x,-Qa.y,-Qa.z),bm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bm,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(Q);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(o)}n=O.getFrustum(Q),y(v,E,gt,B,W,this.type)}O.isPointLightShadow!==!0&&this.type===So&&x(O,E),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,P)};function x(b,v){let E=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new si(s.x,s.y,{format:Os,type:Ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,f,_,null)}function M(b,v,E,C){let A=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=E.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,H=v.uuid,w=c[N];w===void 0&&(w={},c[N]=w);let L=w[H];L===void 0&&(L=A.clone(),w[H]=L,v.addEventListener("dispose",S)),A=L}if(A.visible=v.visible,A.wireframe=v.wireframe,C===So?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=E}return A}function y(b,v,E,C,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===So)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let w=t.update(b),L=b.material;if(Array.isArray(L)){let B=w.groups;for(let O=0,k=B.length;O<k;O++){let I=B[O],V=L[I.materialIndex];if(V&&V.visible){let W=M(b,V,C,P);b.onBeforeShadow(i,b,v,E,w,W,I),i.renderBufferDirect(E,null,w,W,b,I),b.onAfterShadow(i,b,v,E,w,W,I)}}}else if(L.visible){let B=M(b,L,C,P);b.onBeforeShadow(i,b,v,E,w,B,null),i.renderBufferDirect(E,null,w,B,b,null),b.onAfterShadow(i,b,v,E,w,B,null)}}let H=b.children;for(let w=0,L=H.length;w<L;w++)y(H[w],v,E,C,A,P)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let C=c[E],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function ZS(i,t){function e(){let z=!1,st=new Ge,K=null,bt=new Ge(0,0,0,0);return{setMask:function(yt){K!==yt&&!z&&(i.colorMask(yt,yt,yt,yt),K=yt)},setLocked:function(yt){z=yt},setClear:function(yt,St,Ht,fe,_t){_t===!0&&(yt*=fe,St*=fe,Ht*=fe),st.set(yt,St,Ht,fe),bt.equals(st)===!1&&(i.clearColor(yt,St,Ht,fe),bt.copy(st))},reset:function(){z=!1,K=null,bt.set(-1,0,0,0)}}}function n(){let z=!1,st=!1,K=null,bt=null,yt=null;return{setReversed:function(St){if(st!==St){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),st=St;let fe=yt;yt=null,this.setClear(fe)}},getReversed:function(){return st},setTest:function(St){St?at(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(St){K!==St&&!z&&(i.depthMask(St),K=St)},setFunc:function(St){if(st&&(St=Z0[St]),bt!==St){switch(St){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=St}},setLocked:function(St){z=St},setClear:function(St){yt!==St&&(yt=St,st&&(St=1-St),i.clearDepth(St))},reset:function(){z=!1,K=null,bt=null,yt=null,st=!1}}}function s(){let z=!1,st=null,K=null,bt=null,yt=null,St=null,Ht=null,fe=null,_t=null;return{setTest:function(Xt){z||(Xt?at(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!z&&(i.stencilMask(Xt),st=Xt)},setFunc:function(Xt,ue,Ct){(K!==Xt||bt!==ue||yt!==Ct)&&(i.stencilFunc(Xt,ue,Ct),K=Xt,bt=ue,yt=Ct)},setOp:function(Xt,ue,Ct){(St!==Xt||Ht!==ue||fe!==Ct)&&(i.stencilOp(Xt,ue,Ct),St=Xt,Ht=ue,fe=Ct)},setLocked:function(Xt){z=Xt},setClear:function(Xt){_t!==Xt&&(i.clearStencil(Xt),_t=Xt)},reset:function(){z=!1,st=null,K=null,bt=null,yt=null,St=null,Ht=null,fe=null,_t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,S=null,b=null,v=null,E=new Jt(0,0,0),C=0,A=!1,P=null,N=null,H=null,w=null,L=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(I)[1]),O=k>=1):I.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),O=k>=2);let V=null,W={},Q=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),X=new Ge().fromArray(Q),ut=new Ge().fromArray(gt);function Rt(z,st,K,bt){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(z,St),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<K;Ht++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(st+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let Dt={};Dt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(eo),ht(!1),lt(nd),at(i.CULL_FACE),tt(pr);function at(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ut(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ie(z,st){return d[z]!==st?(i.bindFramebuffer(z,st),d[z]=st,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Vt(z,st){let K=p,bt=!1;if(z){K=f.get(st),K===void 0&&(K=[],f.set(st,K));let yt=z.textures;if(K.length!==yt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=yt.length;St<Ht;St++)K[St]=i.COLOR_ATTACHMENT0+St;K.length=yt.length,bt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,bt=!0);bt&&i.drawBuffers(K)}function ie(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let qt={[mr]:i.FUNC_ADD,[_0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};qt[y0]=i.MIN,qt[v0]=i.MAX;let nt={[M0]:i.ZERO,[S0]:i.ONE,[E0]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[C0]:i.SRC_ALPHA_SATURATE,[A0]:i.DST_COLOR,[T0]:i.DST_ALPHA,[b0]:i.ONE_MINUS_SRC_COLOR,[od]:i.ONE_MINUS_SRC_ALPHA,[R0]:i.ONE_MINUS_DST_COLOR,[w0]:i.ONE_MINUS_DST_ALPHA,[P0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[L0]:i.CONSTANT_ALPHA,[D0]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(z,st,K,bt,yt,St,Ht,fe,_t,Xt){if(z===pr){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),z!==g0){if(z!==g||Xt!==A){if((x!==mr||S!==mr)&&(i.blendEquation(i.FUNC_ADD),x=mr,S=mr),Xt)switch(z){case Eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",z);break}else switch(z){case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case id:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",z);break}M=null,y=null,b=null,v=null,E.set(0,0,0),C=0,g=z,A=Xt}return}yt=yt||st,St=St||K,Ht=Ht||bt,(st!==x||yt!==S)&&(i.blendEquationSeparate(qt[st],qt[yt]),x=st,S=yt),(K!==M||bt!==y||St!==b||Ht!==v)&&(i.blendFuncSeparate(nt[K],nt[bt],nt[St],nt[Ht]),M=K,y=bt,b=St,v=Ht),(fe.equals(E)===!1||_t!==C)&&(i.blendColor(fe.r,fe.g,fe.b,_t),E.copy(fe),C=_t),g=z,A=!1}function j(z,st){z.side===Je?Ut(i.CULL_FACE):at(i.CULL_FACE);let K=z.side===En;st&&(K=!K),ht(K),z.blending===Eo&&z.transparent===!1?tt(pr):tt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let bt=z.stencilWrite;a.setTest(bt),bt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function lt(z){z!==f0?(at(i.CULL_FACE),z!==N&&(z===nd?i.cullFace(i.BACK):z===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),N=z}function vt(z){z!==H&&(O&&i.lineWidth(z),H=z)}function xt(z,st,K){z?(at(i.POLYGON_OFFSET_FILL),(w!==st||L!==K)&&(w=st,L=K,o.getReversed()&&(st=-st,K=-K),i.polygonOffset(st,K))):Ut(i.POLYGON_OFFSET_FILL)}function Yt(z){z?at(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Zt(z){z===void 0&&(z=i.TEXTURE0+B-1),V!==z&&(i.activeTexture(z),V=z)}function kt(z,st,K){K===void 0&&(V===null?K=i.TEXTURE0+B-1:K=V);let bt=W[K];bt===void 0&&(bt={type:void 0,texture:void 0},W[K]=bt),(bt.type!==z||bt.texture!==st)&&(V!==K&&(i.activeTexture(K),V=K),i.bindTexture(z,st||Dt[z]),bt.type=z,bt.texture=st)}function F(){let z=W[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function te(){try{i.texSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function ft(){try{i.texSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function $t(){try{i.texStorage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function D(){try{i.texStorage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function Y(){try{i.texImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function pt(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function rt(z,st){u[z]!==st&&(i.pixelStorei(z,st),u[z]=st)}function Mt(z){X.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function wt(z){ut.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ut.copy(z))}function et(z,st){let K=c.get(st);K===void 0&&(K=new WeakMap,c.set(st,K));let bt=K.get(z);bt===void 0&&(bt=i.getUniformBlockIndex(st,z.name),i.uniformBlockBinding(st,bt,bt),K.set(z,bt))}function it(z,st,K){let yt=c.get(st).get(z);l[yt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,K),l[yt]=K)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,W={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,S=null,b=null,v=null,E=new Jt(0,0,0),C=0,A=!1,P=null,N=null,H=null,w=null,L=null,X.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ut,bindFramebuffer:Ie,drawBuffers:Vt,useProgram:ie,setBlending:tt,setMaterial:j,setFlipSided:ht,setCullFace:lt,setLineWidth:vt,setPolygonOffset:xt,setScissorTest:Yt,activeTexture:Zt,bindTexture:kt,unbindTexture:F,compressedTexImage2D:ce,compressedTexImage3D:Lt,texImage2D:T,texImage3D:Y,pixelStorei:rt,getParameter:pt,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:$t,texStorage3D:D,texSubImage2D:te,texSubImage3D:ft,compressedTexSubImage2D:He,compressedTexSubImage3D:Wt,scissor:Mt,viewport:wt,reset:Et}}function JS(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return m?new OffscreenCanvas(D,T):io("canvas")}function x(D,T,Y){let pt=1,rt=$t(D);if((rt.width>Y||rt.height>Y)&&(pt=Y/Math.max(rt.width,rt.height)),pt<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let Mt=Math.floor(pt*rt.width),wt=Math.floor(pt*rt.height);d===void 0&&(d=g(Mt,wt));let et=T?g(Mt,wt):d;return et.width=Mt,et.height=wt,et.getContext("2d").drawImage(D,0,0,Mt,wt),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+wt+")."),et}else return"data"in D&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,T,Y,pt,rt,Mt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let wt;pt&&(wt=t.get("EXT_texture_norm16"),wt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.R16_EXT),Y===i.SHORT&&wt&&(et=wt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RG16_EXT),Y===i.SHORT&&wt&&(et=wt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RGB16_EXT),Y===i.SHORT&&wt&&(et=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let it=Mt?da:Me.getTransfer(rt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=it===Le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(et=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(D,T){let Y;return D?T===null||T===Ai||T===_r?Y=i.DEPTH24_STENCIL8:T===mi?Y=i.DEPTH32F_STENCIL8:T===To&&(Y=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ai||T===_r?Y=i.DEPTH_COMPONENT24:T===mi?Y=i.DEPTH_COMPONENT32F:T===To&&(Y=i.DEPTH_COMPONENT16),Y}function E(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function C(D){let T=new WeakRef(D);n.get(D).__ref=T,p.add(T),_.register(D,T,T)}function A(D){let T=n.get(D).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function P(D){H(D.target)}function N(D){w(D.target)}function H(D){D.removeEventListener("dispose",P),A(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function w(D){D.removeEventListener("dispose",N),A(D),k(D)}function L(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?w(T):H(T))}p.clear(),u.clear()}function B(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Y=D.source,pt=f.get(Y);if(pt){let rt=pt[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&O(D),Object.keys(pt).length===0&&f.delete(Y)}n.remove(D)}function O(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Y=D.source,pt=f.get(Y);delete pt[T.__cacheKey],o.memory.textures--}function k(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&H(Y),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let Mt=0;Mt<T.__webglFramebuffer[rt].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pt=D.textures;for(let rt=0,Mt=pt.length;rt<Mt;rt++){let wt=n.get(pt[rt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(pt[rt])}n.remove(D)}let I=0;function V(){I=0}function W(){return I}function Q(D){I=D}function gt(){let D=I;return D>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,D}function X(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ut(D,T){let Y=n.get(D);if(D.isVideoTexture&&He(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let pt=D.image;if(pt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,D,T);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function Rt(D,T){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){j(Y,D,T);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function Dt(D,T){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){j(Y,D,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function at(D,T){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){ht(Y,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let Ut={[ii]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},Ie={[gn]:i.NEAREST,[O0]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Xc]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Vt={[k0]:i.NEVER,[Sd]:i.ALWAYS,[H0]:i.LESS,[vd]:i.LEQUAL,[G0]:i.EQUAL,[Md]:i.GEQUAL,[V0]:i.GREATER,[W0]:i.NOTEQUAL};function ie(D,T){if(T.type===mi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Xc||T.magFilter===Va||T.magFilter===hs||T.minFilter===Vn||T.minFilter===Xc||T.minFilter===Va||T.minFilter===hs)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ut[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ut[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ut[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ie[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ie[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Va&&T.minFilter!==hs||T.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(D,T){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P),C(T));let pt=T.source,rt=f.get(pt);rt===void 0&&(rt={},f.set(pt,rt));let Mt=X(T);if(Mt!==D.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[Mt].usedTimes++;let wt=rt[D.__cacheKey];wt!==void 0&&(rt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&O(T)),D.__cacheKey=Mt,D.__webglTexture=rt[Mt].texture}return Y}function nt(D,T,Y){return Math.floor(Math.floor(D/Y)/T)}function tt(D,T,Y,pt){let Mt=D.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,pt,T.data);else{Mt.sort((z,st)=>z.start-st.start);let wt=0;for(let z=1;z<Mt.length;z++){let st=Mt[wt],K=Mt[z],bt=st.start+st.count,yt=nt(K.start,T.width,4),St=nt(st.start,T.width,4);K.start<=bt+1&&yt===St&&nt(K.start+K.count-1,T.width,4)===yt?st.count=Math.max(st.count,K.start+K.count-st.start):(++wt,Mt[wt]=K)}Mt.length=wt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,st=Mt.length;z<st;z++){let K=Mt[z],bt=Math.floor(K.start/4),yt=Math.ceil(K.count/4),St=bt%T.width,Ht=Math.floor(bt/T.width),fe=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,St,Ht,fe,_t,Y,pt,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function j(D,T,Y){let pt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=i.TEXTURE_3D);let rt=qt(D,T),Mt=T.source;e.bindTexture(pt,D.__webglTexture,i.TEXTURE0+Y);let wt=n.get(Mt);if(Mt.version!==wt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let _t=Me.getPrimaries(Me.workingColorSpace),Xt=T.colorSpace===ds?null:Me.getPrimaries(T.colorSpace),ue=T.colorSpace===ds||_t===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let it=x(T.image,!1,s.maxTextureSize);it=Wt(T,it);let Et=r.convert(T.format,T.colorSpace),z=r.convert(T.type),st=b(T.internalFormat,Et,z,T.normalized,T.colorSpace,T.isVideoTexture);ie(pt,T);let K,bt=T.mipmaps,yt=T.isVideoTexture!==!0,St=wt.__version===void 0||rt===!0,Ht=Mt.dataReady,fe=E(T,it);if(T.isDepthTexture)st=v(T.format===us,T.type),St&&(yt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,Et,z,null));else if(T.isDataTexture)if(bt.length>0){yt&&St&&e.texStorage2D(i.TEXTURE_2D,fe,st,bt[0].width,bt[0].height);for(let _t=0,Xt=bt.length;_t<Xt;_t++)K=bt[_t],yt?Ht&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,K.width,K.height,Et,z,K.data):e.texImage2D(i.TEXTURE_2D,_t,st,K.width,K.height,0,Et,z,K.data);T.generateMipmaps=!1}else yt?(St&&e.texStorage2D(i.TEXTURE_2D,fe,st,it.width,it.height),Ht&&tt(T,it,Et,z)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,Et,z,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,st,bt[0].width,bt[0].height,it.depth);for(let _t=0,Xt=bt.length;_t<Xt;_t++)if(K=bt[_t],T.format!==Ci)if(Et!==null)if(yt){if(Ht)if(T.layerUpdates.size>0){let ue=Dd(K.width,K.height,T.format,T.type);for(let Ct of T.layerUpdates){let De=K.data.subarray(Ct*ue/K.data.BYTES_PER_ELEMENT,(Ct+1)*ue/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ct,K.width,K.height,1,Et,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,K.width,K.height,it.depth,Et,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,st,K.width,K.height,it.depth,0,K.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,K.width,K.height,it.depth,Et,z,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,st,K.width,K.height,it.depth,0,Et,z,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&St&&e.texStorage2D(i.TEXTURE_2D,fe,st,bt[0].width,bt[0].height);for(let _t=0,Xt=bt.length;_t<Xt;_t++)K=bt[_t],T.format!==Ci?Et!==null?yt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,K.width,K.height,Et,K.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,st,K.width,K.height,0,K.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Ht&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,K.width,K.height,Et,z,K.data):e.texImage2D(i.TEXTURE_2D,_t,st,K.width,K.height,0,Et,z,K.data)}else if(T.isDataArrayTexture)if(yt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,st,it.width,it.height,it.depth),Ht)if(T.layerUpdates.size>0){let _t=Dd(it.width,it.height,T.format,T.type);for(let Xt of T.layerUpdates){let ue=it.data.subarray(Xt*_t/it.data.BYTES_PER_ELEMENT,(Xt+1)*_t/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,it.width,it.height,1,Et,z,ue)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,z,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,Et,z,it.data);else if(T.isData3DTexture)yt?(St&&e.texStorage3D(i.TEXTURE_3D,fe,st,it.width,it.height,it.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,z,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,Et,z,it.data);else if(T.isFramebufferTexture){if(St)if(yt)e.texStorage2D(i.TEXTURE_2D,fe,st,it.width,it.height);else{let _t=it.width,Xt=it.height;for(let ue=0;ue<fe;ue++)e.texImage2D(i.TEXTURE_2D,ue,st,_t,Xt,0,Et,z,null),_t>>=1,Xt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),it.parentNode!==_t){_t.appendChild(it),u.add(T),_t.onpaint=Xt=>{let ue=Xt.changedElements;for(let Ct of u)ue.includes(Ct.image)&&(Ct.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let ue=i.RGBA,Ct=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Ct,De,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(yt&&St){let _t=$t(bt[0]);e.texStorage2D(i.TEXTURE_2D,fe,st,_t.width,_t.height)}for(let _t=0,Xt=bt.length;_t<Xt;_t++)K=bt[_t],yt?Ht&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Et,z,K):e.texImage2D(i.TEXTURE_2D,_t,st,Et,z,K);T.generateMipmaps=!1}else if(yt){if(St){let _t=$t(it);e.texStorage2D(i.TEXTURE_2D,fe,st,_t.width,_t.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,z,it)}else e.texImage2D(i.TEXTURE_2D,0,st,Et,z,it);M(T)&&T.mipmapsAutoUpdate===!0&&y(pt),wt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ht(D,T,Y){if(T.image.length!==6)return;let pt=qt(D,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let Mt=n.get(rt);if(rt.version!==Mt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Y);let wt=Me.getPrimaries(Me.workingColorSpace),et=T.colorSpace===ds?null:Me.getPrimaries(T.colorSpace),it=T.colorSpace===ds||wt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,st=[];for(let Ct=0;Ct<6;Ct++)!Et&&!z?st[Ct]=x(T.image[Ct],!0,s.maxCubemapSize):st[Ct]=z?T.image[Ct].image:T.image[Ct],st[Ct]=Wt(T,st[Ct]);let K=st[0],bt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),St=b(T.internalFormat,bt,yt,T.normalized,T.colorSpace),Ht=T.isVideoTexture!==!0,fe=Mt.__version===void 0||pt===!0,_t=rt.dataReady,Xt=E(T,K);ie(i.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(St=v(T.format===us,T.type),fe)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,K.width,K.height,0,bt,yt,null)}else if(Et){Ht&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,K.width,K.height);for(let Ct=0;Ct<6;Ct++){ue=st[Ct].mipmaps;for(let De=0;De<ue.length;De++){let fn=ue[De];T.format!==Ci?bt!==null?Ht?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,fn.width,fn.height,bt,fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,St,fn.width,fn.height,0,fn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,fn.width,fn.height,bt,yt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,St,fn.width,fn.height,0,bt,yt,fn.data)}}}else{if(ue=T.mipmaps,Ht&&fe){ue.length>0&&Xt++;let Ct=$t(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(z){Ht?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,st[Ct].width,st[Ct].height,bt,yt,st[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,st[Ct].width,st[Ct].height,0,bt,yt,st[Ct].data);for(let De=0;De<ue.length;De++){let Es=ue[De].image[Ct].image;Ht?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,Es.width,Es.height,bt,yt,Es.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,St,Es.width,Es.height,0,bt,yt,Es.data)}}else{Ht?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,yt,st[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,bt,yt,st[Ct]);for(let De=0;De<ue.length;De++){let fn=ue[De];Ht?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,bt,yt,fn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,St,bt,yt,fn.image[Ct])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function lt(D,T,Y,pt,rt,Mt){let wt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),it=b(Y.internalFormat,wt,et,Y.normalized,Y.colorSpace),Et=n.get(T),z=n.get(Y);if(z.__renderTarget=T,!Et.__hasExternalTextures){let st=Math.max(1,T.width>>Mt),K=Math.max(1,T.height>>Mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,it,st,K,T.depth,0,wt,et,null):e.texImage2D(rt,Mt,it,st,K,0,wt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,z.__webglTexture,0,te(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,z.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(D,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let pt=T.depthTexture,rt=pt&&pt.isDepthTexture?pt.type:null,Mt=v(T.stencilBuffer,rt),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(T),Mt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(T),Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,D)}else{let pt=T.textures;for(let rt=0;rt<pt.length;rt++){let Mt=pt[rt],wt=r.convert(Mt.format,Mt.colorSpace),et=r.convert(Mt.type),it=b(Mt.internalFormat,wt,et,Mt.normalized,Mt.colorSpace);ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(T),it,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(T),it,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(D,T,Y){let pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let Mt=pt?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),pt?at(T.depthTexture,0):ut(T.depthTexture,0);let wt=rt.__webglTexture,et=te(T),it=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Et=T.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===rs)ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,wt,0);else if(T.depthTexture.format===us)ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(D){let T=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let pt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",rt)};pt.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=pt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)xt(T.__webglFramebuffer[pt],D,pt);else D.texture.mipmaps.length>0?xt(T.__webglFramebuffer[0],D,0):xt(T.__webglFramebuffer,D,0);else if(Y){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=i.createRenderbuffer(),vt(T.__webglDepthbuffer[pt],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),vt(T.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(D,T,Y){let pt=n.get(D);T!==void 0&&lt(pt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Yt(D)}function kt(D){let T=D.texture,Y=n.get(D),pt=n.get(T);D.addEventListener("dispose",N),C(D);let rt=D.textures,Mt=D.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=T.version,o.memory.textures++),Mt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let it=0;it<T.mipmaps.length;it++)Y.__webglFramebuffer[et][it]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let et=0,it=rt.length;et<it;et++){let Et=n.get(rt[et]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ft(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let it=rt[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let Et=r.convert(it.format,it.colorSpace),z=r.convert(it.type),st=b(it.internalFormat,Et,z,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),K=te(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,st,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)lt(Y.__webglFramebuffer[et][it],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else lt(Y.__webglFramebuffer[et],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let et=0,it=rt.length;et<it;et++){let Et=rt[et],z=n.get(Et),st=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,z.__webglTexture),ie(st,Et),lt(Y.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+et,st,0),M(Et)&&y(st)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,pt.__webglTexture),ie(et,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)lt(Y.__webglFramebuffer[it],D,T,i.COLOR_ATTACHMENT0,et,it);else lt(Y.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,et,0);M(T)?y(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Yt(D)}function F(D){let T=D.textures;for(let Y=0,pt=T.length;Y<pt;Y++){let rt=T[Y];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=S(D),wt=n.get(rt).__webglTexture;e.bindTexture(Mt,wt),y(Mt),e.unbindTexture()}}}let ce=[];function Lt(D){if(D.samples>0){if(ft(D)===!1){let T=D.textures,Y=D.width,pt=D.height,rt=i.COLOR_BUFFER_BIT,Mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(D),et=T.length>1;if(et)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let z=n.get(T[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,rt,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ce.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let z=n.get(T[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function ft(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Wt(D,T){let Y=D.colorSpace,pt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==ua&&Y!==ds&&(Me.getTransfer(Y)===Le?(pt!==Ci||rt!==Zn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),T}function $t(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=Q,this.setTexture2D=ut,this.setTexture2DArray=Rt,this.setTexture3D=Dt,this.setTextureCube=at,this.rebindTextures=Zt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ft,this.dispose=L}function $S(i,t){function e(n,s=ds){let r,o=Me.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===yd)return i.RGB;if(n===Ci)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===Za||n===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ih||n===sh)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oh)return r.COMPRESSED_R11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===_h||n===xh||n===yh||n===vh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_h)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eh||n===bh||n===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eh)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ah||n===Ja||n===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var KS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fi({vertexShader:KS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new Yd,g={},x=e.getContextAttributes(),M=null,y=null,S=[],b=[],v=new dt,E=null,C=null,A=new Ln;A.viewport=new Ge;let P=new Ln;P.viewport=new Ge;let N=[A,P],H=new kc,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ut=S[X];return ut===void 0&&(ut=new lo,S[X]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(X){let ut=S[X];return ut===void 0&&(ut=new lo,S[X]=ut),ut.getGripSpace()},this.getHand=function(X){let ut=S[X];return ut===void 0&&(ut=new lo,S[X]=ut),ut.getHandSpace()};function B(X){let ut=b.indexOf(X.inputSource);if(ut===-1)return;let Rt=S[ut];Rt!==void 0&&(Rt.update(X.inputSource,X.frame,c||o),Rt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let X=0;X<S.length;X++){let ut=b[X];ut!==null&&(b[X]=null,S[X].disconnect(ut))}w=null,L=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Dt=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?us:rs,Dt=x.stencil?_r:Ai);let Ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new si(d.textureWidth,d.textureHeight,{format:Ci,type:Zn,depthTexture:new as(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new si(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(X){for(let ut=0;ut<X.removed.length;ut++){let Rt=X.removed[ut],Dt=b.indexOf(Rt);Dt>=0&&(b[Dt]=null,S[Dt].disconnect(Rt))}for(let ut=0;ut<X.added.length;ut++){let Rt=X.added[ut],Dt=b.indexOf(Rt);if(Dt===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=b.length){b.push(Rt),Dt=Ut;break}else if(b[Ut]===null){b[Ut]=Rt,Dt=Ut;break}if(Dt===-1)break}let at=S[Dt];at&&at.connect(Rt)}}function I(X,ut){ut===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ut.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ut=X.near,Rt=X.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),H.near=P.near=A.near=ut,H.far=P.far=A.far=Rt,(w!==H.near||L!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),w=H.near,L=H.far),H.layers.mask=X.layers.mask|6,A.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let Dt=X.parent,at=H.cameras;I(H,Dt);for(let Ut=0;Ut<at.length;Ut++)I(at[Ut],Dt);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),V(X,H,Dt)};function V(X,ut,Rt){Rt===null?X.matrix.copy(ut.matrixWorld):(X.matrix.copy(Rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ut.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ut.projectionMatrix),X.projectionMatrixInverse.copy(ut.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ro*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(X){return g[X]};let W=null;function Q(X,ut){if(h=ut.getViewerPose(c||o),p=ut,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Dt=!1;Rt.length!==H.cameras.length&&(H.cameras.length=0,Dt=!0);for(let Vt=0;Vt<Rt.length;Vt++){let ie=Rt[Vt],qt=null;if(f!==null)qt=f.getViewport(ie);else{let tt=u.getViewSubImage(d,ie);qt=tt.viewport,Vt===0&&(t.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(y))}let nt=N[Vt];nt===void 0&&(nt=new Ln,nt.layers.enable(Vt),nt.viewport=new Ge,N[Vt]=nt),nt.matrix.fromArray(ie.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ie.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(qt.x,qt.y,qt.width,qt.height),Vt===0&&(H.matrix.copy(nt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Dt===!0&&H.cameras.push(nt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Vt=u.getDepthInformation(Rt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<Rt.length;Vt++){let ie=Rt[Vt].camera;if(ie){let qt=g[ie];qt||(qt=new ba,g[ie]=qt);let nt=u.getCameraImage(ie);qt.sourceTexture=nt}}}}for(let Rt=0;Rt<S.length;Rt++){let Dt=b[Rt],at=S[Rt];Dt!==null&&at!==void 0&&at.update(Dt,ut,c||o)}W&&W(X,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let gt=new Tm;gt.setAnimationLoop(Q),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},jS=new Se,Um=new re;Um.set(-1,0,0,0,1,0,0,0,1);function tE(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(jS.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Um),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eE(i,t,e,n){let s={},r={};function o(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,M){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(x,S);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let M=i.createBuffer(),y=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let E=y[b];if(Array.isArray(E))for(let C=0,A=E.length;C<A;C++)h(E[C],b,C,S);else h(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,y,S){if(d(x,M,y,S)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){let A=v[C],P=_(A,!0);u(A,x.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,S){let b=x.value,v=M+"_"+y;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let E=S[v],C=!1;for(let A=0;A<b.length;A++)f(b[A],E,A)===!0&&(C=!0);return C}return f(b,S,v)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let S=M[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,S=16;for(let v=0,E=M.length;v<E;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,P=C.length;A<P;A++){let N=C[A],H=Array.isArray(N.value)?N.value:[N.value],w=Array.isArray(M[v])||Array.isArray(N.value),L=y;for(let O=0,k=H.length;O<k;O++){let I=H[O],V=_(I,w),W=y%S,Q=W%V.boundary,gt=W+Q;y+=Q,gt!==0&&S-gt<V.storage&&(y+=S-gt),O===0&&(L=y),y+=V.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((y-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let b=y%S;return b>0&&(y+=S-b),x.__size=y,x.__cache={},this}function _(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var nE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function iE(){return zi===null&&(zi=new ya(nE,16,16,Os,Ri),zi.name="DFG_LUT",zi.minFilter=Vn,zi.magFilter=Vn,zi.wrapS=Di,zi.wrapT=Di,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Lh=class{constructor(t={}){let{canvas:e=X0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Qc,Kc,$c]),g=new Set([Zn,Ai,To,_r,Yc,Zc]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,H=null,w=null,L=null;this._outputColorSpace=Mn;let B=0,O=0,k=null,I=-1,V=null,W=new Ge,Q=new Ge,gt=null,X=new Jt(0),ut=0,Rt=e.width,Dt=e.height,at=1,Ut=null,Ie=null,Vt=new Ge(0,0,Rt,Dt),ie=new Ge(0,0,Rt,Dt),qt=!1,nt=new Ps,tt=new Mc,j=!1,ht=!1,lt=new Se,vt=new U,xt=new Ge,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function kt(){return k===null?at:1}let F=n;function ce(R,G){return e.getContext(R,G)}let Lt,te,ft,He,Wt,$t,D,T,Y,pt,rt,Mt,wt,et,it,Et,z,st,K,bt,yt,St,Ht;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){let G="webgl2";if(F=ce(G,R),F===null)throw ce(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),jt("WebGLRenderer: "+R.message),R}function fe(){Lt=new pM(F),Lt.init(),yt=new $S(F,Lt),te=new iM(F,Lt,t,yt),ft=new ZS(F,Lt),te.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),H=F.createFramebuffer(),w=F.createFramebuffer(),L=F.createFramebuffer(),He=new _M(F),Wt=new NS,$t=new JS(F,Lt,ft,Wt,te,yt,He),D=new fM(A),T=new yy(F),St=new eM(F,T),Y=new mM(F,T,He,St),pt=new yM(F,Y,T,St,He),st=new xM(F,te,$t),it=new sM(Wt),rt=new DS(A,D,Lt,te,St,it),Mt=new tE(A,Wt),wt=new OS,et=new GS(Lt),z=new tM(A,D,ft,pt,p,l),Et=new YS(A,pt,te),Ht=new eE(F,He,te,ft),K=new nM(F,Lt,He),bt=new gM(F,Lt,He),He.programs=rt.programs,A.capabilities=te,A.extensions=Lt,A.properties=Wt,A.renderLists=wt,A.shadowMap=Et,A.state=ft,A.info=He}_!==Zn&&(C=new MM(_,e.width,e.height,a,s,r));let _t=new Zd(A,F);this.xr=_t,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(R){R!==void 0&&(at=R,this.setSize(Rt,Dt,!1))},this.getSize=function(R){return R.set(Rt,Dt)},this.setSize=function(R,G,$=!0){if(_t.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Dt=G,e.width=Math.floor(R*at),e.height=Math.floor(G*at),$===!0&&(e.style.width=R+"px",e.style.height=G+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Rt*at,Dt*at).floor()},this.setDrawingBufferSize=function(R,G,$){Rt=R,Dt=G,at=$,e.width=Math.floor(R*$),e.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(_===Zn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(W)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,G,$,q){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,G,$,q),ft.viewport(W.copy(Vt).multiplyScalar(kt()).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,G,$,q){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,G,$,q),ft.scissor(Q.copy(ie).multiplyScalar(kt()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(R){ft.setScissorTest(qt=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let q=0;if(R){let Z=!1;if(k!==null){let At=k.texture.format;Z=m.has(At)}if(Z){let At=k.texture.type,Ot=g.has(At),Tt=z.getClearColor(),It=z.getClearAlpha(),zt=Tt.r,le=Tt.g,ye=Tt.b;Ot?(x[0]=zt,x[1]=le,x[2]=ye,x[3]=It,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=zt,M[1]=le,M[2]=ye,M[3]=It,F.clearBufferiv(F.COLOR,0,M))}else q|=F.COLOR_BUFFER_BIT}G&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),z.dispose(),wt.dispose(),et.dispose(),$t.dispose(),Wt.dispose(),D.dispose(),pt.dispose(),Y.dispose(),St.dispose(),Ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",_p),_t.removeEventListener("sessionend",xp),Qs.stop()};function Xt(R){R.preventDefault(),fa("WebGLRenderer: Context Lost."),P=!0}function ue(){fa("WebGLRenderer: Context Restored."),P=!1;let R=He.autoReset,G=Et.enabled,$=Et.autoUpdate,q=Et.needsUpdate,Z=Et.type;fe(),He.autoReset=R,Et.enabled=G,Et.autoUpdate=$,Et.needsUpdate=q,Et.type=Z}function Ct(R){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){let G=R.target;G.removeEventListener("dispose",De),fn(G)}function fn(R){Es(R),Wt.remove(R)}function Es(R){let G=Wt.get(R).programs;G!==void 0&&(G.forEach(function($){rt.releaseProgram($)}),R.isShaderMaterial&&rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,q,Z,At){G===null&&(G=Yt);let Ot=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=G_(R,G,$,q,Z);ft.setMaterial(q,Ot);let It=$.index,zt=1;if(q.wireframe===!0){if(It=Y.getWireframeAttribute($),It===void 0)return;zt=2}let le=$.drawRange,ye=$.attributes.position,Ft=le.start*zt,ve=(le.start+le.count)*zt;At!==null&&(Ft=Math.max(Ft,At.start*zt),ve=Math.min(ve,(At.start+At.count)*zt)),It!==null?(Ft=Math.max(Ft,0),ve=Math.min(ve,It.count)):ye!=null&&(Ft=Math.max(Ft,0),ve=Math.min(ve,ye.count));let ln=ve-Ft;if(ln<0||ln===1/0)return;St.setup(Z,q,Tt,$,It);let ze,Oe=K;if(It!==null&&(ze=T.get(It),Oe=bt,Oe.setIndex(ze)),Z.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*kt()),Oe.setMode(F.LINES)):Oe.setMode(F.TRIANGLES);else if(Z.isLine){let Rn=q.linewidth;Rn===void 0&&(Rn=1),ft.setLineWidth(Rn*kt()),Z.isLineSegments?Oe.setMode(F.LINES):Z.isLineLoop?Oe.setMode(F.LINE_LOOP):Oe.setMode(F.LINE_STRIP)}else Z.isPoints?Oe.setMode(F.POINTS):Z.isSprite&&Oe.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Rn=Z._multiDrawStarts,Bt=Z._multiDrawCounts,Hn=Z._multiDrawCount,Ce=It?T.get(It).bytesPerElement:1,js=Wt.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)js.setValue(F,"_gl_DrawID",Cn),Oe.render(Rn[Cn]/Ce,Bt[Cn])}else if(Z.isInstancedMesh)Oe.renderInstances(Ft,ln,Z.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Bt=Math.min($.instanceCount,Rn);Oe.renderInstances(Ft,ln,Bt)}else Oe.render(Ft,ln)};function gp(R,G,$,q){N!==null&&R.isNodeMaterial&&N.setObject(q,R),j===!0&&it.setState(R,$,!1),R.transparent===!0&&R.side===Je&&R.forceSinglePass===!1?(R.side=En,R.needsUpdate=!0,Jo(R,G,q),R.side=Us,R.needsUpdate=!0,Jo(R,G,q),R.side=Je):Jo(R,G,q)}this.compile=function(R,G,$=null){$===null&&($=R),N!==null&&N.renderStart(R,G,$),b=et.get($),b.init(G),E.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,j=it.init(this.clippingPlanes,ht),j===!0&&it.setGlobalState(this.clippingPlanes,G),N!==null&&Et.render(b.state.shadowsArray,$,G);let q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Ot=0;Ot<At.length;Ot++){let Tt=At[Ot];gp(Tt,$,G,Z),q.add(Tt)}else gp(At,$,G,Z),q.add(At)}),b=E.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(R,G,$=null){let q=this.compile(R,G,$);return new Promise(Z=>{function At(){if(q.forEach(function(Ot){let It=Wt.get(Ot).currentProgram;(It===void 0||It.isReady())&&q.delete(Ot)}),q.size===0){Z(R);return}setTimeout(At,10)}Lt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let _u=null;function k_(R){_u&&_u(R)}function _p(){Qs.stop()}function xp(){Qs.start()}let Qs=new Tm;Qs.setAnimationLoop(k_),typeof self!="undefined"&&Qs.setContext(self),this.setAnimationLoop=function(R){_u=R,_t.setAnimationLoop(R),R===null?Qs.stop():Qs.start()},_t.addEventListener("sessionstart",_p),_t.addEventListener("sessionend",xp),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(R,G);let $=_t.enabled===!0&&_t.isPresenting===!0,q=C!==null&&(k===null||$)&&C.begin(A,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(G),G=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,k),b=et.get(R,E.length),b.init(G),b.state.textureUnits=$t.getTextureUnits(),E.push(b),lt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?tt.setFromArrayCamera(G):nt.setFromProjectionMatrix(lt,fi,G.reversedDepth),ht=this.localClippingEnabled,j=it.init(this.clippingPlanes,ht),S=wt.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Ot=A.xr.getDepthSensingMesh();Ot!==null&&xu(Ot,G,-1/0,A.sortObjects)}xu(R,G,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(Ut,Ie),Zt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Zt&&z.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),j===!0&&it.beginShadows();let Z=b.state.shadowsArray;if(Et.render(Z,R,G),j===!0&&it.endShadows(),(q&&C.hasRenderPass())===!1){let Ot=S.opaque,Tt=S.transmissive;if(b.setupLights(),G.isArrayCamera){let It=G.cameras;if(Tt.length>0)for(let zt=0,le=It.length;zt<le;zt++){let ye=It[zt];vp(Ot,Tt,R,ye)}Zt&&z.render(R);for(let zt=0,le=It.length;zt<le;zt++){let ye=It[zt];yp(S,R,ye,ye.viewport)}}else Tt.length>0&&vp(Ot,Tt,R,G),Zt&&z.render(R),yp(S,R,G)}k!==null&&O===0&&($t.updateMultisampleRenderTarget(k),$t.updateRenderTargetMipmap(k)),q&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),St.resetDefaultState(),I=-1,V=null,E.pop(),E.length>0?(b=E[E.length-1],$t.setTextureUnits(b.state.textureUnits),j===!0&&it.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,N!==null&&N.renderEnd()};function xu(R,G,$,q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ot=G.isArrayCamera?tt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){q&&xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);let Tt=pt.update(R),It=R.material;It.visible&&S.push(R,Tt,It,$,xt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Ot=G.isArrayCamera?tt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){let Tt=pt.update(R),It=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),xt.copy(Tt.boundingSphere.center)),xt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(It)){let zt=Tt.groups;for(let le=0,ye=zt.length;le<ye;le++){let Ft=zt[le],ve=It[Ft.materialIndex];ve&&ve.visible&&S.push(R,Tt,ve,$,xt.z,Ft,G)}}else It.visible&&S.push(R,Tt,It,$,xt.z,null,G)}}}let At=R.children;for(let Ot=0,Tt=At.length;Ot<Tt;Ot++)xu(At[Ot],G,$,q)}function yp(R,G,$,q){let{opaque:Z,transmissive:At,transparent:Ot}=R;b.setupLightsView($),j===!0&&it.setGlobalState(A.clippingPlanes,$),q&&ft.viewport(W.copy(q)),Z.length>0&&Pl(Z,G,$),At.length>0&&Pl(At,G,$),Ot.length>0&&Pl(Ot,G,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vp(R,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Ft=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new si(1,1,{generateMipmaps:!0,type:Ft?Ri:Zn,minFilter:hs,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let At=b.state.transmissionRenderTarget[q.id],Ot=q.viewport||W;At.setSize(Ot.z*A.transmissionResolutionScale,Ot.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),It=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(At),A.getClearColor(X),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),Zt&&z.render($);let le=A.toneMapping;A.toneMapping=Bi;let ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),j===!0&&it.setGlobalState(A.clippingPlanes,q),Pl(R,$,q),$t.updateMultisampleRenderTarget(At),$t.updateRenderTargetMipmap(At),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ve=0,ln=G.length;ve<ln;ve++){let ze=G[ve],{object:Oe,geometry:Rn,material:Bt,group:Hn}=ze;if(Bt.side===Je&&Oe.layers.test(q.layers)){let Ce=Bt.side;Bt.side=En,Bt.needsUpdate=!0,Mp(Oe,$,q,Rn,Bt,Hn),Bt.side=Ce,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&($t.updateMultisampleRenderTarget(At),$t.updateRenderTargetMipmap(At))}A.setRenderTarget(Tt,It,zt),A.setClearColor(X,ut),ye!==void 0&&(q.viewport=ye),A.toneMapping=le}function Pl(R,G,$){let q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,At=R.length;Z<At;Z++){let Ot=R[Z],{object:Tt,geometry:It,group:zt}=Ot,le=Ot.material;le.allowOverride===!0&&q!==null&&(le=q),Tt.layers.test($.layers)&&Mp(Tt,G,$,It,le,zt)}}function Mp(R,G,$,q,Z,At){N!==null&&Z.isNodeMaterial&&N.setObject(R,Z),R.onBeforeRender(A,G,$,q,Z,At),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(A,G,$,q,R,At),Z.transparent===!0&&Z.side===Je&&Z.forceSinglePass===!1?(Z.side=En,Z.needsUpdate=!0,A.renderBufferDirect($,G,q,Z,R,At),Z.side=Us,Z.needsUpdate=!0,A.renderBufferDirect($,G,q,Z,R,At),Z.side=Je):A.renderBufferDirect($,G,q,Z,R,At),R.onAfterRender(A,G,$,q,Z,At)}function Sp(R){let G=0;for(let $ of R)$.texture!==null&&G++;return G}function Jo(R,G,$){G.isScene!==!0&&(G=Yt);let q=Wt.get(R),Z=b.state.lights,At=b.state.shadowsArray,Ot=Z.state.version,Tt=rt.getParameters(R,Z.state,At,G,$,b.state.lightProbeGridArray),It=rt.getProgramCacheKey(Tt),zt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let le=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,le),q.envMapRotation=q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",De),zt=new Map,q.programs=zt,q.programVariants=new Map);let ye=zt.get(It);if(ye!==void 0){if(q.currentProgram===ye&&q.lightsStateVersion===Ot)return bp(R,Tt),ye}else Tt.uniforms=rt.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,$,Tt),R.onBeforeCompile(Tt,A),ye=rt.acquireProgram(Tt,It),zt.set(It,ye),q.uniforms=Tt.uniforms;let Ft=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=it.uniform),bp(R,Tt),q.needsLights=W_(R),q.lightsStateVersion=Ot,q.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Sp(b.state.lightProbeGridArray),q.currentProgram=ye,q.uniformsList=null,ye}function H_(R,G,$,q,Z){let At=Wt.get(R),Ot=At.currentProgram.id+","+q+","+Z,Tt=At.programVariants.get(Ot);return Tt===void 0?(Tt=Jo(R,G,$),At.programVariants.set(Ot,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=q,At.toneMapping=Z),Tt}function Ep(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=wo.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function bp(R,G){let $=Wt.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function G_(R,G,$,q,Z){G.isScene!==!0&&(G=Yt),$t.resetTextureUnits();let At=G.fog,Ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Tt=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Me.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=D.get(q.envMap||Ot,It),le=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ye=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!$.morphAttributes.position,ve=!!$.morphAttributes.normal,ln=!!$.morphAttributes.color,ze=Bi;q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=A.toneMapping);let Oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=Oe!==void 0?Oe.length:0,Bt=Wt.get(q),Hn=b.state.lights;if(j===!0&&(ht===!0||R!==V)){let Xe=R===V&&q.id===I;it.setState(q,R,Xe)}let Ce=!1,js=!1;q.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Hn.state.version||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==zt||q.fog===!0&&Bt.fog!==At||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==it.numPlanes||Bt.numIntersection!==it.numIntersection)||Bt.vertexAlphas!==le||Bt.vertexTangents!==ye||Bt.morphTargets!==Ft||Bt.morphNormals!==ve||Bt.morphColors!==ln||Bt.morphTargetsCount!==Rn||Bt.numLightProbeGrids!==Sp(b.state.lightProbeGridArray)?Ce=!0:(Bt.outputColorSpace!==Tt||Bt.toneMapping!==ze)&&(js=!0):(Ce=!0,Bt.__version=q.version);let Cn=Bt.currentProgram;(Ce===!0||js===!0)&&(Cn=js===!0?H_(q,G,Z,Tt,ze):Jo(q,G,Z),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Cn,Bt));let Il=!1,bs=!1,tr=!1,we=Cn.getUniforms(),vn=Bt.uniforms;if(ft.useProgram(Cn.program)&&(Il=!0,bs=!0,tr=!0),q.id!==I&&(I=q.id,bs=!0),Il||V!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",R.projectionMatrix),we.setValue(F,"viewMatrix",R.matrixWorldInverse);let pn=we.map.cameraPosition;pn!==void 0&&pn.setValue(F,vt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,bs=!0,tr=!0)}if(Bt.needsLights&&(Hn.state.sunShadowMap.length>0&&we.setValue(F,"sunShadowMap",Hn.state.sunShadowMap,$t),Hn.state.directionalShadowMap.length>0&&we.setValue(F,"directionalShadowMap",Hn.state.directionalShadowMap,$t),Hn.state.spotShadowMap.length>0&&we.setValue(F,"spotShadowMap",Hn.state.spotShadowMap,$t),Hn.state.pointShadowMap.length>0&&we.setValue(F,"pointShadowMap",Hn.state.pointShadowMap,$t)),Z.isSkinnedMesh){we.setOptional(F,Z,"bindMatrix"),we.setOptional(F,Z,"bindMatrixInverse");let Xe=Z.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),we.setValue(F,"boneTexture",Xe.boneTexture,$t))}Z.isBatchedMesh&&(we.setOptional(F,Z,"batchingTexture"),we.setValue(F,"batchingTexture",Z._matricesTexture,$t),we.setOptional(F,Z,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",Z._indirectTexture,$t),we.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",Z._colorsTexture,$t));let vi=$.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&st.update(Z,$,Cn),(bs||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,we.setValue(F,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=iE()),bs){if(we.setValue(F,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&V_(vn,tr),At&&q.fog===!0&&Mt.refreshFogUniforms(vn,At),Mt.refreshMaterialUniforms(vn,q,at,Dt,b.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Xe=y,pn=0;for(let Ki of b.state.lightProbeGridArray)Ki.texture!==null&&(Xe.textures[pn]=Ki.texture,Xe.min[pn]=Ki.boundingBox.min,Xe.max[pn]=Ki.boundingBox.max,Xe.resolution[pn]=Ki.resolution,pn++);for(let Ki in Xe)Xe[Ki].length=pn;vn.probesSH.value=Xe.textures,vn.probesMin.value=Xe.min,vn.probesMax.value=Xe.max,vn.probesResolution.value=Xe.resolution}wo.upload(F,Ep(Bt),vn,$t)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(wo.upload(F,Ep(Bt),vn,$t),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(F,"center",Z.center),we.setValue(F,"modelViewMatrix",Z.modelViewMatrix),we.setValue(F,"normalMatrix",Z.normalMatrix),we.setValue(F,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Xe=q.uniformsGroups;for(let pn=0,Ki=Xe.length;pn<Ki;pn++){let wp=Xe[pn];Ht.update(wp,Cn),Ht.bind(wp,Cn)}}return Cn}function V_(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function W_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,G,$){let q=Wt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=G,Wt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let $=Wt.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){k=R,B=G,O=$;let q=null,Z=!1,At=!1;if(R){let Tt=Wt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),W.copy(R.viewport),Q.copy(R.scissor),gt=R.scissorTest,ft.viewport(W),ft.scissor(Q),ft.setScissorTest(gt),I=-1;return}else if(Tt.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(Tt.__hasExternalTextures)$t.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let le=R.depthTexture;if(Tt.__boundDepthTexture!==le){if(le!==null&&Wt.has(le)&&(R.width!==le.image.width||R.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(At=!0);let zt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[G])?q=zt[G][$]:q=zt[G],Z=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?q=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[$]:q=zt,W.copy(R.viewport),Q.copy(R.scissor),gt=R.scissorTest}else W.copy(Vt).multiplyScalar(at).floor(),Q.copy(ie).multiplyScalar(at).floor(),gt=qt;if($!==0&&(q=H),ft.bindFramebuffer(F.FRAMEBUFFER,q)&&ft.drawBuffers(R,q),ft.viewport(W),ft.scissor(Q),ft.setScissorTest(gt),Z){let Tt=Wt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,$)}else if(At){let Tt=G;for(let It=0;It<R.textures.length;It++){let zt=Wt.get(R.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,zt.__webglTexture,$,Tt)}}else if(R!==null&&$!==0){let Tt=Wt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,$)}I=-1};function Tp(R){let G=Wt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=te.textureFormatReadable(R.format),G.__typeReadable=te.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,$,q,Z,At,Ot,Tt=0){if(!(R&&R.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(It=It[Ot],Array.isArray(It)&&(It=It[0])),It){ft.bindFramebuffer(F.FRAMEBUFFER,It);try{let zt=R.textures[Tt],le=zt.format,ye=zt.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Ft=Tp(zt);if(Ft.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-q&&$>=0&&$<=R.height-Z&&F.readPixels(G,$,q,Z,yt.convert(le),yt.convert(ye),At)}finally{let zt=k!==null?Wt.get(k).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,q,Z,At,Ot,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(It=It[Ot],Array.isArray(It)&&(It=It[0])),It)if(G>=0&&G<=R.width-q&&$>=0&&$<=R.height-Z){ft.bindFramebuffer(F.FRAMEBUFFER,It);let zt=R.textures[Tt],le=zt.format,ye=zt.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Ft=Tp(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(G,$,q,Z,yt.convert(le),yt.convert(ye),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ln=k!==null?Wt.get(k).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,ln);let ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Y0(F,ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ve),F.deleteSync(ze),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(R.image.width*q),At=Math.floor(R.image.height*q),Ot=G!==null?G.x:0,Tt=G!==null?G.y:0;$t.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ot,Tt,Z,At),ft.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,q=null,Z=0,At=0){let Ot,Tt,It,zt,le,ye,Ft,ve,ln,ze=R.isCompressedTexture?R.mipmaps[At]:R.image;if($!==null)Ot=$.max.x-$.min.x,Tt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,le=$.min.y,ye=$.isBox3?$.min.z:0;else{let we=Math.pow(2,-Z);Ot=Math.floor(ze.width*we),Tt=Math.floor(ze.height*we),R.isDataArrayTexture?It=ze.depth:R.isData3DTexture?It=Math.floor(ze.depth*we):It=1,zt=0,le=0,ye=0}q!==null?(Ft=q.x,ve=q.y,ln=q.z):(Ft=0,ve=0,ln=0);let Oe=yt.convert(G.format),Rn=yt.convert(G.type),Bt;G.isData3DTexture?($t.setTexture3D(G,0),Bt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?($t.setTexture2DArray(G,0),Bt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(G,0),Bt=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Hn=ft.getParameter(F.UNPACK_ROW_LENGTH),Ce=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),js=ft.getParameter(F.UNPACK_SKIP_PIXELS),Cn=ft.getParameter(F.UNPACK_SKIP_ROWS),Il=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,ze.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ze.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),ft.pixelStorei(F.UNPACK_SKIP_ROWS,le),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,ye);let bs=R.isDataArrayTexture||R.isData3DTexture,tr=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let we=Wt.get(R),vn=Wt.get(G),vi=Wt.get(we.__renderTarget),Xe=Wt.get(vn.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,vi.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let pn=0;pn<It;pn++)bs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Z,ye+pn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(G).__webglTexture,At,ln+pn)),F.blitFramebuffer(zt,le,zt+Ot,le+Tt,Ft,ve,Ft+Ot,ve+Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Wt.has(R)){let we=Wt.get(R),vn=Wt.get(G);ft.bindFramebuffer(F.READ_FRAMEBUFFER,w),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let vi=0;vi<It;vi++)bs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,Z,ye+vi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,Z),tr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,At,ln+vi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,At),Z!==0?F.blitFramebuffer(zt,le,zt+Ot,le+Tt,Ft,ve,Ft+Ot,ve+Tt,F.COLOR_BUFFER_BIT,F.NEAREST):tr?F.copyTexSubImage3D(Bt,At,Ft,ve,ln+vi,zt,le,Ot,Tt):F.copyTexSubImage2D(Bt,At,Ft,ve,zt,le,Ot,Tt);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else tr?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Bt,At,Ft,ve,ln,Ot,Tt,It,Oe,Rn,ze.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,At,Ft,ve,ln,Ot,Tt,It,Oe,ze.data):F.texSubImage3D(Bt,At,Ft,ve,ln,Ot,Tt,It,Oe,Rn,ze):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,At,Ft,ve,Ot,Tt,Oe,Rn,ze.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,At,Ft,ve,ze.width,ze.height,Oe,ze.data):F.texSubImage2D(F.TEXTURE_2D,At,Ft,ve,Ot,Tt,Oe,Rn,ze);ft.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,js),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Il),At===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Bt),ft.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){B=0,O=0,k=null,ft.reset(),St.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function ps(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Wm(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},al={duration:.5,overwrite:!1,delay:0},uf,bn,Ve,_i=1e8,Ue=1/_i,nf=Math.PI*2,sE=nf/4,rE=0,Xm=Math.sqrt,oE=Math.cos,aE=Math.sin,dn=function(t){return typeof t=="string"},sn=function(t){return typeof t=="function"},gs=function(t){return typeof t=="number"},qh=function(t){return typeof t=="undefined"},Wi=function(t){return typeof t=="object"},Kn=function(t){return t!==!1},df=function(){return typeof window!="undefined"},Uh=function(t){return sn(t)||dn(t)},qm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Bn=Array.isArray,lE=/random\([^)]+\)/g,cE=/,\s*/g,Om=/(?:-?\.?\d|\.)+/gi,ff=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Sr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Jd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,pf=/[+-]=-?[.\d]+/,hE=/[^,'"\[\]\s]+/gi,uE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ke,Gi,sf,mf,li={},zh={},Ym,Zm=function(t){return(zh=Po(t,li))&&zn},Yh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ll=function(t,e){return!e&&console.warn(t)},Jm=function(t,e){return t&&(li[t]=e)&&zh&&(zh[t]=e)||li},cl=function(){return 0},dE={suppressEvents:!0,isStart:!0,kill:!1},Oh={suppressEvents:!0,kill:!1},fE={suppressEvents:!0},gf={},Bs=[],rf={},$m,Jn={},$d={},Fm=30,Fh=[],_f="",xf=function(t){var e=t[0],n,s;if(Wi(e)||sn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Fh.length;s--&&!Fh[s].targetTest(e););n=Fh[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new Sf(t[s],n)))||t.splice(s,1);return t},zs=function(t){return t._gsap||xf(xi(t))[0]._gsap},yf=function(t,e,n){return(n=t[e])&&sn(n)?t[e]():qh(n)&&t.getAttribute&&t.getAttribute(e)||n},Wn=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},$e=function(t){return Math.round(t*1e7)/1e7||0},Er=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},pE=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},kh=function(){var t=Bs.length,e=Bs.slice(0),n,s;for(rf={},Bs.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},vf=function(t){return!!(t._initted||t._startAt||t.add)},Km=function(t,e,n,s){Bs.length&&!bn&&kh(),t.render(e,n,s||!!(bn&&e<0&&vf(t))),Bs.length&&!bn&&kh()},Qm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(hE).length<2?e:dn(t)?t.trim():t},jm=function(t){return t},ci=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},mE=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},Po=function(t,e){for(var n in e)t[n]=e[n];return t},Bm=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Wi(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Hh=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},sl=function(t){var e=t.parent||Ke,n=t.keyframes?mE(Bn(t.keyframes)):ci;if(Kn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},gE=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},tg=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=t[s],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=o,e.parent=e._dp=t,e},Zh=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},ks=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},yr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},_E=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},of=function(t,e,n,s){return t._startAt&&(bn?t._startAt.revert(Oh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},xE=function i(t){return!t||t._ts&&i(t.parent)},zm=function(t){return t._repeat?Io(t._tTime,t=t.duration()+t._rDelay)*t:0},Io=function(t,e){var n=Math.floor(t=$e(t/e));return t&&n===t?n-1:n},Gh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Jh=function(t){return t._end=$e(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ue)||0))},$h=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=$e(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Jh(t),n._dirty||yr(n,t)),t},eg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Gh(t.rawTime(),e),(!e._dur||fl(0,e.totalDuration(),n)-e._tTime>Ue)&&e.render(n,!0)),yr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ue}},Vi=function(t,e,n,s){return e.parent&&ks(e),e._start=$e((gs(n)?n:!n&&Vh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ke?gi(t,n,e):t._time)+e._delay),e._end=$e(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),tg(t,e,"_first","_last",t._sort?"_start":0),Vh(e)||(t._recent=e),s||eg(t,e),t._ts<0&&$h(t,t._tTime),t},ng=function(t,e){return(li.ScrollTrigger||Yh("scrollTrigger",e))&&li.ScrollTrigger.create(e,t)},ig=function(t,e,n,s,r){if(Tf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!bn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&$m!==$n.frame)return Bs.push(t),t._lazy=[r,s],1},yE=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Vh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},vE=function(t,e,n,s){var r=t.ratio,o=e<0||!e&&(!t._start&&yE(t)&&!(!t._initted&&Vh(t))||(t._ts<0||t._dp._ts<0)&&!Vh(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=fl(0,t._tDur,e),h=Io(l,a),t._yoyo&&h&1&&(o=1-o),h!==Io(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||bn||s||t._zTime===Ue||!e&&t._zTime){if(!t._initted&&ig(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ue:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&of(t,e,n,!0),t._onUpdate&&!n&&ai(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ai(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ks(t,1),!n&&!bn&&(ai(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ME=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},Lo=function(t,e,n,s){var r=t._repeat,o=$e(e)||0,a=t._tTime/t._tDur;return a&&!s&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:$e(o*(r+1)+t._rDelay*r):o,a>0&&!s&&$h(t,t._tTime=t._tDur*a),t.parent&&Jh(t),n||yr(t.parent,t),t},km=function(t){return t instanceof Fn?yr(t):Lo(t,t._dur)},SE={_start:0,endTime:cl,totalDuration:cl},gi=function i(t,e,n){var s=t.labels,r=t._recent||SE,o=t.duration()>=_i?r.endTime(!1):t._dur,a,l,c;return dn(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in s||(s[e]=o),s[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Bn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},rl=function(t,e,n){var s=gs(e[1]),r=(s?2:1)+(t<2?0:1),o=e[r],a,l;if(s&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Kn(l.vars.inherit)&&l.parent;o.immediateRender=Kn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new an(e[0],o,e[r+1])},Hs=function(t,e){return t||t===0?e(t):e},fl=function(t,e,n){return n<t?t:n>e?e:n},Tn=function(t,e){return!dn(t)||!(e=uE.exec(t))?"":e[1]},EE=function(t,e,n){return Hs(n,function(s){return fl(t,e,s)})},af=[].slice,sg=function(t,e){return t&&Wi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Wi(t[0]))&&!t.nodeType&&t!==Gi},bE=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return dn(s)&&!e||sg(s,1)?(r=n).push.apply(r,xi(s)):n.push(s)})||n},xi=function(t,e,n){return Ve&&!e&&Ve.selector?Ve.selector(t):dn(t)&&!n&&(sf||!Do())?af.call((e||mf).querySelectorAll(t),0):Bn(t)?bE(t,n):sg(t)?af.call(t,0):t?[t]:[]},lf=function(t){return t=xi(t)[0]||ll("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return xi(e,n.querySelectorAll?n:n===t?ll("Invalid scope")||mf.createElement("div"):t)}},rg=function(t){return t.sort(function(){return .5-Math.random()})},og=function(t){if(sn(t))return t;var e=Wi(t)?t:{each:t},n=vr(e.ease),s=e.from||0,r=parseFloat(e.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=e.axis,h=s,u=s;return dn(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!a&&l&&(h=s[0],u=s[1]),function(d,f,p){var _=(p||e).length,m=o[_],g,x,M,y,S,b,v,E,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,_i])[1],!C){for(v=-_i;v<(v=p[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(m=o[_]=[],g=l?Math.min(C,_)*h-.5:s%C,x=C===_i?0:l?_*u/C-.5:s/C|0,v=0,E=_i,b=0;b<_;b++)M=b%C-g,y=x-(b/C|0),m[b]=S=c?Math.abs(c==="y"?y:M):Xm(M*M+y*y),S>v&&(v=S),S<E&&(E=S);s==="random"&&rg(m),m.max=v-E,m.min=E,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(s==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Tn(e.amount||e.each)||0,n=n&&_<0?FE(n):n}return _=(m[d]-m.min)/m.max||0,$e(m.b+(n?n(_):_)*m.v)+m.u}},cf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=$e(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(gs(n)?0:Tn(n))}},ag=function(t,e){var n=Bn(t),s,r;return!n&&Wi(t)&&(s=n=t.radius||_i,t.values?(t=xi(t.values),(r=!gs(t[0]))&&(s*=s)):t=cf(t.increment)),Hs(e,n?sn(t)?function(o){return r=t(o),Math.abs(r-o)<=s?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=_i,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!s||c<=s?t[h]:o,r||h===o||gs(o)?h:h+Tn(o)}:cf(t))},lg=function(t,e,n,s){return Hs(Bn(t)?!e:n===!0?!!(n=0):!s,function(){return Bn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},TE=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,o){return o(r)},s)}},wE=function(t,e){return function(n){return t(parseFloat(n))+(e||Tn(n))}},AE=function(t,e,n){return hg(t,e,0,1,n)},cg=function(t,e,n){return Hs(n,function(s){return t[~~e(s)]})},RE=function i(t,e,n){var s=e-t;return Bn(t)?cg(t,i(0,t.length),e):Hs(n,function(r){return(s+(r-t)%s)%s+t})},CE=function i(t,e,n){var s=e-t,r=s*2;return Bn(t)?cg(t,i(0,t.length-1),e):Hs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>s?r-o:o)})},No=function(t){return t.replace(lE,function(e){var n=e.indexOf("[")+1,s=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(cE);return lg(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},hg=function(t,e,n,s,r){var o=e-t,a=s-n;return Hs(r,function(l){return n+((l-t)/o*a||0)})},PE=function i(t,e,n,s){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=dn(t),a={},l,c,h,u,d;if(n===!0&&(s=1)&&(n=null),o)t={p:t},e={p:e};else if(Bn(t)&&!Bn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(p){p*=u;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else s||(t=Po(Bn(t)?[]:{},t));if(!h){for(l in e)Ef.call(a,t,l,"get",e[l]);r=function(p){return Rf(p,a)||(o?t.p:t)}}}return Hs(n,r)},Hm=function(t,e,n){var s=t.labels,r=_i,o,a,l;for(o in s)a=s[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ai=function(t,e,n){var s=t.vars,r=s[e],o=Ve,a=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Bs.length&&kh(),a&&(Ve=a),h=l?r.apply(c,l):r.call(c),Ve=o,h},nl=function(t){return ks(t),t.scrollTrigger&&t.scrollTrigger.kill(!!bn),t.progress()<1&&ai(t,"onInterrupt"),t},Co,ug=[],dg=function(t){if(t)if(t=!t.name&&t.default||t,df()||t.headless){var e=t.name,n=sn(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:cl,render:Rf,add:Ef,kill:YE,modifier:qE,rawVars:0},o={targetTest:0,get:0,getSetter:Kh,aliases:{},register:0};if(Do(),t!==s){if(Jn[e])return;ci(s,ci(Hh(t,r),o)),Po(s.prototype,Po(r,Hh(t,o))),Jn[s.prop=e]=s,t.targetTest&&(Fh.push(s),gf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Jm(e,s),t.register&&t.register(zn,s,Xn)}else ug.push(t)},Fe=255,il={aqua:[0,Fe,Fe],lime:[0,Fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Fe],navy:[0,0,128],white:[Fe,Fe,Fe],olive:[128,128,0],yellow:[Fe,Fe,0],orange:[Fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Fe,0,0],pink:[Fe,192,203],cyan:[0,Fe,Fe],transparent:[Fe,Fe,Fe,0]},Kd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Fe+.5|0},fg=function(t,e,n){var s=t?gs(t)?[t>>16,t>>8&Fe,t&Fe]:0:il.black,r,o,a,l,c,h,u,d,f,p;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),il[t])s=il[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&Fe,s&Fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&Fe,t&Fe]}else if(t.substr(0,3)==="hsl"){if(s=p=t.match(Om),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,s.length>3&&(s[3]*=1),s[0]=Kd(l+1/3,r,o),s[1]=Kd(l,r,o),s[2]=Kd(l-1/3,r,o);else if(~t.indexOf("="))return s=t.match(ff),n&&s.length<4&&(s[3]=1),s}else s=t.match(Om)||il.transparent;s=s.map(Number)}return e&&!p&&(r=s[0]/Fe,o=s[1]/Fe,a=s[2]/Fe,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},pg=function(t){var e=[],n=[],s=-1;return t.split(ms).forEach(function(r){var o=r.match(Sr)||[];e.push.apply(e,o),n.push(s+=o.length+1)}),e.c=n,e},Gm=function(t,e,n){var s="",r=(t+s).match(ms),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=fg(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=pg(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(ms,"1").split(Sr),u=c.length-1;a<u;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(ms),u=c.length-1;a<u;a++)s+=c[a]+r[a];return s+c[u]},ms=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in il)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),IE=/hsl[a]?\(/,Mf=function(t){var e=t.join(" "),n;if(ms.lastIndex=0,ms.test(e))return n=IE.test(e),t[1]=Gm(t[1],n),t[0]=Gm(t[0],n,pg(t[1])),!0},hl,$n=(function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,p=function _(m){var g=i()-s,x=m===!0,M,y,S,b;if((g>t||g<0)&&(n+=g-e),s+=g,S=s-n,M=S-o,(M>0||x)&&(b=++u.frame,d=S-u.time*1e3,u.time=S=S/1e3,o+=M+(M>=r?0:r-M),y=1),x||(l=c(_)),y)for(f=0;f<a.length;f++)a[f](S,d,b,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Ym&&(!sf&&df()&&(Gi=sf=window,mf=Gi.document||{},li.gsap=zn,(Gi.gsapVersions||(Gi.gsapVersions=[])).push(zn.version),Zm(zh||Gi.GreenSockGlobals||!Gi.gsap&&Gi||{}),ug.forEach(dg)),h=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},hl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),hl=0,c=cl},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,g,x){var M=g?function(y,S,b,v){m(y,S,b,v),u.remove(M)}:m;return u.remove(m),a[x?"unshift":"push"](M),Do(),M},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),Do=function(){return!hl&&$n.wake()},be={},LE=/^[\d.\-M][\d.\-,\s]/,DE=/["']/g,NE=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[s]=isNaN(c)?c.replace(DE,"").trim():+c,s=l.substr(a+1).trim();return e},UE=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},OE=function(t){var e=(t+"").split("("),n=be[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[NE(e[1])]:UE(t).split(",").map(Qm)):be._CE&&LE.test(t)?be._CE("",t):n},FE=function(t){return function(e){return 1-t(1-e)}},vr=function(t,e){return t&&(sn(t)?t:be[t]||OE(t))||e},br=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},o;return Wn(t,function(a){be[a]=li[a]=r,be[o=a.toLowerCase()]=n;for(var l in r)be[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=be[a+"."+l]=r[l]}),r},mg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Qd=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/nf*(Math.asin(1/s)||0),a=function(h){return h===1?1:s*Math.pow(2,-10*h)*aE((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:mg(a);return r=nf/r,l.config=function(c,h){return i(t,c,h)},l},jd=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:mg(n);return s.config=function(r){return i(t,r)},s};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;br(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});be.Linear.easeNone=be.none=be.Linear.easeIn;br("Elastic",Qd("in"),Qd("out"),Qd());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<s?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};br("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);br("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});br("Circ",function(i){return-(Xm(1-i*i)-1)});br("Sine",function(i){return i===1?1:-oE(i*sE)+1});br("Back",jd("in"),jd("out"),jd());be.SteppedEase=be.steps=li.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,o=1-Ue;return function(a){return((s*fl(0,o,a)|0)+r)*n}}};al.ease=be["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return _f+=i+","+i+"Params,"});var Sf=function(t,e){this.id=rE++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:yf,this.set=e?e.getSetter:Kh},ul=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Lo(this,+e.duration,1,1),this.data=e.data,Ve&&(this._ctx=Ve,Ve.data.push(this)),hl||$n.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Lo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Do(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for($h(this,n),!r._dp||r.parent||eg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Ue||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Km(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+zm(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+zm(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Io(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-Ue?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Gh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ue?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(fl(-Math.abs(this._delay),a,r),s!==!1),Jh(this),_E(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Do(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ue,o;if(r)for(this._tTime-=Ue,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+Ue){r=!1;break}o=o._next}this.totalTime(s,r)}return this},t.startTime=function(n){if(arguments.length){this._start=$e(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Vi(s,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Kn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Gh(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=fE);var s=bn;return bn=n,vf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),bn=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,km(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,km(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(gi(this,n),Kn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,Kn(s)),this._dur||(this._zTime=-Ue),this},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ue:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ue,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-Ue)},t.eventCallback=function(n,s,r){var o=this.vars;return arguments.length>1?(s?(o[n]=s,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete o[n],this):o[n]},t.then=function(n){var s=this,r=s._prom;return new Promise(function(o){var a=sn(n)?n:jm,l=function(){var h=s.then;s.then=null,r&&r(),sn(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=h),o(a),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){nl(this)},i})();ci(ul.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ue,_prom:0,_ps:!1,_rts:1});var Fn=(function(i){Wm(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Kn(n.sortChildren),Ke&&Vi(n.parent||Ke,ps(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ng(ps(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,o){return rl(0,arguments,this),this},e.from=function(s,r,o){return rl(1,arguments,this),this},e.fromTo=function(s,r,o,a){return rl(2,arguments,this),this},e.set=function(s,r,o){return r.duration=0,r.parent=this,sl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new an(s,r,gi(this,o),1),this},e.call=function(s,r,o){return Vi(this,an.delayedCall(0,s,r),o)},e.staggerTo=function(s,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new an(s,o,gi(this,l)),this},e.staggerFrom=function(s,r,o,a,l,c,h){return o.runBackwards=1,sl(o).immediateRender=Kn(o.immediateRender),this.staggerTo(s,r,o,a,l,c,h)},e.staggerFromTo=function(s,r,o,a,l,c,h,u){return a.startAt=o,sl(a).immediateRender=Kn(a.immediateRender),this.staggerTo(s,r,a,l,c,h,u)},e.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:$e(s),u=this._zTime<0!=s<0&&(this._initted||!c),d,f,p,_,m,g,x,M,y,S,b,v;if(this!==Ke&&h>l&&s>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,s+=this._time-a),d=h,y=this._start,M=this._ts,g=!M,u&&(c||(a=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(m*100+s,r,o);if(d=$e(h%m),h===l?(_=this._repeat,d=c):(S=$e(h/m),_=~~S,_&&_===S&&(d=c,_--),d>c&&(d=c)),S=Io(this._tTime,m),!a&&this._tTime&&S!==_&&this._tTime-S*m-this._dur<=0&&(S=_),b&&_&1&&(d=c-d,v=1),_!==S&&!this._lock){var E=b&&S&1,C=E===(b&&_&1);if(_<S&&(E=!E),a=E?0:h%c?c:h,this._lock=1,this.render(a||(v?0:$e(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,S=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=E?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=ME(this,$e(a),$e(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0),!a&&h&&c&&!r&&!S&&(ai(this,"onStart"),this._tTime!==h))return this;if(d>=a&&s>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=-Ue);break}}f=p}else{f=this._last;for(var A=s<0?s:d;f;){if(p=f._prev,(f._act||A<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(A-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(A-f._start)*f._ts,r,o||bn&&vf(f)),d!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=A?-Ue:Ue);break}}f=p}}if(x&&!r&&(this.pause(),x.render(d>=a?0:-Ue)._zTime=d>=a?1:-1,this._ts))return this._start=y,Jh(this),this.render(s,r,o);this._onUpdate&&!r&&ai(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ks(this,1),!r&&!(s<0&&!a)&&(h||a||!l)&&(ai(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var o=this;if(gs(r)||(r=gi(this,r,s)),!(s instanceof ul)){if(Bn(s))return s.forEach(function(a){return o.add(a,r)}),this;if(dn(s))return this.addLabel(s,r);if(sn(s))s=an.delayedCall(0,s);else return this}return this!==s?Vi(this,s,r):this},e.getChildren=function(s,r,o,a){s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-_i);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?r&&l.push(c):(o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===s)return r[o]},e.remove=function(s){return dn(s)?this.removeLabel(s):sn(s)?this.killTweensOf(s):(s.parent===this&&Zh(this,s),s===this._recent&&(this._recent=this._last),yr(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=$e($n.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=gi(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,o){var a=an.delayedCall(0,r||cl,o);return a.data="isPause",this._hasPause=1,Vi(this,a,gi(this,s))},e.removePause=function(s){var r=this._first;for(s=gi(this,s);r;)r._start===s&&r.data==="isPause"&&ks(r),r=r._next},e.killTweensOf=function(s,r,o){for(var a=this.getTweensOf(s,o),l=a.length;l--;)Fs!==a[l]&&a[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var o=[],a=xi(s),l=this._first,c=gs(r),h;l;)l instanceof an?pE(l._targets,a)&&(c?(!Fs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(s,r){r=r||{};var o=this,a=gi(o,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=an.to(o,ci({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ue,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Lo(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(s,r,o){return this.tweenTo(r,ci({startAt:{time:gi(this,s)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Hm(this,gi(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Hm(this,gi(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Ue)},e.shiftChildren=function(s,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(s=$e(s);a;)a._start>=o&&(a._start+=s,a._end+=s),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=s);return yr(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),yr(this)},e.totalDuration=function(s){var r=0,o=this,a=o._last,l=_i,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Vi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=$e(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Lo(o,o===Ke&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(s){if(Ke._ts&&(Km(Ke,Gh(s,Ke)),$m=$n.frame),$n.frame>=Fm){Fm+=Qn.autoSleep||120;var r=Ke._first;if((!r||!r._ts)&&Qn.autoSleep&&$n._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||$n.sleep()}}},t})(ul);ci(Fn.prototype,{_lock:0,_hasPause:0,_forcing:0});var BE=function(t,e,n,s,r,o,a){var l=new Xn(this._pt,t,e,0,1,Af,null,r),c=0,h=0,u,d,f,p,_,m,g,x;for(l.b=n,l.e=s,n+="",s+="",(g=~s.indexOf("random("))&&(s=No(s)),o&&(x=[n,s],o(x,t,e),n=x[0],s=x[1]),d=n.match(Jd)||[];u=Jd.exec(s);)p=u[0],_=s.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Er(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Jd.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,(pf.test(s)||g)&&(l.e=0),this._pt=l,l},Ef=function(t,e,n,s,r,o,a,l,c,h){sn(s)&&(s=s(r||0,t,o));var u=t[e],d=n!=="get"?n:sn(u)?c?t[e.indexOf("set")||!sn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=sn(u)?c?VE:_g:wf,p;if(dn(s)&&(~s.indexOf("random(")&&(s=No(s)),s.charAt(1)==="="&&(p=Er(d,s)+(Tn(d)||0),(p||p===0)&&(s=p))),!h||d!==s||hf)return!isNaN(d*s)&&s!==""?(p=new Xn(this._pt,t,e,+d||0,s-(d||0),typeof u=="boolean"?XE:xg,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Yh(e,s),BE.call(this,t,e,d,s,f,l||Qn.stringFilter,c))},zE=function(t,e,n,s,r){if(sn(t)&&(t=ol(t,r,e,n,s)),!Wi(t)||t.style&&t.nodeType||Bn(t)||qm(t))return dn(t)?ol(t,r,e,n,s):t;var o={},a;for(a in t)o[a]=ol(t[a],r,e,n,s);return o},bf=function(t,e,n,s,r,o){var a,l,c,h;if(Jn[t]&&(a=new Jn[t]).init(r,a.rawVars?e[t]:zE(e[t],s,r,o,n),n,s,o)!==!1&&(n._pt=l=new Xn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Co))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Fs,hf,Tf=function i(t,e,n){var s=t.vars,r=s.ease,o=s.startAt,a=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,d=s.keyframes,f=s.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,x=g&&g.data==="nested"?g.vars.targets:m,M=t._overwrite==="auto"&&!uf,y=t.timeline,S=s.easeReverse||u,b,v,E,C,A,P,N,H,w,L,B,O,k;if(y&&(!d||!r)&&(r="none"),t._ease=vr(r,al.ease),t._rEase=S&&(vr(S)||t._ease),t._from=!y&&!!s.runBackwards,t._from&&(t.ratio=1),!y||d&&!s.stagger){if(H=m[0]?zs(m[0]).harness:0,O=H&&s[H.prop],b=Hh(s,gf),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&p?Oh:dE),_._lazy=0),o){if(ks(t._startAt=an.set(m,ci({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&Kn(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn||!a&&!f)&&t._startAt.revert(Oh),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),E=ci({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Kn(l),immediateRender:a,stagger:0,parent:g},b),O&&(E[H.prop]=O),ks(t._startAt=an.set(m,E)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn?t._startAt.revert(Oh):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,Ue,Ue);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Kn(l)||l&&!p,v=0;v<m.length;v++){if(A=m[v],N=A._gsap||xf(m)[v]._gsap,t._ptLookup[v]=L={},rf[N.id]&&Bs.length&&kh(),B=x===m?v:x.indexOf(A),H&&(w=new H).init(A,O||b,t,B,x)!==!1&&(t._pt=C=new Xn(t._pt,A,w.name,0,1,w.render,w,0,w.priority),w._props.forEach(function(I){L[I]=C}),w.priority&&(P=1)),!H||O)for(E in b)Jn[E]&&(w=bf(E,b,t,B,A,x))?w.priority&&(P=1):L[E]=C=Ef.call(t,A,E,"get",b[E],B,x,0,s.stringFilter);t._op&&t._op[v]&&t.kill(A,t._op[v]),M&&t._pt&&(Fs=t,Ke.killTweensOf(A,L,t.globalTime(e)),k=!t.parent,Fs=0),t._pt&&l&&(rf[N.id]=1)}P&&Cf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!k,d&&e<=0&&y.render(_i,!0,!0)},kE=function(t,e,n,s,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return hf=1,t.vars[e]="+=0",Tf(t,a),hf=0,l?ll(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=rn(n)+Tn(u.e)),u.b&&(u.b=h.s+Tn(u.b))},HE=function(t,e){var n=t[0]?zs(t[0]).harness:0,s=n&&n.aliases,r,o,a,l;if(!s)return e;r=Po({},e);for(o in s)if(o in r)for(l=s[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},GE=function(t,e,n,s){var r=e.ease||s||"power1.inOut",o,a;if(Bn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},ol=function(t,e,n,s,r){return sn(t)?t.call(e,n,s,r):dn(t)&&~t.indexOf("random(")?No(t):t},Wh=_f+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",gg={};Wn(Wh+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return gg[i]=1});Wh=Wh.split(",");var an=(function(i){Wm(t,i);function t(n,s,r,o){var a;typeof s=="number"&&(r.duration=s,s=r,r=null),a=i.call(this,o?s:sl(s))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=s.parent||Ke,x=(Bn(n)||qm(n)?gs(n[0]):"length"in s)?[n]:xi(n),M,y,S,b,v,E,C,A;if(a._targets=x.length?xf(x):ll("GSAP target "+n+" not found. https://gsap.com",!Qn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||Uh(c)||Uh(h)){s=a.vars;var P=s.easeReverse||s.yoyoEase;if(M=a.timeline=new Fn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),M.kill(),M.parent=M._dp=ps(a),M._start=0,d||Uh(c)||Uh(h)){if(b=x.length,C=d&&og(d),Wi(d))for(v in d)~Wh.indexOf(v)&&(A||(A={}),A[v]=d[v]);for(y=0;y<b;y++)S=Hh(s,gg),S.stagger=0,P&&(S.easeReverse=P),A&&Po(S,A),E=x[y],S.duration=+ol(c,ps(a),y,E,x),S.delay=(+ol(h,ps(a),y,E,x)||0)-a._delay,!d&&b===1&&S.delay&&(a._delay=h=S.delay,a._start+=h,S.delay=0),M.to(E,S,C?C(y,E,x):0),M._ease=be.none;M.duration()?c=h=0:a.timeline=0}else if(p){sl(ci(M.vars.defaults,{ease:"none"})),M._ease=vr(p.ease||s.ease||"none");var N=0,H,w,L;if(Bn(p))p.forEach(function(B){return M.to(x,B,">")}),M.duration();else{S={};for(v in p)v==="ease"||v==="easeEach"||GE(v,p[v],S,p.easeEach);for(v in S)for(H=S[v].sort(function(B,O){return B.t-O.t}),N=0,y=0;y<H.length;y++)w=H[y],L={ease:w.e,duration:(w.t-(y?H[y-1].t:0))/100*c},L[v]=w.v,M.to(x,L,N),N+=L.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return f===!0&&!uf&&(Fs=ps(a),Ke.killTweensOf(x),Fs=0),Vi(g,ps(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),(u||!c&&!p&&a._start===$e(g._time)&&Kn(u)&&xE(ps(a))&&g.data!=="nested")&&(a._tTime=-Ue,a.render(Math.max(0,-h)||0)),m&&ng(ps(a),m),a}var e=t.prototype;return e.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-Ue&&!h?l:s<Ue?0:s,d,f,p,_,m,g,x,M;if(!c)vE(this,s,r,o);else if(u!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,o);if(d=$e(u%_),u===l?(p=this._repeat,d=c):(m=$e(u/_),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),g=this._yoyo&&p&1,g&&(d=c-d),m=Io(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render($e(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(ig(this,h?s:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var S=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(y?-1:1)/S:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(ai(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;M&&M.render(s<0?s:M._dur*M._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&of(this,s,r,o),ai(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&ai(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&of(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&ks(this,1),!r&&!(h&&!a)&&(u||a||g)&&(ai(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,o,a,l){hl||$n.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Tf(this,c),h=this._ease(c/this._dur),kE(this,s,r,o,a,h,c,l)?this.resetTo(s,r,o,a,1):($h(this,0),this.parent||tg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?nl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!bn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Fs&&Fs.vars.overwrite!==!0)._first||nl(this),this.parent&&o!==this.timeline.totalDuration()&&Lo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?xi(s):a,c=this._ptLookup,h=this._pt,u,d,f,p,_,m,g;if((!r||r==="all")&&gE(a,l))return r==="all"&&(this._pt=0),nl(this);for(u=this._op=this._op||[],r!=="all"&&(dn(r)&&(_={},Wn(r,function(x){return _[x]=1}),r=_),r=HE(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(u[g]=r,p=d,f={}):(f=u[g]=u[g]||{},p=r);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Zh(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&nl(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return rl(1,arguments)},t.delayedCall=function(s,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(s,r,o){return rl(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,o){return Ke.killTweensOf(s,r,o)},t})(ul);ci(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(i){an[i]=function(){var t=new Fn,e=af.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var wf=function(t,e,n){return t[e]=n},_g=function(t,e,n){return t[e](n)},VE=function(t,e,n,s){return t[e](s.fp,n)},WE=function(t,e,n){return t.setAttribute(e,n)},Kh=function(t,e){return sn(t[e])?_g:qh(t[e])&&t.setAttribute?WE:wf},xg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},XE=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Af=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},Rf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},qE=function(t,e,n,s){for(var r=this._pt,o;r;)o=r._next,r.p===s&&r.modifier(t,e,n),r=o},YE=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?Zh(this,e,"_pt"):e.dep||(n=1),e=s;return!n},ZE=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},Cf=function(t){for(var e=t._pt,n,s,r,o;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:o)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:o=e,e=n}t._pt=r},Xn=(function(){function i(e,n,s,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=s,this.r=a||xg,this.d=l||this,this.set=c||wf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=ZE,this.m=n,this.mt=r,this.tween=s},i})();Wn(_f+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return gf[i]=1});li.TweenMax=li.TweenLite=an;li.TimelineLite=li.TimelineMax=Fn;Ke=new Fn({sortChildren:!1,defaults:al,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Qn.stringFilter=Mf;var Mr=[],Bh={},JE=[],Vm=0,$E=0,tf=function(t){return(Bh[t]||JE).map(function(e){return e()})},dl=function(){var t=Date.now(),e=[];t-Vm>2&&(tf("matchMediaInit"),Mr.forEach(function(n){var s=n.queries,r=n.conditions,o,a,l,c;for(a in s)o=Gi.matchMedia(s[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),tf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Vm=t,tf("matchMedia"))},yg=(function(){function i(e,n){this.selector=n&&lf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=$E++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){sn(n)&&(r=s,s=n,n=sn);var o=this,a=function(){var c=Ve,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=lf(r)),Ve=o,u=s.apply(o,arguments),sn(u)&&o._r.push(u),Ve=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===sn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var s=Ve;Ve=null,n(this),Ve=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof an&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Fn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),s){for(var o=Mr.length;o--;)Mr[o].id===this.id&&Mr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(dl):a.removeEventListener("change",dl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),KE=(function(){function i(e){this.contexts=[],this.scope=e,Ve&&Ve.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){Wi(n)||(n={matches:n});var o=new yg(0,r||this.scope),a=o.conditions={},l,c,h;Ve&&!o.selector&&(o.selector=Ve.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=n;for(c in n)c==="all"?h=1:(l=Gi.matchMedia(n[c]),l&&(Mr.indexOf(o)<0&&Mr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(dl):l.addEventListener("change",dl),(o._mqs||(o._mqs=[])).push(l)));return h&&s(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),Xh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return dg(s)})},timeline:function(t){return new Fn(t)},getTweensOf:function(t,e){return Ke.getTweensOf(t,e)},getProperty:function(t,e,n,s){dn(t)&&(t=xi(t)[0]);var r=zs(t||{}).get,o=n?jm:Qm;return n==="native"&&(n=""),t&&(e?o((Jn[e]&&Jn[e].get||r)(t,e,n,s)):function(a,l,c){return o((Jn[a]&&Jn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=xi(t),t.length>1){var s=t.map(function(h){return zn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var o=Jn[e],a=zs(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Co._pt=0,u.init(t,n?h+n:h,Co,0,[t]),u.render(1,u),Co._pt&&Rf(1,Co)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var s,r=zn.to(t,ci((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=vr(t.ease,al.ease)),Bm(al,t||{})},config:function(t){return Bm(Qn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,o=t.extendTimeline;(s||"").split(",").forEach(function(a){return a&&!Jn[a]&&!li[a]&&ll(e+" effect requires "+a+" plugin.")}),$d[e]=function(a,l,c){return n(xi(a),ci(l||{},r),c)},o&&(Fn.prototype[e]=function(a,l,c){return this.add($d[e](a,Wi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){be[t]=vr(e)},parseEase:function(t,e){return arguments.length?vr(t,e):be},getById:function(t){return Ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Fn(t),s,r;for(n.smoothChildTiming=Kn(t.smoothChildTiming),Ke.remove(n),n._dp=0,n._time=n._tTime=Ke._time,s=Ke._first;s;)r=s._next,(e||!(!s._dur&&s instanceof an&&s.vars.onComplete===s._targets[0]))&&Vi(n,s,s._start-s._delay),s=r;return Vi(Ke,n,0),n},context:function(t,e){return t?new yg(t,e):Ve},matchMedia:function(t){return new KE(t)},matchMediaRefresh:function(){return Mr.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||dl()},addEventListener:function(t,e){var n=Bh[t]||(Bh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Bh[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:RE,wrapYoyo:CE,distribute:og,random:lg,snap:ag,normalize:AE,getUnit:Tn,clamp:EE,splitColor:fg,toArray:xi,selector:lf,mapRange:hg,pipe:TE,unitize:wE,interpolate:PE,shuffle:rg},install:Zm,effects:$d,ticker:$n,updateRoot:Fn.updateRoot,plugins:Jn,globalTimeline:Ke,core:{PropTween:Xn,globals:Jm,Tween:an,Timeline:Fn,Animation:ul,getCache:zs,_removeLinkedListItem:Zh,reverting:function(){return bn},context:function(t){return t&&Ve&&(Ve.data.push(t),t._ctx=Ve),Ve},suppressOverwrites:function(t){return uf=t}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Xh[i]=an[i]});$n.add(Fn.updateRoot);Co=Xh.to({},{duration:0});var QE=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},jE=function(t,e){var n=t._targets,s,r,o;for(s in e)for(r=n.length;r--;)o=t._ptLookup[r][s],o&&(o=o.d)&&(o._pt&&(o=QE(o,s)),o&&o.modifier&&o.modifier(e[s],t,n[r],s))},ef=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(dn(r)&&(l={},Wn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}jE(a,r)}}}},zn=Xh.registerPlugin({name:"attr",init:function(t,e,n,s,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)bn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},ef("roundProps",cf),ef("modifiers"),ef("snap",ag))||Xh;an.version=Fn.version=zn.version="3.15.1";Ym=1;df()&&Do();var tb=be.Power0,eb=be.Power1,nb=be.Power2,ib=be.Power3,sb=be.Power4,rb=be.Linear,ob=be.Quad,ab=be.Cubic,lb=be.Quart,cb=be.Quint,hb=be.Strong,ub=be.Elastic,db=be.Back,fb=be.SteppedEase,pb=be.Bounce,mb=be.Sine,gb=be.Expo,_b=be.Circ;var vg,Gs,Oo,Uf,Rr,xb,Mg,Of,yb=function(){return typeof window!="undefined"},xs={},Ar=180/Math.PI,Fo=Math.PI/180,Uo=Math.atan2,Sg=1e8,Ff=/([A-Z])/g,vb=/(left|right|width|margin|padding|x)/i,Mb=/[\s,\(]\S/,Xi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},If=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Sb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Eb=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},bb=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Tb=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Pg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Ig=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},wb=function(t,e,n){return t.style[e]=n},Ab=function(t,e,n){return t.style.setProperty(e,n)},Rb=function(t,e,n){return t._gsap[e]=n},Cb=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Pb=function(t,e,n,s,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Ib=function(t,e,n,s,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Qe="transform",jn=Qe+"Origin",Lb=function i(t,e){var n=this,s=this.target,r=s.style,o=s._gsap;if(t in xs&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Xi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=_s(s,a)}):this.tfm[t]=o.x?o[t]:_s(s,t),t===jn&&(this.tfm.zOrigin=o.zOrigin);else return Xi.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(Qe)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(jn,e,"")),t=Qe}(r||e)&&this.props.push(t,e,r[t])},Lg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Db=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Ff,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Of(),(!r||!r.isStart)&&!n[Qe]&&(Lg(n),s.zOrigin&&n[jn]&&(n[jn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Dg=function(t,e){var n={target:t,props:[],revert:Db,save:Lb};return t._gsap||zn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return n.save(s)}),n},Ng,Lf=function(t,e){var n=Gs.createElementNS?Gs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Gs.createElement(t);return n&&n.style?n:Gs.createElement(t)},hi=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Ff,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,Bo(e)||e,1)||""},Eg="O,Moz,ms,Ms,Webkit".split(","),Bo=function(t,e,n){var s=e||Rr,r=s.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Eg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Eg[o]:"")+t},Df=function(){yb()&&window.document&&(vg=window,Gs=vg.document,Oo=Gs.documentElement,Rr=Lf("div")||{style:{}},xb=Lf("div"),Qe=Bo(Qe),jn=Qe+"Origin",Rr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ng=!!Bo("perspective"),Of=zn.core.reverting,Uf=1)},bg=function(t){var e=t.ownerSVGElement,n=Lf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",n.appendChild(s),Oo.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),Oo.removeChild(n),r},Tg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Ug=function(t){var e,n;try{e=t.getBBox()}catch{e=bg(t),n=1}return e&&(e.width||e.height)||n||(e=bg(t)),e&&!e.width&&!e.x&&!e.y?{x:+Tg(t,["x","cx","x1"])||0,y:+Tg(t,["y","cy","y1"])||0,width:0,height:0}:e},Og=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Ug(t))},Ws=function(t,e){if(e){var n=t.style,s;e in xs&&e!==jn&&(e=Qe),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Ff,"-$1").toLowerCase())):n.removeAttribute(e)}},Vs=function(t,e,n,s,r,o){var a=new Xn(t._pt,e,n,0,1,o?Ig:Pg);return t._pt=a,a.b=s,a.e=r,t._props.push(n),a},wg={deg:1,rad:1,turn:1},Nb={grid:1,flex:1},Xs=function i(t,e,n,s){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Rr.style,l=vb.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=s==="px",f=s==="%",p,_,m,g;if(s===o||!r||wg[s]||wg[o])return r;if(o!=="px"&&!d&&(r=i(t,e,n,"px")),g=t.getCTM&&Og(t),(f||o==="%")&&(xs[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],rn(f?r/p*u:r/100*p);if(a[l?"width":"height"]=u+(d?o:s),_=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Gs||!_.appendChild)&&(_=Gs.body),m=_._gsap,m&&f&&m.width&&l&&m.time===$n.time&&!m.uncache)return rn(r/m.width*u);if(f&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+s,p=t[h],x?t.style[e]=x:Ws(t,e)}else(f||o==="%")&&!Nb[hi(_,"display")]&&(a.position=hi(t,"position")),_===t&&(a.position="static"),_.appendChild(Rr),p=Rr[h],_.removeChild(Rr),a.position="absolute";return l&&f&&(m=zs(_),m.time=$n.time,m.width=_[h]),rn(d?p*r/u:p&&r?u/p*r:0)},_s=function(t,e,n,s){var r;return Uf||Df(),e in Xi&&e!=="transform"&&(e=Xi[e],~e.indexOf(",")&&(e=e.split(",")[0])),xs[e]&&e!=="transform"?(r=gl(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:jh(hi(t,jn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=Qh[e]&&Qh[e](t,e,n)||hi(t,e)||yf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Xs(t,e,r,n)+n:r},Ub=function(t,e,n,s){if(!n||n==="none"){var r=Bo(e,t,1),o=r&&hi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var a=new Xn(this._pt,t.style,e,0,1,Af),l=0,c=0,h,u,d,f,p,_,m,g,x,M,y,S;if(a.b=n,a.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=hi(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(_=t.style[e],t.style[e]=s,s=hi(t,e)||s,_?t.style[e]=_:Ws(t,e)),h=[n,s],Mf(h),n=h[0],s=h[1],d=n.match(Sr)||[],S=s.match(Sr)||[],S.length){for(;u=Sr.exec(s);)m=u[0],x=s.substring(l,u.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,y=_.substr((f+"").length),m.charAt(1)==="="&&(m=Er(f,m)+y),g=parseFloat(m),M=m.substr((g+"").length),l=Sr.lastIndex-M.length,M||(M=M||Qn.units[e]||y,l===s.length&&(s+=M,a.e+=M)),y!==M&&(f=Xs(t,e,_,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:g-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<s.length?s.substring(l,s.length):""}else a.r=e==="display"&&s==="none"?Ig:Pg;return pf.test(s)&&(a.e=0),this._pt=a,a},Ag={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ob=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=Ag[n]||n,e[1]=Ag[s]||s,e.join(" ")},Fb=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],xs[a]&&(l=1,a=a==="transformOrigin"?jn:Qe),Ws(n,a);l&&(Ws(n,Qe),o&&(o.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",gl(n,1),o.uncache=1,Lg(s)))}},Qh={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var o=t._pt=new Xn(t._pt,e,n,0,0,Fb);return o.u=s,o.pr=-10,o.tween=r,t._props.push(n),1}}},ml=[1,0,0,1,0,0],Fg={},Bg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Rg=function(t){var e=hi(t,Qe);return Bg(e)?ml:e.substr(7).match(ff).map(rn)},Bf=function(t,e){var n=t._gsap||zs(t),s=t.style,r=Rg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ml:r):(r===ml&&!t.offsetParent&&t!==Oo&&!n.svg&&(l=s.display,s.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Oo.appendChild(t)),r=Rg(t),l?s.display=l:Ws(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Oo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Nf=function(t,e,n,s,r,o){var a=t._gsap,l=r||Bf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],p=l[1],_=l[2],m=l[3],g=l[4],x=l[5],M=e.split(" "),y=parseFloat(M[0])||0,S=parseFloat(M[1])||0,b,v,E,C;n?l!==ml&&(v=f*m-p*_)&&(E=y*(m/v)+S*(-_/v)+(_*x-m*g)/v,C=y*(-p/v)+S*(f/v)-(f*x-p*g)/v,y=E,S=C):(b=Ug(t),y=b.x+(~M[0].indexOf("%")?y/100*b.width:y),S=b.y+(~(M[1]||M[0]).indexOf("%")?S/100*b.height:S)),s||s!==!1&&a.smooth?(g=y-c,x=S-h,a.xOffset=u+(g*f+x*_)-g,a.yOffset=d+(g*p+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=S,a.smooth=!!s,a.origin=e,a.originIsAbsolute=!!n,t.style[jn]="0px 0px",o&&(Vs(o,a,"xOrigin",c,y),Vs(o,a,"yOrigin",h,S),Vs(o,a,"xOffset",u,a.xOffset),Vs(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+S)},gl=function(t,e){var n=t._gsap||new Sf(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=hi(t,jn)||"0",h,u,d,f,p,_,m,g,x,M,y,S,b,v,E,C,A,P,N,H,w,L,B,O,k,I,V,W,Q,gt,X,ut;return h=u=d=_=m=g=x=M=y=0,f=p=1,n.svg=!!(t.getCTM&&Og(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qe]!=="none"?l[Qe]:"")),s.scale=s.rotate=s.translate="none"),v=Bf(t,n.svg),n.svg&&(n.uncache?(k=t.getBBox(),c=n.xOrigin-k.x+"px "+(n.yOrigin-k.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),Nf(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,v)),S=n.xOrigin||0,b=n.yOrigin||0,v!==ml&&(P=v[0],N=v[1],H=v[2],w=v[3],h=L=v[4],u=B=v[5],v.length===6?(f=Math.sqrt(P*P+N*N),p=Math.sqrt(w*w+H*H),_=P||N?Uo(N,P)*Ar:0,x=H||w?Uo(H,w)*Ar+_:0,x&&(p*=Math.abs(Math.cos(x*Fo))),n.svg&&(h-=S-(S*P+b*H),u-=b-(S*N+b*w))):(ut=v[6],gt=v[7],V=v[8],W=v[9],Q=v[10],X=v[11],h=v[12],u=v[13],d=v[14],E=Uo(ut,Q),m=E*Ar,E&&(C=Math.cos(-E),A=Math.sin(-E),O=L*C+V*A,k=B*C+W*A,I=ut*C+Q*A,V=L*-A+V*C,W=B*-A+W*C,Q=ut*-A+Q*C,X=gt*-A+X*C,L=O,B=k,ut=I),E=Uo(-H,Q),g=E*Ar,E&&(C=Math.cos(-E),A=Math.sin(-E),O=P*C-V*A,k=N*C-W*A,I=H*C-Q*A,X=w*A+X*C,P=O,N=k,H=I),E=Uo(N,P),_=E*Ar,E&&(C=Math.cos(E),A=Math.sin(E),O=P*C+N*A,k=L*C+B*A,N=N*C-P*A,B=B*C-L*A,P=O,L=k),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),f=rn(Math.sqrt(P*P+N*N+H*H)),p=rn(Math.sqrt(B*B+ut*ut)),E=Uo(L,B),x=Math.abs(E)>2e-4?E*Ar:0,y=X?1/(X<0?-X:X):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Bg(hi(t,Qe)),O&&t.setAttribute("transform",O))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(f*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=rn(f),n.scaleY=rn(p),n.rotation=rn(_)+a,n.rotationX=rn(m)+a,n.rotationY=rn(g)+a,n.skewX=x+a,n.skewY=M+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[jn]=jh(c)),n.xOffset=n.yOffset=0,n.force3D=Qn.force3D,n.renderTransform=n.svg?zb:Ng?zg:Bb,n.uncache=0,n},jh=function(t){return(t=t.split(" "))[0]+" "+t[1]},Pf=function(t,e,n){var s=Tn(e);return rn(parseFloat(e)+parseFloat(Xs(t,"x",n+"px",s)))+s},Bb=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,zg(t,e)},Tr="0deg",pl="0px",wr=") ",zg=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,x=n.target,M=n.zOrigin,y="",S=g==="auto"&&t&&t!==1||g===!0;if(M&&(u!==Tr||h!==Tr)){var b=parseFloat(h)*Fo,v=Math.sin(b),E=Math.cos(b),C;b=parseFloat(u)*Fo,C=Math.cos(b),o=Pf(x,o,v*C*-M),a=Pf(x,a,-Math.sin(b)*-M),l=Pf(x,l,E*C*-M+M)}m!==pl&&(y+="perspective("+m+wr),(s||r)&&(y+="translate("+s+"%, "+r+"%) "),(S||o!==pl||a!==pl||l!==pl)&&(y+=l!==pl||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+wr),c!==Tr&&(y+="rotate("+c+wr),h!==Tr&&(y+="rotateY("+h+wr),u!==Tr&&(y+="rotateX("+u+wr),(d!==Tr||f!==Tr)&&(y+="skew("+d+", "+f+wr),(p!==1||_!==1)&&(y+="scale("+p+", "+_+wr),x.style[Qe]=y||"translate(0, 0)"},zb=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,x=n.forceCSS,M=parseFloat(o),y=parseFloat(a),S,b,v,E,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Fo,c*=Fo,S=Math.cos(l)*u,b=Math.sin(l)*u,v=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(h*=Fo,C=Math.tan(c-h),C=Math.sqrt(1+C*C),v*=C,E*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),S*=C,b*=C)),S=rn(S),b=rn(b),v=rn(v),E=rn(E)):(S=u,E=d,b=v=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=Xs(f,"x",o,"px"),y=Xs(f,"y",a,"px")),(p||_||m||g)&&(M=rn(M+p-(p*S+_*v)+m),y=rn(y+_-(p*b+_*E)+g)),(s||r)&&(C=f.getBBox(),M=rn(M+s/100*C.width),y=rn(y+r/100*C.height)),C="matrix("+S+","+b+","+v+","+E+","+M+","+y+")",f.setAttribute("transform",C),x&&(f.style[Qe]=C)},kb=function(t,e,n,s,r){var o=360,a=dn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Ar:1),c=l-s,h=s+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Sg)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Sg)%o-~~(c/o)*o)),t._pt=d=new Xn(t._pt,e,n,s,c,Sb),d.e=h,d.u="deg",t._props.push(n),d},Cg=function(t,e){for(var n in e)t[n]=e[n];return t},Hb=function(t,e,n){var s=Cg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,p;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Qe]=e,a=gl(n,1),Ws(n,Qe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Qe],o[Qe]=e,a=gl(n,1),o[Qe]=c);for(l in xs)c=s[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=Tn(c),p=Tn(h),u=f!==p?Xs(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new Xn(t._pt,a,l,u,d-u,If),t._pt.u=p||0,t._props.push(l));Cg(a,s)};Wn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",o=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(a){return t<2?i+a:"border"+a+i});Qh[t>1?"border"+i:i]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(p){return _s(a,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(p,_){return f[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var zf={name:"css",register:Df,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,p,_,m,g,x,M,y,S,b,v,E,C;Uf||Df(),this.styles=this.styles||Dg(t),E=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(Jn[_]&&bf(_,e,n,s,t,r)))){if(f=typeof h,p=Qh[_],f==="function"&&(h=h.call(n,s,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=No(h)),p)p(this,t,_,h,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",ms.lastIndex=0,ms.test(c)||(m=Tn(c),g=Tn(h),g?m!==g&&(c=Xs(t,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,s,r,0,0,_),o.push(_),E.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],dn(c)&&~c.indexOf("random(")&&(c=No(c)),Tn(c+"")||c==="auto"||(c+=Qn.units[_]||Tn(_s(t,_))||""),(c+"").charAt(1)==="="&&(c=_s(t,_))):c=_s(t,_),d=parseFloat(c),x=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),_ in Xi&&(_==="autoAlpha"&&(d===1&&_s(t,"visibility")==="hidden"&&u&&(d=0),E.push("visibility",0,a.visibility),Vs(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Xi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in xs,M){if(this.styles.save(_),C=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=hi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=hi(t,"perspective"),A?t.style.perspective=A:Ws(t,"perspective")}u=parseFloat(h)}if(y||(S=t._gsap,S.renderTransform&&!e.parseTransform||gl(t,e.parseTransform),b=e.smoothOrigin!==!1&&S.smooth,y=this._pt=new Xn(this._pt,a,Qe,0,1,S.renderTransform,S,0,-1),y.dep=1),_==="scale")this._pt=new Xn(this._pt,S,"scaleY",S.scaleY,(x?Er(S.scaleY,x+u):u)-S.scaleY||0,If),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){E.push(jn,0,a[jn]),h=Ob(h),S.svg?Nf(t,h,0,b,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==S.zOrigin&&Vs(this,S,"zOrigin",S.zOrigin,g),Vs(this,a,_,jh(c),jh(h)));continue}else if(_==="svgOrigin"){Nf(t,h,1,b,0,this);continue}else if(_ in Fg){kb(this,S,_,d,x?Er(d,x+h):h);continue}else if(_==="smoothOrigin"){Vs(this,S,"smooth",S.smooth,h);continue}else if(_==="force3D"){S[_]=h;continue}else if(_==="transform"){Hb(this,h,t);continue}}else _ in a||(_=Bo(_)||_);if(M||(u||u===0)&&(d||d===0)&&!Mb.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),g=Tn(h)||(_ in Qn.units?Qn.units[_]:m),m!==g&&(d=Xs(t,_,c,g)),this._pt=new Xn(this._pt,M?S:a,_,d,(x?Er(d,x+u):u)-d,!M&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?Tb:If),this._pt.u=g||0,M&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=bb):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=Eb);else if(_ in a)Ub.call(this,t,_,c,x?x+h:h);else if(_ in t)this.add(t,_,c||t[_],x?x+h:h,s,r);else if(_!=="parseTransform"){Yh(_,h);continue}M||(_ in a?E.push(_,0,a[_]):typeof t[_]=="function"?E.push(_,2,t[_]()):E.push(_,1,c||t[_])),o.push(_)}}v&&Cf(this)},render:function(t,e){if(e.tween._time||!Of())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:_s,aliases:Xi,getSetter:function(t,e,n){var s=Xi[e];return s&&s.indexOf(",")<0&&(e=s),e in xs&&e!==jn&&(t._gsap.x||_s(t,"x"))?n&&Mg===n?e==="scale"?Cb:Rb:(Mg=n||{})&&(e==="scale"?Pb:Ib):t.style&&!qh(t.style[e])?wb:~e.indexOf("-")?Ab:Kh(t,e)},core:{_removeProperty:Ws,_getMatrix:Bf}};zn.utils.checkPrefix=Bo;zn.core.getStyleSaver=Dg;(function(i,t,e,n){var s=Wn(i+","+t+","+e,function(r){xs[r]=1});Wn(t,function(r){Qn.units[r]="deg",Fg[r]=1}),Xi[s[13]]=i+","+t,Wn(n,function(r){var o=r.split(":");Xi[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Qn.units[i]="px"});zn.registerPlugin(zf);var ae=zn.registerPlugin(zf)||zn,$A=ae.core.Tween;var tu=class extends ar{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ze;t.deleteAttribute("uv");let e=new xe({side:En}),n=new xe,s=new ur(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new J(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ti(t,n,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new J(t,zo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new J(t,zo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new J(t,zo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new J(t,zo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new J(t,zo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new J(t,zo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zo(i){return new Ua({color:0,emissive:16777215,emissiveIntensity:i})}function ko(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=kg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=kg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function kg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Dn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ys={player1:{name:"bleu",hex:5209087,css:"#4f7bff",glow:11124223},player2:{name:"orange",hex:15234107,css:"#e8743b",glow:16757370}},qi={blue:5224703,orange:16751164},eu=["white_queen","black_queen"],kf=()=>!!(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),Cr=(i,t)=>i+Math.random()*(t-i);function Re(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Sa(n);return s.colorSpace=Mn,s.anisotropy=4,s}var Hg;function vs(){return Hg||(Hg=Re(128,128,(i,t,e)=>{let n=i.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)}))}var Gg;function nu(){return Gg||(Gg=Re(128,128,(i,t,e)=>{let n=i.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(0,0,0,.75)"),n.addColorStop(.55,"rgba(0,0,0,.35)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)}))}var Vg={};function Wg(i){return Vg[i]||(Vg[i]=Re(256,256,(t,e,n)=>{t.translate(e/2,n/2),t.lineCap="round";let s=(o,a)=>{t.save(),t.setLineDash([]),t.strokeStyle="rgba(0,0,0,.75)",t.lineWidth=a+12,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke(),t.restore()},r=(o,a,l)=>{let c=t.createRadialGradient(0,0,0,0,0,o);c.addColorStop(0,a),c.addColorStop(1,l),t.fillStyle=c,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.fill()};i==="dash"?(s(112,12),t.strokeStyle="#fff7da",t.lineWidth=12,t.setLineDash([24,22]),t.beginPath(),t.arc(0,0,112,0,Math.PI*2),t.stroke()):i==="last"?(s(112,14),t.strokeStyle="#ffffff",t.lineWidth=14,t.beginPath(),t.arc(0,0,112,0,Math.PI*2),t.stroke()):i==="solid"?(s(112,16),t.strokeStyle="#5ff0ff",t.lineWidth=16,t.beginPath(),t.arc(0,0,112,0,Math.PI*2),t.stroke()):i==="target"?(r(110,"rgba(255,40,80,.12)","rgba(255,40,80,.5)"),s(108,18),t.strokeStyle="#ff2f5b",t.lineWidth=18,t.beginPath(),t.arc(0,0,108,0,Math.PI*2),t.stroke(),t.lineWidth=8,t.strokeStyle="#ffd0da",t.beginPath(),t.arc(0,0,76,0,Math.PI*2),t.stroke()):(r(104,"rgba(190,255,40,.9)","rgba(60,255,120,.35)"),s(100,18),t.strokeStyle="#d6ff3a",t.lineWidth=18,t.beginPath(),t.arc(0,0,100,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(0,0,26,0,Math.PI*2),t.fill())}))}function Xg(i){return Re(256,512,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);i==="trottoir"?(s.addColorStop(0,"#2b3038"),s.addColorStop(1,"#23272e")):(s.addColorStop(0,"#154060"),s.addColorStop(.3,"#0b121b"),s.addColorStop(.7,"#0b0f16"),s.addColorStop(1,"#5a3314")),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalAlpha=i==="trottoir"?.18:.07,t.strokeStyle="#fff",t.lineWidth=1;for(let r=-n;r<e+n;r+=14)t.beginPath(),t.moveTo(r,0),t.lineTo(r+n,n),t.stroke();if(i==="trottoir"){t.globalAlpha=.12;for(let r=0;r<1400;r++)t.fillStyle=Math.random()<.5?"#fff":"#000",t.fillRect(Math.random()*e,Math.random()*n,1.4,1.4)}})}function qg(){let i=Re(256,256,(t,e,n)=>{t.fillStyle="#1b1e24",t.fillRect(0,0,e,n);for(let s=0;s<2600;s++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.12})`,t.fillRect(Math.random()*e,Math.random()*n,2,2)});return i.wrapS=i.wrapT=ii,i.repeat.set(8,8),i}function Yg(i){return Re(128,128,(t,e,n)=>{t.translate(e/2,n/2),i||t.scale(1,-1),t.strokeStyle="#fff",t.lineWidth=11,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(-30,2),t.lineTo(0,-26),t.lineTo(30,2),t.moveTo(-30,30),t.lineTo(0,2),t.lineTo(30,30),t.stroke()})}var nR=new hr;function Zg(){let i=Re(256,256,(t,e,n)=>{t.fillStyle="#2b3038",t.fillRect(0,0,e,n);for(let s=0;s<3200;s++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.07})`,t.fillRect(Math.random()*e,Math.random()*n,2,2)});return i.wrapS=i.wrapT=ii,i.repeat.set(3,4),i}function Gb(){return Re(256,256,(i,t,e)=>{i.fillStyle="#174f52",i.fillRect(0,0,t,e);for(let n=0;n<e;n+=8)for(let s=0;s<t;s+=8)i.fillStyle=(s+n)/8%2?"rgba(255,255,255,.055)":"rgba(0,0,0,.09)",i.fillRect(s,n,8,8),i.fillStyle="rgba(0,0,0,.1)",i.fillRect(s,n+7,8,1)})}var Vb={steel:{color:3752271,metalness:.85,roughness:.38},bronze:{color:8022584,metalness:.8,roughness:.42},concrete:{color:3817289,metalness:.05,roughness:.9}},Wb={steel:{color:13884391,metalness:.95,roughness:.22,emissive:1713203},bronze:{color:13480810,metalness:.9,roughness:.3,emissive:2761224}};function Xb(i,t,e){let n=new U().subVectors(t,i),s=n.length(),r=new Ae(e,e,s,10,1),o=new pi().setFromUnitVectors(new U(0,1,0),n.normalize());return r.applyMatrix4(new Se().compose(new U().addVectors(i,t).multiplyScalar(.5),o,new U(1,1,1))),r}function Jg({A:i,geo:t,theme:e,boards:n,human:s,classic:r}){let o=new ct,a=n>1?1.22:1.55,l=a*t.sy/t.sx,c=a/1.55,h=-(i.cols-1)/2*a,u=-(i.rows-1)/2*l,d=k=>new U(h+i.col(k)*a,.03,u+i.row(k)*l),f=(k,I)=>[h+(k-t.mx)/t.sx*a,u+(I-t.my)/t.sy*l],p=t.img?t.frame||"steel":e==="trottoir"?"concrete":e==="stade"?"bronze":"steel",_=e==="marche",m=e==="trottoir"||e==="noel"||_||!!r,g=m?-.06:-.34,x,M,y,S,b;if(t.img)[x,y]=f(t.plate.x,t.plate.y),[M,S]=f(t.plate.x+t.plate.w,t.plate.y+t.plate.h),b=t.bev/t.sx*a;else{let k=.62*a;x=h-k,M=-h+k,y=u-k*.85,S=-u+k*.85,b=.16*a}let v=(x+M)/2,E=(y+S)/2,C=M-x,A=S-y,P=new J(new Ee(C*1.25,A*1.2),new se({map:nu(),transparent:!0,depthWrite:!1,opacity:.9}));if(P.rotation.x=-Math.PI/2,P.position.set(v,g+.004,E+.12),o.add(P),m){let k=Math.min(C,A)*.07,I=C,V=A,W=new ls,Q=-I/2,gt=-V/2;W.moveTo(Q+k,gt),W.lineTo(Q+I-k,gt),W.quadraticCurveTo(Q+I,gt,Q+I,gt+k),W.lineTo(Q+I,gt+V-k),W.quadraticCurveTo(Q+I,gt+V,Q+I-k,gt+V),W.lineTo(Q+k,gt+V),W.quadraticCurveTo(Q,gt+V,Q,gt+V-k),W.lineTo(Q,gt+k),W.quadraticCurveTo(Q,gt,Q+k,gt);let X=new Is(W,{depth:.1,bevelEnabled:!0,bevelSize:.025,bevelThickness:.02,bevelSegments:2,curveSegments:8});X.rotateX(-Math.PI/2);let ut=Zg();ut.repeat.set(C/2.2,A/2.2);let Rt=new J(X,new xe(_?{map:Gb(),roughness:.95,metalness:0}:{color:16777215,map:ut,roughness:.92,metalness:0,emissive:1382429}));if(_){let Dt=Rt.material.map;Dt.wrapS=Dt.wrapT=ii,Dt.repeat.set(.45,.45)}Rt.position.set(v,-.07,E),Rt.receiveShadow=!0,Rt.castShadow=!0,o.add(Rt)}else{let k=new xe(Vb[p]),I=new xe({color:1777704,metalness:.85,roughness:.42}),V=.2,W=.07,Q=g,gt=new J(new Ze(C*.985,V,A*.985),I);gt.position.set(v,Q+V/2,E),o.add(gt);let X=(kt,F,ce)=>{let Lt=new ls,te=-kt/2,ft=-F/2;return Lt.moveTo(te+ce,ft),Lt.lineTo(te+kt-ce,ft),Lt.quadraticCurveTo(te+kt,ft,te+kt,ft+ce),Lt.lineTo(te+kt,ft+F-ce),Lt.quadraticCurveTo(te+kt,ft+F,te+kt-ce,ft+F),Lt.lineTo(te+ce,ft+F),Lt.quadraticCurveTo(te,ft+F,te,ft+F-ce),Lt.lineTo(te,ft+ce),Lt.quadraticCurveTo(te,ft,te+ce,ft),Lt},ut=X(C,A,b*1.2),Rt=X(C-2*b,A-2*b,b*.35);ut.holes.push(Rt);let Dt=W-(Q+V)-.05,at=new Is(ut,{depth:Dt,bevelEnabled:!0,bevelSize:.04,bevelThickness:.05,bevelSegments:3,curveSegments:10});at.rotateX(-Math.PI/2);let Ut=new J(at,k);Ut.position.set(v,Q+V,E),o.add(Ut);let Ie=Xg(e==="trottoir"?"trottoir":"arene"),Vt=new xe({color:16777215,map:Ie,roughness:.34,metalness:.55}),ie=new xe({color:1053980,metalness:.6,roughness:.5}),qt=new J(new Ze(C-2*b+.02,.1,A-2*b+.02),[ie,ie,Vt,ie,ie,ie]);qt.position.set(v,-.025,E),o.add(qt);let nt=qi.blue,tt=qi.orange,j=(kt,F,ce,Lt,te,ft,He)=>{let Wt=Math.hypot(ce-kt,Lt-F),$t=new J(new Ze(Wt,ft,ft),new se({color:He,toneMapped:!1}));$t.position.set((kt+ce)/2,te,(F+Lt)/2),$t.rotation.y=-Math.atan2(Lt-F,ce-kt),o.add($t)},ht=x+b*.98,lt=M-b*.98,vt=y+b*.98,xt=S-b*.98;j(ht,vt,lt,vt,W-.01,.028,nt),j(ht,xt,lt,xt,W-.01,.028,tt),j(ht,vt,ht,E,W-.01,.028,nt),j(ht,E,ht,xt,W-.01,.028,tt),j(lt,vt,lt,E,W-.01,.028,nt),j(lt,E,lt,xt,W-.01,.028,tt);let Yt=.012;j(x+.1,y+.005,M-.1,y+.005,Q+.08,.04,nt),j(x+.1,S-.005,M-.1,S-.005,Q+.08,.04,tt),j(x+.005,y+.1,x+.005,E,Q+.08,.04,nt),j(x+.005,E,x+.005,S-.1,Q+.08,.04,tt),j(M-.005,y+.1,M-.005,E,Q+.08,.04,nt),j(M-.005,E,M-.005,S-.1,Q+.08,.04,tt);let Zt=new xe({color:14673646,metalness:1,roughness:.18});for(let[kt,F,ce]of[[x,y,nt],[M,y,nt],[x,S,tt],[M,S,tt]]){let Lt=new J(new Ae(.075,.095,.34,16),Zt);Lt.position.set(kt,W+.05,F),o.add(Lt);let te=new J(new _e(.085,16,12),new se({color:ce,toneMapped:!1}));te.position.set(kt,W+.24,F),o.add(te)}Ut.castShadow=gt.castShadow=!0}if(n>1){let k=3*a;for(let I=0;I<n;I++){let V=new J(new Ee(k*.98,A-2*b-.1),new se({color:I>0?16764762:s==="player1"?5209087:15234107,transparent:!0,opacity:.1,depthWrite:!1}));V.rotation.x=-Math.PI/2,V.position.set(h-a*.5+k*(I+.5),.03,E),o.add(V)}}let N=e==="trottoir"||e==="noel"||_,H=[];for(let k of i.lines)for(let I=0;I+1<k.length;I++)H.push(Xb(d(k[I]).setY(.075),d(k[I+1]).setY(.075),(N?.035:.05)*c));let w=N?new se({color:15854815}):new xe(Wb[p==="bronze"?"bronze":"steel"]);o.add(new J(ko(H),w));let L=N?new se({color:15854815}):new xe({color:8226708,metalness:.9,roughness:.3}),B=[],O={blue:[],orange:[],mid:[]};for(let k=0;k<i.n;k++){let I=d(k),V=i.row(k),W=new Ae(.2*c,.22*c,.07,28);if(W.translate(I.x,.065,I.z),B.push(W),!N){let Q=new Ne(.2*c,.022*c,8,32);Q.rotateX(Math.PI/2),Q.translate(I.x,.105,I.z),O[V<=1?"blue":V>=3?"orange":"mid"].push(Q)}}o.add(new J(ko(B),L));for(let[k,I]of Object.entries(O))I.length&&o.add(new J(ko(I),new se({color:k==="blue"?qi.blue:k==="orange"?qi.orange:10135224,toneMapped:!1})));return o.traverse(k=>{k.isMesh&&!k.material.isMeshBasicMaterial&&k.geometry.type!=="PlaneGeometry"&&(k.receiveShadow=!0)}),{group:o,dx:a,dz:l,s:c*.7,X0:h,Z0:u,nodePos:d,floorY:g,rect:{left:x,right:M,top:y,bottom:S,cx:v,cz:E,pw:C,pd:A}}}var Hf=(i,t,e)=>(i.wrapS=i.wrapT=ii,i.repeat.set(t,e),i);var _l='800 {S}px Impact, "Arial Black", sans-serif';function $g(i,t){let n=Math.round(i*26),s=Math.round(t*26);return Re(n,s,r=>{for(let d=0;d<12;d++)r.fillStyle=d%2?"#2b7a35":"#31853b",r.fillRect(0,d*s/12,n,s/12+1);for(let d=0;d<5e3;d++)r.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,r.fillRect(Math.random()*n,Math.random()*s,2,2);r.strokeStyle="#f4f6ef",r.lineWidth=5,r.lineCap="round";let a=.5*26;r.strokeRect(a,a,n-2*a,s-2*a),r.beginPath(),r.moveTo(a,s/2),r.lineTo(n-a,s/2),r.stroke(),r.beginPath(),r.arc(n/2,s/2,4.6*26,0,Math.PI*2),r.stroke(),r.fillStyle="#f4f6ef",r.beginPath(),r.arc(n/2,s/2,6,0,Math.PI*2),r.fill();let l=Math.min(n-4*a,234),c=3.2*26,h=l*.5,u=1.2*26;for(let d of[!0,!1]){let f=d?a:s-a-c,p=d?a:s-a-u;r.strokeRect((n-l)/2,f,l,c),r.strokeRect((n-h)/2,p,h,u),r.beginPath(),r.arc(n/2,d?a+c:s-a-c,52,d?.2*Math.PI:1.2*Math.PI,d?.8*Math.PI:1.8*Math.PI),r.stroke()}})}function Gf(i="DAMA STREET"){return Re(1024,128,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,0);r.addColorStop(0,"#07182d"),r.addColorStop(.5,"#0a2a4a"),r.addColorStop(1,"#2a1306"),e.fillStyle=r,e.fillRect(0,0,n,s),e.font=_l.replace("{S}","84");let o=e.measureText(i).width;e.font=_l.replace("{S}",String(Math.floor(84*Math.min(1,440/o)))),e.textAlign="center",e.textBaseline="middle",e.shadowColor="#4fb8ff",e.shadowBlur=18,e.fillStyle="#e8f6ff",e.fillText(i,n*.25,s/2+4),e.shadowColor="#ff9a3c",e.fillStyle="#ffe0c0",e.fillText(i,n*.75,s/2+4),e.shadowBlur=0,e.fillStyle="#4fb8ff",e.fillRect(0,0,n,7),e.fillStyle="#ff9a3c",e.fillRect(0,s-7,n,7)})}function Kg(){let i=Re(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e,n),t.moveTo(e,0),t.lineTo(0,n),t.stroke()});return Hf(i,6,3)}function Qg(){let i=Re(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="rgba(190,200,215,.95)",t.lineWidth=4,t.beginPath(),t.moveTo(0,0),t.lineTo(e,n),t.moveTo(e,0),t.lineTo(0,n),t.moveTo(-e/2,n/2),t.lineTo(e/2,-n/2),t.moveTo(e/2,n*1.5),t.lineTo(e*1.5,n/2),t.stroke()});return Hf(i,14,5)}function jg(){return Re(1024,1024,(i,t,e)=>{i.fillStyle="#16181e",i.fillRect(0,0,t,e);let n=i.createRadialGradient(t/2,e/2,40,t/2,e/2,t*.55);n.addColorStop(0,"#2a2f3a"),n.addColorStop(1,"#0d0f14"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<6e3;s++)i.fillStyle=`rgba(255,255,255,${Math.random()*.04})`,i.fillRect(Math.random()*t,Math.random()*e,2,2);i.lineWidth=16,i.strokeStyle="#ff9a3c",i.beginPath(),i.arc(t/2,e/2,t*.42,0,Math.PI*2),i.stroke(),i.lineWidth=8,i.strokeStyle="#4fb8ff",i.beginPath(),i.arc(t/2,e/2,t*.455,0,Math.PI*2),i.stroke(),i.save(),i.translate(t/2,e/2),i.rotate(-Math.PI/2),i.font=_l.replace("{S}","150"),i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(255,255,255,.07)",i.fillText("DAMA STREET",0,0),i.restore()})}function t_(){return Hf(Re(256,256,(i,t,e)=>{i.fillStyle="#6b6f76",i.fillRect(0,0,t,e);for(let n=0;n<3e3;n++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.1})`,i.fillRect(Math.random()*t,Math.random()*e,3,3);i.strokeStyle="rgba(0,0,0,.35)",i.lineWidth=3,i.strokeRect(0,0,t,e)}),3,12)}function e_(i,t=1){return Re(256,512,(e,n,s)=>{let r=t*9301+49297,o=()=>(r=(r*9301+49297)%233280)/233280;e.fillStyle=i,e.fillRect(0,0,n,s);for(let u=0;u<1800;u++)e.fillStyle=`rgba(${o()<.5?"255,255,255":"0,0,0"},${o()*.06})`,e.fillRect(o()*n,o()*s,3,3);let a=3,l=8,c=n/a,h=(s-50)/l;for(let u=0;u<l;u++)for(let d=0;d<a;d++){let f=d*c+c*.22,p=40+u*h+h*.18,_=c*.56,m=h*.62,g=o()<.42;e.fillStyle=g?`hsl(${34+o()*14},95%,${58+o()*12}%)`:"#1b2230",e.fillRect(f,p,_,m),e.strokeStyle="rgba(0,0,0,.55)",e.lineWidth=3,e.strokeRect(f,p,_,m),e.beginPath(),e.moveTo(f+_/2,p),e.lineTo(f+_/2,p+m),e.stroke(),o()<.3&&(e.fillStyle=["#3d6b4a","#8b3a3a","#355d8a"][Math.floor(o()*3)],e.fillRect(f-4,p+m*.2,6,m*.6),e.fillRect(f+_-2,p+m*.2,6,m*.6)),o()<.22&&(e.strokeStyle="#d8d8d8",e.lineWidth=2,e.beginPath(),e.moveTo(f-8,p+m+4),e.lineTo(f+_+8,p+m+4),e.stroke(),e.fillStyle=["#e8e0c8","#d7584a","#4a7fd0"][Math.floor(o()*3)],e.fillRect(f+4+o()*8,p+m+5,12,16))}e.fillStyle="rgba(0,0,0,.35)",e.fillRect(0,0,n,36),e.fillStyle="#2b2b2b",e.fillRect(n*.38,s-70,n*.24,70)})}function n_(){return Re(512,256,(i,t,e)=>{i.fillStyle="#4a2a22",i.fillRect(0,0,t,e);for(let n=0;n<e;n+=32)for(let s=n/32%2*32-32;s<t;s+=64)i.fillStyle=`hsl(${10+Math.random()*8},${38+Math.random()*14}%,${27+Math.random()*10}%)`,i.fillRect(s+2,n+2,60,28);i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,0,t,e)})}function i_(){return Re(1024,512,(i,t,e)=>{i.fillStyle="#7a4636",i.fillRect(0,0,t,e);for(let o=0;o<e;o+=26)for(let a=o/26%2*32;a<t;a+=64)i.fillStyle=`hsl(${12+Math.random()*8},${40+Math.random()*12}%,${30+Math.random()*10}%)`,i.fillRect(a+2,o+2,60,22);i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,0,t,e),i.save(),i.translate(t/2,e*.5),i.rotate(-.05),i.font=_l.replace("{S}","190");let n=i.measureText("DAMA STREET").width,s=Math.floor(190*Math.min(1,800/n));i.font=_l.replace("{S}",String(s)),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=26,i.strokeStyle="#101018",i.strokeText("DAMA STREET",0,0);let r=i.createLinearGradient(-300,-80,300,80);r.addColorStop(0,"#ff9a3c"),r.addColorStop(.5,"#ffe86a"),r.addColorStop(1,"#4fb8ff"),i.fillStyle=r,i.fillText("DAMA STREET",0,0),i.lineWidth=4,i.strokeStyle="#fff",i.strokeText("DAMA STREET",0,0),i.font='700 46px "Comic Sans MS", cursive, sans-serif',i.fillStyle="#e9f6ff",i.fillText("le jeu des trottoirs",0,130),i.restore(),i.fillStyle="#4fb8ff",i.fillRect(60,60,90,14),i.fillStyle="#ff9a3c",i.fillRect(t-170,e-90,110,14)})}var qb=new Ta(.11,.2,2,6),Yb=new _e(.095,8,6),s_=[15845792,14262899,12089934,9263670,6175266].map(i=>new Jt(i)),qs=new nn,Vf=new Set;function Yi({cols:i,rows:t,dx:e=.34,rise:n=.32,depth:s=.42,palette:r,scale:o=1,seed:a=1}){let l=i*t,c=new Ti(qb,new xe({roughness:.8,metalness:.05}),l),h=new Ti(Yb,new xe({roughness:.7}),l),u=new ct;u.add(c,h);let d=a*7919+13,f=()=>(d=(d*9301+49297)%233280)/233280,p=[],_=new Jt,m=0;for(let x=0;x<t;x++)for(let M=0;M<i;M++,m++){let y=(M-(i-1)/2)*e+(f()-.5)*.08,S=x*n,b=-x*s;p.push({x:y,y:S,z:b,ph:f()*6.28,k:.8+f()*.5,sc:o*(.9+f()*.25),arms:f()<.35}),c.setColorAt(m,_.set(r[Math.floor(f()*r.length)])),h.setColorAt(m,s_[Math.floor(f()*s_.length)])}let g={group:u,bodies:c,heads:h,base:p,amp:.025,cheer:0};return g.update=x=>{let M=g.amp+g.cheer*.2;for(let y=0;y<l;y++){let S=p[y],b=Math.abs(Math.sin(x*(2.2+g.cheer*3)*S.k+S.ph))*M*(S.arms?1.4:1);qs.position.set(S.x,S.y+.2*S.sc+b,S.z),qs.rotation.set(0,0,0),qs.scale.setScalar(S.sc),qs.updateMatrix(),c.setMatrixAt(y,qs.matrix),qs.position.set(S.x,S.y+.52*S.sc+b,S.z),qs.updateMatrix(),h.setMatrixAt(y,qs.matrix)}c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0},g.update(0),c.instanceColor.needsUpdate=!0,h.instanceColor.needsUpdate=!0,Vf.add(g),g}var r_=0;function o_(i,t){if(!(!t||i-r_<.05)){r_=i;for(let e of Vf)e.update(i)}}function a_(){Vf.clear()}function iu(i,t){for(let e of i)e.cheer=t}var Wf={stade:{capture:["BUUUT !","Quel tacle !","Dans la lucarne !","Allez, on les \xE9crase !","Un de moins !","Le public est debout !"],lament:["Faute ! C'est faute !","L'arbitre dort ?!","Mon joueur !","Hors-jeu !","A\xEFe, \xE7a fait mal !"],win:["CHAMPIONS !","On est les rois du stade !","Victoire !","Coupe pour nous !"],lose:["On se rattrape au match retour","Revanche !","Arbitre vendu !"]},cage:{capture:["KO !","Direct au menton !","Ground and pound !","Il est au tapis !","Un de moins !","Boum !"],lament:["Debout champion !","C'est que le round 1 !","Rel\xE8ve-toi !","A\xEFe, j'ai senti passer !"],win:["La ceinture est \xE0 nous !","Winner par KO !","Victoire !","Le roi de la cage !"],lose:["Je veux ma revanche !","On remet \xE7a !","Round 2 !"]},noel:{capture:["Boule de neige !","En pleine t\xEAte !","\xC7a glisse !","Bien envoy\xE9 !","Touch\xE9 !","Un de moins !"],lament:["Mon bonhomme !","Brrr, \xE7a glace !","A\xEFe, mon bonnet !","J'ai gliss\xE9 !","Il a fondu !"],win:["On est chauds !","Les rois de la glisse !","Victoire !","Chocolat chaud pour tous !"],lose:["Revanche \xE0 la prochaine neige !","Je suis gel\xE9...","Brrr, quelle d\xE9faite"]},marche:{capture:["Dans le panier !","Et une ratatouille !","Affaire class\xE9e !","Tout frais, tout beau !","Un kilo de plus !","C'est pes\xE9 !","La classe, non ?"],lament:["En pur\xE9e !","Oh la patate...","\xC7a me fait pleurer !","C'est la fin des haricots !","Je suis tout r\xE2p\xE9...","Pas ma coupe !"],win:["La r\xE9colte est \xE0 nous !","Les rois du march\xE9 !","Victoire !","Allez, je paie ma tourn\xE9e !"],lose:["Je suis cuit...","On remet \xE7a au prochain march\xE9 !","Je reviens avec des carottes !"]},trottoir:{capture:["Hop ! Dans ma poche !","Wallah il est fort !","Mange-le !","Un caillou de moins !","Allez, encore un !","Le quartier est avec moi !"],lament:["Pas mon caillou !","A\xEFe a\xEFe a\xEFe...","T'as trich\xE9 ?!","Rends-le moi !","Oh non..."],win:["Je reste sur la place !","Le roi de la street !","Victoire !","Personne me bat ici !"],lose:["Je reviens, garde ma place !","Revanche demain !","C'\xE9tait juste de la chance..."]}};var je=(i,t=.7,e=.05)=>new xe({color:i,roughness:t,metalness:e});function Pe({shirt:i=16742943,skin:t=14725258,hair:e=2759184,hat:n="none",hatColor:s=16777215,accessory:r=null,accColor:o=16777215,scale:a=1.5,trousers:l=2765120}){let c=new ct,h=new ct;c.add(h);let u=new J(new cr([[0,.28],[.27,.28],[.24,.5],[.18,.74],[0,.74]].map(([x,M])=>new dt(x,M)),20),je(i,.6));h.add(u);for(let x of[-1,1]){let M=new J(new Ae(.075,.085,.3,10),je(l));M.position.set(x*.1,.14,0),h.add(M);let y=new J(new _e(.1,10,8),je(15921906,.5));y.scale.set(1,.55,1.4),y.position.set(x*.1,.03,.05),h.add(y)}let d=new ct;d.position.y=.95,h.add(d);let f=new J(new _e(.19,20,14),je(t,.55));d.add(f);for(let x of[-1,1]){let M=new J(new _e(.03,8,6),je(1118481,.3));M.position.set(x*.07,.03,.17),d.add(M)}let p=new J(new Ne(.06,.012,6,14,Math.PI),je(8003359));p.rotation.z=Math.PI,p.position.set(0,-.06,.175),d.add(p);let _=new J(new _e(.2,18,10,0,Math.PI*2,0,Math.PI*.5),je(e,.8));if(_.position.y=.02,_.rotation.x=-.25,d.add(_),n==="cap"){let x=new J(new _e(.205,18,10,0,Math.PI*2,0,Math.PI*.5),je(s,.5));x.position.y=.035,d.add(x);let M=new J(new Ze(.22,.02,.15),je(s,.5));M.position.set(0,.04,.22),M.rotation.x=.15,d.add(M)}if(n==="band"){let x=new J(new Ne(.19,.03,8,20),je(s,.5));x.rotation.x=Math.PI/2,x.position.y=.08,d.add(x)}if(n==="beanie"){let x=new J(new _e(.205,18,10,0,Math.PI*2,0,Math.PI*.55),je(s,.9));x.position.y=.03,d.add(x);let M=new J(new _e(.05,8,6),je(16777215));M.position.y=.23,d.add(M)}if(n==="hood"){let x=new J(new _e(.215,18,12,0,Math.PI*2,0,Math.PI*.62),je(s,.8));x.position.set(0,0,-.02),x.rotation.x=-.25,d.add(x)}if(n==="sunhat"){let x=new J(new Ae(.3,.3,.02,20),je(s,.8));x.position.y=.1,d.add(x);let M=new J(new Ae(.14,.17,.12,14),je(s,.8));M.position.y=.17,d.add(M)}let m=[];for(let x of[-1,1]){let M=new ct;M.position.set(x*.25,.68,0),h.add(M);let y=new J(new Ae(.05,.05,.4,8),je(i,.6));y.position.y=-.2,M.add(y);let S=new J(new _e(.065,8,6),je(r==="gloves"?13840175:t,.5));S.position.y=-.42,M.add(S),M.rotation.z=x*.25,m.push(M)}if(r==="scarf"){let x=new J(new Ne(.17,.05,8,20),je(o,.9));x.rotation.x=Math.PI/2,x.position.y=.76,h.add(x);let M=new J(new Ze(.09,.3,.03),je(o,.9));M.position.set(.08,.6,.18),h.add(M)}if(r==="flag"){let x=new J(new Ae(.015,.015,1.2,6),je(14540253));x.position.set(0,-.1,0),m[1].add(x);let M=new J(new Ee(.5,.32),new xe({color:o,side:Je,roughness:.8}));M.position.set(.27,.35,0),m[1].add(M)}if(r==="ball"){let x=new J(new _e(.11,14,10),je(16185078,.4));x.position.set(0,-.5,.08),m[0].add(x)}if(r==="towel"){let x=new J(new Ze(.42,.06,.2),je(o,.9));x.position.set(0,.76,-.02),h.add(x)}if(r==="chair"){let x=new J(new Ze(.5,.05,.45),je(15329769,.5));x.position.set(0,.26,-.05),h.add(x)}c.scale.setScalar(a);let g={group:c,inner:h,head:d,arms:m,scale:a,bubble:null,busy:!1};return g.idle=(x,M)=>{m[0].rotation.z=-.25+Math.sin(x*2+M)*.12,m[1].rotation.z=.25-Math.sin(x*2.2+M)*.12,d.rotation.y=Math.sin(x*.9+M)*.25},g}function Zb(i,t){let e=[],n="";for(let s of i.split(" "))(n+" "+s).trim().length>15?(e.push(n),n=s):n=(n+" "+s).trim();return n&&e.push(n),Re(512,256,(s,r,o)=>{let a=r-30,l=o-70,c=15,h=8;s.fillStyle="#fff",s.strokeStyle=t,s.lineWidth=12,s.beginPath(),s.roundRect(c,h,a,l,36),s.fill(),s.stroke(),s.beginPath(),s.moveTo(r/2-28,h+l-2),s.lineTo(r/2,o-12),s.lineTo(r/2+28,h+l-2),s.closePath(),s.fillStyle="#fff",s.fill(),s.fillStyle="#12161e",s.font='800 54px "Arial Black", Impact, sans-serif',s.textAlign="center",s.textBaseline="middle";let u=60,d=h+l/2-(e.length-1)*u/2;e.forEach((f,p)=>s.fillText(f,r/2,d+p*u))})}function xl(i,t,e){if(i.busy)return;i.busy=!0,i.bubble&&(i.group.remove(i.bubble),i.bubble.material.map.dispose(),i.bubble.material.dispose());let n=new Un(new Sn({map:Zb(t,e),transparent:!0,depthTest:!1,toneMapped:!1}));n.renderOrder=40,n.center.set(.5,0),n.position.set((i.side||0)*.42,1.5,0),n.scale.set(.01,.005,1);let s=1.2;i.group.add(n),i.bubble=n,ae.timeline({onComplete:()=>{i.busy=!1}}).to(n.scale,{x:1.9*s,y:.95*s,duration:.28,ease:"back.out(2.2)"}).to(n.scale,{x:1.9*s*1.04,y:.95*s*1.04,duration:1.8,ease:"sine.inOut"}).to(n.material,{opacity:0,duration:.35,onComplete:()=>{i.group.remove(n),n.material.opacity=1}})}function l_(i,t=.35,e=3){ae.fromTo(i.inner.position,{y:0},{y:t,duration:.16,yoyo:!0,repeat:e*2-1,ease:"sine.out",onComplete:()=>{i.inner.position.y=0}}),ae.to(i.arms[0].rotation,{z:-2.6,duration:.2,yoyo:!0,repeat:5}),ae.to(i.arms[1].rotation,{z:2.6,duration:.2,yoyo:!0,repeat:5})}function c_(i){ae.to(i.head.rotation,{x:.5,duration:.3,yoyo:!0,repeat:1,repeatDelay:1.2}),ae.to(i.arms[0].rotation,{z:-.05,duration:.3,yoyo:!0,repeat:1,repeatDelay:1.2}),ae.to(i.arms[1].rotation,{z:.05,duration:.3,yoyo:!0,repeat:1,repeatDelay:1.2})}var Zi=i=>i[Math.floor(Math.random()*i.length)];function Ho(i,t,e){let n=Wf[i]||Wf.trottoir,s=l=>l==="player2"?t:e,r=l=>l==="player2"?e:t,o=l=>l==="player2"?"#e8743b":"#4f7bff",a=[...t,...e];return t.forEach(l=>{l.side=1}),e.forEach(l=>{l.side=-1}),{figures:a,idle(l){a.forEach((c,h)=>c.idle(l,h*1.3))},capture(l){let c=s(l),h=r(l);xl(Zi(c),Zi(n.capture),o(l)),c.forEach(u=>l_(u,.18,2)),Math.random()<.7&&setTimeout(()=>xl(Zi(h),Zi(n.lament),o(l==="player2"?"player1":"player2")),650),h.forEach(c_)},win(l){let c=s(l),h=r(l);xl(Zi(c),Zi(n.win),o(l)),setTimeout(()=>xl(c[c.length-1]===void 0?Zi(c):c[c.length-1],Zi(n.win),o(l)),700),c.forEach(u=>l_(u,.5,4)),setTimeout(()=>xl(Zi(h),Zi(n.lose),o(l==="player2"?"player1":"player2")),900),h.forEach(c_)}}}var Nt=(i,t=.8,e=.1,n={})=>new xe({color:i,roughness:t,metalness:e,...n}),Pr=i=>new se({color:i,toneMapped:!1}),Pi=Nt(1382946,.45,.8),Xf=Nt(2304565,.4,.75),Vo=Nt(13620962,.25,.95);function Qt(i,t,e,n,s,r,o){let a=new J(new Ze(i,t,e),n);return a.position.set(s,r,o),a}function kn(i,t,e,n,s,r,o,a=14){let l=new J(new Ae(i,t,e,a),n);return l.position.set(s,r,o),l}var Ys=(i,t=1,e=1)=>{let n=i.clone();return n.needsUpdate=!0,n.wrapS=n.wrapT=ii,n.repeat.set(t,e),n},h_;function Jb(){return h_||(h_=Re(64,256,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)}))}function m_(i){return Re(1024,256,(t,e,n)=>{let s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"#05172b"),s.addColorStop(.5,"#0a2036"),s.addColorStop(1,"#2a1406"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalAlpha=.18,t.fillStyle="#fff";for(let r=0;r<n;r+=4)t.fillRect(0,r,e,1);t.globalAlpha=1,t.fillStyle="#4fb8ff",t.fillRect(0,0,e/2,10),t.fillStyle="#ff9a3c",t.fillRect(e/2,0,e/2,10),t.fillStyle="#ff9a3c",t.fillRect(0,n-10,e/2,10),t.fillStyle="#4fb8ff",t.fillRect(e/2,n-10,e/2,10),t.font='800 96px Impact, "Arial Black", sans-serif',t.textAlign="center",t.textBaseline="middle",t.shadowColor="#4fb8ff",t.shadowBlur=26,t.fillStyle="#e8f6ff",t.fillText("DAMA STREET",e/2,n/2-8),t.shadowColor="#ff9a3c",t.shadowBlur=20,t.font="700 28px Arial, sans-serif",t.fillStyle="#ffd7ae",t.fillText({stade:"STADE FUTURISTE",cage:"CAGE FUTURISTE",trottoir:"LE JEU DES TROTTOIRS",noel:"VILLAGE D\u2019HIVER"}[i]||"",e/2,n/2+62)})}function g_(i,t,e,n,s,r,o){let a=new ct;a.position.set(i,o,t),a.add(Object.assign(Qt(.22,e,.22,Pi,0,e/2,0)),Qt(.05,e*.9,.05,Pr(n),0,e/2,.13),Qt(.7,.26,.3,Pi,0,e+.1,0),Qt(.6,.1,.05,Pr(16777215),0,e+.1,.17));let l=e*1.15,c=new J(new Ae(.1,1.2,l,24,1,!0),new se({map:Jb(),color:n,transparent:!0,opacity:.2,depthWrite:!1,blending:on,side:Je,toneMapped:!1}));c.position.y=-l/2;let h=new ct;return h.position.set(0,e+.1,0),h.add(c),h.rotation.z=Math.atan2(s-i,e)*-.9,h.rotation.x=Math.atan2(r-t,e)*.9,a.add(h),a}function $b(i,t,e,n,s,r,o){for(let a=0;a<e;a++){let l=Qt(t,n*(a+1),s,a%2?r:Pi,0,o+n*(a+1)/2,-a*s);i.add(l)}}function yl(i,t,e,n,s,r,o=1.15){let a=r!==void 0?r:t.top-1.9,l=[2.55,1.65,.75].map(c=>c*Math.min(1,t.pw/6.4));n.forEach((c,h)=>{c.group.scale.setScalar(o),c.group.position.set(t.cx-l[h],e,a-h%2*.35),c.group.rotation.y=.35,i.add(c.group)}),s.forEach((c,h)=>{c.group.scale.setScalar(o),c.group.position.set(t.cx+l[h],e,a-h%2*.35),c.group.rotation.y=-.35,i.add(c.group)})}var Yf=[16742943,16777215,16757370,16734720,2236962],Zf=[1924095,16777215,8365311,667546,2236962],qf=[...Yf,...Zf];function Kb(i){let{rect:t,floorY:e}=i,n=new ct,s=t.cx,r=t.cz,o=Math.max(t.pw+9,15),a=t.pd+9,l=new J(new Ee(90,90),Nt(528410,1,0));l.rotation.x=-Math.PI/2,l.position.set(s,e-.012,r),n.add(l);let c=new J(new Ee(o,a),Nt(16777215,1,0,{map:$g(o,a)}));c.rotation.x=-Math.PI/2,c.position.set(s,e,r),c.receiveShadow=!0,n.add(c);let h=Nt(66e4,.5,.2);for(let g of[-1,1]){let x=[h,h,h,h,h,h];x[g<0?0:1]=new se({map:Ys(Gf(),a/5,1),toneMapped:!1}),n.add(Qt(.14,.7,a+.2,x,s+g*(o/2+.2),e+.35,r))}{let g=[h,h,h,h,new se({map:Ys(Gf(),o/5,1),toneMapped:!1}),h];n.add(Qt(o+.4,.7,.14,g,s,e+.35,r-a/2-.2))}let u=(g,x)=>{var P,N;let M=new ct;M.position.set(s,e,g);let y=4.4,S=1.7,b=1.3;for(let H of[-1,1])M.add(kn(.06,.06,S,Vo,H*y/2,S/2,0,10)),M.add(((N=(P=kn(.04,.04,b,Vo,H*y/2,S,x*b/2,8)).rotateX)==null?void 0:N.call(P,Math.PI/2))||kn(.04,.04,b,Vo,H*y/2,S,x*b/2,8));let v=kn(.06,.06,y,Vo,0,S,0,10);v.rotation.z=Math.PI/2,M.add(v);let E=new se({map:Kg(),transparent:!0,alphaTest:.2,side:Je,opacity:.8,depthWrite:!1}),C=new J(new Ee(y,S),E);C.position.set(0,S/2,x*b),M.add(C);for(let H of[-1,1]){let w=new J(new Ee(b,S),E);w.rotation.y=Math.PI/2,w.position.set(H*y/2,S/2,x*b/2),M.add(w)}let A=new J(new Ee(y,b),E);return A.rotation.x=Math.PI/2,A.position.set(0,S,x*b/2),M.add(A),M};n.add(u(r-a/2,-1),u(r+a/2,1));let d=[];for(let g of[-1,1])for(let x=0;x<4;x++){let M=.7+x*.6,y=1.2,S=s+g*(o/2+1+x*1.15);n.add(Qt(y,M,a+4,x%2?Xf:Pi,S,e+M/2,r));let b=Yi({cols:Math.round((a+3)/.36),rows:1,dx:.36,palette:g<0?Yf:Zf,seed:x+(g>0?9:1),scale:1.1});b.group.rotation.y=g<0?Math.PI/2:-Math.PI/2,b.group.position.set(S,e+M,r),n.add(b.group),d.push(b)}let f=r-a/2-1.8;for(let g=0;g<6;g++){let x=.55+g*.5,M=f-g*.62;n.add(Qt(o+7,x,.62,g%2?Xf:Pi,s,e+x/2,M));let y=Yi({cols:Math.round((o+6)/.4),rows:1,dx:.4,palette:qf,seed:20+g,scale:1.15});y.group.position.set(s,e+x,M),n.add(y.group),d.push(y)}let p=new J(new Ee(o*.75,o*.75/4),new se({map:m_("stade"),toneMapped:!1}));p.position.set(s,e+5.2,f-4.4),n.add(p),n.add(Qt(o*.75+.3,o*.75/4+.3,.2,Pi,s,e+5.2,f-4.55));for(let[g,x]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(g_(s+g*(o/2+2.2),r+x*(a/2+1),4.2,g<0?qi.orange:qi.blue,s,r,e));let _=[Pe({shirt:16742943,hat:"cap",hatColor:16742943,accessory:"flag",accColor:16742943}),Pe({shirt:16751184,skin:12089934,accessory:"scarf",accColor:16777215,hat:"band",hatColor:16742943}),Pe({shirt:16742943,skin:9263670,accessory:"ball",hair:1118481})],m=[Pe({shirt:1924095,hat:"cap",hatColor:1924095,accessory:"flag",accColor:1924095}),Pe({shirt:5209087,skin:14262899,accessory:"scarf",accColor:16777215,hat:"band",hatColor:1924095}),Pe({shirt:1924095,skin:6175266,accessory:"ball",hair:1118481})];return yl(n,t,e,_,m),{group:n,crowds:d,cast:Ho("stade",_,m),figures:[..._,...m],mood:{bg:397862,fogNear:22,fogFar:56,hemiSky:11454719,hemiGround:795664,hemiI:.95,key:16773852,keyI:2.4,env:.6}}}function Qb(i){let{rect:t,floorY:e}=i,n=new ct,s=t.cx,r=t.cz,o=Math.max(t.pd*.68,t.pw*.8),a=o*Math.cos(Math.PI/8)*1.04,l=2*o*Math.sin(Math.PI/8)*1.04,c=new J(new Ee(90,90),Nt(328711,1,0));c.rotation.x=-Math.PI/2,c.position.set(s,e-.3,r),n.add(c);let h=Nt(16777215,.55,.15,{map:jg()}),u=Nt(855828,.6,.3),d=new J(new Ae(o*1.04,o*1.04,.32,8),[u,h,u]);d.rotation.y=Math.PI/8,d.position.set(s,e+.02-.16,r),d.receiveShadow=!0,n.add(d);let f=new J(new Ae(o*1.075,o*1.075,.07,8),Pr(16734764));f.rotation.y=Math.PI/8,f.position.set(s,e-.2,r),n.add(f);let p=new se({map:Qg(),transparent:!0,alphaTest:.35,side:Je,toneMapped:!1,color:11187396});for(let E=0;E<8;E++){let C=E*Math.PI/4;if(E===0)continue;let A=E===1||E===7?.9:2.4,P=new J(new Ee(l,A),p);P.position.set(s+Math.sin(C)*a,e+A/2,r+Math.cos(C)*a),P.rotation.y=C+Math.PI,n.add(P);let N=Qt(l,.09,.09,Vo,0,0,0);N.position.set(P.position.x,e+A,P.position.z),N.rotation.y=C+Math.PI,n.add(N)}for(let E=0;E<8;E++){let C=Math.PI/8+E*Math.PI/4,A=s+Math.sin(C)*o*1.04,P=r+Math.cos(C)*o*1.04,N=E===0||E===7?1:2.6;n.add(kn(.16,.16,N,Nt(E%2?13840175:1924095,.5,.1),A,e+N/2,P,12),kn(.17,.17,.08,Vo,A,e+N,P,12))}let _=[];for(let E of[2,3,4,5,6]){let C=E*Math.PI/4,A=a+1.5;for(let P=0;P<2;P++){let N=new ct;N.position.set(s+Math.sin(C)*(A+P*.2*0),0,r+Math.cos(C)*A),N.rotation.y=C+Math.PI;let H=14,w=5,L=.38,B=(P-.5)*0;$b(N,H*L+.4,w,.4,.5,Xf,e);let O=Yi({cols:H,rows:w,dx:L,rise:.4,depth:.5,palette:E<4?Yf.concat(qf):Zf.concat(qf),seed:E*3+P,scale:1.1});O.group.position.set(0,e,0),N.add(O.group),_.push(O),N.translateX(0),P===1&&N.translateZ(0),n.add(N);break}}let m=e+6.2,g=new ct,x=(i.boards||1)>1;for(let E=0;E<8;E++){let C=E*Math.PI/4,A=s+Math.sin(C)*(o*1.15),P=r+Math.cos(C)*(o*1.15),N=[16777215,qi.blue,16777215,qi.orange][E%4];if(!(x&&Math.cos(C+Math.PI/8)>.01)){let H=Qt(l*.95,.12,.12,Pi,0,0,0);H.position.set(s+Math.sin(C+Math.PI/8)*o*1.15*.93,m,r+Math.cos(C+Math.PI/8)*o*1.15*.93),H.rotation.y=C+Math.PI/8+Math.PI,g.add(H)}x&&Math.cos(C)>.01||g.add(g_(A,P,.001,N,s,r,m-.1))}let M=new ct;M.name="rig",n.add(M),M.add(g);let y=new ct;y.position.set(s,m-.6,r);let S=new se({map:m_("cage"),toneMapped:!1});y.add(Qt(3.6,1,3.6,[S,S,Pi,Pi,S,S],0,0,0)),M.add(y);let b=[Pe({shirt:13840175,skin:12089934,accessory:"towel",accColor:16742943,hat:"band",hatColor:16742943}),Pe({shirt:2236962,skin:14262899,accessory:"gloves",hair:1118481}),Pe({shirt:16742943,skin:9263670,hat:"beanie",hatColor:16742943,accessory:"gloves"})],v=[Pe({shirt:1924095,skin:15845792,accessory:"towel",accColor:5209087,hat:"band",hatColor:1924095}),Pe({shirt:2236962,skin:9263670,accessory:"gloves",hair:1118481}),Pe({shirt:1924095,skin:14262899,hat:"beanie",hatColor:1924095,accessory:"gloves"})];return yl(n,t,e,b,v,Math.min(t.top-.2,r-a+.55)),{group:n,crowds:_,cast:Ho("cage",b,v),figures:[...b,...v],mood:{bg:394505,fogNear:14,fogFar:40,hemiSky:10129328,hemiGround:1182736,hemiI:.45,key:16770756,keyI:2.1,env:.4}}}function jb(i){let{rect:t,floorY:e}=i,n=new ct,s=t.cx,r=t.cz,o=new J(new Ee(80,80),Nt(16777215,1,0,{map:Ys(qg(),1,1),color:14209220,emissive:2894382}));o.rotation.x=-Math.PI/2,o.position.set(s,e-.004,r),o.receiveShadow=!0,n.add(o);let a=t.pw/2+3.4,l=t_();for(let g of[-1,1])n.add(Qt(3.4,.24,46,Nt(16777215,.95,0,{map:Ys(l,1,1)}),s+g*(a+1.3),e+.12,r-12)),n.add(Qt(.2,.26,46,Nt(14276303,.9,0),s+g*(a-.5),e+.13,r-12));let c=["#b86b4b","#c9a36b","#7e93a8","#a8756a","#8a9b72","#caa98a"];for(let g of[-1,1])for(let x=0;x<5;x++){let M=5.5+(x*7+(g>0?3:0))%4*.9,y=3.9,S=s+g*(a+3+2.2),b=r+4-x*4.1,v=Nt(16777215,.9,0,{map:e_(c[(x*2+(g>0?1:0))%c.length],x+(g>0?7:1))}),E=Nt(new Jt(c[(x+2)%c.length]).multiplyScalar(.55),.95,0),C=[E,E,E,E,E,E];if(C[g<0?0:1]=v,n.add(Qt(4.2,M,y,C,S,e+M/2,b)),n.add(Qt(4.4,.18,y+.2,Nt(2763312,.9,0),S,e+M+.09,b)),x%2===0)n.add(kn(.45,.45,.8,Nt(8022616,.9,0),S+g*.3,e+M+.58,b-.5,12));else{let A=new J(new _e(.4,12,8,0,Math.PI*2,0,Math.PI/2),Nt(15658734,.5,.2));A.rotation.z=g*.9,A.position.set(S-g*.5,e+M+.6,b+.4),n.add(A)}}let h=r-t.pd/2-3.2,u=2*(a+6.5);n.add(Qt(u,6.2,.5,Nt(16777215,.95,0,{map:Ys(n_(),u/4,1.6)}),s,e+3.1,h)),n.add(Qt(u+.2,.22,.7,Nt(2829104,.9,0),s,e+6.3,h));{let g=new J(new Ee(6.4,3.2),new xe({map:i_(),roughness:.9,emissive:2103316}));g.position.set(s,e+2.6,h+.27),n.add(g)}let d=[];for(let g of[-1,1])for(let x of[r+3.2,r-2.4,r-8]){let M=s+g*(a-.1);n.add(kn(.07,.09,3.6,Pi,M,e+.24+1.8,x,8));let y=Qt(.9,.07,.07,Pi,M-g*.42,e+.24+3.55,x);n.add(y),n.add(Qt(.34,.1,.22,Pr(16769704),M-g*.85,e+.24+3.5,x));let S=new Un(new Sn({map:vs(),color:16757847,transparent:!0,depthWrite:!1,blending:on,opacity:.8,toneMapped:!1}));S.scale.set(3.6,3.6,1),S.position.set(M-g*.85,e+.24+3.4,x),n.add(S)}n.add(Qt(1.5,.9,.8,Nt(3107645,.7,.2),s-(a+1.3),e+.24+.45,r-5.5));for(let g=0;g<4;g++)n.add(Qt(.5,.4,.5,Nt(10124111,.9,0),s+a+1.6+g%2*.55,e+.24+.2+Math.floor(g/2)*.4,r-4+g%2*.2));{let g=new ct;g.position.set(s+a+1.2,e+.24,r+1.2),g.rotation.y=1.4;for(let x of[-.55,.55]){let M=new J(new Ne(.16,.06,8,16),Nt(1118481,.9,0));M.position.set(0,.2,x),M.rotation.y=Math.PI/2,g.add(M)}g.add(Qt(.28,.12,1,Nt(14112842,.5,.3),0,.28,0),Qt(.1,.5,.1,Nt(3355443),0,.5,.45),Qt(.45,.06,.1,Nt(3355443),0,.78,.45)),n.add(g)}let f=[];{let g=Yi({cols:16,rows:2,dx:.5,rise:0,depth:.7,palette:[16742943,1924095,16767050,5747306,14112842,16777215],seed:77,scale:1.3});g.group.position.set(s,e,h+1.2),n.add(g.group),f.push(g)}let p=[16742943,1924095,16767050,5747306,14112842,16777215];for(let g of[-1,1])for(let[x,M]of[[r+2.6,1],[r-3.8,2]]){let y=Yi({cols:8,rows:2,dx:.36,rise:.12,depth:.45,palette:p,seed:M+(g>0?5:0),scale:1.25});y.group.rotation.y=g<0?Math.PI/2:-Math.PI/2,y.group.position.set(s+g*(a+.7),e+.24,x),n.add(y.group),f.push(y)}let _=[Pe({shirt:16742943,hat:"cap",hatColor:2236962,accessory:"ball",skin:9263670}),Pe({shirt:16049089,skin:12089934,hat:"sunhat",hatColor:15258250,accessory:"chair"}),Pe({shirt:16757370,hat:"hood",hatColor:3357514,skin:14262899})],m=[Pe({shirt:1924095,hat:"beanie",hatColor:1924095,skin:14262899}),Pe({shirt:10139903,skin:6175266,hat:"band",hatColor:16767050,accessory:"scarf",accColor:16767050}),Pe({shirt:3100592,hat:"cap",hatColor:16777215,skin:15845792,accessory:"ball"})];return yl(n,t,e,_,m),{group:n,crowds:f,cast:Ho("trottoir",_,m),figures:[..._,...m],mood:{bg:2760499,fogNear:20,fogFar:52,hemiSky:16763034,hemiGround:2760752,hemiI:1,key:16765600,keyI:2.1,env:.55}}}var u_;function tT(){return u_||(u_=Re(512,512,(i,t,e)=>{i.fillStyle="#dfe9f7",i.fillRect(0,0,t,e);for(let n=0;n<900;n++){i.fillStyle=Math.random()<.5?"rgba(255,255,255,.55)":"rgba(150,175,215,.28)";let s=2+Math.random()*9;i.beginPath(),i.ellipse(Math.random()*t,Math.random()*e,s*1.8,s,0,0,6.28),i.fill()}for(let n=0;n<260;n++)i.fillStyle="rgba(255,255,255,.95)",i.fillRect(Math.random()*t,Math.random()*e,2,2)}))}function eT(){return Re(1024,256,(i,t,e)=>{i.fillStyle="#14406b",i.beginPath(),i.roundRect(8,8,t-16,e-16,40),i.fill(),i.strokeStyle="#bfe9ff",i.lineWidth=10,i.stroke(),i.fillStyle="#fff",i.font='800 96px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("VILLAGE D\u2019HIVER",t/2,e/2-22,t-90),i.fillStyle="#9fe0ff",i.font='700 46px "Arial Black", sans-serif',i.fillText("DAMA STREET",t/2,e/2+62)})}function su(i){let t=new ct,e=Nt(2059066,.9,0),n=Nt(16054527,.95,0);t.add(kn(.12,.16,.4,Nt(5978654,.9,0),0,.2,0,8));let s=4;for(let r=0;r<s;r++){let o=(1-r/s)*i*.38+.12,a=.35+r*i*.2,l=i*.32,c=new J(new wi(o,l,14),e);c.position.y=a+l/2,t.add(c);let h=new J(new wi(o*.72,l*.45,14),n);h.position.y=a+l*.8,t.add(h)}return t}function d_(i,t,e,n,s,r=0){let o=new ct;o.add(Qt(i,t,e,Nt(n,.9,0),0,t/2,0));let a=new J(new wi(Math.max(i,e)*.78,t*.5,4),Nt(s,.9,0));a.rotation.y=Math.PI/4,a.position.y=t+t*.25,a.scale.set(i/Math.max(i,e),1,e/Math.max(i,e)),o.add(a);let l=new J(new wi(Math.max(i,e)*.8,t*.2,4),Nt(16054527,.95,0));l.rotation.y=Math.PI/4,l.position.y=t+t*.4,l.scale.copy(a.scale),o.add(l),o.add(Qt(.28,.55,.28,Nt(8014394,.9,0),i*.25,t+t*.28,0)),o.add(Qt(.34,.1,.34,Nt(16054527,.95,0),i*.25,t+t*.58,0));let c=Math.max(1,Math.round(i/1.3)),h=Math.max(1,Math.round(t/1.7));for(let u=0;u<c;u++)for(let d=0;d<h;d++){let f=(u*3+d*5+r)%4!==0,p=new J(new Ee(.62,.78),f?Pr(16765818):Nt(2306122,.4,.3));if(p.position.set((u-(c-1)/2)*(i/c),.95+d*1.6,e/2+.01),o.add(p),o.add(Qt(.72,.07,.1,Nt(16054527,.95,0),p.position.x,p.position.y-.42,e/2+.04)),f&&h===1||f&&d===0){let _=new Un(new Sn({map:vs(),color:16757847,transparent:!0,depthWrite:!1,blending:on,opacity:.35,toneMapped:!1}));_.scale.set(1.8,1.8,1),_.position.set(p.position.x,p.position.y,e/2+.2),o.add(_)}}if(r%2)for(let u of[-1,1]){let d=Qt(.09,1.25,.04,Nt(u<0?15234107:5209087,.5,.1),u*.1,.66,e/2+.12);d.rotation.z=u*.09,d.rotation.x=-.08,o.add(d)}return o}function f_(i,t,e=.5,n=14){let s=new ct;for(let r=0;r<=n;r++){let o=r/n,a=new U().lerpVectors(i,t,o);a.y-=Math.sin(o*Math.PI)*e;let l=new J(new _e(.075,8,6),Pr(16770736));l.position.copy(a),s.add(l)}return s}function nT(i,t,e){let s=new Ye,r=new Float32Array(900*3),o=[];for(let c=0;c<900;c++)r[c*3]=(Math.random()-.5)*36,r[c*3+1]=Math.random()*14,r[c*3+2]=(Math.random()-.5)*30,o.push(.6+Math.random()*.9,Math.random()*6.28);s.setAttribute("position",new Dn(r,3));let a=new va(s,new fo({map:vs(),color:16777215,size:.2,transparent:!0,depthWrite:!1,opacity:.9,toneMapped:!1,sizeAttenuation:!0}));a.position.set(i,e,t-3),a.frustumCulled=!1;let l=0;return a.userData.update=c=>{let h=Math.min(.1,Math.max(0,c-l));l=c;for(let u=0;u<900;u++)r[u*3+1]-=h*o[u*2]*1.1,r[u*3]+=Math.sin(c*.8+o[u*2+1])*h*.35,r[u*3+1]<0&&(r[u*3+1]=14);s.attributes.position.needsUpdate=!0},a}function iT(i){let{rect:t,floorY:e}=i,n=new ct,s=t.cx,r=t.cz,o=new J(new Ee(90,90),Nt(16777215,1,0,{map:Ys(tT(),9,9),emissive:1713208}));o.rotation.x=-Math.PI/2,o.position.set(s,e-.004,r),o.receiveShadow=!0,n.add(o);let a=t.pw/2+3.4,l=r-t.pd/2-3.2,c=[12079178,14263130,7047344,11040106,8036478,13077098],h=[3820138,8006186,3103306];for(let y of[-1,1])for(let S=0;S<4;S++){let b=2.6+(S*5+(y>0?2:0))%3*.7,v=d_(3.4,b,3,c[(S*2+(y>0?1:0))%c.length],h[(S+(y>0?1:0))%h.length],S+(y>0?3:0));v.position.set(s+y*(a+3.4),e,r+3.2-S*3.9),v.rotation.y=y<0?Math.PI/2:-Math.PI/2,n.add(v)}for(let y=0;y<5;y++){let S=3.4+y%3*.8,b=s+(y-2)*5.2,v=d_(4.2,S,3.2,c[(y+1)%c.length],h[y%h.length],y*2);v.position.set(b,e,l-1.2-y%2*.8),n.add(v)}{let y=new J(new Ee(6.2,1.55),new se({map:eT(),toneMapped:!1,transparent:!0}));y.position.set(s,e+4.7,l+.5),n.add(y)}let u=[[-1,r+2.2,3],[1,r+2,2.6],[-1,r-3.2,3.6],[1,r-4,3.2],[-1,r-8,2.8],[1,r-8.2,3]];for(let[y,S,b]of u){let v=su(b);v.position.set(s+y*(a+.4),e,S),n.add(v)}for(let y of[-1,1]){let S=su(3.4);S.position.set(s+y*(a+.2),e,l+.6),n.add(S)}for(let y of[-1,1])for(let S=0;S<3;S++){let b=new U(s+y*(a+1.9),e+2.2,r+1.2-S*3.9),v=new U(s+y*(a+1.9),e+2.2,r-2.7-S*3.9);n.add(f_(b,v,.35,10))}n.add(f_(new U(s-a-1,e+4.4,l+1.6),new U(s+a+1,e+4.4,l+1.6),.9,30));{let y=new ct,S=Nt(16777215,.95,0);y.add(Go(.5,S,0,.5,0),Go(.36,S,0,1.2,0),Go(.26,S,0,1.72,0)),y.add(__(.05,.3,Nt(16742943,.6,0),0,1.72,.3,Math.PI/2));for(let E of[-1,1])y.add(Go(.035,Nt(1118481,.5,0),E*.09,1.8,.22));let b=new J(new Ne(.28,.07,8,20),Nt(3055832,.8,0));b.rotation.x=Math.PI/2,b.position.y=1.42,y.add(b);let v=kn(.2,.2,.3,Nt(1710618,.8,0),0,2.05,0,14);y.add(v,kn(.32,.32,.03,Nt(1710618,.8,0),0,1.92,0,16)),y.position.set(s-a+.6,e,r+4.4),n.add(y)}for(let y of[-1,1]){let S=su(2.7);S.position.set(s+y*2.75,e,l+.5),n.add(S);let b=su(1.5);b.position.set(s+y*(t.pw*.5+.55),e,r+t.pd/2+3.4),n.add(b)}let d=t.cz+t.pd/2+1.7;{let y=new ct,S=Nt(11458293,.85,0),b=Nt(6264264,.9,0),v=new J(new _e(.95,24,12,0,Math.PI*2,0,Math.PI/2),S);y.add(v);for(let P of[.24,.47,.68]){let N=Math.sqrt(.9025-P*P),H=new J(new Ne(N+.004,.02,6,36),b);H.rotation.x=Math.PI/2,H.position.y=P,y.add(H)}let E=new J(new Ae(.44,.44,.6,20,1,!1,Math.PI/2,Math.PI),S);E.rotation.x=Math.PI/2,E.position.set(0,0,1),y.add(E);let C=new J(new Ne(.4,.06,8,20,Math.PI),b);C.position.z=1.3,y.add(C);let A=new J(new _n(.36,20,0,Math.PI),Nt(1780292,.9,0));A.position.set(0,.01,1.305),y.add(A),y.scale.setScalar(.72),y.position.set(s-t.pw*.27,e,d+.12),y.rotation.y=.55,n.add(y)}{let y=Nt(16777215,.9,0);for(let[S,b,v]of[[0,.13,0],[.26,.13,.03],[.13,.13,.22],[.13,.34,.09]])n.add(Go(.14,y,s-.1+S,e+b,d+.55+v))}{let y=new ct,S=Nt(11036730,.7,0);for(let b of[-1,0,1])y.add(Qt(.15,.05,1,S,b*.17,.24,0));for(let b of[-1,1]){y.add(Qt(.04,.04,1.15,Nt(13161184,.3,.8),b*.2,.04,.04));for(let v of[-.32,.32])y.add(Qt(.04,.18,.05,S,b*.2,.13,v))}y.scale.setScalar(1.25),y.position.set(s+t.pw*.3,e,d+.35),y.rotation.y=-.6,n.add(y)}let f=[],p=[15234107,5209087,16777215,16765514,3055784,9068485];{let y=Yi({cols:16,rows:2,dx:.5,rise:0,depth:.7,palette:p,seed:91,scale:1.3});y.group.position.set(s,e,l+2.4),n.add(y.group),f.push(y)}for(let y of[-1,1])for(let[S,b]of[[r+2.6,3],[r-3.8,4]]){let v=Yi({cols:7,rows:2,dx:.36,rise:0,depth:.45,palette:p,seed:b+(y>0?6:0),scale:1.25});v.group.rotation.y=y<0?Math.PI/2:-Math.PI/2,v.group.position.set(s+y*(a-.3),e,S),n.add(v.group),f.push(v)}let _=[Pe({shirt:15231519,hat:"beanie",hatColor:16751164,accessory:"scarf",accColor:16777215,skin:9263670}),Pe({shirt:16049089,skin:12089934,hat:"beanie",hatColor:15234107,accessory:"scarf",accColor:16742943}),Pe({shirt:16757370,hat:"hood",hatColor:8014378,skin:14262899,accessory:"gloves"})],m=[Pe({shirt:2777816,hat:"beanie",hatColor:1924095,skin:14262899,accessory:"scarf",accColor:5209087}),Pe({shirt:10139903,skin:6175266,hat:"band",hatColor:5224703,accessory:"scarf",accColor:5209087}),Pe({shirt:3100592,hat:"beanie",hatColor:16777215,skin:15845792,accessory:"gloves"})];yl(n,t,e,_,m);let g=nT(s,r,e);n.add(g);let x=Ho("noel",_,m),M=x.idle;return x.idle=y=>{M(y),g.userData.update(y)},{group:n,crowds:f,cast:x,figures:[..._,...m],mood:{bg:1516093,fogNear:20,fogFar:54,hemiSky:12571903,hemiGround:4872826,hemiI:1.15,key:16773340,keyI:1.9,env:.6}}}function Go(i,t,e,n,s){let r=new J(new _e(i,16,12),t);return r.position.set(e,n,s),r}function __(i,t,e,n,s,r,o){let a=new J(new wi(i,t,10),e);return a.position.set(n,s,r),a.rotation.x=o,a}function sT(i,t){return Re(128,64,(e,n,s)=>{for(let r=0;r<8;r++)e.fillStyle=r%2?i:t,e.fillRect(r*n/8,0,n/8+1,s)})}function rT(){return Re(256,256,(i,t,e)=>{i.fillStyle="#7d5638",i.fillRect(0,0,t,e);for(let n=0;n<8;n++)for(let s=-1;s<5;s++){let r=118+(s*7+n*13)%5*9;i.fillStyle=`rgb(${r+52},${r+6},${r-34})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}})}function oT(){return Re(1024,256,(i,t,e)=>{i.fillStyle="#7a1f5c",i.beginPath(),i.roundRect(8,8,t-16,e-16,46),i.fill(),i.strokeStyle="#ffcf4a",i.lineWidth=12,i.beginPath(),i.roundRect(22,22,t-44,e-44,36),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff4d8",i.font='800 104px "Arial Black", Impact, sans-serif',i.fillText("LE MARCH\xC9",t/2,e/2-20,t-100),i.fillStyle="#ffcf4a",i.font="700 42px Arial, sans-serif",i.fillText("DAMA STREET",t/2,e/2+66)})}function x_(i,t=1,e=.8,n=.55,s=1,r=.115){let o=new ct,a=Nt(12158286,.85,0),l=22,c=new Ti(new _e(r,12,9),Nt(i,.4,0),l),h=new Se;for(let[u,d,f,p]of[[0,n/2,e,.04],[0,-n/2,e,.04],[e/2,0,.04,n],[-e/2,0,.04,n]])o.add(Qt(f,.26,p,a,u,.15,d));o.add(Qt(e,.03,n,a,0,.03,0));for(let u=0;u<l;u++){let d=u%6,f=u/6|0;h.makeScale(1,s,1).setPosition(-e/2+.13+d*(e-.26)/5+(u*t%3-1)*.012,.25+(f===3?.13:(u*7+t)%4*.012),f===3?0:-n/2+.12+f*(n-.24)/2),c.setMatrixAt(u,h)}return c.castShadow=!0,o.add(c),o}function p_(i,t,e,n){let s=new ct,r=Nt(8016432,.8,0);s.add(Qt(3,.08,1.15,r,0,.82,0),Qt(3,.74,.06,Nt(10119742,.85,0),0,.42,.5));for(let l of[-1,1])s.add(kn(.05,.05,2.3,r,l*1.45,1.15,.55,8),kn(.05,.05,2.75,r,l*1.45,1.38,-.6,8));let o=new J(new Ee(3.4,1.75),Nt(16777215,.8,0,{map:Ys(sT(i,t),1,1),side:Je}));o.rotation.x=-1.25,o.position.set(0,2.5,.1),o.castShadow=!0,s.add(o);let a=new J(new Ee(3.4,.28),o.material);return a.position.set(0,2.1,.93),s.add(a),e.forEach((l,c)=>{let h=x_(l,n+c,.86,.6,l===4857198?1.5:1);h.position.set((c-1)*.96,.86,.12),h.rotation.x=.28,s.add(h)}),s}function aT(i,t,e,n,s=.34){let r=new ct;r.add(kn(.27,.23,.36,Nt(14271386,.95,0),0,.18,0,16),__(.25,s,Nt(i,.95,0),0,.36+s/2,0,0));let o=new J(new Ne(.265,.035,8,20),Nt(13086336,.95,0));return o.rotation.x=Math.PI/2,o.position.y=.37,r.add(o),r.position.set(t,n,e),r}function lT(){let i=new ct,t=Nt(16762414,.45,.1),e=Nt(2062917,.5,.1),n=Nt(1513758,.6,.2),s=Nt(10474726,.15,.3);i.add(Qt(1.15,.62,1.5,e,0,.62,-.1),Qt(.8,.55,.55,e,0,.58,.85),Qt(1.2,.12,2,t,0,1.72,.05),Qt(1.16,.2,.08,t,0,1.58,1),Qt(.86,.5,.04,s,0,1.18,.98));for(let r of[-1,1]){i.add(Qt(.05,.8,.05,n,r*.54,1.3,.9),Qt(.05,.8,.05,n,r*.54,1.3,-.8));let o=kn(.25,.25,.12,n,r*.55,.25,-.5,18);o.rotation.z=Math.PI/2,i.add(o),i.add(Go(.08,Pr(16773824),r*.28,.72,1.13))}{let r=kn(.23,.23,.12,n,0,.23,1,18);r.rotation.z=Math.PI/2,i.add(r)}return i}function ru(i,t,e,n,s,r=!1){let o=new ct,a=r?new _e(.075,8,6):new _n(.16,3,-Math.PI/2);for(let l=0;l<s.length;l++){let c=[];for(let d=l;d<n;d+=s.length)c.push(d);let h=new Ti(a,Nt(s[l],.8,0,{side:Je}),c.length),u=new Se;c.forEach((d,f)=>{let p=(d+.5)/n,_=new U().lerpVectors(i,t,p);_.y-=Math.sin(p*Math.PI)*e+(r?0:.08),h.setMatrixAt(f,u.makeTranslation(_.x,_.y,_.z))}),o.add(h)}return o}function cT(i){let{rect:t,floorY:e}=i,n=new ct,s=t.cx,r=t.cz,o=new J(new Ee(90,90),Nt(16777215,.95,0,{map:Ys(rT(),34,34)}));o.rotation.x=-Math.PI/2,o.position.set(s,e-.004,r),o.receiveShadow=!0,n.add(o);let a=t.pw/2+3,l=r-t.pd/2-3.6,c=[15764061,4171680,16042333,14243966,7311318,15919830],h=(A,P,N,H)=>{let w=new ct,L=Nt(4861738,.9,0),B=Nt(16774108,.8,0),O=Nt([2062962,9059162,3104680][H%3],.8,0);w.add(Qt(A,P,2.4,Nt(N,.9,0),0,P/2,0),Qt(A+.2,.2,2.6,B,0,P,0));let k=Math.max(2,Math.round(A/1.6));for(let I=0;I<k;I++){let V=(I-(k-1)/2)*(A/k);for(let Q=1.9;Q+1<P;Q+=1.6){w.add(Qt(.66,.96,.06,B,V,Q+.5,1.2),Qt(.5,.8,.06,L,V,Q+.5,1.23));for(let gt of[-1,1])w.add(Qt(.2,.86,.05,O,V+gt*.42,Q+.5,1.25))}let W=new J(new _n(.45,16,0,Math.PI),L);W.position.set(V,1,1.215),w.add(W,Qt(.9,1,.03,L,V,.5,1.2))}return w};for(let A=0;A<5;A++){let P=4.4+A*2%3*.9,N=h(4.6,P,c[A%c.length],A);N.position.set(s+(A-2)*4.8,e,l-3.2),n.add(N)}for(let A of[-1,1])for(let P=0;P<3;P++){let N=h(4.2,4+(P+(A>0?1:0))%2*1.2,c[(P*2+(A>0?3:1))%c.length],P+1);N.position.set(s+A*(a+5.2),e,r+3-P*4.4),N.rotation.y=-A*Math.PI/2,n.add(N)}{let A=new J(new Ee(5.6,1.4),new se({map:oT(),toneMapped:!1,transparent:!0}));A.position.set(s,e+4.35,l-1.85),n.add(A)}let u=15018014,d=4857198,f=13146718,p=10106262,_=16044090,m=5216826,g=16747044;[["#e8743b","#fff3dc",[u,m,g]],["#1f8a7a","#fff3dc",[d,_,f]],["#d9587e","#fff3dc",[p,u,m]]].forEach(([A,P,N],H)=>{let w=p_(A,P,N,H+2);w.position.set(s+(H-1)*3.9,e,l-.75-(H===1?.3:0)),w.rotation.y=(1-H)*.12,n.add(w)});for(let A of[-1,1])for(let P=0;P<2;P++){let N=p_(P?"#f4b93a":"#4f7bff","#fff3dc",P?[_,d,u]:[f,g,p],5+P+(A>0?3:0));N.position.set(s+A*(a+1.6),e,r+1.4-P*4.2),N.rotation.y=-A*Math.PI/2,n.add(N)}[15904798,13187614,8034862,14251562].forEach((A,P)=>n.add(aT(A,s+(P<2?-1:1)*(a-.55-P%2*.62),r-t.pd/2-1.1+P%2*.5,e)));{let A=lT();A.position.set(s+a+.2,e,r+4.3),A.rotation.y=-.7,n.add(A)}let M=r+t.pd/2+1.35;[[u,-.36,.22],[d,.04,-.12],[f,.4,.3]].forEach(([A,P,N],H)=>{let w=x_(A,3+H,1.15,.8,A===d?1.5:1,.15);w.position.set(s+P*t.pw,e,M+H%2*.35),w.rotation.y=N,n.add(w)});let y=[15018014,16762414,2067066,14243966,5209087],S=(A,P,N)=>new U(A,e+P,N);n.add(ru(S(s-a-2,4,l+.8),S(s+a+2,4,l+.8),.55,30,y)),n.add(ru(S(s-a-2,3.5,r-1.5),S(s-a+1.4,4.4,l-1.6),.4,14,y)),n.add(ru(S(s+a+2,3.5,r-1.5),S(s+a-1.4,4.4,l-1.6),.4,14,y)),n.add(ru(S(s-5.6,2.32,l+.25),S(s+5.6,2.32,l+.25),.16,66,[16751135,16762414],!0));let b=[],v=[15234107,5209087,16777215,16762414,2067066,14243966];{let A=Yi({cols:15,rows:2,dx:.52,rise:0,depth:.6,palette:v,seed:61,scale:1.3});A.group.position.set(s,e,l+1.7),n.add(A.group),b.push(A)}for(let A of[-1,1]){let P=Yi({cols:8,rows:2,dx:.42,rise:0,depth:.5,palette:v,seed:71+A,scale:1.25});P.group.rotation.y=-A*Math.PI/2,P.group.position.set(s+A*(a-.1),e,r+.4),n.add(P.group),b.push(P)}let E=[Pe({shirt:16742943,hat:"cap",hatColor:16777215,skin:9263670}),Pe({shirt:16762414,skin:12089934,hat:"band",hatColor:15018014,accessory:"scarf",accColor:15018014}),Pe({shirt:16757370,hat:"cap",hatColor:15234107,skin:6175266})],C=[Pe({shirt:1924095,hat:"cap",hatColor:16777215,skin:14262899}),Pe({shirt:9068485,skin:9263670,hat:"band",hatColor:16762414,accessory:"scarf",accColor:5209087}),Pe({shirt:8365311,hat:"cap",hatColor:1924095,skin:15845792})];return yl(n,t,e,E,C),{group:n,crowds:b,cast:Ho("marche",E,C),figures:[...E,...C],mood:{bg:9425134,fogNear:26,fogFar:70,hemiSky:15398655,hemiGround:9071178,hemiI:.62,key:16771524,keyI:1.55,env:.38}}}function hT(i){let{rect:t,floorY:e}=i,n=new ct,s=new J(new Ee(60,60),Nt(790034,1,0));return s.rotation.x=-Math.PI/2,s.position.set(t.cx,e-.02,t.cz),s.receiveShadow=!0,n.add(s),{group:n,crowds:[],cast:{idle(){},capture(){},win(){}},figures:[],mood:{bg:1908775,fogNear:25,fogFar:60,hemiSky:14673653,hemiGround:2106411,hemiI:1.05,key:16777215,keyI:2,env:.7}}}var Jf={stade:Kb,cage:Qb,trottoir:jb,noel:iT,marche:cT,classic:hT};function y_(i){return a_(),(Jf[i.classic?"classic":i.theme]||Jf.trottoir)(i)}var El=.9,ot=(i,t,e,n={})=>new xe({color:i,metalness:t,roughness:e,...n}),Be=i=>new se({color:i,toneMapped:!1});function E_(i){let t=ys[i];return{body:new cs({color:t.hex,metalness:.35,roughness:.36}),chrome:ot(14673646,1,.16),steel:ot(2764600,.85,.38),gold:ot(16764762,.92,.24,{emissive:3810816}),skin:ot(15854044,.15,.4),ring:Be(t.hex),teamGlow:t.glow}}function xn(i,t,e=32){return new J(new cr(i.map(([s,r])=>new dt(s,r)),e),t)}function ne(i,t,e,n=Math.PI/2,s=36){let r=new J(new Ne(i,t,10,s),e);return r.rotation.x=n,r}function ee(i,t,e,n){return i.position.set(t,e,n),i}function mt(i,t,e,n,s,r=1,o=1,a=1){let l=new J(new _e(i,...i<.03?[8,6]:i<.07?[12,9]:i<.15?[18,12]:[26,18]),t);return l.position.set(e,n,s),l.scale.set(r,o,a),l}function he(i,t,e,n,s,r,o){let a=new J(new Ze(i,t,e),n);return a.position.set(s,r,o),a}function Te(i,t,e,n,s,r,o,a=16){let l=new J(new Ae(i,t,e,a),n);return l.position.set(s,r,o),l}function tn(i,t,e,n=12){return new J(new wi(i,t,n),e)}function uT(i,t,e,n,s,r,o,a="z"){let l=new ct;l.position.set(s,r,o),l.rotation[a]=n;let c=tn(i,t,e);return c.position.y=t/2,l.add(c),{pivot:l,tip:new U(0,t,0)}}function lu(i,{x:t=.09,h:e=.3,r:n=.05,y0:s=.15,mat:r,matL:o,shoe:a,shoeLen:l=1.5}){for(let c of[-1,1])i.add(Te(n,n*1.06,e,c<0&&o?o:r,c*t,s+e/2,0,12)),i.add(mt(n*1.7,a,c*t,s-.005,n*.8,1,.62,l))}function Zs(i,t,e,n,s,r){t=new U(...t),e=new U(...e);let o=Te(n,n,t.distanceTo(e),s,0,0,0,8);o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new U(0,1,0),e.clone().sub(t).normalize()),i.add(o),r&&i.add(mt(n*1.5,r,e.x,e.y,e.z))}function dT(i,t="base"){let e=new ct;return e.add(xn([[0,0],[.43,0],[.465,.025],[.465,.085],[.41,.145],[.33,.165],[0,.165]],i.body,40)),e.add(ee(ne(.458,.017,i.chrome),0,.09,0)),e.add(ee(ne(.466,.011,i.ring),0,.048,0)),t==="royal"&&e.add(ee(ne(.462,.02,i.gold),0,.125,0)),t==="grade"&&(e.add(ee(ne(.462,.02,i.gold),0,.125,0)),e.add(ee(ne(.4,.008,Be(16777215)),0,.168,0))),t==="power"&&e.add(ee(ne(.462,.016,i.steel),0,.125,0)),e}var vl={pawn(i,t){let e=new ct,n=new J(new _e(.32,32,16,0,Math.PI*2,0,Math.PI/2),i.body);if(n.scale.y=El,n.position.y=.16,e.add(n),e.add(ee(ne(.31,.014,i.chrome),0,.17,0)),t.chevron){let s=new J(new _n(.2,28).rotateX(-Math.PI/2),new se({map:Yg(t.pid==="player2"),transparent:!0,depthWrite:!1,toneMapped:!1}));s.position.y=.16+.32*El+.004,e.add(s)}return e},footsoldier(i,t){let e=new ct,n=ot(t.pid==="player2"?14705167:1920984,.1,.55),s=ot(2830136,.5,.5),r=ot(8014370,.05,.6),o=ot(15251855,0,.55);for(let c of[-1,1])e.add(ee(Te(.065,.075,.3,s,0,0,0,12),c*.1,.32,0)),e.add(mt(.085,ot(3811866,0,.7),c*.1,.19,.03,1,.6,1.4));e.add(xn([[0,.45],[.2,.45],[.2,.5],[.17,.7],[.14,.88],[0,.88]],n,20)),e.add(ee(ne(.2,.025,ot(3811866,0,.7)),0,.5,0)),e.add(ee(he(.16,.34,.06,ot(13620962,.9,.3),0,0,0),0,.7,.15)),e.add(mt(.135,o,0,1.02,0)),e.add(mt(.15,i.chrome,0,1.05,0,1,.8,1));let a=ee(Te(.2,.2,.025,i.chrome,0,0,0,20),0,1,0);e.add(a),e.add(ee(Te(.012,.012,.2,s,0,0,0,6),0,1.27,0)),e.add(mt(.04,Be(ys[t.pid].hex),0,1.38,0));for(let c of[-1,1])e.add(mt(.02,s,c*.05,1.03,.125));for(let c of[-1,1]){let h=Te(.04,.04,.3,n,c*.22,.7,.1,8);h.rotation.x=.9,h.rotation.z=-c*.2,e.add(h),e.add(mt(.05,o,c*.16,.6,.24))}let l=new ct;return l.position.set(.24,.66,.12),l.rotation.set(-.35,-.75,0),l.name="weapon",l.add(he(.07,.07,.6,r,0,0,.1)),l.add(he(.62,.05,.07,s,0,0,.34)),l.add(ee(Te(.008,.008,.62,i.chrome,0,0,0,4),0,0,.34).rotateZ(Math.PI/2)),l.add(ee(tn(.035,.16,Be(ys[t.pid].hex),8).rotateX(Math.PI/2),0,.05,.5)),e.add(l),e},queen(i,t){let e=new ct,n=t.type==="black_queen",s=n?ot(1316380,.9,.2):ot(16052714,.55,.22),r=n?11561983:16769162;e.add(xn([[0,.15],[.3,.15],[.26,.24],[.17,.45],[.12,.72],[.21,.88],[.15,.94],[.16,1],[0,1]],s)),e.add(ee(ne(.16,.03,i.gold),0,.77,0)),e.add(ee(ne(.27,.012,i.ring),0,.24,0)),e.add(ee(Te(.2,.17,.09,i.gold,0,1.04,0,28),0,1.04,0));for(let o=0;o<7;o++){let a=o/7*Math.PI*2,l=Math.cos(a)*.18,c=Math.sin(a)*.18,h=tn(.04,.17,i.gold,8);h.position.set(l,1.17,c),e.add(h),e.add(mt(.026,Be(r),l,1.27,c))}if(e.add(mt(.075,Be(r),0,1.1,0)),n){for(let o of[-1,1]){let a=he(.5,.025,.26,ot(790034,.9,.3),o*.32,.62,-.1);a.rotation.set(.1,o*-.45,o*.55),e.add(a);let l=he(.5,.012,.02,Be(10116095),o*.32,.62,-.225);l.rotation.copy(a.rotation),e.add(l)}e.add(ee(ne(.2,.012,Be(10116095)),0,.55,0))}else{let o=ne(.3,.014,i.gold,0);o.position.set(0,1,-.14),e.add(o),e.add(ee(ne(.2,.012,Be(16769162)),0,.55,0))}return e},joker(i){let t=new ct,e=ot(3873891,.6,.35);for(let o of[-1,1]){t.add(ee(Te(.05,.055,.34,o<0?i.body:e,0,0,0,12),o*.085,.33,0));let a=tn(.05,.24,i.gold,8);a.position.set(o*.085,.19,.12),a.rotation.x=Math.PI/2-.55,t.add(a),t.add(mt(.03,i.gold,o*.085,.3,.145+.1))}t.add(xn([[0,.48],[.2,.48],[.17,.62],[.13,.8],[.1,.9],[0,.9]],i.body)),t.add(ee(ne(.19,.016,i.gold),0,.5,0)),Zs(t,[.14,.82,0],[.3,.6,.1],.03,e,i.skin),Zs(t,[-.14,.82,0],[-.3,.66,.12],.03,i.body,i.skin);let n=new ct;n.position.y=.32,t.add(n);for(let o=0;o<12;o++){let a=o/12*Math.PI*2;n.add(mt(.045,o%2?i.gold:i.skin,Math.cos(a)*.17,.57,Math.sin(a)*.17))}n.add(mt(.175,i.skin,0,.74,0));for(let o of[-1,1])n.add(mt(.026,Be(9305962),o*.065,.78,.155));let s=new J(new Ne(.09,.012,8,24,Math.PI),Be(16726876));s.rotation.z=Math.PI,s.position.set(0,.72,.16),n.add(s);let r=[i.body,e,i.body];return[[-1.05,0],[1.05,2],[0,1]].forEach(([o,a],l)=>{let c=l===2?.4:.36,h=uT(.085,c,r[a],o,0,.87,0);n.add(h.pivot);let u=mt(.04,i.gold,0,c,0);h.pivot.add(u)}),n.add(ee(ne(.165,.025,i.gold),0,.88,0)),t},lasso(i){let t=new ct,e=ot(7029795,.25,.6),n=ot(3494010,.1,.7),s=ot(4861719,.15,.65);lu(t,{x:.11,h:.24,r:.065,y0:.2,mat:n,shoe:s});for(let o of[-1,1])t.add(ee(Te(.085,.07,.2,s,0,0,0,12),o*.11,.28,0)),t.add(mt(.022,i.gold,o*.11,.17,-.1));t.add(xn([[0,.42],[.4,.42],[.37,.5],[.26,.72],[.15,.86],[0,.86]],i.body)),t.add(ee(ne(.37,.018,ot(15852482,.1,.7)),0,.5,0)),t.add(ee(ne(.3,.014,ot(15852482,.1,.7)),0,.62,0)),t.add(ee(ne(.22,.016,ot(13212251,.2,.7),Math.PI/2+.25),0,.5,0));let r=new ct;r.position.y=.26,t.add(r),r.add(mt(.145,ot(14068093,.1,.55),0,.72,0)),r.add(ee(ne(.12,.035,ot(11680314,.1,.7)),0,.62,0)),r.add(Te(.34,.34,.026,e,0,.82,0,28)),r.add(Te(.11,.14,.15,e,0,.9,0,20)),r.add(ee(ne(.128,.016,i.ring),0,.86,0));for(let o of[-1,1]){let a=new ct;a.add(he(.05,.13,.06,ot(3811868,.2,.6),0,-.07,-.03)),a.add(he(.06,.07,.2,i.chrome,0,0,.06));let l=Te(.02,.02,.28,i.chrome,0,0,.24,10);l.rotation.x=Math.PI/2,a.add(l),a.add(mt(.02,Be(16765514),0,.045,.37)),a.position.set(o*.36,.55,.14),a.rotation.y=o*-.18,t.add(a)}return t},sniper(i){let t=new ct,e=ot(3752495,.1,.7),n=ot(1842980,.4,.5);lu(t,{x:.085,h:.38,r:.048,y0:.15,mat:e,shoe:n}),t.add(xn([[0,.5],[.17,.5],[.16,.68],[.13,.84],[.1,.9],[0,.9]],i.body)),t.add(ee(ne(.165,.016,i.steel),0,.52,0));for(let c of[-1,1])t.add(he(.07,.08,.04,i.steel,c*.09,.62,.16));let s=new ct;s.position.y=.38,t.add(s),s.add(mt(.13,i.skin,0,.6,0));let r=new J(new _e(.16,24,12,0,Math.PI*2,0,Math.PI*.62),i.steel);r.position.y=.6,s.add(r),s.add(he(.22,.045,.05,Be(5239039),0,.615,.14));let o=new ct,a=Te(.024,.024,1.05,i.chrome,0,0,.1,10);a.rotation.x=Math.PI/2,o.add(a),o.add(he(.07,.1,.34,i.steel,0,-.01,-.22));let l=Te(.04,.04,.22,i.steel,0,.075,0,12);return l.rotation.x=Math.PI/2,o.add(l),o.add(ee(ne(.04,.008,Be(16730698),0),0,.075,.115)),o.position.set(.2,.78,.18),o.rotation.y=-.1,t.add(o),t},phantom_assassin(i){let t=new ct,e=ot(1708837,.55,.4);t.add(xn([[0,.15],[.34,.15],[.26,.22],[.15,.55],[.1,.78],[0,.78]],e)),t.add(ee(ne(.33,.012,i.ring),0,.25,0));let n=tn(.19,.36,e,20);n.position.set(0,.96,-.01),n.rotation.x=.12,t.add(n),t.add(mt(.105,ot(328712,.1,.9),0,.82,.07));for(let s of[-1,1])t.add(mt(.022,Be(11560703),s*.05,.84,.16));for(let s of[-1,1]){let r=he(.035,.62,.01,i.chrome,0,.62,-.2);r.rotation.z=s*.62,t.add(r);let o=he(.012,.6,.012,Be(11560703),s*.02,.62,-.206);o.rotation.z=s*.62,t.add(o)}return t},grand_maitre(i,t={}){let e=new ct,n=ot(1381660,.55,.4),s=ot(1908007,.4,.5),r=ot(16051414,.1,.5),o=ot(3811858,.3,.6);e.add(xn([[0,.15],[.34,.15],[.32,.3],[.27,.6],[.22,.85],[.14,.98],[0,.98]],n)),e.add(ee(ne(.33,.015,i.gold),0,.2,0));let a=new ct;a.position.y=.2,e.add(a),a.add(ee(ne(.2,.014,i.gold),0,.73,0)),a.add(he(.035,.62,.012,i.gold,0,.58,.27));for(let u of[-1,1])a.add(mt(.065,i.gold,u*.2,.68,.02,1.1,.55,1.1));a.add(mt(.135,i.skin,0,.9,0));for(let u of[-1,1])a.add(mt(.02,ot(1315866,.1,.8),u*.05,.91,.12));a.add(mt(.03,ot(14723216,0,.5),0,.885,.13)),a.add(Te(.16,.175,.1,s,0,1.02,0,28)),a.add(Te(.172,.172,.028,i.gold,0,.975,0,28)),a.add(he(.22,.026,.14,s,0,.97,.17)),a.add(mt(.03,Be(ys[t.pid||"player2"].hex),0,1.03,.17));let l=new J(new Ae(.065,.065,.018,24),i.gold);l.rotation.x=Math.PI/2,l.position.set(.1,.72,.232),e.add(l),e.add(ee(ne(.045,.008,i.chrome,0),.1,.72,.244)),e.add(he(.045,.16,.012,i.body,.1,.83,.222));let c=new ct;c.position.set(0,.86,-.2),a.add(c),c.add(ne(.3,.028,i.gold,0,48));let h=u=>{let d=new ct;d.scale.x=u,u<0&&(d.rotation.y=Math.PI);let f=new J(new _n(.29,40),r);f.position.z=.002,d.add(f);for(let m=0;m<12;m++){let g=m/12*Math.PI*2,x=he(.014,m%3?.035:.06,.008,o,Math.sin(g)*.24,Math.cos(g)*.24,.008);x.rotation.z=-g,d.add(x)}let p=he(.02,.14,.008,Be(16751150),0,.07,.012),_=he(.015,.21,.008,Be(16765514),0,.105,.016);return _.rotation.z=-.9,d.add(p,_),d.add(mt(.026,i.gold,0,0,.02)),d};return c.add(h(1)),c.add(h(-1)),e},basketteur(i,t={}){let e=new ct,n=ot(1381660,.4,.55),s=ot(10841932,.1,.5),r=Re(128,128,(p,_,m)=>{p.clearRect(0,0,_,m),p.font="900 108px Nunito, Arial Black, sans-serif",p.textAlign="center",p.textBaseline="middle",p.lineWidth=12,p.strokeStyle="#3a2a00",p.strokeText("1",_/2,m/2+6),p.fillStyle="#ffd24a",p.fillText("1",_/2,m/2+6)}),o=new se({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}),a=ot(16053492,.1,.5);lu(e,{x:.085,h:.3,r:.05,y0:.15,mat:s,shoe:a,shoeLen:1.7});for(let p of[-1,1])e.add(ee(Te(.056,.056,.05,i.gold,0,0,0,12),p*.085,.3,0));e.add(xn([[0,.4],[.2,.4],[.21,.58],[0,.58]],n)),e.add(ee(ne(.205,.014,i.gold),0,.42,0));let l=new ct;l.position.y=.28,e.add(l),l.add(xn([[0,.3],[.22,.3],[.2,.55],[.17,.78],[.1,.84],[0,.84]],i.body));let c=new J(new Ee(.24,.24),o);c.position.set(0,.57,.205),c.rotation.x=-.12,l.add(c);let h=new J(new Ee(.24,.24),o);h.position.set(0,.57,-.205),h.rotation.set(.12,Math.PI,0),l.add(h),l.add(mt(.125,s,0,.95,0));for(let p of[-1,1])l.add(mt(.018,ot(1315866,.1,.8),p*.048,.96,.11));l.add(ee(ne(.128,.02,i.gold),0,1,0)),l.add(ee(ne(.17,.012,i.chrome),0,.8,0));let u=(p,_,m,g)=>{p=new U(...p),_=new U(..._);let x=Te(m,m,p.distanceTo(_),g,0,0,0,10);return x.position.copy(p).add(_).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new U(0,1,0),_.clone().sub(p).normalize()),x};l.add(u([.17,.74,.02],[.2,1,.12],.035,s)),l.add(u([-.17,.74,.02],[-.26,.55,.14],.035,s));let d=Re(128,64,(p,_,m)=>{p.fillStyle="#e8741c",p.fillRect(0,0,_,m),p.strokeStyle="#2a1204",p.lineWidth=3,p.beginPath(),p.moveTo(0,m/2),p.lineTo(_,m/2),p.moveTo(_/4,0),p.lineTo(_/4,m),p.moveTo(_*3/4,0),p.lineTo(_*3/4,m),p.stroke()}),f=new J(new _e(.105,24,16),new xe({map:d,roughness:.6,metalness:.05}));return f.name="weapon",f.position.set(.2,1.08,.14),l.add(f),l.add(mt(.03,Be(16765514),0,1.1,-.1)),e},skater(i,t={}){let e=new ct,n=ot(6262635,.1,.7),s=ot(15249482,.1,.7),r=ot(15781800,.1,.5),o=ot(2898514,.1,.7);e.add(xn([[0,.15],[.33,.15],[.31,.3],[0,.3]],o)),e.add(xn([[0,.3],[.36,.3],[.33,.5],[.24,.72],[.12,.8],[0,.8]],n)),e.add(ee(ne(.345,.02,ot(4747091,.1,.8)),0,.31,0)),e.add(mt(.17,n,0,.84,-.1,1.15,.85,.8)),e.add(he(.14,.1,.02,ot(4747091,.1,.8),0,.46,.34)),e.add(mt(.13,r,0,.93,.01));for(let h of[-1,1])e.add(mt(.018,ot(1315866,.1,.8),h*.05,.94,.12));e.add(mt(.03,ot(14723216,0,.5),0,.915,.13));let a=new J(new _e(.145,24,12,0,Math.PI*2,0,Math.PI*.55),s);a.position.set(0,.97,0),e.add(a),e.add(ee(ne(.14,.03,ot(12947244,.1,.7)),0,.985,0)),e.add(mt(.045,ot(16773320,.1,.8),0,1.13,0));let l=new ct;l.position.set(.02,.62,-.3),l.rotation.set(.1,0,-.5),e.add(l);let c=he(.17,.62,.035,i.body,0,0,0);l.add(c),l.add(he(.15,.6,.006,ot(1710626,.2,.9),0,0,.02));for(let h of[-.22,.22])for(let u of[-.07,.07]){let d=Te(.04,.04,.03,ot(16765514,.4,.4),u,h,-.035,14);d.rotation.z=Math.PI/2,l.add(d)}for(let h of[-1,1])e.add(mt(.05,r,h*.3,.5,.12));return e},generic(i){let t=new ct;return t.add(xn([[0,.15],[.28,.15],[.2,.3],[.11,.5],[.17,.56],[.1,.6],[0,.6]],i.body)),t.add(mt(.14,i.body,0,.7,0)),t.add(ee(ne(.13,.02,i.chrome),0,.57,0)),t}},$f=16186111,fT=10477823,v_=()=>new cs({color:fT,metalness:.1,roughness:.12,emissive:1929116,emissiveIntensity:.55});function Kf(i,t,e,n,s=.01,r=.042,o=.2,a=.08){i.add(ee(ne(e,r,t.body),0,n,s));let l=he(.07,o,.028,t.body,a,n-o/2-.01,s+e+.03);l.rotation.x=-.12,l.rotation.z=.1,i.add(l);for(let c of[-1,1])i.add(he(.014,.05,.02,ot(16777215,0,.8),a+c*.02+.01,n-o-.03,s+e+.045))}var Qf={sniper(i){let t=new ct,e=ot(15660543,0,.95),n=ot(6269152,0,.6),s=ot(15984324,.1,.45),r=ot(1712688,.4,.4);for(let u of[-1,1]){t.add(mt(.105,e,u*.13,.2,.03,1,.75,1.35));for(let d of[-1,0,1])t.add(mt(.026,n,u*.13+d*.05,.185,.165,1,.9,1.1))}t.add(mt(.285,e,0,.43,0,1.02,1,.9)),t.add(mt(.235,e,0,.7,.005,1.06,.95,.92));for(let u=0;u<14;u++){let d=u/14*6.283,f=tn(.05,.13,e,6);f.position.set(Math.sin(d)*.255,.3,Math.cos(d)*.225),f.rotation.set(Math.cos(d)*2.5,0,-Math.sin(d)*2.5),t.add(f)}for(let u=0;u<5;u++){let d=tn(.045,.14,e,6);d.position.set((u-2)*.062,.93-Math.abs(u-2)*.022,0),d.rotation.z=-(u-2)*.32,t.add(d)}t.add(mt(.165,n,0,.695,.115,1.05,.88,.72));for(let u of[-1,1]){let d=tn(.045,.17,s,10);d.position.set(u*.2,.9,0),d.rotation.z=-u*.75,t.add(d)}{let u=mt(.178,r,0,.77,.12,1,.44,.84);t.add(u)}let o=mt(.168,new cs({color:16752686,metalness:.55,roughness:.12,emissive:11028992,emissiveIntensity:.55}),0,.77,.145,.92,.34,.82);t.add(o);{let u=ne(.232,.018,i.body);u.position.set(0,.765,-.005),u.scale.set(1.02,.9,1.6),t.add(u)}let a=new J(new Ne(.065,.013,6,16,Math.PI),ot(1454670,0,.6));a.rotation.z=Math.PI,a.position.set(0,.665,.228),t.add(a);for(let u of[-1,1]){let d=tn(.015,.045,ot(16777215,0,.4),6);d.position.set(u*.036,.645,.236),t.add(d)}Kf(t,i,.205,.555,.02,.046,.2,-.09),Zs(t,[-.25,.56,.02],[-.33,.34,.12],.07,e,n),Zs(t,[.25,.56,.02],[.27,.44,.24],.07,e,n);let l=new ct,c=ot(2969468,.6,.3),h=Te(.05,.058,.6,c,0,0,.12,16);h.rotation.x=Math.PI/2,l.add(h);for(let u of[-.05,.15,.4]){let d=ne(.06,.013,u>.3?i.gold:i.chrome,0);d.position.z=u,l.add(d)}return l.add(he(.1,.13,.24,r,0,-.03,-.2)),l.add(mt(.095,ot($f,0,.6),0,.12,-.12)),l.add(mt(.078,ot(16777215,0,.35),0,0,.45)),l.position.set(.25,.49,.2),l.rotation.y=-.08,t.add(l),t},lasso(i){let t=new ct,e=ot(1779520,.15,.5),n=ot(16448767,0,.7),s=ot(16751150,.05,.5),r=ot(5978654,.1,.65);for(let l of[-1,1])t.add(mt(.095,s,l*.11,.17,.09,1,.42,1.5));t.add(mt(.265,e,0,.42,0,1,1.12,.92)),t.add(mt(.225,n,0,.4,.07,.94,1.08,.87)),t.add(mt(.19,e,0,.74,0));for(let l of[-1,1])t.add(mt(.098,n,l*.062,.735,.105,1,1.12,.92));for(let l of[-1,1])t.add(mt(.03,ot(1053466,.2,.2),l*.068,.765,.185)),t.add(mt(.01,Be(16777215),l*.068+.01,.778,.211));{let l=tn(.052,.15,s,12);l.position.set(0,.715,.245),l.rotation.x=Math.PI/2,l.scale.set(1.25,1,.75),t.add(l)}t.add(ee(ne(.262,.028,r),0,.33,0)),t.add(he(.1,.075,.03,i.gold,0,.33,.275)),Kf(t,i,.165,.585,.02,.042,.16,.09);let o=new ct;o.position.set(0,.88,-.01),o.rotation.x=-.12,t.add(o);let a=Te(.27,.27,.025,i.body,0,0,0,28);a.scale.z=.82,o.add(a);{let l=ne(.268,.02,i.body);l.scale.y=.82,o.add(l)}o.add(Te(.12,.155,.16,i.body,0,.09,0,20)),o.add(ee(ne(.155,.016,ot(1381658,.4,.5)),0,.035,0)),o.add(mt(.115,ot($f,0,.9),0,.17,0,1.05,.42,1.05));{let l=new J(new Ae(.035,.035,.014,5),i.gold);l.rotation.x=Math.PI/2,l.position.set(0,.09,.145),o.add(l)}for(let l of[-1,1]){let c=mt(.075,e,l*.275,.47,.06,.55,2.1,1.05);c.rotation.z=l*.55,c.rotation.x=-.35,t.add(c);let h=new ct,u=v_();h.add(he(.05,.13,.06,r,0,-.065,-.03));let d=Te(.03,.034,.3,u,0,.005,.12,6);d.rotation.x=Math.PI/2,h.add(d),h.add(he(.06,.075,.12,u,0,0,0));{let f=tn(.03,.09,Be(14219007),6);f.rotation.x=Math.PI/2,f.position.set(0,.005,.31),h.add(f)}h.position.set(l*.33,.37,.17),h.rotation.y=l*-.16,t.add(h)}return t},phantom_assassin(i){let t=new ct,e=ot(1846085,.25,.55),n=ot(2900326,.25,.55),s=ot(16317439,0,.9),r=ot(1185311,.2,.4);lu(t,{x:.095,h:.2,r:.058,y0:.17,mat:e,shoe:s,shoeLen:1.6}),t.add(xn([[0,.32],[.2,.32],[.215,.4],[.165,.52],[.185,.66],[.13,.76],[0,.76]],e,24));for(let o of[-1,1]){let a=he(.05,.44,.02,n,o*0,.56,.178);a.rotation.z=o*.5,t.add(a)}t.add(ee(ne(.18,.036,i.body),0,.47,0));{let o=he(.07,.2,.03,i.body,-.11,.37,.17);o.rotation.z=-.2,t.add(o)}t.add(ee(ne(.13,.05,s),0,.76,.01)),t.add(mt(.165,s,0,.9,0,1.08,.95,.98));for(let o of[-1,1]){let a=tn(.07,.15,s,8);a.position.set(o*.175,.855,.02),a.rotation.z=-o*1.95,t.add(a)}{let o=tn(.095,.21,s,14);o.position.set(0,.855,.2),o.rotation.x=Math.PI/2,o.scale.set(1,1,.8),t.add(o),t.add(mt(.029,r,0,.862,.303))}for(let o of[-1,1]){let a=tn(.078,.23,s,10);a.position.set(o*.105,1.09,-.01),a.rotation.z=-o*.24,a.scale.z=.6,t.add(a);let l=tn(.045,.15,ot(3885670,0,.8),8);l.position.set(o*.103,1.075,.026),l.rotation.z=-o*.24,l.scale.z=.5,t.add(l)}{let o=ne(.166,.032,i.body);o.position.set(0,.93,.004),o.scale.set(1.06,1,1.35),t.add(o)}for(let o of[-1,1]){let a=mt(.026,Be(15268863),o*.066,.932,.18,1.6,.8,.6);a.rotation.z=o*.3,t.add(a);let l=he(.03,.2,.014,i.body,o*.04+.1,.85,-.2);l.rotation.z=.35+o*.18,t.add(l)}{let o=[[.02,.3,-.18,.055],[.1,.27,-.27,.08],[.2,.32,-.33,.1],[.28,.43,-.34,.112],[.32,.56,-.32,.108],[.33,.69,-.29,.085]];for(let[l,c,h,u]of o)t.add(mt(u,s,l,c,h));let a=tn(.07,.17,i.body,10);a.position.set(.325,.81,-.27),a.rotation.z=.12,t.add(a)}for(let o of[-1,1])Zs(t,[o*.17,.68,.02],[o*.23,.46,.15],.05,e,s);for(let o of[-1,1]){let a=new ct;a.position.set(0,.68,-.19),a.rotation.z=o*.68,a.add(he(.045,.62,.016,v_(),0,.12,0)),a.add(he(.12,.028,.045,i.gold,0,-.2,0)),a.add(Te(.021,.021,.16,r,0,-.29,0,8));let l=he(.012,.6,.02,Be(14219007),.022,.12,0);a.add(l),t.add(a)}return t},snowman(i,t){let e=new ct,n=(t.variant||0)%3,s=ot($f,0,.92),r=ot(1777447,.2,.6),o=ot(16747044,0,.6),a=ot(7030054,0,.85);e.add(mt(.265,s,0,.35,0,1,.9,1)),e.add(mt(.2,s,0,.625,0,1,.92,1)),e.add(mt(.165,s,0,.87,0));for(let h=0;h<3;h++)e.add(mt(.026,r,0,.37+h*.13,[.262,.243,.196][h],1,1,.6));{let h=tn(.034,.19,o,10);h.position.set(0,.865,.235),h.rotation.x=Math.PI/2,e.add(h)}for(let h=0;h<5;h++){let u=(h-2)*.36;e.add(mt(.014,r,Math.sin(u)*.085,.815-Math.cos(u)*.022+.006,.146-Math.abs(h-2)*.006))}if(n===1){for(let h of[-1,1])e.add(he(.105,.058,.03,ot(855312,.3,.2),h*.063,.915,.145));e.add(he(.03,.014,.03,ot(855312,.3,.2),0,.925,.155)),e.add(he(.32,.013,.012,ot(855312,.3,.2),0,.925,.075))}else for(let h of[-1,1])e.add(mt(.025,r,h*.06,.915,.143));Kf(e,i,.15,.752,.01,.045,.19,.08);let l=(h,u,d)=>{let f=new J(new _e(h,22,12,0,Math.PI*2,0,d),i.body);return f.position.y=u,f};if(n===0){let h=new ct;h.position.set(0,.9,0),h.rotation.x=-.2;let u=l(.172,0,Math.PI*.5);u.scale.y=1.25,h.add(u,ee(ne(.166,.034,ot(16777215,0,.9)),0,.04,0),mt(.06,ot(16777215,0,.9),0,.255,0)),e.add(h)}if(n===1){let h=new ct;h.position.set(0,.905,0),h.rotation.x=-.18,h.add(l(.174,.02,Math.PI*.5));let u=Te(.115,.115,.018,i.body,0,.035,-.19,20);u.scale.z=1.05,h.add(u,mt(.02,i.chrome,0,.195,0)),e.add(h)}if(n===2){let h=new J(new Ne(.182,.02,8,24,Math.PI),ot(2106671,.5,.35));h.position.set(0,.89,0),e.add(h);for(let u of[-1,1]){let d=Te(.07,.07,.05,i.body,u*.178,.885,0,18);d.rotation.z=Math.PI/2,e.add(d);let f=ne(.05,.01,i.chrome,0);f.rotation.y=Math.PI/2,f.position.set(u*.205,.885,0),e.add(f)}e.add(mt(.05,s,0,1.025,0,1.3,.6,1.3))}Zs(e,[-.17,.66,.02],[-.34,.56,.12],.018,a),e.add(mt(.05,i.body,-.355,.55,.13)),e.add(mt(.022,i.body,-.325,.585,.16)),Zs(e,[.17,.66,.02],[.33,.6,.17],.018,a),e.add(mt(.05,i.body,.34,.6,.18));let c=new ct;return c.name="weapon",c.position.set(.345,.69,.2),c.add(mt(.078,ot(16777215,0,.6),0,0,0)),e.add(c),e}},ou=(i,t=.25,e={})=>new cs({color:i,metalness:0,roughness:t,clearcoat:.7,clearcoatRoughness:.2,...e}),jf=5221946,M_=2913329,Sl=1316380,S_,pT=()=>S_||(S_=Re(128,128,(i,t,e)=>{i.fillStyle="#8a5f34",i.fillRect(0,0,t,e);for(let n=0;n<4;n++)i.fillStyle="rgba(60,34,14,.42)",i.fillRect(n*32,0,13,e),i.fillRect(0,n*32,t,13),i.fillStyle="rgba(255,226,170,.5)",i.fillRect(n*32+21,0,3,e),i.fillRect(0,n*32+21,t,3)}));function Ml(i,t,e,{sp:n=.085,sc:s=1.2,lid:r=0,brow:o=0,body:a=null,iris:l=3810322,look:c=.004}={}){let h=ot(16777215,0,.3),u=ot(Sl,.1,.2),d=ot(l,0,.3);for(let f of[-1,1]){if(i.add(mt(.058*s,h,f*n,t,e,1,1.15,.62)),i.add(mt(.034*s,d,f*n+c,t-.006,e+.022*s,1,1.1,.6)),i.add(mt(.022*s,u,f*n+c,t-.006,e+.034*s,1,1.1,.6)),i.add(mt(.01*s,Be(16777215),f*n+c+.012,t+.014,e+.047*s)),r&&a){let p=new J(new _e(.064*s,18,10,0,Math.PI*2,0,Math.PI*r),a);p.scale.set(1,1.15,.74),p.position.set(f*n,t,e),p.rotation.z=f*.22,i.add(p)}if(o){let p=he(.105*s,.024*s,.03,u,f*n,t+.078*s,e+.03);p.rotation.z=f*o,i.add(p)}}}function au(i,t,e,n=.06,s=0){let r=new J(new Ne(n,.0135,6,18,Math.PI*(s?.7:1)),ot(Sl,.1,.3));r.rotation.z=Math.PI+(s?.55:0),r.position.set(0,t,e),i.add(r)}function Ii(i,t,e,n=.034){for(let s=0;s+1<t.length;s++)Zs(i,t[s],t[s+1],n,e);for(let s of t.slice(1))i.add(mt(n*1.04,e,...s));i.add(mt(n*1.75,e,...t[t.length-1]))}var mT={tomate(i,t){let e=new ct,n=ou(15216671,.2),s=ot(jf,0,.6);if(e.add(mt(.255,n,0,.34,0,1,.8,.95)),e.add(mt(.315,n,0,.55,0,1.02,.86,.96)),Ml(e,.565,.262,{lid:.42,brow:.42,body:n,iris:3107636}),au(e,.455,.29,.06,1),Ii(e,[[-.27,.42,.06],[-.26,.3,.2],[.1,.335,.285]],n,.042),Ii(e,[[.27,.42,.06],[.26,.31,.2],[-.1,.29,.3]],n,.042),!t){let r=new ct,o=ot(3817808,0,.75),a=ot(11452374,0,.7);r.position.set(0,.715,-.055),r.rotation.x=-.3,e.add(r);let l=new J(new _e(.272,24,12,0,Math.PI*2,0,Math.PI/2),o);l.scale.y=.82,r.add(l);for(let h of[-1,1]){let u=new J(new _e(.276,14,10,h>0?-.35:Math.PI-.55,.9,.2,Math.PI/2-.25),a);u.scale.y=.82,r.add(u)}let c=Te(.19,.19,.026,o,0,0,-.25,22);c.scale.z=.95,r.add(c),r.add(mt(.03,o,0,.225,0));for(let h=0;h<5;h++){let u=tn(.042,.2,s,6);u.scale.z=.55,u.position.set((h-2)*.06,.79+h%2*.03,.225-Math.abs(h-2)*.02),u.rotation.set(.5,0,-(h-2)*.42),e.add(u)}}return e},patate(i,t){let e=new ct,n=ot(14725198,0,.6),s=ot(10120236,0,.9);e.add(mt(.29,n,0,.42,0,.98,.95,.9)),e.add(mt(.262,n,0,.62,0,1,1,.9));for(let[r,o,a]of[[.22,.4,.13],[-.19,.33,.18],[-.24,.55,.08],[.12,.3,.22],[.235,.6,.07]])e.add(mt(.02,s,r,o,a,1.4,.9,.7));Ml(e,.6,.225,{brow:.42,sc:1.2,look:.012}),au(e,.485,.252,.058,1),Ii(e,[[-.26,.44,.02],[-.37,.35,.06],[-.27,.27,.13]],n),Ii(e,[[.26,.44,.03],[.35,.35,.14],[.36,.4,.25]],n);{let r=new ct;r.position.set(.37,.52,.28),r.rotation.set(-.45,-.15,-.12);let o=ne(.105,.022,ot(13620962,.8,.25),0);r.add(o);let a=new J(new _n(.1,24),new xe({color:12576501,roughness:.1,metalness:.1,side:Je}));r.add(a),r.add(Te(.022,.026,.15,ot(3811872,.1,.6),0,-.18,0,10)),e.add(r)}if(!t){let r=new ct,o=new xe({map:pT(),roughness:.85}),a=ot(6110236,0,.85);r.position.set(0,.78,-.03),r.rotation.x=-.12,e.add(r);let l=mt(.31,o,0,.055,-.015,1.02,.46,.98);r.add(l),r.add(ee(ne(.235,.034,a),0,-.02,0)),r.add(mt(.034,a,0,.2,-.015,1,.6,1));let c=Te(.17,.18,.028,o,0,-.022,.2,22);c.scale.z=.62,c.rotation.x=.12,r.add(c)}return e},carotte(i,t){let e=new ct,n=ou(16744220,.35),s=ot(14245644,0,.7),r=ot(jf,0,.55),o=ot(1843241,.3,.35),a=ot(3526888,.1,.3);e.add(xn([[0,.15],[.07,.16],[.125,.28],[.18,.44],[.222,.62],[.228,.74],[.18,.83],[.08,.87],[0,.87]],n,26));for(let[l,c,h]of[[.3,.5,.7],[.36,3.6,.8],[.42,1.9,.6],[.48,4.7,.8],[.78,.4,.6],[.35,5.6,.6]]){let u=l<.45?.125+(l-.28)*.34:l<.65?.19:.215,d=new J(new Ne(u+.004,.0075,5,12,h),s);d.rotation.set(Math.PI/2,0,c),d.position.y=l,e.add(d)}Ml(e,.66,.188,{sp:.078,sc:1.12,brow:.5,lid:.3,body:n}),au(e,.555,.192,.05,1),Ii(e,[[-.19,.52,.04],[-.31,.43,.1],[-.33,.58,.18]],n,.03),Ii(e,[[.19,.52,.04],[.31,.42,.08],[.21,.36,.15]],n,.03);for(let l=0;l<9;l++){let c=(l%5-2)/2,h=l>4?1:0,u=h?(l-6.5)/1.5:c,d=tn(.05,.36-Math.abs(u)*.09,h?ot(M_,0,.6):r,6);d.scale.z=.6,d.position.set(u*.085,.99-Math.abs(u)*.035,h?-.09:.03),d.rotation.set(h?-.35:.05,0,-u*.62),e.add(d)}if(!t){let l=new J(new Ne(.232,.026,8,24,Math.PI),o);l.position.set(0,.69,-.02),e.add(l)}for(let l of[-1,1]){let c=Te(.088,.088,.07,o,l*.235,.67,-.01,18);c.rotation.z=Math.PI/2,e.add(c);let h=Te(.06,.06,.03,a,l*.278,.67,-.01,18);h.rotation.z=Math.PI/2,e.add(h)}return e},aubergine(i,t){let e=new ct,n=ou(8008884,.16,{emissive:1837104,emissiveIntensity:.5}),s=ot(jf,0,.55),r=ot(789778,0,.42),o=ot(14268661,0,.55);e.add(xn([[0,.15],[.14,.16],[.245,.24],[.28,.36],[.268,.5],[.228,.66],[.2,.8],[.155,.92],[0,.97]],n,28));for(let a of[-1,1]){let l=he(.158,.098,.036,r,a*.092,.715,.215);l.rotation.z=-a*.07,l.rotation.y=a*.16,e.add(l),e.add(he(.03,.026,.2,r,a*.188,.735,.11));let c=he(.05,.012,.01,Be(12571903),a*.092-.03,.742,.237);c.rotation.z=.5,e.add(c);let h=he(.12,.02,.03,ot(Sl,0,.4),a*.09,.8,.196);h.rotation.z=a*.28,e.add(h)}e.add(he(.06,.022,.03,r,0,.735,.224));{let a=new J(new _n(.07,20,Math.PI,Math.PI),ot(16777215,0,.35));a.position.set(.012,.618,.256),a.rotation.set(-.12,0,.14),a.scale.y=.82,e.add(a);let l=new J(new Ne(.071,.0105,6,20,Math.PI),ot(Sl,0,.4));l.rotation.set(-.12,0,Math.PI+.14),l.position.set(.012,.618,.258),l.scale.y=.82,e.add(l);let c=he(.15,.013,.014,ot(Sl,0,.4),.012,.618,.258);c.rotation.z=.14,e.add(c)}for(let a of[-1,1]){let l=tn(.062,.12,o,12);l.position.set(a*.066,.485,.282),l.rotation.z=a*Math.PI/2,l.scale.z=.55,e.add(l)}e.add(mt(.03,ot(11963104,0,.5),0,.485,.295)),Ii(e,[[-.25,.52,.02],[-.385,.41,.03],[-.285,.3,.12]],n),Ii(e,[[.25,.52,.02],[.37,.43,.1],[.37,.57,.2]],n);for(let a=0;a<6;a++){let l=a/6*6.283+.3,c=new ct;c.position.set(0,.95,0),c.rotation.y=l;let h=tn(.075,.23,s,6);h.scale.z=.4,h.rotation.x=2.45,h.position.set(0,-.055,.135),c.add(h),e.add(c)}if(e.add(mt(.13,s,0,.945,0,1,.5,1)),!t){let a=Te(.03,.045,.18,ot(M_,0,.7),-.02,1.04,0,8);a.rotation.z=.3,e.add(a)}return e},oignon(i,t){let e=new ct,n=ou(14129888,.3),s=ot(10112944,0,.6),r=ot(6275140,0,.5),o=new cs({color:7327999,roughness:.05,clearcoat:1,emissive:1802176,emissiveIntensity:.55});e.add(xn([[0,.16],[.14,.18],[.27,.29],[.315,.43],[.285,.57],[.185,.69],[.095,.79],[.07,.88],[0,.89]],n,30));for(let a=0;a<9;a++){let l=a/9*6.283+.35,c=new ct;c.rotation.y=l;let h=new J(new Ne(.285,.0065,5,20,Math.PI*.8),s);h.position.y=.43,h.rotation.z=-Math.PI*.4,h.scale.x=1.112,c.add(h),e.add(c)}Ml(e,.545,.262,{sp:.098,sc:1.4,brow:-.42,look:0}),e.add(mt(.078,ot(5903392,0,.6),0,.392,.285,1.12,.92,.42)),e.add(mt(.042,ot(15229034,0,.5),0,.362,.308,1.15,.6,.4));for(let a of[-1,1]){e.add(mt(.036,o,a*.142,.462,.27,.9,1.35,.8));let l=mt(.027,o,a*.17,.37,.272,.9,1.35,.8);e.add(l),Ii(e,[[a*.29,.36,.05],[a*.4,.33,.14],[a*.27,.42,.245]],n,.032)}for(let a=0;a<5;a++){let l=tn(.036,.34+a%2*.09,r,7);l.scale.z=.55,l.position.set((a-2)*.05,1-Math.abs(a-2)*.025,a%2*.03-.01),l.rotation.z=-(a-2)*.3,(!t||Math.abs(a-2)<1)&&e.add(l)}return e},brocoli(i,t){let e=new ct,n=ot(11129962,0,.55),s=ot(3116858,0,.85),r=ot(4171845,0,.85);e.add(xn([[0,.15],[.15,.155],[.175,.22],[.165,.36],[.19,.52],[.22,.64],[0,.66]],n,24)),e.add(mt(.29,s,0,.83,-.05,1.05,.86,1));for(let o=0;o<34;o++){let a=1-(o+.5)/34*1.35,l=Math.sqrt(Math.max(0,1-a*a)),c=o*2.39996,h=Math.sin(c)*l;h>.55&&a<.05||e.add(mt(.082+o%3*.013,o%2?s:r,Math.cos(c)*l*.315,.83+a*.26,-.05+h*.295))}{let o=ne(.212,.036,i.body);o.position.set(0,.64,0),o.scale.set(1.02,1,1.25),o.rotation.x=Math.PI/2-.12,e.add(o)}Ml(e,.53,.188,{sp:.078,sc:1.15,lid:.36,body:n,brow:0}),au(e,.43,.178,.058);{let o=ne(.158,.02,i.gold);o.position.set(0,.325,.045),o.rotation.x=Math.PI/2+.42,e.add(o);let a=Te(.058,.058,.026,i.gold,0,.255,.208,18);a.rotation.x=Math.PI/2-.1,e.add(a)}return Ii(e,[[-.17,.44,.02],[-.29,.36,.06],[-.22,.27,.15]],n,.034),Ii(e,[[.17,.44,.02],[.3,.36,.1],[.34,.47,.2]],n,.034),e}},gT={tomate:.76,patate:.83,carotte:.86,aubergine:.99,oignon:.84,brocoli:1.06},b_={player2:["patate","carotte","tomate","tomate","patate","carotte"],player1:["oignon","brocoli","aubergine","aubergine","oignon","brocoli"]},_T={tomate:15018014,patate:15257478,carotte:16747044,aubergine:9054854,oignon:14129888,brocoli:5221946},T_=(i,t)=>{let e=/:(\d+):[^:]*$/.exec(String(t));return _T[b_[i][(e?+e[1]:0)%6]]};function xT(i,t,e,n){let s=b_[t][e%6],r=mT[s](i,n);if(n){let o=tp(i);o.position.y=gT[s]-.05,o.scale.setScalar(s==="brocoli"?1.25:1.05),r.add(o)}return r.rotation.x=-.32,r}var yT={white_queen:"royal",black_queen:"royal",joker:"power",sniper:"power",lasso:"power",phantom_assassin:"power",skater:"grade",grand_maitre:"grade",basketteur:"grade"},vT={skater:[1.12,.92],lasso:[1,.95],phantom_assassin:[.86,1.2],white_queen:[1,1.1],black_queen:[1,1.1],grand_maitre:[1.05,1.05],basketteur:[.95,1.05]};function w_(i,t,{pid:e,type:n,xmas:s=!1,variant:r=0,veg:o=!1,slot:a=0}={}){let l=new ct,c=yT[i]||"base";l.add(dT(t,c));let h,u=1;if(o){let f=i==="white_queen"||i==="black_queen";h=xT(t,e,a,f),u=f?1.26:1.18}else s&&i==="soldier"?(h=Qf.snowman(t,{pid:e,variant:r}),u=1):s&&Qf[i]?(h=Qf[i](t,{pid:e}),u=1.04):(h=(i==="soldier"?()=>vl.footsoldier(t,{pid:e}):i==="white_queen"||i==="black_queen"?()=>vl.queen(t,{type:i}):vl[i]?()=>vl[i](t,{pid:e}):()=>vl.generic(t))(),i==="soldier"&&(u=1.22));let d=!s&&!o&&vT[i]||[1,1];return(u!==1||d[0]!==1||d[1]!==1)&&h.scale.set(u*d[0],u*d[1],u*d[0]),l.add(h),MT(l,t)}function MT(i,t){let e=new Set(Object.values(t)),n=new Map,s=new ct;i.updateMatrixWorld(!0),i.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=e.has(o)?o.uuid:[o.type,o.color&&o.color.getHex(),o.roughness,o.metalness,o.clearcoat,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.opacity,o.side,o.map&&o.map.uuid,o.depthWrite,o.toneMapped,o.blending].join("|"),l=r.geometry.index?r.geometry:ST(r.geometry);l===r.geometry&&(l=l.clone()),l.applyMatrix4(r.matrixWorld);for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);n.has(a)||n.set(a,{m:o,list:[],order:r.renderOrder}),n.get(a).list.push(l)});for(let{m:r,list:o,order:a}of n.values()){let l=new J(o.length>1?ko(o):o[0],r);l.castShadow=!r.transparent,l.renderOrder=a,s.add(l),o.length>1&&o.forEach(c=>c.dispose())}return i.traverse(r=>{r.isMesh&&r.geometry.dispose()}),s}function ST(i){let t=i.clone();return t.setIndex([...Array(t.attributes.position.count).keys()]),t}function tp(i){let t=new ct;t.add(Te(.2,.22,.09,i.gold,0,.05,0,24));for(let e=0;e<5;e++){let n=e/5*Math.PI*2,s=tn(.05,.17,i.gold,8);s.position.set(Math.cos(n)*.18,.18,Math.sin(n)*.18),t.add(s),t.add(mt(.025,Be(16773808),Math.cos(n)*.18,.28,Math.sin(n)*.18))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t}var A_={player1:673791,player2:16741392},ep={};function ET(i){if(!ep[i]){let t=new hr().load(`art/${i}-base-med.webp`);t.colorSpace=Mn,t.anisotropy=4,ep[i]=t}return ep[i]}var np=new Ee(1,1).rotateX(-Math.PI/2),cu=class{constructor(t,e,n){this.id=t.id,this.pid=e,this.arena=n,this.sig="",this.dimmed=!1;let s=this.s=n.s,r=ys[e],o=this.group=new ct;o.userData.pieceId=t.id,this.M=E_(e),this.mat=this.pebbleMat=this.M.body,this.shadow=new J(np,new se({map:nu(),transparent:!0,depthWrite:!1,opacity:.55})),this.shadow.scale.set(1.4*s,1,1.25*s),this.shadow.position.set(.04*s,.012,.06*s),o.add(this.shadow),this.glowDisc=new J(np,new se({map:vs(),color:r.hex,transparent:!0,depthWrite:!1,blending:on,opacity:.4,toneMapped:!1})),this.glowDisc.scale.set(1.5*s,1,1.5*s),this.glowDisc.position.y=.02,o.add(this.glowDisc),this.mineRing=new J(new Ne(.56*s,.025*s,8,48).rotateX(Math.PI/2),new se({color:15854815,transparent:!0,opacity:.8,toneMapped:!1})),this.mineRing.position.y=.04,this.mineRing.visible=!1,o.add(this.mineRing),this.tilt=new ct,o.add(this.tilt),this.model=null,this.crown=null,this.aura=new Un(new Sn({map:vs(),color:r.glow,transparent:!0,depthWrite:!1,blending:on,opacity:.5,toneMapped:!1})),this.aura.scale.set(2*s,2.3*s,1),this.aura.position.set(0,.7*s,0),this.aura.visible=!1,o.add(this.aura),this.proxy=new J(new Ae(.42*s,.42*s,1.2*s,8),new se({visible:!1})),this.proxy.position.y=.6*s,this.proxy.visible=!1,this.proxy.userData.pieceId=t.id,o.add(this.proxy)}setVisual(t,{awake:e,mine:n,classic:s,badge:r,xmas:o,veg:a}){let l=t.hasSpecialAbilities,c=eu.includes(t.type)&&l,h=l?t.type==="soldier"?"soldier":t.type:"pawn",u=[h,e,t.isPromoted,l,n,s,r||"",o?"x":a?"v":""].join("|");if(u===this.sig)return;let d=!!this.sig&&this.sig.split("|")[0]!==h,f=!this.sig||this.sig.split("|")[0]!==h;this.sig=u;let p=h==="pawn",_=this.M.body;if(_.color.setHex(p?A_[this.pid]:ys[this.pid].hex),_.emissive.setHex(p?A_[this.pid]:0),_.emissiveIntensity=p?.1:0,_.metalness=p?.04:.35,_.roughness=p?.14:.36,_.clearcoat=p?1:0,_.clearcoatRoughness=.05,_.envMapIntensity=p?.9:1,f&&(this.model&&(this.tilt.remove(this.model),this.model.traverse(m=>{m.geometry&&m.geometry.dispose()})),this.model=w_(h,this.M,{pid:this.pid,type:t.type,xmas:!!o,variant:(()=>{let m=/:(\d+):[^:]*$/.exec(String(t.id));return m?+m[1]%3:0})(),veg:!!a,slot:(()=>{let m=/:(\d+):[^:]*$/.exec(String(t.id));return m?+m[1]:0})()}),this.model.scale.setScalar(this.s*1.12),this.tilt.add(this.model)),this.emblem&&(this.emblem.parent&&this.emblem.parent.remove(this.emblem),this.emblem.geometry.dispose(),this.emblem.material.dispose(),this.emblem=null),r&&h==="pawn"&&!t.isPromoted&&this.model){let m=ET(r);this.emblem=new J(new _n(.26,32).rotateX(-Math.PI/2),new se({map:m,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.emblem.position.y=.16+.32*El+.008,this.emblem.rotation.y=0,this.model.add(this.emblem)}if(t.isPromoted&&!c&&!this.crown){this.crown=tp(this.M),this.crown.scale.setScalar(this.s*1.12);let m=.16+.32*El;this.crown.position.y=m*this.s*1.12,this.tilt.add(this.crown)}else!t.isPromoted&&this.crown&&(this.tilt.remove(this.crown),this.crown=null);return this.M.ring.color.copy(ys[this.pid].hex).multiplyScalar(e&&l?1.7:1),this.aura.visible=!!(e&&l),this.mineRing.visible=!!n,n&&this.mineRing.material.color.set(n===2?16764762:15854815),d}setDim(t){t!==this.dimmed&&(this.dimmed=t,this.group.traverse(e=>{e.isMesh&&e.material&&e!==this.shadow&&e!==this.glowDisc&&e!==this.mineRing&&e!==this.proxy&&(e.material.transparent=t,e.material.opacity=t?.35:1,e.material.needsUpdate=!0)}),this.glowDisc.material.opacity=t?.12:.4)}setLift(t){this.tilt.position.y=t,this.aura.position.y=.7*this.s+t}place(t){this.group.position.set(t.x,0,t.z)}idle(t){if(this.aura.visible){let e=1+.07*Math.sin(t*2.4+this.group.position.x);this.aura.scale.set(2*this.s*e,2.3*this.s*e,1),this.aura.material.opacity=.4+.14*Math.sin(t*2.4+1)}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry!==np&&t.geometry.dispose(),t.material&&t.material.dispose&&t.material.map==null&&t.material.dispose()})}};var Gt=i=>i*(kf()?.1:1),wn={black:11103231,white:16767083,fire:16747050,spark:16769658,red:16734826},Ir=!1;function R_(i){let t=new ct;i.scene.add(t);let e=new ur(16777215,0,9,2);t.add(e);let n=vs(),s=new U,r=[];for(let w=0;w<160;w++){let L=new Un(new Sn({map:n,transparent:!0,depthWrite:!1,blending:on,toneMapped:!1}));L.visible=!1,t.add(L),r.push({sp:L,v:new U,life:0,max:1,grav:0,s0:1})}function o(w,L={}){let B=Math.max(1,Math.round((L.n||12)*(i.fxScale?i.fxScale():1)));for(let O=0,k=0;O<B&&k<r.length;k++){let I=r[k];if(I.life>0)continue;O++;let V=Math.random()*Math.PI*2,W=(L.speed||2)*Cr(.3,1);I.sp.position.copy(w),I.v.set(Math.cos(V)*W,(L.up||.8)*Cr(.3,1.4),Math.sin(V)*W),I.s0=(L.size||.3)*Cr(.6,1.2),I.life=I.max=(L.life||.6)*Cr(.7,1.2),I.grav=L.grav===void 0?2.2:L.grav,I.sp.material.color.set(L.color||wn.spark),I.sp.visible=!0}}function a(w){for(let L of r){if(L.life<=0)continue;if(L.life-=w,L.life<=0){L.sp.visible=!1;continue}L.sp.position.addScaledVector(L.v,w),L.v.y-=L.grav*w;let B=L.life/L.max;L.sp.scale.setScalar(L.s0*(.4+B)),L.sp.material.opacity=Math.min(1,B*1.6)}}function l(w,L,B,O){let k=new Un(new Sn({map:n,color:L,transparent:!0,depthWrite:!1,blending:on,toneMapped:!1}));k.position.copy(w),t.add(k),ae.fromTo(k.scale,{x:B*.3,y:B*.3},{x:B,y:B,duration:Gt(O),ease:"power2.out"}),ae.to(k.material,{opacity:0,duration:Gt(O),ease:"power2.in",onComplete:()=>{t.remove(k),k.material.dispose()}})}function c(w,L,B,O,k=.06){let I=new J(new _o(.86,1,48).rotateX(-Math.PI/2),new se({color:L,transparent:!0,depthWrite:!1,blending:on,side:Je,toneMapped:!1}));I.position.set(w.x,k,w.z),I.scale.setScalar(.2),t.add(I),ae.to(I.scale,{x:B,y:B,z:B,duration:Gt(O),ease:"power2.out"}),ae.to(I.material,{opacity:0,duration:Gt(O),ease:"power1.in",onComplete:()=>{t.remove(I),I.geometry.dispose(),I.material.dispose()}})}function h(w,L,B,O){e.position.set(w.x,w.y+1,w.z),e.color.set(L),ae.killTweensOf(e),ae.fromTo(e,{intensity:B},{intensity:0,duration:Gt(O),ease:"power2.out"})}function u(w,L=.4){kf()||(ae.killTweensOf(i.shake),ae.fromTo(i.shake,{amp:w},{amp:0,duration:L,ease:"power2.out"}))}let d={},f=new se({color:16777215,toneMapped:!1}),p=w=>d[w]||(d[w]=new se({color:w,transparent:!0,opacity:.55,depthWrite:!1,blending:on,toneMapped:!1}));function _(w,L,B){let O=new U().subVectors(L,w),k=Math.abs(O.y)>.9*O.length()?new U(1,0,0):new U(0,1,0),I=new U().crossVectors(O,k).normalize(),V=new U().crossVectors(O,I).normalize(),W=[w.clone()];for(let Q=1;Q<9;Q++){let gt=Q/9,X=B*Math.pow(Math.sin(Math.PI*gt),.6);W.push(new U().copy(w).addScaledVector(O,gt).addScaledVector(I,Cr(-1,1)*X).addScaledVector(V,Cr(-1,1)*X))}return W.push(L.clone()),W}function m(w,L,B,O=.07){let k=new ct;t.add(k);let I=0,V=()=>{k.children.slice().forEach(gt=>{k.remove(gt),gt.geometry.dispose()});let Q=new mo(_(w,L,.26),!1,"centripetal");k.add(new J(new xo(Q,36,O*2.4,5,!1),p(B))),k.add(new J(new xo(Q,36,O*.8,5,!1),f))};V();let W=()=>{++I>=4?(k.children.forEach(Q=>Q.geometry.dispose()),t.remove(k)):(V(),ae.delayedCall(Gt(.07),W))};ae.delayedCall(Gt(.07),W)}function g(w,L,B,O,k){let I=new U().subVectors(L,w),V=new J(new Ae(O,O,I.length(),6),new se({color:B,transparent:!0,blending:on,depthWrite:!1,toneMapped:!1}));V.position.copy(w).addScaledVector(I,.5),V.quaternion.setFromUnitVectors(new U(0,1,0),I.normalize()),t.add(V),ae.to(V.material,{opacity:0,duration:Gt(k),ease:"power2.in",onComplete:()=>{t.remove(V),V.geometry.dispose(),V.material.dispose()}})}function x(w,L=5){let B=[w.mat.color,w.pebbleMat.color],O=B.map(I=>I.clone()),k=ae.timeline();for(let I=0;I<L;I++)k.add(()=>B.forEach(V=>V.setRGB(3,3,3)),I*Gt(.07)),k.add(()=>B.forEach((V,W)=>V.copy(O[W]).multiplyScalar(.25)),I*Gt(.07)+Gt(.035));return k.add(()=>B.forEach((I,V)=>I.copy(O[V])),L*Gt(.07)),k}function M(w,L="squash",B=wn.spark){if(!w||!w.group.visible)return;let O=w.group,k=i.arena().s,I=O.position.clone();i.sfx&&i.sfx.die(L);let V=new U(I.x,.7*k,I.z),W=ae.timeline({onComplete:()=>{O.visible=!1}});return L==="squash"?(W.to(O.scale,{x:1.25,y:.2,z:1.25,duration:Gt(.12),ease:"power2.in"}),W.add(()=>{o(I.clone().setY(.1),{n:10,speed:1.6,up:.6,size:.35,color:13620962,life:.5}),c(I,13620962,.9*k,.35)}),W.to(O.scale,{x:0,y:0,z:0,duration:Gt(.22),ease:"back.in(2)"})):L==="zap"?(W.add(x(w,5)),W.add(()=>o(V,{n:22,speed:3,up:2,size:.3,color:B,life:.7}),Gt(.3)),W.to(O.scale,{x:0,y:0,z:0,duration:Gt(.18),ease:"power2.in"},Gt(.34))):L==="burn"?(W.add(()=>{[w.mat.color,w.pebbleMat.color].forEach(Q=>ae.to(Q,{r:.1,g:.06,b:.05,duration:Gt(.12)})),o(V,{n:26,speed:3.2,up:2.6,size:.34,color:wn.fire,life:.8})}),W.to(O.scale,{x:.01,y:.01,z:.01,duration:Gt(.3),ease:"power3.in"},Gt(.08))):L==="slash"?(W.to(O.position,{x:I.x+.12,duration:Gt(.04),repeat:5,yoyo:!0}),W.add(()=>o(V,{n:14,speed:2.4,up:1.4,size:.26,color:16777215,life:.5})),W.to(O.scale,{x:0,y:0,z:0,duration:Gt(.22),ease:"power2.in"})):(W.to(O.scale,{x:1.12,y:.9,z:1.12,duration:Gt(.05)}),W.add(()=>o(V,{n:12,speed:2.2,up:1.2,size:.24,color:wn.spark,life:.5})),W.to(O.scale,{x:0,y:0,z:0,duration:Gt(.2),ease:"power2.in"})),W}function y(w,L,B,{h:O=.28,dur:k=.34,zig:I=!1}={}){i.sfx&&i.sfx.move();let V=i.arena().s,W=i.arena().dx,Q={u:0},gt=L.distanceTo(B),X=new U(-(B.z-L.z),0,B.x-L.x).normalize(),ut=Math.max(1,Math.round(gt/(.6*W))),Rt=.17*V;return ae.to(Q,{u:1,duration:Gt(k*(I?1.5:1)+gt*.07),ease:"power1.inOut",onUpdate:()=>{let Dt=Q.u,at=I?Rt*Math.sin(2*Math.PI*ut*Dt):0;w.group.position.set(L.x+(B.x-L.x)*Dt+X.x*at,0,L.z+(B.z-L.z)*Dt+X.z*at),w.setLift(O*V*Math.sin(Math.PI*Dt)),w.group.rotation.z=I?.2*Math.cos(2*Math.PI*ut*Dt)*Math.sin(Math.PI*Dt):0},onComplete:()=>{w.group.position.set(B.x,0,B.z),w.setLift(0),w.group.rotation.z=0,i.sfx&&i.sfx.land()}})}function S(w,L,B){let O=i.arena().s,k=w==="white_queen"?wn.white:wn.black,I=B.clone().setY(.8*O);i.sfx&&i.sfx.zap(),m(B.clone().setY(7),I,k,.09),m(L.clone().setY(1*O),I,k,.06),l(I,k,2.6*O,.5),h(I,k,90,.5),c(B,k,1.5*O,.5),u(.16)}function b(w){let L=new ct,B=new ls;B.moveTo(0,-.05),B.bezierCurveTo(.45,-.08,.9,0,1.12,.22),B.bezierCurveTo(.95,.07,.5,.06,0,.05),B.lineTo(0,-.05);let O=new Is(B,{depth:.035,bevelEnabled:!1});O.translate(0,0,-.0175),L.add(new J(O,new xe({color:15660026,metalness:.95,roughness:.15,emissive:3364215,emissiveIntensity:.5})));let k=new xe({color:15057239,metalness:.9,roughness:.25,emissive:3811840}),I=new J(new Ae(.13,.13,.04,20),k);I.rotation.x=Math.PI/2,I.scale.set(1,1,.5),I.position.x=-.02,L.add(I);let V=new J(new Ae(.035,.035,.3,10),new xe({color:4861207,roughness:.8}));V.rotation.z=Math.PI/2,V.position.x=-.17,L.add(V);let W=new J(new _e(.06,12,10),k);return W.position.x=-.33,L.add(W),L.scale.setScalar(.95*w),L}function v(w){let L=new ct,B=new xe({color:15234076,roughness:.6,emissive:3806464});L.add(new J(new _e(.24,20,14),B));for(let k of[[0,0,0],[0,Math.PI/2,0],[Math.PI/2,0,0]]){let I=new J(new Ne(.24,.012,6,28),new se({color:2757124}));I.rotation.set(...k),L.add(I)}let O=new Un(new Sn({map:n,color:16757575,transparent:!0,depthWrite:!1,blending:on,toneMapped:!1}));return O.scale.set(.7,.7,1),L.add(O),L.userData.spark=O,L.scale.setScalar(1.05*w),L}function E(w){let L=new ct,B=new xe({color:14039084,roughness:.55,emissive:3803140});for(let V of[-1,0,1]){let W=new J(new Ae(.075,.075,.46,12),B);W.position.set(V*.15,0,V===0?.07:0),L.add(W)}let O=new J(new Ze(.5,.07,.34),new xe({color:15852208,roughness:.7}));O.position.z=.02,L.add(O);let k=new J(new Ae(.014,.014,.3,6),new se({color:3811858}));k.position.set(0,.36,.07),L.add(k);let I=new Un(new Sn({map:n,color:16766042,transparent:!0,depthWrite:!1,blending:on,toneMapped:!1}));return I.scale.set(.35,.35,1),I.position.set(0,.52,.07),L.add(I),L.userData.spark=I,L.scale.setScalar(1.15*w),L}function C(w,L,B){Ir=!!(L&&L.xmas);let O=!!(L&&L.veg),k=i.arena(),I=k.s,V=tt=>k.nodePos(tt).clone(),W=L.turn,Q=L.players[W].tokens.find(tt=>tt.id===w.tokenId),gt=L.skins&&Q?{...Q,type:Q.isPromoted?L.queens[W]:Q.type,hasSpecialAbilities:!0}:Q,X=i.piece(w.tokenId),ut=tt=>{for(let j of["player1","player2"]){let ht=L.players[j].tokens.find(lt=>lt.position===tt);if(ht)return i.piece(ht.id)}return null},Rt=!1,Dt=()=>{Rt||(Rt=!0,X&&(X.setLift(0),X.group.rotation.z=0,X.tilt.rotation.y=0),B())};if(ae.delayedCall(9,Dt),!X||!gt){Dt();return}let at=ae.timeline({onComplete:Dt}),Ut=gt.type,Ie=!O&&eu.includes(Ut)&&gt.hasSpecialAbilities,Vt=Ut==="joker",ie=!O&&(Ut==="soldier"||Ut==="sniper")&&gt.hasSpecialAbilities,qt=(tt,j=.7)=>tt.clone().setY(j*I);if(w.rewind){let tt=V(w.path[0]),j=V(w.path[1]),ht=16765514,lt=[];at.add(()=>{c(tt,ht,1.8*I,.7),c(tt,16773808,1.1*I,.5),l(qt(tt,.7),ht,2.4*I,.4),h(qt(tt,.7),ht,80,.5),o(qt(tt,.6),{n:22,speed:1.8,up:1.6,size:.22,color:ht,life:.8});for(let vt=1;vt<=4;vt++){let xt=new J(new Ae(.32*I,.36*I,.7*I,16),new se({color:ht,transparent:!0,opacity:.32-vt*.05,depthWrite:!1,blending:on,toneMapped:!1}));xt.position.set(tt.x+(j.x-tt.x)*(vt/5),.38*I,tt.z+(j.z-tt.z)*(vt/5)),xt.scale.setScalar(.01),t.add(xt),lt.push(xt),ae.to(xt.scale,{x:1,y:1,z:1,duration:Gt(.18),delay:Gt(.08*(5-vt))}),ae.to(xt.material,{opacity:0,duration:Gt(.4),delay:Gt(.45+.05*(5-vt))})}}),at.to(X.tilt.rotation,{y:-Math.PI*4,duration:Gt(.75),ease:"power2.inOut"},"<"),at.add(y(X,tt,j,{h:.45,dur:.5}),"<0.08"),at.add(()=>{X.tilt.rotation.y=0,lt.forEach(vt=>{t.remove(vt),vt.geometry.dispose(),vt.material.dispose()}),c(j,ht,1.6*I,.6),l(qt(j,.7),16777215,1.8*I,.3),o(qt(j,.6),{n:14,speed:1.4,up:1.2,size:.18,color:16773808,life:.6})}),at.to({},{duration:Gt(.45)});return}if(w.shot&&w.lob){let tt=V(w.path[0]),j=V(w.path[1]),ht=ut(w.path[1]),lt=Ut==="basketteur",vt=lt?v(I):E(I);t.add(vt);let xt={u:0},Yt=tt.distanceTo(j)*.5+.7*I;at.to(X.tilt.scale,{y:.9,duration:Gt(.08),yoyo:!0,repeat:1}),at.add(()=>{vt.position.copy(qt(tt,.9))}),at.to(xt,{u:1,duration:Gt(.62),ease:"none",onUpdate:()=>{vt.position.set(tt.x+(j.x-tt.x)*xt.u,.9*I+(.5*I-.9*I)*xt.u+Yt*Math.sin(Math.PI*xt.u),tt.z+(j.z-tt.z)*xt.u),vt.rotation.z=xt.u*11,vt.rotation.x=xt.u*5,lt||vt.userData.spark.scale.setScalar(.28+Math.random()*.2),Math.random()<.5&&o(vt.position.clone().add(new U(0,.4*I,0)),{n:1,speed:.3,up:.2,size:.16,color:lt?16757575:wn.fire,life:.35,grav:0})}}),at.add(()=>{t.remove(vt);let Zt=qt(j,.5),kt=lt?16753210:wn.fire;l(Zt,kt,3.6*I,.55),l(Zt,16777215,1.8*I,.25),c(j,kt,2*I,.6),h(Zt,kt,140,.6),u(lt?.2:.3,.55),o(Zt,{n:40,speed:4,up:3.4,size:.4,color:kt,life:.9}),o(Zt,{n:20,speed:2.4,up:4.4,size:.3,color:16769658,life:.9}),M(ht,lt?"shot":"burn")}),at.to({},{duration:Gt(.55)});return}if(w.shot&&w.twin){let tt=V(w.path[0]),j=w.path.slice(1),ht=j.length===1?[j[0],j[0]]:j;ht.forEach((lt,vt)=>{let xt=vt===0?-1:1,Yt=V(lt),Zt=new U().subVectors(Yt,tt).normalize(),kt=new U(-Zt.z,0,Zt.x).multiplyScalar(.3*I*xt),F=tt.clone().add(kt).addScaledVector(Zt,.45*I).setY(.75*I);at.add(()=>{i.sfx&&i.sfx.shot(!1),l(F,wn.spark,.9*I,.16),o(F,{n:5,speed:1.4,up:.4,size:.14,color:wn.spark,life:.3,grav:0});let ce=qt(Yt,.75),Lt=new Un(new Sn({map:n,color:16774064,transparent:!0,depthWrite:!1,blending:on,toneMapped:!1}));Lt.scale.set(.26,.26,1),Lt.position.copy(F),t.add(Lt);let te={u:0};ae.to(te,{u:1,duration:Gt(.17),ease:"none",onUpdate:()=>{Lt.position.lerpVectors(F,ce,te.u)},onComplete:()=>{t.remove(Lt),g(F,ce,16774064,.03,.18),l(ce,wn.spark,1.5*I,.25),u(.07,.2),(vt===ht.length-1||ht.length===2)&&M(ut(lt),"shot")}})},vt*Gt(.15))}),at.to({},{duration:Gt(.15*ht.length+.5)});return}if(w.shot){let tt=V(w.path[0]),j=V(w.path[1]),ht=ut(w.path[1]);at.add(()=>{i.sfx&&i.sfx.shot(!0);let lt=qt(tt,.85),vt=qt(j,.7);l(lt,Ir?16777215:16743050,1*I,.2),g(lt,vt,Ir?15924223:16743050,Ir?.09:.04,.35),l(vt,Ir?13626111:16743050,1.6*I,.3),u(.08,.25)}),at.add(()=>M(ht,"shot"),Gt(.14)),at.to({},{duration:Gt(.5)});return}let nt=w.caps;for(let tt=0;tt+1<w.path.length;tt++){let j=V(w.path[tt]),ht=V(w.path[tt+1]),lt=nt[tt],vt=lt!==void 0?ut(lt):null;if(Ie&&lt!==void 0)at.add(()=>S(Ut,j,V(lt))),at.add(()=>M(vt,"zap",Ut==="white_queen"?wn.white:wn.black),Gt(.05)),at.to({},{duration:Gt(.4)}),at.add(y(X,j,ht,{h:.8,dur:.38}));else if(Vt&&lt!==void 0){let xt=V(lt),Yt=j.clone().lerp(xt,.6);at.add(y(X,j,Yt,{zig:!0,h:.12})),at.add(()=>{let Zt=new U().subVectors(xt,Yt).setY(0),kt=Math.atan2(Zt.z,Zt.x),F=b(I);F.position.copy(Yt).addScaledVector(Zt.clone().normalize(),.3*I).setY(.75*I),F.rotation.y=-kt,F.rotation.z=1.5,t.add(F);let ce=new U().copy(Yt).lerp(xt,.75).setY(.7*I);ae.to(F.rotation,{z:-.5,duration:Gt(.22),ease:"power3.in",delay:Gt(.12),onComplete:()=>{let Lt=new J(new _o(.5*I,.62*I,28,1,-.2,1.9),new se({color:16777215,transparent:!0,side:Je,blending:on,depthWrite:!1,toneMapped:!1}));Lt.position.copy(ce),Lt.rotation.y=-kt,Lt.rotation.z=.5,t.add(Lt),ae.to(Lt.material,{opacity:0,duration:Gt(.35),onComplete:()=>{t.remove(Lt),Lt.geometry.dispose(),Lt.material.dispose()}}),l(ce,16777215,1.4*I,.3),u(.1,.25),M(vt,"slash"),ae.to(F.scale,{x:.01,y:.01,z:.01,duration:Gt(.2),delay:Gt(.15),onComplete:()=>t.remove(F)})}})}),at.to({},{duration:Gt(.62)}),at.add(y(X,Yt,ht,{zig:!0,h:.12}))}else if(ie&&lt!==void 0)at.add(()=>{let xt=qt(j,.8),Yt=qt(V(lt),.7);g(xt,Yt,Ir?15924223:Ut==="sniper"?16743050:P(X),Ir?.075:Ut==="sniper"?.04:.045,Ut==="sniper"?.35:.3),l(Yt,16777215,1.1*I,.25),u(.05,.15)}),at.add(()=>M(vt,"squash"),Gt(.1)),at.to({},{duration:Gt(.25)}),at.add(y(X,j,ht,{h:.7}));else if(O&&vt){let xt=V(lt);at.add(y(X,j,xt,{h:1.15})),at.add(()=>{A(xt,T_(W==="player1"?"player2":"player1",vt.id),I),u(.07,.2),M(vt,"squash")},"-=0.05"),at.add(y(X,xt,ht,{h:.6}))}else at.add(y(X,j,ht,{zig:Vt,h:lt!==void 0?.7:Ie?.55:.26})),vt&&at.add(()=>M(vt,"squash"),"-=0.22")}}function A(w,L,B){let O=new se({color:L,transparent:!0,opacity:.85,depthWrite:!1}),k=new ct;k.position.copy(w),t.add(k);let I=new J(new _n(.42*B,24).rotateX(-Math.PI/2),O);I.position.y=.085,I.scale.setScalar(.2),k.add(I),ae.to(I.scale,{x:1.15,y:1,z:.95,duration:Gt(.22),ease:"power2.out"});for(let V=0;V<12;V++){let W=V/12*6.283+Math.random()*.4,Q=(.5+Math.random()*.55)*B,gt=new J(new _e((.035+Math.random()*.045)*B,8,6),O);gt.position.y=.4*B,k.add(gt),ae.to(gt.position,{x:Math.cos(W)*Q,z:Math.sin(W)*Q,duration:Gt(.45),ease:"power1.out"}),ae.to(gt.position,{keyframes:[{y:(.8+Math.random()*.4)*B,duration:Gt(.18),ease:"power2.out"},{y:.09,duration:Gt(.27),ease:"power2.in"}]})}ae.to(O,{opacity:0,duration:Gt(.6),delay:Gt(.9),onComplete:()=>{t.remove(k),k.traverse(V=>V.geometry&&V.geometry.dispose()),O.dispose()}})}let P=()=>16774064;function N(w){let L=i.arena().s;c(w,wn.red,1.6*L,.7),o(new U(w.x,.5*L,w.z),{n:16,speed:2.4,up:2,size:.3,color:wn.red,life:.7})}function H(w,L,B){i.sfx&&i.sfx.promote();let O=i.arena().s,k=B==="white_queen"?wn.white:wn.black,I=L.clone().setY(.8*O);m(L.clone().setY(7),I,k,.1),l(I,k,3.2*O,.6),h(I,k,110,.6),c(L,k,1.8*O,.7),u(.2,.5),o(I,{n:30,speed:3,up:3,size:.34,color:k,life:.9}),w&&(w.group.scale.setScalar(.2),ae.to(w.group.scale,{x:1,y:1,z:1,duration:Gt(.6),ease:"back.out(2.4)",delay:Gt(.12)}))}return{move:C,puff:N,promote:H,tick:a,emit:o,root:t}}var Js=null,Wo=null,Xo=!1;try{Xo=localStorage.getItem("dames-son")==="0"}catch{}function bl(){if(Xo)return null;if(!Js){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{Js=new i,Wo=Js.createGain(),Wo.gain.value=.45,Wo.connect(Js.destination)}catch{return Js=null,null}}return Js.state==="suspended"&&Js.resume(),Js}function ui(i,t,e="sine",n=.3,s=null,r=0){let o=bl();if(!o)return;let a=o.currentTime+r,l=o.createOscillator(),c=o.createGain();l.type=e,l.frequency.setValueAtTime(i,a),s&&l.frequency.exponentialRampToValueAtTime(s,a+t),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(Wo),l.start(a),l.stop(a+t+.02)}function Ms(i,t=.3,e=1800,n=0,s=.8,r="lowpass"){let o=bl();if(!o)return;let a=o.currentTime+n,l=Math.floor(o.sampleRate*i),c=o.createBuffer(1,l,o.sampleRate),h=c.getChannelData(0);for(let p=0;p<l;p++)h[p]=(Math.random()*2-1)*(1-p/l);let u=o.createBufferSource(),d=o.createBiquadFilter(),f=o.createGain();u.buffer=c,d.type=r,d.frequency.value=e,d.Q.value=s,f.gain.setValueAtTime(t,a),f.gain.exponentialRampToValueAtTime(1e-4,a+i),u.connect(d),d.connect(f),f.connect(Wo),u.start(a)}function C_(i,t=.22,e=38){let n=Math.floor(i*e);for(let s=0;s<n;s++){let r=s/n,o=Math.sin(Math.PI*Math.min(1,r*1.15)),a=Math.random()*i;Math.random()<.25+.75*o&&Ms(.035+Math.random()*.03,t*(.4+.6*Math.random())*(.4+o),1600+Math.random()*2600,a,.6,"bandpass")}}var bT={u:[320,800],a:[800,1250],e:[500,1900],i:[300,2300],o:[450,850]};function P_(i,t=200,e=.7,n=.12,s=0,r=!1){let o=bl();if(!o)return;let a=o.currentTime+s,l=o.createOscillator(),c=o.createGain(),h=o.createBiquadFilter(),u=o.createBiquadFilter();l.type="sawtooth",h.type=u.type="bandpass",h.Q.value=7,u.Q.value=9;let d=e/i.length;i.forEach((f,p)=>{let[_,m]=bT[f];h.frequency.setValueAtTime(_,a+p*d),u.frequency.setValueAtTime(m,a+p*d),p&&(h.frequency.linearRampToValueAtTime(_,a+p*d+.07),u.frequency.linearRampToValueAtTime(m,a+p*d+.07))}),l.frequency.setValueAtTime(t*.9,a),l.frequency.linearRampToValueAtTime(t*1.25,a+e*.7),l.frequency.linearRampToValueAtTime(t*1.1,a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.05),c.gain.setValueAtTime(n,a+e*.75),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(h),l.connect(u),h.connect(c),u.connect(c),c.connect(Wo),l.start(a),l.stop(a+e+.05),r&&Ms(.35,n*1.1,6500,s+e*.55,.7,"highpass")}var hu=["u","a","i"],ip=["e","e"],$s={unlock(){bl()},tick(){ui(660,.07,"triangle",.16,880)},move(){ui(220,.16,"sine",.12,330)},land(){ui(150,.1,"sine",.22,90),Ms(.06,.08,3500,0,.5,"highpass")},zap(){Ms(.35,.28,2500,0,1.4,"bandpass"),ui(900,.3,"sawtooth",.12,120),ui(1400,.18,"square",.06,200,.03)},boom(){Ms(.7,.55,500,0,.7),ui(110,.55,"sine",.5,38)},shot(i){Ms(i?.3:.14,.4,i?1400:2600,0,.7),ui(i?180:320,.16,"square",.14,60)},sword(){Ms(.22,.25,4500,0,1,"highpass"),ui(1200,.2,"triangle",.1,400)},die(i){if(i!=="zap"){if(i==="burn")return this.boom();if(i==="slash")return this.sword();if(i==="shot"){ui(200,.18,"sine",.2,70);return}ui(260,.2,"sine",.22,70),Ms(.1,.12,900)}},promote(){[523,659,784,1047].forEach((i,t)=>ui(i,.28,"triangle",.2,null,t*.09)),ui(1568,.5,"sine",.12,null,.36)},crowd(){C_(.9,.16,30),Math.random()<.6&&P_(Math.random()<.5?hu:["o","o"],170+Math.random()*130,.55,.07,.1)},cheer(){C_(4.2,.26,46),Ms(1.6,.2,900,.05,.4,"bandpass"),[[hu,150,.9,0],[ip,210,.75,.25,!0],[hu,260,.85,.5],[ip,175,.8,.8,!0],[hu,320,.75,1.1],[ip,240,.7,1.5,!0]].forEach(([i,t,e,n,s])=>P_(i,t,e,.11,n,!!s))},win(){[523,659,784,1047,1319].forEach((i,t)=>ui(i,.35,"triangle",.22,null,t*.12))}};function I_(i){Xo=!!i;try{localStorage.setItem("dames-son",Xo?"0":"1")}catch{}Xo||bl()}function L_(){return Xo}var qn,We,An,Ks,Dr={},oe=null,hp=null,yi=new Map,Nr,Cl,sp=null,mu=!1,ti=!1,wl={amp:0},up=new U,Yo=new U,uu=new Ha,D_=new dt,TT=new Yn(new U(0,1,0),0),O_=new Ee(1,1).rotateX(-Math.PI/2),gu={pitch:.97,d:14},yn=null,rp=null,Al=null,en=null,op=(i,t,e)=>Math.min(e,Math.max(t,i)),N_=new U,wT=34,fu={pitch:.8,d:18,off:0},Ji=null,de={w:0,yaw:0,low:0,busy:!1,pending:!1,quick:!1,tl:null},du=(i,t,e)=>i+(t-i)*e;function F_(i){if(!Ji||!i)Ji||(Ji={...gu});else{let o=1-Math.exp(-i*7);for(let a of["pitch","d","off"])Ji[a]=du(Ji[a],gu[a],o)}let t=de.w,e=du(Ji.pitch,fu.pitch,t)-de.low*.32,n=du(Ji.d,fu.d,t)*(1+de.low*.12),s=de.yaw;if(Lr.copy(Yo),Lr.y+=t*.9+de.low*.8,up.set(Lr.x+Math.sin(s)*Math.cos(e)*n,Lr.y+Math.sin(e)*n,Lr.z+Math.cos(s)*Math.cos(e)*n),pu){let o=op(1-t*1.15,0,1);pu.position.y=o*o*11,pu.visible=o<.98}let r=Math.round(du(Ji.off,fu.off,t));if(r!==ap){ap=r;let o=Ks.clientWidth,a=Ks.clientHeight;An.setViewOffset(o,a,0,-r,o,a)}}var ap=0,pu=null,Lr=new U,B_=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function AT(i){ti&&(Zo(),de.quick=!!i,de.pending=!B_(),de.pending||Zo())}function RT(){return mu&&(de.busy||de.pending)}function Zo(){de.tl&&de.tl.kill(),de.tl=null,de.busy=!1,de.pending=!1,de.w=0,de.yaw=0,de.low=0}function CT(){let i=de.quick;if(Zo(),!(en&&en.figures.length===0)){if(de.busy=!0,de.w=i?.7:1,de.yaw=i?.12:.62,de.low=i?.2:1,i){de.tl=ae.to(de,{w:0,yaw:0,low:0,duration:.9,ease:"power2.inOut",onComplete:()=>{de.busy=!1}});return}de.tl=ae.timeline({onComplete:()=>{de.busy=!1}}).to(de,{yaw:.16,low:.55,duration:1.3,ease:"sine.out"}).to(de,{w:0,yaw:0,low:0,duration:1.15,ease:"power2.inOut"})}}function PT(){return!de.busy&&!de.pending?!1:de.pending?(Zo(),!0):(de.tl&&de.tl.kill(),de.tl=ae.to(de,{w:0,yaw:0,low:0,duration:.35,ease:"power2.out",onComplete:()=>{de.busy=!1}}),!0)}var dp={high:{pr:2,shadow:2048,fx:1},mid:{pr:1.5,shadow:1024,fx:.7},low:{pr:1,shadow:0,fx:.4}},U_=["high","mid","low"],fp="auto",Ss="high",$i={t:0,n:0,skip:90};function pp(i){Ss=i;let t=dp[i];qn.shadowMap.enabled=t.shadow>0,qn.shadowMap.type=fr,yn&&(yn.castShadow=t.shadow>0,t.shadow&&yn.shadow.mapSize.x!==t.shadow&&(yn.shadow.mapSize.set(t.shadow,t.shadow),yn.shadow.map&&(yn.shadow.map.dispose(),yn.shadow.map=null))),We.traverse(e=>{if(e.material){let n=e.material;(Array.isArray(n)?n:[n]).forEach(s=>{s.needsUpdate=!0})}}),$i={t:0,n:0,skip:90},Rl()}function IT(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}function LT(i,t){if(ti)return!0;Ks=i,Dr=t||{};try{qn=new Lh({antialias:!0,powerPreference:"high-performance"})}catch{return!1}if(!qn.getContext())return!1;qn.toneMapping=Ga,qn.toneMappingExposure=1.05,qn.domElement.style.cssText="width:100%;height:100%;display:block;touch-action:manipulation",Ks.appendChild(qn.domElement),We=new ar,We.background=new Jt(461069),We.fog=new ma(461069,20,52),An=new Ln(wT,1,.1,200);let e=new Ao(qn);We.environment=e.fromScene(new tu,.04).texture,We.environmentIntensity=.55,Al=new Fa(12571903,1711912,.7),We.add(Al),yn=new dr(16777215,2.2),yn.position.set(-4,9,6),rp=yn.target,We.add(yn,rp),yn.shadow.bias=-6e-4,yn.shadow.normalBias=.02;let n=new dr(5209087,1.4);n.position.set(3,5,-8),We.add(n);let s=new dr(16751164,1.1);s.position.set(0,3,9),We.add(s),Nr=new ct,We.add(Nr),Cl=R_({scene:We,arena:()=>oe,piece:a=>yi.get(a),shake:wl,sfx:$s,fxScale:()=>dp[Ss].fx});let r=qn.domElement;r.style.touchAction="none";let o=null;if(r.addEventListener("pointerdown",a=>{if($s.unlock(),PT()){o=null;return}o=o||!a.isPrimary?null:{id:a.pointerId,x:a.clientX,y:a.clientY}}),r.addEventListener("pointerup",a=>{let l=o;!l||a.pointerId!==l.id||(o=null,Math.hypot(a.clientX-l.x,a.clientY-l.y)<26&&FT(l))}),r.addEventListener("pointercancel",()=>{o=null}),typeof ResizeObserver=="function"){let a=new ResizeObserver(()=>Rl());a.observe(Ks),Dr.safe&&a.observe(Dr.safe)}else window.addEventListener("resize",Rl);return ae.ticker.add(DT),ti=!0,Ss=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?"mid":"high",pp(Ss),!0}function Rl(){if(!ti||!oe)return;let i=Ks.clientWidth,t=Ks.clientHeight;if(!i||!t)return;qn.setPixelRatio(Math.min(window.devicePixelRatio||1,dp[Ss].pr,Math.max(1,Math.sqrt(12e5/(i*t))))),qn.setSize(i,t,!1);let e=Ks.getBoundingClientRect(),n=Dr.safe?Dr.safe.getBoundingClientRect():e,s=op(n.top-e.top,0,t*.4),r=op(e.bottom-n.bottom,0,t*.4),o=Math.max(80,t-s-r),a=s+o/2;An.clearViewOffset(),An.aspect=i/t,An.updateProjectionMatrix(),ap=0;let l=oe.rect,c=hp,h=!!(en&&en.figures.length===0),u=P=>new U(...P);Yo.set(l.cx,.25,l.cz+.12);let d=P=>{let N=0,H=9,w=-9;for(let L of P){let B=L.clone().project(An);N=Math.max(N,Math.abs(B.x)),H=Math.min(H,B.y),w=Math.max(w,B.y)}return{x:N,y0:H,y1:w}},f=(P,N)=>{An.position.set(Yo.x,Yo.y+Math.sin(P)*N,Yo.z+Math.cos(P)*N),An.lookAt(Yo),An.updateMatrixWorld()},p=(P,N)=>{let H=3,w=90;for(let B=0;B<22;B++){let O=(H+w)/2;f(N,O);let k=d(P);k.x<.99&&(k.y1-k.y0)/2*t<o-6?w=O:H=O}f(N,w);let L=d(P);return{pitch:N,d:w,off:a-(1-(L.y0+L.y1)/2)/2*t}},_=Array.from({length:c.n},(P,N)=>oe.nodePos(N)),m=_.map(P=>P.x),g=_.map(P=>P.z),x=.56*oe.dx,M=.5*oe.dx,y=(h?.4:1.15)*oe.s,S=Math.min(...m)-x,b=Math.max(...m)+x,v=Math.min(...g)-M,E=Math.max(...g)+M,C=[[S,0,v],[b,0,v],[S,0,E],[b,0,E],[S+x,y,v+M],[b-x,y,v+M]].map(u),A=null;for(let P=62;P>=48;P-=2){let N=p(C,Ka.degToRad(P));(!A||N.d<A.d*.94)&&(A=N)}gu=A;{let P=2.3*oe.s,N=.16*oe.dx;fu=h?{...gu}:p([[l.left-N,0,l.top-N],[l.right+N,0,l.top-N],[l.left-N,0,l.bottom+N],[l.right+N,0,l.bottom+N],[l.left,P,l.top],[l.right,P,l.top],[l.cx,2.6,l.top-3.2]].map(u),Ka.degToRad(46))}if(F_(0),An.position.copy(up),An.lookAt(Lr),yn){let P=Math.max(l.pw,l.pd)/2+1.2,N=yn.shadow.camera;rp.position.set(l.cx,0,l.cz),yn.position.set(l.cx-4,9,l.cz+5),N.left=-P,N.right=P,N.top=P,N.bottom=-P,N.near=1,N.far=30,N.updateProjectionMatrix()}}function DT(i,t){if(!ti||!mu||!oe)return;let e=i,n=Math.min(.05,(t||16)/1e3);fp==="auto"&&Ss!=="low"&&($i.skip>0?$i.skip--:($i.t+=t||16,$i.n++,$i.n>=75&&($i.t/$i.n>29?pp(U_[U_.indexOf(Ss)+1]):$i={t:0,n:0,skip:0}))),Cl.tick(n),en&&(o_(e,Ss!=="low"),en.cast.idle(e)),yi.forEach(s=>s.idle(e));for(let s of Nr.children){let r=s.userData.anim;if(r==="spin")s.rotation.y+=n*.9;else if(r==="pulse"){let o=1+.1*Math.sin(e*4);s.scale.set(s.userData.size*o,1,s.userData.size*o)}}de.pending&&CT(),F_(n),An.position.copy(up),N_.copy(Lr),wl.amp>.001&&An.position.add(new U((Math.random()-.5)*wl.amp,(Math.random()-.5)*wl.amp,(Math.random()-.5)*wl.amp)),An.lookAt(N_),qn.render(We,An)}function NT(i){if(ti){oe&&(We.remove(oe.group),oe.group.traverse(t=>{t.geometry&&t.geometry.dispose()})),yi.forEach(t=>{We.remove(t.group),t.dispose()}),yi.clear(),z_(),hp=i.A,oe=Jg(i),oe.A=i.A,en=y_({rect:oe.rect,floorY:oe.floorY,theme:i.theme,s:oe.s,classic:i.classic,boards:oe.A&&oe.A.boards||1}),oe.group.add(en.group),pu=en.group.getObjectByName("rig")||null;{let t=en.mood;We.background.set(t.bg),We.fog.color.set(t.bg),We.fog.near=t.fogNear,We.fog.far=t.fogFar,Al.color.set(t.hemiSky),Al.groundColor.set(t.hemiGround),Al.intensity=t.hemiI,yn.color.set(t.key),yn.intensity=t.keyI,We.environmentIntensity=t.env}We.add(oe.group),Ji=null,Zo(),Rl()}}function z_(){for(let i of Nr.children.slice())Nr.remove(i),i.material&&i.material.dispose(),i.geometry&&i.geometry!==O_&&i.geometry.dispose()}function qo(i,t,e,n){let s=new J(O_,new se({map:Wg(i),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1})),r=i==="dash"||i==="solid"||i==="last"&&e>oe.s;return r&&(s.material.depthTest=!0),s.scale.set(e,1,e),s.position.set(t.x,r?.27*oe.s:.12,t.z),s.userData={anim:n,size:e},s.renderOrder=20,Nr.add(s),s}function UT(i){if(sp=i,!ti||!oe)return;let{G:t}=i,e=new Set,n=oe.s,s=new Set(i.dim||[]);cp=new Set;for(let r of["player1","player2"])for(let o of t.players[r].tokens){let a=yi.get(o.id);a||(a=new cu(o,r,oe),yi.set(o.id,a),We.add(a.group)),e.add(o.id),cp.add(o.position),ae.killTweensOf([a.group.scale,a.group.position,a.tilt.position,a.tilt.scale]),a.group.visible=!0,a.group.scale.set(1,1,1),a.tilt.scale.set(1,1,1),a.group.rotation.z=0;let l=t.arena>1&&r===i.human?o.seat+1:0,c=t.skins?{...o,type:o.isPromoted?t.queens[r]:o.type,hasSpecialAbilities:!0}:o;a.setVisual(c,{xmas:!!t.xmas,veg:!!t.veg,awake:t.skins?!0:!!o.hasSpecialAbilities&&t.window>=i.awakeWindow,mine:l,classic:t.mode!=="evolutif"&&!t.skins,badge:t.badges&&!o.isPromoted&&["sniper","phantom_assassin","joker","lasso"].includes(o.type)?o.type:null});let h=i.sel&&i.sel.length&&o.position===i.sel[0];a.place(oe.nodePos(h&&i.selAt!==void 0?i.selAt:o.position)),a.setLift(h?.2*n:0),a.setDim(s.has(o.position))}for(let[r,o]of yi)e.has(r)||(We.remove(o.group),o.dispose(),yi.delete(r));z_();for(let r of i.movable||[])qo("dash",oe.nodePos(r),1.35*n,"spin");i.sel&&i.sel.length&&qo("solid",oe.nodePos(i.selAt!==void 0?i.selAt:i.sel[0]),1.4*n,null),lp=new Set([...i.hints||[],...i.targets||[],...i.movable||[]]);for(let r of i.hints||[])qo("hint",oe.nodePos(r),1.45*n,"pulse");for(let r of i.targets||[])qo("target",oe.nodePos(r),1.65*n,"pulse");if(i.last&&i.last.length>1){let r=i.last[i.last.length-1],o=["player1","player2"].find(h=>t.players[h].tokens.some(u=>u.position===r)),a=o==="player1"?8364799:o==="player2"?16753756:15854815,l=new se({color:a,transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new se({color:724242,transparent:!0,opacity:.7,depthTest:!1,depthWrite:!1,toneMapped:!1});for(let h=0;h+1<i.last.length;h++){let u=oe.nodePos(i.last[h]),d=oe.nodePos(i.last[h+1]),f=u.distanceTo(d),p=Math.max(2,Math.round(f/(.3*n)));for(let _=1;_<p;_++)for(let[m,g,x]of[[c,.095,17],[l,.065,18]]){let M=new J(new _n(g*n,14).rotateX(-Math.PI/2),m);M.position.lerpVectors(u,d,_/p),M.position.y=.09,M.renderOrder=x,Nr.add(M)}}qo("last",oe.nodePos(i.last[0]),.62*n,null).material.color.set(a),o&&qo("last",oe.nodePos(r),1.42*n,null).material.color.set(a)}}var lp=new Set;function Tl(i,t,e){let n=null,s=e;for(let r=0;r<hp.n;r++){let o=oe.nodePos(r),a=Math.hypot((i-o.x)/oe.dx,(t-o.z)/oe.dz);a<s&&(s=a,n=r)}return n}var cp=new Set,OT=new Yn(new U(0,1,0),-.4);function FT(i){if(!ti||!oe||!Dr.onNode)return;let t=qn.domElement.getBoundingClientRect();D_.set((i.x-t.left)/t.width*2-1,-((i.y-t.top)/t.height)*2+1),uu.setFromCamera(D_,An);let e=new U,n=new U,s=uu.ray.intersectPlane(TT,e),r=uu.ray.intersectPlane(OT,n),o=null;if(s){let c=Tl(e.x,e.z,.3);c!==null&&lp.has(c)&&(o=c)}let a=[...yi.values()].filter(c=>c.group.visible&&c.model).map(c=>c.model),l=uu.intersectObjects(a,!0)[0];if(o===null&&l){let c=l.object;for(;c&&c.parent&&!c.userData.pieceId;)c=c.parent;if(c&&c.userData.pieceId){let h=yi.get(c.userData.pieceId);h&&(o=Tl(h.group.position.x,h.group.position.z,.5))}}if(o===null&&s){let c=Tl(e.x,e.z,.45);c!==null&&lp.has(c)&&(o=c)}if(o===null&&r){let c=Tl(n.x,n.z,.55);c!==null&&cp.has(c)&&(o=c)}o===null&&s&&(o=Tl(e.x,e.z,.62)),window.__pick={node:o},o!==null&&($s.tick(),Dr.onNode(o))}function BT(i,t,e){if(!ti||!oe){e();return}let n=t.turn,s=i.caps&&i.caps.length;Cl.move(i,t,e),s&&en&&setTimeout(()=>{en&&(en.cast.capture(n),$s.crowd(),iu(en.crowds.filter(r=>r),.5),setTimeout(()=>en&&iu(en.crowds,0),1800))},650)}function zT(i,t){en&&en.cast[i]&&en.cast[i](t)}function kT(i){!ti||!en||!i||($s.cheer(),!B_()&&en.figures.length&&(Zo(),de.tl=ae.to(de,{w:1,duration:1.1,ease:"power2.inOut"})),en.cast.win(i),iu(en.crowds,1))}function HT(i){ti&&oe&&Cl.puff(oe.nodePos(i))}function GT(i,t){if(!ti||!oe||!sp)return;let e=null;for(let n of["player1","player2"]){let s=sp.G.players[n].tokens.find(r=>r.position===i);s&&(e=yi.get(s.id))}Cl.promote(e,oe.nodePos(i),t)}function VT(i){mu=!!i&&ti,mu&&(Ji=null,Rl())}function WT(){return ti}function XT(i){if(fp=i,i==="auto"){$i={t:0,n:0,skip:90};return}pp(i)}function qT(){return{mode:fp,level:Ss}}function YT(i){$s[i]&&$s[i]()}function ZT(){return{scene:We,camera:An,pieces:yi,arena:oe,renderer:qn}}window.Dames3D=mp;})();
