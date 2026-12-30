(()=>{var af=0,ah=1,of=2;var Os=1,cf=2,Er=3,us=0,pn=1,be=2,wi=0,Ir=1,oh=2,ch=3,lh=4,Ai=5;var Bs=100,lf=101,hf=102,uf=103,ff=104,df=200,Qn=201,pf=202,mf=203,hh=204,Gi=205,gf=206,xf=207,vf=208,_f=209,yf=210,bf=211,Mf=212,Sf=213,Tf=214,Eo=0,Io=1,Co=2,mr=3,Ro=4,Do=5,Po=6,Lo=7,cc=0,wf=1,Af=2,Hn=0,uh=1,fh=2,dh=3,ph=4,mh=5,gh=6,xh=7;var vh=300,fs=301,zs=302,lc=303,hc=304,Aa=306,gr=1e3,xi=1001,No=1002,Ye=1003,Ef=1004;var Ea=1005;var en=1006,uc=1007;var ds=1008;var Pn=1009,_h=1010,yh=1011,Cr=1012,fc=1013,ci=1014,ti=1015,An=1016,dc=1017,pc=1018,Rr=1020,bh=35902,Mh=35899,Sh=1021,Th=1022,Ln=1023,_i=1026,ps=1027,mc=1028,gc=1029,ms=1030,xc=1031;var vc=1033,Ia=33776,Ca=33777,Ra=33778,Da=33779,_c=35840,yc=35841,bc=35842,Mc=35843,Sc=36196,Tc=37492,wc=37496,Ac=37488,Ec=37489,Pa=37490,Ic=37491,Cc=37808,Rc=37809,Dc=37810,Pc=37811,Lc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,La=36285,jc=36286;var ta=2300,Uo=2301,To=2302,Zl=2303,Jl=2400,$l=2401,Kl=2402;var If=3200,Na=3201;var Ua=0,Cf=1,Wn="",rn="srgb",ea="srgb-linear",na="linear",Ae="srgb";var wo=7680;var Rf=519,Df=512,Pf=513,Lf=514,Zc=515,Nf=516,Uf=517,Jc=518,Ff=519,Of=35044,Vi=35048;var wh="300 es",ai=2e3,xr=2001;function T0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=vr("canvas");return i.style.display="block",i}var Cu={},_r=null;function Ah(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=zf(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=zf(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Cs(...i){let t=i.join(" ");t in Cu||(Cu[t]=!0,$t(...i))}function kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gf={[Eo]:Io,[Co]:Po,[Ro]:Lo,[mr]:Do,[Io]:Eo,[Po]:Co,[Lo]:Ro,[Do]:mr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,Fo=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function A0(i,t){return(i%t+t)%t}function Tl(i,t,e){return(1-e)*i+e*t}function Wr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var ut=Ph,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==h||u!==m){let g=c*f+l*h+u*m+d*x;g<0&&(f=-f,h=-h,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);p=Math.sin(p*v)/M,o=Math.sin(o*v)/M,c=c*p+f*o,l=l*p+h*o,u=u*p+m*o,d=d*p+x*o}else{c=c*p+f*o,l=l*p+h*o,u=u*p+m*o,d=d*p+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],h=r[a+2],m=r[a+3];return t[e]=o*m+u*d+c*h-l*f,t[e+1]=c*m+u*f+l*d-o*h,t[e+2]=l*m+u*h+o*f-c*d,t[e+3]=u*m-o*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),h=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"YZX":this._x=f*u*d+l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d-f*h*m;break;case"XZY":this._x=f*u*d-l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d+f*h*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var N=Lh,wl=new N,Ru=new dn,Nh=class Nh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],M=s[4],_=s[7],b=s[2],S=s[5],T=s[8];return r[0]=a*x+o*v+c*b,r[3]=a*g+o*M+c*S,r[6]=a*p+o*_+c*T,r[1]=l*x+u*v+d*b,r[4]=l*g+u*M+d*S,r[7]=l*p+u*_+d*T,r[2]=f*x+h*v+m*b,r[5]=f*g+h*M+m*S,r[8]=f*p+h*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,h=l*r-a*c,m=e*d+n*f+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var ee=Nh,Al=new ee,Du=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Du,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Du,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ge=E0();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=vr("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I0=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var C0=0,Il=new N,un=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=en,a=ds,o=Ln,c=Pn,l=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Dr(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=vh;un.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(h+1)/2,b=(p+1)/2,S=(u+f)/4,T=(d+x)/4,y=(m+g)/4;return M>_&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=T/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var re=Uh,Bo=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new un(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,a,o,c,l,u,d,f,h,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,f,h,m,x,g)}set(t,e,n,s,r,a,o,c,l,u,d,f,h,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,m=o*u,x=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+h*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,h=c*d,m=l*u,x=l*d;e[0]=f+x*o,e[4]=m*o-h,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,h=c*d,m=l*u,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=m+h*o,e[1]=h+m*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,h=a*d,m=o*u,x=o*d;e[0]=c*u,e[4]=m*l-h,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=h*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,h=a*l,m=o*c,x=o*l;e[0]=c*u,e[4]=x-f*d,e[8]=m*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=h*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,h=a*l,m=o*c,x=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+x,e[5]=a*u,e[9]=h*d-m,e[2]=m*d-h,e[6]=o*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,D0)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(n,On),Ji.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(n,On)),Ji.normalize(),eo.crossVectors(On,Ji),s[0]=Ji.x,s[4]=eo.x,s[8]=On.x,s[1]=Ji.y,s[5]=eo.y,s[9]=On.y,s[2]=Ji.z,s[6]=eo.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],M=n[7],_=n[11],b=n[15],S=s[0],T=s[4],y=s[8],w=s[12],E=s[1],C=s[5],R=s[9],F=s[13],D=s[2],U=s[6],k=s[10],O=s[14],L=s[3],V=s[7],X=s[11],J=s[15];return r[0]=a*S+o*E+c*D+l*L,r[4]=a*T+o*C+c*U+l*V,r[8]=a*y+o*R+c*k+l*X,r[12]=a*w+o*F+c*O+l*J,r[1]=u*S+d*E+f*D+h*L,r[5]=u*T+d*C+f*U+h*V,r[9]=u*y+d*R+f*k+h*X,r[13]=u*w+d*F+f*O+h*J,r[2]=m*S+x*E+g*D+p*L,r[6]=m*T+x*C+g*U+p*V,r[10]=m*y+x*R+g*k+p*X,r[14]=m*w+x*F+g*O+p*J,r[3]=v*S+M*E+_*D+b*L,r[7]=v*T+M*C+_*U+b*V,r[11]=v*y+M*R+_*k+b*X,r[15]=v*w+M*F+_*O+b*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],m=t[3],x=t[7],g=t[11],p=t[15],v=c*h-l*f,M=o*h-l*d,_=o*f-c*d,b=a*h-l*u,S=a*f-c*u,T=a*d-o*u;return e*(x*v-g*M+p*_)-n*(m*v-g*b+p*S)+s*(m*M-x*b+p*T)-r*(m*_-x*S+g*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=e*o-n*a,M=e*c-s*a,_=e*l-r*a,b=n*c-s*o,S=n*l-r*o,T=s*l-r*c,y=u*x-d*m,w=u*g-f*m,E=u*p-h*m,C=d*g-f*x,R=d*p-h*x,F=f*p-h*g,D=v*F-M*R+_*C+b*E-S*w+T*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*F-c*R+l*C)*U,t[1]=(s*R-n*F-r*C)*U,t[2]=(x*T-g*S+p*b)*U,t[3]=(f*S-d*T-h*b)*U,t[4]=(c*E-a*F-l*w)*U,t[5]=(e*F-s*E+r*w)*U,t[6]=(g*_-m*T-p*M)*U,t[7]=(u*T-f*_+h*M)*U,t[8]=(a*R-o*E+l*y)*U,t[9]=(n*E-e*R-r*y)*U,t[10]=(m*S-x*_+p*v)*U,t[11]=(d*_-u*S-h*v)*U,t[12]=(o*w-a*C-c*y)*U,t[13]=(e*C-n*w+s*y)*U,t[14]=(x*M-m*b-g*v)*U,t[15]=(u*b-d*M+f*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,h=r*u,m=r*d,x=a*u,g=a*d,p=o*d,v=c*l,M=c*u,_=c*d,b=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*b,s[1]=(h+_)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(h-_)*S,s[5]=(1-(f+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+M)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),c=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let l=1/a,u=1/o,d=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ai,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ai)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ai)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===xr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var ce=oc,tr=new N,ni=new ce,R0=new N(0,0,0),D0=new N(1,1,1),Ji=new N,eo=new N,On=new N,Lu=new ce,Nu=new dn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Uu=new N,er=new dn,Pi=new ce,no=new N,Xr=new N,L0=new N,N0=new dn,Fu=new N(1,0,0),Ou=new N(0,1,0),Bu=new N(0,0,1),zu={type:"added"},U0={type:"removed"},nr={type:"childadded",child:null},Cl={type:"childremoved",child:null},_n=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new vn,n=new dn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ee}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Xr,no,this.up):Pi.lookAt(no,Xr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Pi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),nr.child=t,this.dispatchEvent(nr),nr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,N0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new N(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&f>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},io={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=A0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ge.workingToColorSpace(xn.copy(this),t),Math.round(fe(xn.r*255,0,255))*65536+Math.round(fe(xn.g*255,0,255))*256+Math.round(fe(xn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=rn){ge.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(io);let n=Tl($i.h,io.h,e),s=Tl($i.s,io.s,e),r=Tl($i.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qt;qt.NAMES=Vf;var Rs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new N,Li=new N,Dl=new N,Ni=new N,ir=new N,sr=new N,ku=new N,Pl=new N,Ll=new N,Nl=new N,Ul=new re,Fl=new re,Ol=new re,es=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Li.subVectors(n,e),Dl.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Li),c=ii.dot(Dl),l=Li.dot(Li),u=Li.dot(Dl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Li.subVectors(t,e),ii.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ii.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),Pl.subVectors(t,n);let c=ir.dot(Pl),l=sr.dot(Pl);if(c<=0&&l<=0)return e.copy(n);Ll.subVectors(t,s);let u=ir.dot(Ll),d=sr.dot(Ll);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ir,a);Nl.subVectors(t,r);let h=ir.dot(Nl),m=sr.dot(Nl);if(m>=0&&h<=m)return e.copy(r);let x=h*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(sr,o);let g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return ku.subVectors(r,s),o=(d-u)/(d-u+(h-m)),e.copy(s).addScaledVector(ku,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),ro.subVectors(this.max,qr),rr.subVectors(t.a,qr),ar.subVectors(t.b,qr),or.subVectors(t.c,qr),Ki.subVectors(ar,rr),Qi.subVectors(or,ar),ws.subVectors(rr,or);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-ws.z,ws.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,ws.z,0,-ws.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-ws.y,ws.x,0];return!Bl(e,rr,ar,or,ro)||(e=[1,0,0,0,1,0,0,0,1],!Bl(e,rr,ar,or,ro))?!1:(ao.crossVectors(Ki,Qi),e=[ao.x,ao.y,ao.z],Bl(e,rr,ar,or,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new N,new N,new N,new N,new N,new N,new N,new N],si=new N,so=new bi,rr=new N,ar=new N,or=new N,Ki=new N,Qi=new N,ws=new N,qr=new N,ro=new N,ao=new N,As=new N;function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=t.dot(As),l=e.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var tn=new N,oo=new ut,O0=0,xe=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ra=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new bi,Yr=new N,zl=new N,ns=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(zl)),this.expandByPoint(Yr.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z0=0,Kn=new ce,kl=new _n,cr=new N,Bn=new bi,jr=new bi,hn=new N,me=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Bn.min,jr.min),Bn.expandByPoint(hn),hn.addVectors(Bn.max,jr.max),Bn.expandByPoint(hn)):(Bn.expandByPoint(jr.min),Bn.expandByPoint(jr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)hn.fromBufferAttribute(o,l),c&&(cr.fromBufferAttribute(t,l),hn.add(cr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new N,c[y]=new N;let l=new N,u=new N,d=new N,f=new ut,h=new ut,m=new ut,x=new N,g=new N;function p(y,w,E){l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,y),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),u.sub(l),d.sub(l),h.sub(f),m.sub(f);let C=1/(h.x*m.y-m.x*h.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(C),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(C),o[y].add(x),o[w].add(x),o[E].add(x),c[y].add(g),c[w].add(g),c[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let y=0,w=v.length;y<w;++y){let E=v[y],C=E.start,R=E.count;for(let F=C,D=C+R;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new N,_=new N,b=new N,S=new N;function T(y){b.fromBufferAttribute(s,y),S.copy(b);let w=o[y];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(S,w);let C=_.dot(c[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,C)}for(let y=0,w=v.length;y<w;++y){let E=v[y],C=E.start,R=E.count;for(let F=C,D=C+R;F<D;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,d=new N;if(t)for(let f=0,h=t.count;f<h;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[h++]}return new xe(f,u,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=t(f,n);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new N,k0=new N,G0=new ee,ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gl.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G0.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},V0=0,Bi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Ir,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=Gi,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new N,Vl=new N,co=new N,lo=new N,ko=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=lo.dot(this.direction),c=-lo.dot(co),l=lo.lengthSq(),u=Math.abs(1-a*a),d,f,h,m;if(u>0)if(d=a*c-o,f=a*o-c,m=r*u,d>=0)if(f>=-m)if(f<=m){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vl).addScaledVector(co,f),h}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(c),b=Math.abs(l),S=Math.abs(u),T,y,w,E,C,R,F,D,U,k,O,L;if(_>=b&&_>=S?(w=c,R=d,U=m,L=p,c>=0?(T=l,y=u,E=f,C=h,F=x,D=g,k=v,O=M):(T=u,y=l,E=h,C=f,F=g,D=x,k=M,O=v)):b>=S?(w=l,R=f,U=x,L=v,l>=0?(T=u,y=c,E=h,C=d,F=g,D=m,k=M,O=p):(T=c,y=u,E=d,C=h,F=m,D=g,k=p,O=M)):(w=u,R=h,U=g,L=M,u>=0?(T=c,y=l,E=d,C=f,F=m,D=x,k=p,O=v):(T=l,y=c,E=f,C=d,F=x,D=m,k=v,O=p)),w===0)return null;let V=T/w,X=y/w,J=1/w,_t=E-V*R,bt=C-X*R,Wt=F-V*U,Jt=D-X*U,se=k-V*L,Q=O-X*L,it=se*Jt-Q*Wt,mt=_t*Q-bt*se,Bt=Wt*bt-Jt*_t;if(s){if(it<0||mt<0||Bt<0)return null}else if((it<0||mt<0||Bt<0)&&(it>0||mt>0||Bt>0))return null;let xt=it+mt+Bt;if(xt===0)return null;let kt=J*(it*R+mt*U+Bt*L);return(xt>0?kt<0:kt>0)?null:this.at(kt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new ce,Es=new ko,ho=new ns,Vu=new N,uo=new N,fo=new N,po=new N,Hl=new N,mo=new N,Hu=new N,go=new N,Qt=class extends _n{constructor(t=new me,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Hl.fromBufferAttribute(d,t),a?mo.addScaledVector(Hl,u):mo.addScaledVector(Hl.sub(e),u))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(ho.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ho,Vu)===null||Es.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),M=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=v,b=M;_<b;_+=3){let S=o.getX(_),T=o.getX(_+1),y=o.getX(_+2);s=xo(this,p,t,n,l,u,d,S,T,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=xo(this,a,t,n,l,u,d,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let _=v,b=M;_<b;_+=3){let S=_,T=_+1,y=_+2;s=xo(this,p,t,n,l,u,d,S,T,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let v=g,M=g+1,_=g+2;s=xo(this,a,t,n,l,u,d,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function H0(i,t,e,n,s,r,a,o){let c;if(t.side===pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===us,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,uo),i.getVertexPosition(c,fo),i.getVertexPosition(l,po);let u=H0(i,t,e,n,uo,fo,po,Hu);if(u){let d=new N;es.getBarycoord(Hu,uo,fo,po,d),s&&(u.uv=es.getInterpolatedAttribute(s,o,c,l,d,new ut)),r&&(u.uv1=es.getInterpolatedAttribute(r,o,c,l,d,new ut)),a&&(u.normal=es.getInterpolatedAttribute(a,o,c,l,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};es.getNormal(uo,fo,po,f.normal),u.face=f,u.barycoord=d}return u}var Ds=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ye,u=Ye,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new ce,Wu=new ce,vo=[],Xu=new bi,W0=new ce,Zr=new Qt,Jr=new ns,zn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Xu.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Jr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Wu.multiplyMatrices(n,lr),Zr.matrixWorld=Wu,Zr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let c=vo[a];c.instanceId=r,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,mc,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new ns,X0=new ut(.5,.5),_o=new N,Mr=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-a,h-u,p-m,b-v).normalize(),s[1].setComponents(l+a,h+u,p+m,b+v).normalize(),s[2].setComponents(l+o,h+d,p+x,b+M).normalize(),s[3].setComponents(l-o,h-d,p-x,b-M).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,h-f,p-g,b-_).normalize();else if(s[4].setComponents(l-c,h-f,p-g,b-_).normalize(),e===ai)s[5].setComponents(l+c,h+f,p+g,b+_).normalize();else if(e===xr)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=X0.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oa=class extends un{constructor(t=[],e=fs,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ps=class extends un{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends un{constructor(t,e,n=ci,s,r,a,o=Ye,c=Ye,l,u=_i,d=1){if(u!==_i&&u!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends is{constructor(t,e=ci,n=fs,s,r,a=Ye,o=Ye,c,l=_i){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,h=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function m(x,g,p,v,M,_,b,S,T,y,w){let E=_/T,C=b/y,R=_/2,F=b/2,D=S/2,U=T+1,k=y+1,O=0,L=0,V=new N;for(let X=0;X<k;X++){let J=X*C-F;for(let _t=0;_t<U;_t++){let bt=_t*E-R;V[x]=bt*v,V[g]=J*M,V[p]=D,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=S>0?1:-1,u.push(V.x,V.y,V.z),d.push(_t/T),d.push(1-X/y),O+=1}}for(let X=0;X<y;X++)for(let J=0;J<T;J++){let _t=f+J+U*X,bt=f+J+U*(X+1),Wt=f+(J+1)+U*(X+1),Jt=f+(J+1)+U*X;c.push(_t,bt,Jt),c.push(bt,Wt,Jt),L+=6}o.addGroup(h,L,w),h+=L,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var He=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(h,2));function v(){let _=new N,b=new N,S=0,T=(e-t)/n;for(let y=0;y<=r;y++){let w=[],E=y/r,C=E*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,D=F*c+o,U=Math.sin(D),k=Math.cos(D);b.x=C*U,b.y=-E*n+g,b.z=C*k,d.push(b.x,b.y,b.z),_.set(U,T,k).normalize(),f.push(_.x,_.y,_.z),h.push(F,1-E),w.push(m++)}x.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let E=x[w][y],C=x[w+1][y],R=x[w+1][y+1],F=x[w][y+1];(t>0||w!==0)&&(u.push(E,C,F),S+=3),(e>0||w!==r-1)&&(u.push(C,R,F),S+=3)}l.addGroup(p,S,0),p+=S}function M(_){let b=m,S=new ut,T=new N,y=0,w=_===!0?t:e,E=_===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*E,0),f.push(0,E,0),h.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let D=R/s*c+o,U=Math.cos(D),k=Math.sin(D);T.x=w*k,T.y=g*E,T.z=w*U,d.push(T.x,T.y,T.z),f.push(0,E,0),S.x=U*.5+.5,S.y=k*.5*E+.5,h.push(S.x,S.y),m++}for(let R=0;R<s;R++){let F=b+R,D=C+R;_===!0?u.push(D,D+1,F):u.push(D+1,D,F),y+=3}l.addGroup(p,y,_===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new N,_=new N,b=new N;for(let S=0;S<e.length;S+=3)h(e[S+0],M),h(e[S+1],_),h(e[S+2],b),c(M,_,b,v)}function c(v,M,_,b){let S=b+1,T=[];for(let y=0;y<=S;y++){T[y]=[];let w=v.clone().lerp(_,y/S),E=M.clone().lerp(_,y/S),C=S-y;for(let R=0;R<=C;R++)R===0&&y===S?T[y][R]=w:T[y][R]=w.clone().lerp(E,R/C)}for(let y=0;y<S;y++)for(let w=0;w<2*(S-y)-1;w++){let E=Math.floor(w/2);w%2===0?(f(T[y][E+1]),f(T[y+1][E]),f(T[y][E])):(f(T[y][E+1]),f(T[y+1][E+1]),f(T[y+1][E]))}}function l(v){let M=new N;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let v=new N;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(_,1-b)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],b=a[v+4],S=Math.max(M,_,b),T=Math.min(M,_,b);S>.9&&T<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){let v=new N,M=new N,_=new N,b=new N,S=new ut,T=new ut,y=new ut;for(let w=0,E=0;w<r.length;w+=9,E+=6){v.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),b.copy(v).add(M).add(_).divideScalar(3);let C=g(b);x(S,E+0,v,C),x(T,E+2,M,C),x(y,E+4,_,C)}}function x(v,M,_,b){b<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Si=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,h=(a-u)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new ce;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(fe(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,h*=u,s(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qu=new N,Yu=new N,Wl=new Eh,Xl=new Eh,ql=new Eh,oi=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Yu.subVectors(s[0],s[1]).add(s[0]),l=Yu);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wl.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,m,x,g),Xl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,m,x,g),ql.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Xl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),ql.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function q0(i,t){let e=1-i;return e*e*t}function Y0(i,t){return 2*(1-i)*i*t}function j0(i,t){return i*i*t}function Kr(i,t,e,n){return q0(i,t)+Y0(i,e)+j0(i,n)}function Z0(i,t){let e=1-i;return e*e*e*t}function J0(i,t){let e=1-i;return 3*e*e*i*t}function $0(i,t){return 3*(1-i)*i*i*t}function K0(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return Z0(i,t)+J0(i,e)+$0(i,n)+K0(i,s)}var ha=class extends kn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends kn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends kn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends kn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends kn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends kn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y),Kr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ju(o,c.x,l.x,u.x,d.x),ju(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:oi,CubicBezierCurve:ha,CubicBezierCurve3:Ho,EllipseCurve:Sr,LineCurve:ua,LineCurve3:Wo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:da,SplineCurve:pa}),qo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xo[s.type]().fromJSON(s))}return this}},ma=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ha(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends ma{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}};function Q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=sp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,d=c;for(let f=e;f<s;f+=e){let h=i[f],m=i[f+1];h<o&&(o=h),m<c&&(c=m),h>u&&(u=h),m>d&&(d=m)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ga(r,a,e,o,c,l,0),a}function Hf(i,t,e,n,s){let r;if(s===mp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zu(a/n|0,i[a],i[a+1],r);return r&&Tr(r,r.next)&&(va(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ep(i,n,s,r):tp(i)){t.push(c.i,i.i,l.i),va(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=np(Ls(i),t),ga(i,t,e,n,s,r,2)):a===2&&ip(i,t,e,n,s,r):ga(Ls(i),t,e,n,s,r,1);break}}}function tp(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),h=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&$r(s,o,r,c,a,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ep(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,f=a.y,h=Math.min(o,c,l),m=Math.min(u,d,f),x=Math.max(o,c,l),g=Math.max(u,d,f),p=Ql(h,m,t,e,n),v=Ql(x,g,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&$r(o,u,c,d,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&$r(o,u,c,d,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&$r(o,u,c,d,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&$r(o,u,c,d,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&Xf(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function ip(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fp(a,o)){let c=qf(a,o);a=Ls(a,a.next),c=Ls(c,c.next),ga(a,t,e,n,s,r,0),ga(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Hf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(up(l))}s.sort(rp);for(let r=0;r<s.length;r++)e=ap(s[r],e);return e}function rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ap(i,t){let e=op(i,t);if(!e)return t;let n=qf(e,i);return Ls(n,n.next),Ls(e,e.next)}function op(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Wf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&cp(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function cp(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function lp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $r(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Wf(i,t,e,n,s,r,a,o)}function fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dp(i,t)&&(xa(i,t)&&xa(t,i)&&pp(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Tr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){let s=bo(Ve(i,t,e)),r=bo(Ve(i,t,n)),a=bo(Ve(e,n,i)),o=bo(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||a===0&&yo(e,i,n)||o===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function dp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qf(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zu(i,t,e,n){let s=th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eh=class{static triangulate(t,e,n=2){return Q0(t,e,n)}},vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),$u(n,t);let a=t.length;e.forEach(Ju);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,$u(n,e[c]);let o=eh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends me{constructor(t=new Gn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gp,M,_=!1,b,S,T,y;if(p){M=p.getSpacedPoints(u),_=!0,f=!1;let at=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,at),S=new N,T=new N,y=new N}f||(g=0,h=0,m=0,x=0);let w=o.extractPoints(l),E=w.shape,C=w.holes;if(!vi.isClockWise(E)){E=E.reverse();for(let at=0,ft=C.length;at<ft;at++){let dt=C[at];vi.isClockWise(dt)&&(C[at]=dt.reverse())}}function F(at){let dt=10000000000000001e-36,pt=at[0];for(let yt=1;yt<=at.length;yt++){let jt=yt%at.length,Yt=at[jt],te=Yt.x-pt.x,ie=Yt.y-pt.y,B=te*te+ie*ie,Me=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(pt.x),Math.abs(pt.y)),de=dt*Me*Me;if(B<=de){at.splice(jt,1),yt--;continue}pt=Yt}}F(E),C.forEach(F);let D=C.length,U=E;for(let at=0;at<D;at++){let ft=C[at];E=E.concat(ft)}function k(at,ft,dt){return ft||Kt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(ft,dt)}let O=E.length;function L(at,ft,dt){let pt,yt,jt,Yt=at.x-ft.x,te=at.y-ft.y,ie=dt.x-at.x,B=dt.y-at.y,Me=Yt*Yt+te*te,de=Yt*B-te*ie;if(Math.abs(de)>Number.EPSILON){let P=Math.sqrt(Me),A=Math.sqrt(ie*ie+B*B),W=ft.x-te/P,Z=ft.y+Yt/P,tt=dt.x-B/A,gt=dt.y+ie/A,vt=((tt-W)*B-(gt-Z)*ie)/(Yt*B-te*ie);pt=W+Yt*vt-at.x,yt=Z+te*vt-at.y;let nt=pt*pt+yt*yt;if(nt<=2)return new ut(pt,yt);jt=Math.sqrt(nt/2)}else{let P=!1;Yt>Number.EPSILON?ie>Number.EPSILON&&(P=!0):Yt<-Number.EPSILON?ie<-Number.EPSILON&&(P=!0):Math.sign(te)===Math.sign(B)&&(P=!0),P?(pt=-te,yt=Yt,jt=Math.sqrt(Me)):(pt=Yt,yt=te,jt=Math.sqrt(Me/2))}return new ut(pt/jt,yt/jt)}let V=[];for(let at=0,ft=U.length,dt=ft-1,pt=at+1;at<ft;at++,dt++,pt++)dt===ft&&(dt=0),pt===ft&&(pt=0),V[at]=L(U[at],U[dt],U[pt]);let X=[],J,_t=V.concat();for(let at=0,ft=D;at<ft;at++){let dt=C[at];J=[];for(let pt=0,yt=dt.length,jt=yt-1,Yt=pt+1;pt<yt;pt++,jt++,Yt++)jt===yt&&(jt=0),Yt===yt&&(Yt=0),J[pt]=L(dt[pt],dt[jt],dt[Yt]);X.push(J),_t=_t.concat(J)}let bt;if(g===0)bt=vi.triangulateShape(U,C);else{let at=[],ft=[];for(let dt=0;dt<g;dt++){let pt=dt/g,yt=h*Math.cos(pt*Math.PI/2),jt=m*Math.sin(pt*Math.PI/2)+x;for(let Yt=0,te=U.length;Yt<te;Yt++){let ie=k(U[Yt],V[Yt],jt);mt(ie.x,ie.y,-yt),pt===0&&at.push(ie)}for(let Yt=0,te=D;Yt<te;Yt++){let ie=C[Yt];J=X[Yt];let B=[];for(let Me=0,de=ie.length;Me<de;Me++){let P=k(ie[Me],J[Me],jt);mt(P.x,P.y,-yt),pt===0&&B.push(P)}pt===0&&ft.push(B)}}bt=vi.triangulateShape(at,ft)}let Wt=bt.length,Jt=m+x;for(let at=0;at<O;at++){let ft=f?k(E[at],_t[at],Jt):E[at];_?(T.copy(b.normals[0]).multiplyScalar(ft.x),S.copy(b.binormals[0]).multiplyScalar(ft.y),y.copy(M[0]).add(T).add(S),mt(y.x,y.y,y.z)):mt(ft.x,ft.y,0)}for(let at=1;at<=u;at++)for(let ft=0;ft<O;ft++){let dt=f?k(E[ft],_t[ft],Jt):E[ft];_?(T.copy(b.normals[at]).multiplyScalar(dt.x),S.copy(b.binormals[at]).multiplyScalar(dt.y),y.copy(M[at]).add(T).add(S),mt(y.x,y.y,y.z)):mt(dt.x,dt.y,d/u*at)}for(let at=g-1;at>=0;at--){let ft=at/g,dt=h*Math.cos(ft*Math.PI/2),pt=m*Math.sin(ft*Math.PI/2)+x;for(let yt=0,jt=U.length;yt<jt;yt++){let Yt=k(U[yt],V[yt],pt);mt(Yt.x,Yt.y,d+dt)}for(let yt=0,jt=C.length;yt<jt;yt++){let Yt=C[yt];J=X[yt];for(let te=0,ie=Yt.length;te<ie;te++){let B=k(Yt[te],J[te],pt);_?mt(B.x,B.y+M[u-1].y,M[u-1].x+dt):mt(B.x,B.y,d+dt)}}}se(),Q();function se(){let at=s.length/3;if(f){let ft=0,dt=O*ft;for(let pt=0;pt<Wt;pt++){let yt=bt[pt];Bt(yt[2]+dt,yt[1]+dt,yt[0]+dt)}ft=u+g*2,dt=O*ft;for(let pt=0;pt<Wt;pt++){let yt=bt[pt];Bt(yt[0]+dt,yt[1]+dt,yt[2]+dt)}}else{for(let ft=0;ft<Wt;ft++){let dt=bt[ft];Bt(dt[2],dt[1],dt[0])}for(let ft=0;ft<Wt;ft++){let dt=bt[ft];Bt(dt[0]+O*u,dt[1]+O*u,dt[2]+O*u)}}n.addGroup(at,s.length/3-at,0)}function Q(){let at=s.length/3,ft=0;it(U,ft),ft+=U.length;for(let dt=0,pt=C.length;dt<pt;dt++){let yt=C[dt];it(yt,ft),ft+=yt.length}n.addGroup(at,s.length/3-at,1)}function it(at,ft){let dt=at.length;for(;--dt>=0;){let pt=dt,yt=dt-1;yt<0&&(yt=at.length-1);for(let jt=0,Yt=u+g*2;jt<Yt;jt++){let te=O*jt,ie=O*(jt+1),B=ft+pt+te,Me=ft+yt+te,de=ft+yt+ie,P=ft+pt+ie;xt(B,Me,de,P)}}}function mt(at,ft,dt){c.push(at),c.push(ft),c.push(dt)}function Bt(at,ft,dt){kt(at),kt(ft),kt(dt);let pt=s.length/3,yt=v.generateTopUV(n,s,pt-3,pt-2,pt-1);Ee(yt[0]),Ee(yt[1]),Ee(yt[2])}function xt(at,ft,dt,pt){kt(at),kt(ft),kt(pt),kt(ft),kt(dt),kt(pt);let yt=s.length/3,jt=v.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);Ee(jt[0]),Ee(jt[1]),Ee(jt[3]),Ee(jt[1]),Ee(jt[2]),Ee(jt[3])}function kt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Ee(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xo[s.type]().fromJSON(s)),new i(n,t.options)}},gp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],h=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-d),new ut(f,1-m),new ut(x,1-p)]:[new ut(o,1-c),new ut(u,1-d),new ut(h,1-m),new ut(g,1-p)]}};function xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ss=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ns=class i extends me{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/e,d=new N,f=new ut,h=new N,m=new N,x=new N,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-g,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-g,h.z=p*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(m)}for(let v=0;v<=e;v++){let M=n+v*u*s,_=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*_,d.y=t[S].y,d.z=t[S].x*b,a.push(d.x,d.y,d.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let T=c[3*S+0]*_,y=c[3*S+1],w=c[3*S+0]*b;l.push(T,y,w)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,b=_,S=_+t.length,T=_+t.length+1,y=_+1;r.push(b,S,y),r.push(T,y,S)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var $e=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,h=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let v=p*f-a;for(let M=0;M<l;M++){let _=M*d-r;m.push(_,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let M=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),S=v+1+l*p;h.push(M,_,S),h.push(_,b,S)}this.setIndex(h),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class i extends me{constructor(t=new Gn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(r,3)),this.setAttribute("uv",new Lt(a,2));function l(u){let d=s.length/3,f=u.extractPoints(e),h=f.shape,m=f.holes;vi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];vi.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=vi.triangulateShape(h,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];h=h.concat(v)}for(let g=0,p=h.length;g<p;g++){let v=h[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],M=v[0]+d,_=v[1]+d,b=v[2]+d;n.push(M,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var We=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new N,f=new N,h=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=a+M*o,b=t*Math.cos(_),S=Math.sqrt(t*t-b*b),T=0;p===0&&a===0?T=.5/e:p===n&&c===Math.PI&&(T=-.5/e);for(let y=0;y<=e;y++){let w=y/e,E=s+w*r;d.x=-S*Math.cos(E),d.y=b,d.z=S*Math.sin(E),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(w+T,1-M),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let M=u[p][v+1],_=u[p][v],b=u[p+1][v],S=u[p+1][v+1];(p!==0||a>0)&&h.push(M,_,S),(p!==n-1||c<Math.PI)&&h.push(_,b,S)}this.setIndex(h),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rs=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=new N,h=new N,m=new N;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),l.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(h,f).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,_=(s+1)*x+g;c.push(p,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ki=class i extends me{constructor(t=new da(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new ut,u=new N,d=[],f=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(h,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),v(),p()}function g(M){u=t.getPointAt(M/e,u);let _=a.normals[M],b=a.binormals[M];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,y=Math.sin(T),w=-Math.cos(T);c.x=w*_.x+y*b.x,c.y=w*_.y+y*b.y,c.z=w*_.z+y*b.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let b=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),T=(s+1)*M+_,y=(s+1)*(M-1)+_;m.push(b,S,y),m.push(S,T,y)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ku(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Yf={clone:ks,merge:bn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _a=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},as=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=t,o=2*e-n;break;case Kl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=t,c=2*n-e;break;case Kl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-h)*g+(1.5+h)*x+.5*m,_=h*g-h*x;for(let b=0;b!==o;++b)r[b]=p*a[u+b]+v*a[l+b]+M*a[c+b]+_*a[d+b];return r}},Jo=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},$o=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let f=o*2,h=t-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],p=h*f+m*2,v=d[p],M=d[p+1],_=t*f+m*2,b=u[_],S=u[_+1],T=Sp(n,e,v,b,s);r[m]=jf(T,x,M,S,g)}return r}};function jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Mp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yl(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yl(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&w0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,h=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[h+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Uo;var cs=class extends Vn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ta;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var tc=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ya=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Vn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ta;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(tf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!tf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function tf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new ic,wr=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=new WeakMap,sc=class extends wr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ao.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ur.get(a);d===void 0&&(d=[],ur.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=vr("img");function c(){u(),e&&e(this);let d=ur.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),Ao.remove(`image:${t}`);let f=ur.get(this)||[];for(let h=0;h<f.length;h++){let m=f[h];m.onError&&m.onError(d)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var ba=class extends wr{constructor(t){super(t)}load(t,e,n,s){let r=new un,a=new sc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ar=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jl=new ce,ef=new N,nf=new N,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new N,So=new dn,gi=new N,Ta=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,So,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mo,So,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new N,sf=new ut,rf=new ut,fn=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nh=class extends Sa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},wa=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hs=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends Sa{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fr=-90,dr=1,rc=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new fn(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new fn(fr,dr,t,e);a.layers=this.layers,this.add(a);let o=new fn(fr,dr,t,e);o.layers=this.layers,this.add(o);let c=new fn(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new fn(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ac=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ch="\\[\\]\\.:\\/",Tp=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",wp="[^"+Ch.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Ep=/(WCOD+)?/.source.replace("WCOD",wp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Rp=new RegExp("^"+Ap+Ep+Ip+Cp+"$"),Dp=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=sh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Fh=class Fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var rh=Fh;function Dh(i,t,e,n){let s=Pp(n);switch(e){case Sh:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Th:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case Ia:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case Tc:case Ac:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Pa:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(i){switch(i){case Pn:case _h:return{byteLength:1,components:1};case Cr:case yh:case An:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case ci:case fc:case ti:return{byteLength:4,components:1};case bh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){let m=d[f],x=d[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){let x=d[h];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,zm=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define MATCAP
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
}`,r2=`#define MATCAP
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
}`,a2=`#define NORMAL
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
}`,o2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,h2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,d2=`#define TOON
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
}`,p2=`uniform float size;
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:kp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Hp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:jp,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:cm,common:lm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:ym,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:Tm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Im,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Dm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:jm,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:Qm,morphcolor_vertex:t1,morphnormal_vertex:e1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:a1,normal_pars_vertex:o1,normal_vertex:c1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:d1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:v1,dithering_pars_fragment:_1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:S1,shadowmap_vertex:T1,shadowmask_pars_fragment:w1,skinbase_vertex:A1,skinning_pars_vertex:E1,skinning_vertex:I1,skinnormal_vertex:C1,specularmap_fragment:R1,specularmap_pars_fragment:D1,tonemapping_fragment:P1,tonemapping_pars_fragment:L1,transmission_fragment:N1,transmission_pars_fragment:U1,uv_pars_fragment:F1,uv_pars_vertex:O1,uv_vertex:B1,worldpos_vertex:z1,background_vert:k1,background_frag:G1,backgroundCube_vert:V1,backgroundCube_frag:H1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:j1,distance_frag:Z1,equirect_vert:J1,equirect_frag:$1,linedashed_vert:K1,linedashed_frag:Q1,meshbasic_vert:t2,meshbasic_frag:e2,meshlambert_vert:n2,meshlambert_frag:i2,meshmatcap_vert:s2,meshmatcap_frag:r2,meshnormal_vert:a2,meshnormal_frag:o2,meshphong_vert:c2,meshphong_frag:l2,meshphysical_vert:h2,meshphysical_frag:u2,meshtoon_vert:f2,meshtoon_frag:d2,points_vert:p2,points_frag:m2,shadow_vert:g2,shadow_frag:x2,sprite_vert:v2,sprite_frag:_2},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ii={basic:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:bn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:bn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:bn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:bn([Et.points,Et.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:bn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:bn([Et.common,Et.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:bn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:bn([Et.sprite,Et.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:bn([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:bn([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ii.physical={uniforms:bn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var $c={r:0,b:0,g:0},y2=new ce,vd=new ee;vd.set(-1,0,0,0,1,0,0,0,1);function b2(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,c,l,u=null,d=0,f=null;function h(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function m(v){let M=!1,_=h(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let _=h(M);_&&(_.isCubeTexture||_.mapping===Aa)?(l===void 0&&(l=new Qt(new wn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:ks(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y2.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vd),l.material.toneMapped=ge.getTransfer(_.colorSpace)!==Ae,(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Qt(new $e(2,2),new Ie({name:"BackgroundMaterial",uniforms:ks(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ge.getTransfer(_.colorSpace)!==Ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,M){v.getRGB($c,Ih(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function M2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,R,F,D,U){let k=!1,O=d(C,D,F,R);r!==O&&(r=O,l(r.object)),k=h(C,D,F,U),k&&m(C,D,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(C,R,F,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function d(C,R,F,D){let U=D.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let O=C.isInstancedMesh===!0?C.id:0,L=k[O];L===void 0&&(L={},k[O]=L);let V=L[F.id];V===void 0&&(V={},L[F.id]=V);let X=V[U];return X===void 0&&(X=f(c()),V[U]=X),X}function f(C){let R=[],F=[],D=[];for(let U=0;U<e;U++)R[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:D,object:C,attributes:{},index:null}}function h(C,R,F,D){let U=r.attributes,k=R.attributes,O=0,L=F.getAttributes();for(let V in L)if(L[V].location>=0){let J=U[V],_t=k[V];if(_t===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),J===void 0||J.attribute!==_t||_t&&J.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function m(C,R,F,D){let U={},k=R.attributes,O=0,L=F.getAttributes();for(let V in L)if(L[V].location>=0){let J=k[V];J===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let _t={};_t.attribute=J,J&&J.data&&(_t.data=J.data),U[V]=_t,O++}r.attributes=U,r.attributesNum=O,r.index=D}function x(){let C=r.newAttributes;for(let R=0,F=C.length;R<F;R++)C[R]=0}function g(C){p(C,0)}function p(C,R){let F=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;F[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),U[C]!==R&&(i.vertexAttribDivisor(C,R),U[C]=R)}function v(){let C=r.newAttributes,R=r.enabledAttributes;for(let F=0,D=R.length;F<D;F++)R[F]!==C[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function M(C,R,F,D,U,k,O){O===!0?i.vertexAttribIPointer(C,R,F,U,k):i.vertexAttribPointer(C,R,F,D,U,k)}function _(C,R,F,D){x();let U=D.attributes,k=F.getAttributes(),O=R.defaultAttributeValues;for(let L in k){let V=k[L];if(V.location>=0){let X=U[L];if(X===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let J=X.normalized,_t=X.itemSize,bt=t.get(X);if(bt===void 0)continue;let Wt=bt.buffer,Jt=bt.type,se=bt.bytesPerElement,Q=Jt===i.INT||Jt===i.UNSIGNED_INT||X.gpuType===fc;if(X.isInterleavedBufferAttribute){let it=X.data,mt=it.stride,Bt=X.offset;if(it.isInstancedInterleavedBuffer){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,it.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let xt=0;xt<V.locationSize;xt++)M(V.location+xt,_t/V.locationSize,Jt,J,mt*se,(Bt+_t/V.locationSize*xt)*se,Q)}else{if(X.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)p(V.location+it,X.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let it=0;it<V.locationSize;it++)g(V.location+it);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let it=0;it<V.locationSize;it++)M(V.location+it,_t/V.locationSize,Jt,J,_t*se,_t/V.locationSize*it*se,Q)}}else if(O!==void 0){let J=O[L];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}v()}function b(){w();for(let C in n){let R=n[C];for(let F in R){let D=R[F];for(let U in D){let k=D[U];for(let O in k)u(k[O].object),delete k[O];delete D[U]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let R=n[C.id];for(let F in R){let D=R[F];for(let U in D){let k=D[U];for(let O in k)u(k[O].object),delete k[O];delete D[U]}}delete n[C.id]}function T(C){for(let R in n){let F=n[R];for(let D in F){let U=F[D];if(U[C.id]===void 0)continue;let k=U[C.id];for(let O in k)u(k[O].object),delete k[O];delete U[C.id]}}}function y(C){for(let R in n){let F=n[R],D=C.isInstancedMesh===!0?C.id:0,U=F[D];if(U!==void 0){for(let k in U){let O=U[k];for(let L in O)u(O[L].object),delete O[L];delete U[k]}delete F[D],Object.keys(F).length===0&&delete n[R]}}}function w(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function S2(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let y=T===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pn&&T!==ti&&!y&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&($t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:S}}function w2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let v=r?0:n,M=v*4,_=p.clippingState||null;c.value=_,_=u(m,f,M,h);for(let b=0;b!==M;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=h+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=h;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Lr=4,A2=6,E2=20,I2=256,Fa=new hs,Jf=new qt,Oh=null,Bh=0,zh=0,kh=!1,C2=new N,Gs=new N,Qc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=C2}=r;Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,Bh,zh),this._renderer.xr.enabled=kh,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:An,format:Ln,colorSpace:ea,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=R2(r)),this._blurMaterial=P2(r,t,e),this._ggxMaterial=D2(r,t,e)}return s}_compileMaterial(t){let e=new Qt(new me,t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s,r){let c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Jf),d.toneMapping=Hn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new wn,new yn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(Jf),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let b=this._cubeSize;Pr(s,_*b,M>2?b:0,b,b),d.setRenderTarget(s),p&&d.render(x,c),d.render(t,c)}d.toneMapping=h,d.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Pr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),f=l*1.25,h=d*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Lr?n-m+Lr:0),p=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=h,c.mipInt.value=m-e,Pr(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Fa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Pr(t,g,p,3*x,2*x),s.setRenderTarget(t),s.render(o,Fa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-Lr?s-this._lodMax+Lr:0),f=4*(this._cubeSize-u);Pr(e,d,f,3*u,2*u),a.setRenderTarget(e),a.render(c,Fa)}};function R2(i){let t=[],e=[],n=i,s=i-Lr+1+A2;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,f=6,h=3,m=new Float32Array(h*f*d),x=new Float32Array(h*f*d);for(let p=0;p<d;p++){let v=p%3*2/3-1,M=p>2?0:-1,_=[v,M,0,v+2/3,M,0,v+2/3,M+1,0,v,M,0,v+2/3,M+1,0,v,M+1,0];m.set(_,h*f*p);for(let b=0;b<f;b++){let S=u[b*2]*2-1,T=u[b*2+1]*2-1;p===0?Gs.set(1,T,S):p===1?Gs.set(-S,1,-T):p===2?Gs.set(-S,T,1):p===3?Gs.set(-1,T,-S):p===4?Gs.set(-S,-1,T):Gs.set(S,T,-1),Gs.toArray(x,(p*f+b)*h)}}let g=new me;g.setAttribute("position",new xe(m,h)),g.setAttribute("outputDirection",new xe(x,h)),e.push(new Qt(g,null)),n>Lr&&n--}return{lodMeshes:e,sizeLods:t}}function $f(i,t,e){let n=new an(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function D2(i,t,e){return new Ie({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:I2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nl(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function P2(i,t,e){return new Ie({name:"SphericalGaussianBlur",defines:{SAMPLES:E2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Kf(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Qf(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function nl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var tl=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:wi});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===ds&&(e.minFilter=en),new rc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function L2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===lc||h===hc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new tl(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let h=f.mapping,m=h===lc||h===hc,x=h===fs||h===zs;if(m||x){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Qc(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Qc(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===lc?f.mapping=fs:h===hc&&(f.mapping=zs),f}function c(f){let h=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&h++;return h===m}function l(f){let h=f.target;h.removeEventListener("dispose",l);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function N2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function U2(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let h=r.get(f);h&&(t.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let h in f)t.update(f[h],i.ARRAY_BUFFER)}function l(d){let f=[],h=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(h!==null){let v=h.array;x=h.version;for(let M=0,_=v.length;M<_;M+=3){let b=v[M+0],S=v[M+1],T=v[M+2];f.push(b,S,S,T,T,b)}}else{let v=m.array;x=m.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let b=M+0,S=M+1,T=M+2;f.push(b,S,S,T,T,b)}}let g=new(m.count>=65535?aa:ra)(f,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function F2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*a,h),e.update(f,n,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let x=0;for(let g=0;g<h;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function O2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B2(i,t,e){let n=new WeakMap,s=new re;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;h===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*b*4*d),T=new ia(S,_,b,d);T.type=ti,T.needsUpdate=!0;let y=M*4;for(let E=0;E<d;E++){let C=g[E],R=p[E],F=v[E],D=_*b*4*E;for(let U=0;U<C.count;U++){let k=U*y;h===!0&&(s.fromBufferAttribute(C,U),S[D+k+0]=s.x,S[D+k+1]=s.y,S[D+k+2]=s.z,S[D+k+3]=0),m===!0&&(s.fromBufferAttribute(R,U),S[D+k+4]=s.x,S[D+k+5]=s.y,S[D+k+6]=s.z,S[D+k+7]=0),x===!0&&(s.fromBufferAttribute(F,U),S[D+k+8]=s.x,S[D+k+9]=s.y,S[D+k+10]=s.z,S[D+k+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new ut(_,b)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let m=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function z2(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var k2={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function G2(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new me;l.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(l,u),f=new hs(-1,1,1,-1,0,1),h=null,m=null,x=!1,g,p=null,v=[],M=!1;this.setSize=function(_,b){a.setSize(_,b),o!==null&&o.setSize(_,b),c!==null&&c.setSize(_,b);for(let S=0;S<v.length;S++){let T=v[S];T.setSize&&T.setSize(_,b)}},this.setEffects=function(_){v=_,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,S=a.height;v.length>0&&o===null&&(o=new an(b,S,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new an(b,S,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<v.length;T++){let y=v[T];y.setSize&&y.setSize(b,S)}},this.begin=function(_,b){if(x||_.toneMapping===Hn&&v.length===0)return!1;if(p=b,b!==null){let S=b.width,T=b.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return M===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Hn,!0},this.hasRenderPass=function(){return M},this.end=function(_,b){_.toneMapping=g,x=!0;let S=a,T=o;for(let y=0;y<v.length;y++){let w=v[y];w.enabled!==!1&&(w.render(_,T,S,b),w.needsSwap!==!1&&(S=T,T=T===o?c:o))}if(h!==_.outputColorSpace||m!==_.toneMapping){h=_.outputColorSpace,m=_.toneMapping,u.defines={},ge.getTransfer(h)===Ae&&(u.defines.SRGB_TRANSFER="");let y=k2[m];y&&(u.defines[y]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(p),_.render(d,f),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var _d=new un,Hh=new is(1,1),yd=new ia,bd=new zo,Md=new oa,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function q2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),cn(e,n)}}function Y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),cn(e,n)}}function j2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),cn(e,n)}}function Z2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function $2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function K2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Q2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=e.isReversedDepthBuffer()?Jc:Zc,r=Hh):r=_d,e.setTexture2D(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Md,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function og(i){switch(i){case 5126:return V2;case 35664:return H2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return Y2;case 35676:return j2;case 5124:case 35670:return Z2;case 35667:case 35671:return J2;case 35668:case 35672:return $2;case 35669:case 35673:return K2;case 5125:return Q2;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function cg(i,t){i.uniform1fv(this.addr,t)}function lg(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function vg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function yg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){let n=this.cache,s=t.length,r=il(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hh:a=_d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=il(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function wg(i,t,e){let n=this.cache,s=t.length,r=il(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Md,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=il(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function Eg(i){switch(i){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}},Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function Ig(i,t,e){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rd(e,l===void 0?new Wh(o,i,t):new Xh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new qh(o),rd(e,d)),e=d}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ig(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cg=37297,Rg=0;function Dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var od=new ee;function Pg(i){ge._getMatrix(od,ge.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dg(i.getShaderSource(t),o)}else return r}function Lg(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Ng={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function Ug(i,t){let e=Ng[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new N;function Fg(){ge.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function Bg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ba(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(kg,Vg)}var Gg=new Map;function Vg(i,t){let e=he[t];if(e===void 0){let n=Gg.get(t);if(n!==void 0)e=he[n],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Yh(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Hg,Wg)}function Wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xg={[Os]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function qg(i){return Xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yg={[fs]:"ENVMAP_TYPE_CUBE",[zs]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"};function jg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Yg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zg={[zs]:"ENVMAP_MODE_REFRACTION"};function Jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $g={[cc]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function Kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$g[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=qg(e),l=jg(e),u=Jg(e),d=Kg(e),f=Qg(e),h=Og(e),m=Bg(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ba).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?he.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Yh(a),a=ld(a,e),a=hd(a,e),o=Yh(o),o=ld(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+g+a,_=v+p+o,b=ad(s,s.VERTEX_SHADER,M),S=ad(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(S)||"",U=R.trim(),k=F.trim(),O=D.trim(),L=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,S);else{let X=cd(s,b,"vertex"),J=cd(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+X+`
`+J)}else U!==""?$t("WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(V=!1);V&&(C.diagnostics={runnable:L,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(b),s.deleteShader(S),y=new Nr(s,x),w=zg(s,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Cg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var ex=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(i){return i===ms||i===Pa||i===La}function ix(i,t,e,n,s,r){let a=new sa,o=new jh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f=n.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,w,E,C,R,F){let D=C.fog,U=R.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,L=t.get(y.envMap||k,O),V=L&&L.mapping===Aa?L.image.height:null,X=h[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_t=J!==void 0?J.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let Wt,Jt,se,Q;if(X){let Ne=Ii[X];Wt=Ne.vertexShader,Jt=Ne.fragmentShader}else{Wt=y.vertexShader,Jt=y.fragmentShader;let Ne=o.getVertexShaderStage(y),Se=o.getFragmentShaderStage(y);o.update(y,Ne,Se),se=Ne.id,Q=Se.id}let it=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Bt=R.isInstancedMesh===!0,xt=R.isBatchedMesh===!0,kt=!!y.map,Ee=!!y.matcap,at=!!L,ft=!!y.aoMap,dt=!!y.lightMap,pt=!!y.bumpMap&&y.wireframe===!1,yt=!!y.normalMap,jt=!!y.displacementMap,Yt=!!y.emissiveMap,te=!!y.metalnessMap,ie=!!y.roughnessMap,B=y.anisotropy>0,Me=y.clearcoat>0,de=y.dispersion>0,P=y.retroreflectivity>0,A=y.iridescence>0,W=y.sheen>0,Z=y.transmission>0,tt=B&&!!y.anisotropyMap,gt=Me&&!!y.clearcoatMap,vt=Me&&!!y.clearcoatNormalMap,nt=Me&&!!y.clearcoatRoughnessMap,rt=A&&!!y.iridescenceMap,Mt=A&&!!y.iridescenceThicknessMap,Vt=W&&!!y.sheenColorMap,At=W&&!!y.sheenRoughnessMap,St=!!y.specularMap,Ht=!!y.specularColorMap,Zt=!!y.specularIntensityMap,oe=Z&&!!y.transmissionMap,H=Z&&!!y.thicknessMap,Tt=!!y.gradientMap,st=!!y.alphaMap,wt=y.alphaTest>0,Rt=!!y.alphaHash,ht=!!y.extensions,Xt=Hn;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let zt={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:Wt,fragmentShader:Jt,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:xt,batchingColor:xt&&R._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&R.instanceColor!==null,instancingMorph:Bt&&R.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:Ee,envMap:at,envMapMode:at&&L.mapping,envMapCubeUVHeight:V,aoMap:ft,lightMap:dt,bumpMap:pt,normalMap:yt,displacementMap:jt,emissiveMap:Yt,normalMapObjectSpace:yt&&y.normalMapType===Cf,normalMapTangentSpace:yt&&y.normalMapType===Ua,packedNormalMap:yt&&y.normalMapType===Ua&&nx(y.normalMap.format),metalnessMap:te,roughnessMap:ie,anisotropy:B,anisotropyMap:tt,clearcoat:Me,clearcoatMap:gt,clearcoatNormalMap:vt,clearcoatRoughnessMap:nt,dispersion:de,retroreflection:P,iridescence:A,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:W,sheenColorMap:Vt,sheenRoughnessMap:At,specularMap:St,specularColorMap:Ht,specularIntensityMap:Zt,transmission:Z,transmissionMap:oe,thicknessMap:H,gradientMap:Tt,opaque:y.transparent===!1&&y.blending===Ir&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:wt,alphaHash:Rt,combine:y.combine,mapUv:kt&&m(y.map.channel),aoMapUv:ft&&m(y.aoMap.channel),lightMapUv:dt&&m(y.lightMap.channel),bumpMapUv:pt&&m(y.bumpMap.channel),normalMapUv:yt&&m(y.normalMap.channel),displacementMapUv:jt&&m(y.displacementMap.channel),emissiveMapUv:Yt&&m(y.emissiveMap.channel),metalnessMapUv:te&&m(y.metalnessMap.channel),roughnessMapUv:ie&&m(y.roughnessMap.channel),anisotropyMapUv:tt&&m(y.anisotropyMap.channel),clearcoatMapUv:gt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:vt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&m(y.sheenRoughnessMap.channel),specularMapUv:St&&m(y.specularMap.channel),specularColorMapUv:Ht&&m(y.specularColorMap.channel),specularIntensityMapUv:Zt&&m(y.specularIntensityMap.channel),transmissionMapUv:oe&&m(y.transmissionMap.channel),thicknessMapUv:H&&m(y.thicknessMap.channel),alphaMapUv:st&&m(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||B),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(kt||st),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===Ae,decodeVideoTextureEmissive:Yt&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===Ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===be,flipSided:y.side===pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function g(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(p(w,y),v(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function p(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function v(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let w=h[y.type],E;if(w){let C=Ii[w];E=Yf.clone(C.uniforms)}else E=y.uniforms;return E}function _(y,w){let E=u.get(w);return E!==void 0?++E.usedTimes:(E=new tx(i,w,y,s),l.push(E),u.set(w,E)),E}function b(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:T}}function sx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,x,g,p){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},i[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=m,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=p),t++,v}function c(f,h,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let M=o(f,h,m,x,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function l(f,h,m,x,g,p){let v=o(f,h,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,h){e.length>1&&e.sort(f||rx),n.length>1&&n.sort(h||dd),s.length>1&&s.sort(h||dd)}function d(){for(let f=t,h=i.length;f<h;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lx=0;function hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ux(i){let t=new ox,e=cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new ce,a=new ce;function o(l){let u=0,d=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,v=0,M=0,_=0,b=0,S=0,T=0,y=0,w=0,E=0;l.sort(hx);for(let R=0,F=l.length;R<F;R++){let D=l[R],U=D.color,k=D.intensity,O=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ms?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*k,d+=U.g*k,f+=U.b*k;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],k);E++}else if(D.isSunLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,J=e.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=L;let _t=X.getViewportCount();for(let bt=0;bt<_t;bt++)n.sunShadowMatrix[x+bt]=X.getMatrix(bt),n.sunShadowCascade[x+bt]=X._cascadeData[bt];x+=_t,m++}n.sun[h]=V,h++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,J=e.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=D.shadow.matrix,b++}n.directional[g]=V,g++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(U).multiplyScalar(k),V.distance=O,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;let X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=X.matrix,D.castShadow){let J=e.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=L,T++}v++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(U).multiplyScalar(k),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=V,M++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let X=D.shadow,J=e.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=V,p++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(k),V.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=V,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==h||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==b||C.numPointShadows!==S||C.numSpotShadows!==T||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.sun.length=h,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.sunLength=h,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=b,C.numPointShadows=S,C.numSpotShadows=T,C.numSpotMaps=y,C.numLightProbes=E,n.version=lx++)}function c(l,u){let d=0,f=0,h=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(_.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function md(i){let t=new ux(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function u(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function fx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new md(i),t.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],gx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gd=new ce,Oa=new N,Vh=new N;function xx(i,t,e){let n=new Mr,s=new ut,r=new ut,a=new re,o=new as,c=new jo,l={},u=e.maxTextureSize,d={[us]:pn,[pn]:us,[be]:be},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:dx,fragmentShader:px}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let m=new me;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let p=this.type;this.render=function(S,T,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===cf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(wi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=p!==this.type;F&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=S.length;D<U;D++){let k=S[D],O=k.shadow;if(O===void 0){$t("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let L=O.getFrameExtents();s.multiply(L),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/L.x),s.x=r.x*L.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/L.y),s.y=r.y*L.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Er){if(k.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new an(s.x,s.y,{format:ms,type:An,minFilter:en,magFilter:en,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new is(s.x,s.y,ti),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=_i,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye}else k.isPointLight?(O.map=new tl(s.x),O.map.depthTexture=new Go(s.x,ci)):(O.map=new an(s.x,s.y),O.map.depthTexture=new is(s.x,s.y,ci)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=_i,this.type===Os?(O.map.depthTexture.compareFunction=V?Jc:Zc,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,y);for(let J=0;J<X;J++){let _t=O.getCamera(J);if(k.isPointLight){let bt=O.camera,Wt=O.matrix,Jt=k.distance||bt.far;Jt!==bt.far&&(bt.far=Jt,bt.updateProjectionMatrix()),Oa.setFromMatrixPosition(k.matrixWorld),bt.position.copy(Oa),Vh.copy(bt.position),Vh.add(mx[J]),bt.up.copy(gx[J]),bt.lookAt(Vh),bt.updateMatrixWorld(),Wt.makeTranslation(-Oa.x,-Oa.y,-Oa.z),gd.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(gd,bt.coordinateSystem,bt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,J),i.clear();else{J===0&&(i.setRenderTarget(O.map),i.clear());let bt=O.getViewport(J);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),R.viewport(a)}n=O.getFrustum(J),_(T,y,_t,k,this.type)}O.isPointLightShadow!==!0&&this.type===Er&&v(O,y),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,C)};function v(S,T){let y=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new an(s.x,s.y,{format:ms,type:An}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,y,f,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,y,h,x,null)}function M(S,T,y,w){let E=null,C=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=y.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=E.uuid,F=T.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let U=D[F];U===void 0&&(U=E.clone(),D[F]=U,T.addEventListener("dispose",b)),E=U}if(E.visible=T.visible,E.wireframe=T.wireframe,w===Er?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:d[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=y}return E}function _(S,T,y,w,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Er)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=t.update(S),D=S.material;if(Array.isArray(D)){let U=F.groups;for(let k=0,O=U.length;k<O;k++){let L=U[k],V=D[L.materialIndex];if(V&&V.visible){let X=M(S,V,w,E);S.onBeforeShadow(i,S,T,y,F,X,L),i.renderBufferDirect(y,null,F,X,S,L),S.onAfterShadow(i,S,T,y,F,X,L)}}}else if(D.visible){let U=M(S,D,w,E);S.onBeforeShadow(i,S,T,y,F,U,null),i.renderBufferDirect(y,null,F,U,S,null),S.onAfterShadow(i,S,T,y,F,U,null)}}let R=S.children;for(let F=0,D=R.length;F<D;F++)_(R[F],T,y,w,E)}function b(S){S.target.removeEventListener("dispose",b);for(let y in l){let w=l[y],E=S.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function vx(i,t){function e(){let H=!1,Tt=new re,st=null,wt=new re(0,0,0,0);return{setMask:function(Rt){st!==Rt&&!H&&(i.colorMask(Rt,Rt,Rt,Rt),st=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,ht,Xt,zt,Ne){Ne===!0&&(Rt*=zt,ht*=zt,Xt*=zt),Tt.set(Rt,ht,Xt,zt),wt.equals(Tt)===!1&&(i.clearColor(Rt,ht,Xt,zt),wt.copy(Tt))},reset:function(){H=!1,st=null,wt.set(-1,0,0,0)}}}function n(){let H=!1,Tt=!1,st=null,wt=null,Rt=null;return{setReversed:function(ht){if(Tt!==ht){let Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Tt=ht;let zt=Rt;Rt=null,this.setClear(zt)}},getReversed:function(){return Tt},setTest:function(ht){ht?it(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(ht){st!==ht&&!H&&(i.depthMask(ht),st=ht)},setFunc:function(ht){if(Tt&&(ht=Gf[ht]),wt!==ht){switch(ht){case Eo:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=ht}},setLocked:function(ht){H=ht},setClear:function(ht){Rt!==ht&&(Rt=ht,Tt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){H=!1,st=null,wt=null,Rt=null,Tt=!1}}}function s(){let H=!1,Tt=null,st=null,wt=null,Rt=null,ht=null,Xt=null,zt=null,Ne=null;return{setTest:function(Se){H||(Se?it(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Se){Tt!==Se&&!H&&(i.stencilMask(Se),Tt=Se)},setFunc:function(Se,ei,pi){(st!==Se||wt!==ei||Rt!==pi)&&(i.stencilFunc(Se,ei,pi),st=Se,wt=ei,Rt=pi)},setOp:function(Se,ei,pi){(ht!==Se||Xt!==ei||zt!==pi)&&(i.stencilOp(Se,ei,pi),ht=Se,Xt=ei,zt=pi)},setLocked:function(Se){H=Se},setClear:function(Se){Ne!==Se&&(i.clearStencil(Se),Ne=Se)},reset:function(){H=!1,Tt=null,st=null,wt=null,Rt=null,ht=null,Xt=null,zt=null,Ne=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},f={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,M=null,_=null,b=null,S=null,T=null,y=new qt(0,0,0),w=0,E=!1,C=null,R=null,F=null,D=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,L=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=L>=1):V.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=L>=2);let X=null,J={},_t=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Wt=new re().fromArray(_t),Jt=new re().fromArray(bt);function se(H,Tt,st,wt){let Rt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(H,ht),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<st;Xt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Tt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ht}let Q={};Q[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(mr),pt(!1),yt(ah),it(i.CULL_FACE),ft(wi);function it(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function mt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Bt(H,Tt){return f[H]!==Tt?(i.bindFramebuffer(H,Tt),f[H]=Tt,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function xt(H,Tt){let st=m,wt=!1;if(H){st=h.get(Tt),st===void 0&&(st=[],h.set(Tt,st));let Rt=H.textures;if(st.length!==Rt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Xt=Rt.length;ht<Xt;ht++)st[ht]=i.COLOR_ATTACHMENT0+ht;st.length=Rt.length,wt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,wt=!0);wt&&i.drawBuffers(st)}function kt(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Ee={[Bs]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Ee[uf]=i.MIN,Ee[ff]=i.MAX;let at={[df]:i.ZERO,[Qn]:i.ONE,[pf]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[Gi]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(H,Tt,st,wt,Rt,ht,Xt,zt,Ne,Se){if(H===wi){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),H!==Ai){if(H!==p||Se!==E){if((v!==Bs||b!==Bs)&&(i.blendEquation(i.FUNC_ADD),v=Bs,b=Bs),Se)switch(H){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",H);break}else switch(H){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",H);break}M=null,_=null,S=null,T=null,y.set(0,0,0),w=0,p=H,E=Se}return}Rt=Rt||Tt,ht=ht||st,Xt=Xt||wt,(Tt!==v||Rt!==b)&&(i.blendEquationSeparate(Ee[Tt],Ee[Rt]),v=Tt,b=Rt),(st!==M||wt!==_||ht!==S||Xt!==T)&&(i.blendFuncSeparate(at[st],at[wt],at[ht],at[Xt]),M=st,_=wt,S=ht,T=Xt),(zt.equals(y)===!1||Ne!==w)&&(i.blendColor(zt.r,zt.g,zt.b,Ne),y.copy(zt),w=Ne),p=H,E=!1}function dt(H,Tt){H.side===be?mt(i.CULL_FACE):it(i.CULL_FACE);let st=H.side===pn;Tt&&(st=!st),pt(st),H.blending===Ir&&H.transparent===!1?ft(wi):ft(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let wt=H.stencilWrite;o.setTest(wt),wt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Yt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){C!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),C=H)}function yt(H){H!==af?(it(i.CULL_FACE),H!==R&&(H===ah?i.cullFace(i.BACK):H===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=H}function jt(H){H!==F&&(O&&i.lineWidth(H),F=H)}function Yt(H,Tt,st){H?(it(i.POLYGON_OFFSET_FILL),(D!==Tt||U!==st)&&(D=Tt,U=st,a.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,st))):mt(i.POLYGON_OFFSET_FILL)}function te(H){H?it(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function ie(H){H===void 0&&(H=i.TEXTURE0+k-1),X!==H&&(i.activeTexture(H),X=H)}function B(H,Tt,st){st===void 0&&(X===null?st=i.TEXTURE0+k-1:st=X);let wt=J[st];wt===void 0&&(wt={type:void 0,texture:void 0},J[st]=wt),(wt.type!==H||wt.texture!==Tt)&&(X!==st&&(i.activeTexture(st),X=st),i.bindTexture(H,Tt||Q[H]),wt.type=H,wt.texture=Tt)}function Me(){let H=J[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function A(){try{i.texSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function W(){try{i.texSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function gt(){try{i.texStorage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function vt(){try{i.texStorage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function nt(){try{i.texImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function rt(){try{i.texImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Mt(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function Vt(H,Tt){d[H]!==Tt&&(i.pixelStorei(H,Tt),d[H]=Tt)}function At(H){Wt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Wt.copy(H))}function St(H){Jt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Jt.copy(H))}function Ht(H,Tt){let st=l.get(Tt);st===void 0&&(st=new WeakMap,l.set(Tt,st));let wt=st.get(H);wt===void 0&&(wt=i.getUniformBlockIndex(Tt,H.name),st.set(H,wt))}function Zt(H,Tt){let wt=l.get(Tt).get(H);c.get(Tt)!==wt&&(i.uniformBlockBinding(Tt,wt,H.__bindingPointIndex),c.set(Tt,wt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,J={},f={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,M=null,_=null,b=null,S=null,T=null,y=new qt(0,0,0),w=0,E=!1,C=null,R=null,F=null,D=null,U=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:mt,bindFramebuffer:Bt,drawBuffers:xt,useProgram:kt,setBlending:ft,setMaterial:dt,setFlipSided:pt,setCullFace:yt,setLineWidth:jt,setPolygonOffset:Yt,setScissorTest:te,activeTexture:ie,bindTexture:B,unbindTexture:Me,compressedTexImage2D:de,compressedTexImage3D:P,texImage2D:nt,texImage3D:rt,pixelStorei:Vt,getParameter:Mt,updateUBOMapping:Ht,uniformBlockBinding:Zt,texStorage2D:gt,texStorage3D:vt,texSubImage2D:A,texSubImage3D:W,compressedTexSubImage2D:Z,compressedTexSubImage3D:tt,scissor:At,viewport:St,reset:oe}}function _x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,u=new WeakMap,d=new Set,f,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return m?new OffscreenCanvas(P,A):vr("canvas")}function g(P,A,W){let Z=1,tt=de(P);if((tt.width>W||tt.height>W)&&(Z=W/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(Z*tt.width),vt=Math.floor(Z*tt.height);f===void 0&&(f=x(gt,vt));let nt=A?x(gt,vt):f;return nt.width=gt,nt.height=vt,nt.getContext("2d").drawImage(P,0,0,gt,vt),$t("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+gt+"x"+vt+")."),nt}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function p(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,A,W,Z,tt,gt=!1){if(P!==null){if(i[P]!==void 0)return i[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;Z&&(vt=t.get("EXT_texture_norm16"),vt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8),W===i.UNSIGNED_SHORT&&vt&&(nt=vt.R16_EXT),W===i.SHORT&&vt&&(nt=vt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),A===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8),W===i.UNSIGNED_SHORT&&vt&&(nt=vt.RG16_EXT),W===i.SHORT&&vt&&(nt=vt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGB16_EXT),W===i.SHORT&&vt&&(nt=vt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let rt=gt?na:ge.getTransfer(tt);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=rt===Ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGBA16_EXT),W===i.SHORT&&vt&&(nt=vt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(P,A){let W;return P?A===null||A===ci||A===Rr?W=i.DEPTH24_STENCIL8:A===ti?W=i.DEPTH32F_STENCIL8:A===Cr&&(W=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ci||A===Rr?W=i.DEPTH_COMPONENT24:A===ti?W=i.DEPTH_COMPONENT32F:A===Cr&&(W=i.DEPTH_COMPONENT16),W}function S(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function y(P){let A=P.target;A.removeEventListener("dispose",y),C(A)}function w(P){let A=n.get(P);if(A.__webglInit===void 0)return;let W=P.source,Z=h.get(W);if(Z){let tt=Z[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(P),Object.keys(Z).length===0&&h.delete(W)}n.remove(P)}function E(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let W=P.source,Z=h.get(W);delete Z[A.__cacheKey],a.memory.textures--}function C(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let tt=0;tt<A.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=P.textures;for(let Z=0,tt=W.length;Z<tt;Z++){let gt=n.get(W[Z]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(W[Z])}n.remove(P)}let R=0;function F(){R=0}function D(){return R}function U(P){R=P}function k(){let P=R;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function L(P,A){let W=n.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let Z=P.image;if(Z===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,P,A);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function V(P,A){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){mt(W,P,A);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function X(P,A){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){mt(W,P,A);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function J(P,A){let W=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&W.__version!==P.version){Bt(W,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let _t={[gr]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},bt={[Ye]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Wt={[Df]:i.NEVER,[Ff]:i.ALWAYS,[Pf]:i.LESS,[Zc]:i.LEQUAL,[Lf]:i.EQUAL,[Jc]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function Jt(P,A){if(A.type===ti&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===en||A.magFilter===uc||A.magFilter===Ea||A.magFilter===ds||A.minFilter===en||A.minFilter===uc||A.minFilter===Ea||A.minFilter===ds)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,_t[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,_t[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,_t[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,bt[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==Ea&&A.minFilter!==ds||A.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function se(P,A){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let Z=A.source,tt=h.get(Z);tt===void 0&&(tt={},h.set(Z,tt));let gt=O(A);if(gt!==P.__cacheKey){tt[gt]===void 0&&(tt[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[gt].usedTimes++;let vt=tt[P.__cacheKey];vt!==void 0&&(tt[P.__cacheKey].usedTimes--,vt.usedTimes===0&&E(A)),P.__cacheKey=gt,P.__webglTexture=tt[gt].texture}return W}function Q(P,A,W){return Math.floor(Math.floor(P/W)/A)}function it(P,A,W,Z){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,Z,A.data);else{gt.sort((Vt,At)=>Vt.start-At.start);let vt=0;for(let Vt=1;Vt<gt.length;Vt++){let At=gt[vt],St=gt[Vt],Ht=At.start+At.count,Zt=Q(St.start,A.width,4),oe=Q(At.start,A.width,4);St.start<=Ht+1&&Zt===oe&&Q(St.start+St.count-1,A.width,4)===Zt?At.count=Math.max(At.count,St.start+St.count-At.start):(++vt,gt[vt]=St)}gt.length=vt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Vt=0,At=gt.length;Vt<At;Vt++){let St=gt[Vt],Ht=Math.floor(St.start/4),Zt=Math.ceil(St.count/4),oe=Ht%A.width,H=Math.floor(Ht/A.width),Tt=Zt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,oe,H,Tt,st,W,Z,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function mt(P,A,W){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=se(P,A),gt=A.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+W);let vt=n.get(gt);if(gt.version!==vt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let st=ge.getPrimaries(ge.workingColorSpace),wt=A.colorSpace===Wn?null:ge.getPrimaries(A.colorSpace),Rt=A.colorSpace===Wn||st===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let rt=g(A.image,!1,s.maxTextureSize);rt=Me(A,rt);let Mt=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),At=_(A.internalFormat,Mt,Vt,A.normalized,A.colorSpace,A.isVideoTexture);Jt(Z,A);let St,Ht=A.mipmaps,Zt=A.isVideoTexture!==!0,oe=vt.__version===void 0||tt===!0,H=gt.dataReady,Tt=S(A,rt);if(A.isDepthTexture)At=b(A.format===ps,A.type),oe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,At,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,Mt,Vt,null));else if(A.isDataTexture)if(Ht.length>0){Zt&&oe&&e.texStorage2D(i.TEXTURE_2D,Tt,At,Ht[0].width,Ht[0].height);for(let st=0,wt=Ht.length;st<wt;st++)St=Ht[st],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,St.width,St.height,Mt,Vt,St.data):e.texImage2D(i.TEXTURE_2D,st,At,St.width,St.height,0,Mt,Vt,St.data);A.generateMipmaps=!1}else Zt?(oe&&e.texStorage2D(i.TEXTURE_2D,Tt,At,rt.width,rt.height),H&&it(A,rt,Mt,Vt)):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,Mt,Vt,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,At,Ht[0].width,Ht[0].height,rt.depth);for(let st=0,wt=Ht.length;st<wt;st++)if(St=Ht[st],A.format!==Ln)if(Mt!==null)if(Zt){if(H)if(A.layerUpdates.size>0){let Rt=Dh(St.width,St.height,A.format,A.type);for(let ht of A.layerUpdates){let Xt=St.data.subarray(ht*Rt/St.data.BYTES_PER_ELEMENT,(ht+1)*Rt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,ht,St.width,St.height,1,Mt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,rt.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,At,St.width,St.height,rt.depth,0,St.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,rt.depth,Mt,Vt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,At,St.width,St.height,rt.depth,0,Mt,Vt,St.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Zt&&oe&&e.texStorage2D(i.TEXTURE_2D,Tt,At,Ht[0].width,Ht[0].height);for(let st=0,wt=Ht.length;st<wt;st++)St=Ht[st],A.format!==Ln?Mt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,st,At,St.width,St.height,0,St.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,St.width,St.height,Mt,Vt,St.data):e.texImage2D(i.TEXTURE_2D,st,At,St.width,St.height,0,Mt,Vt,St.data)}else if(A.isDataArrayTexture)if(Zt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,At,rt.width,rt.height,rt.depth),H)if(A.layerUpdates.size>0){let st=Dh(rt.width,rt.height,A.format,A.type);for(let wt of A.layerUpdates){let Rt=rt.data.subarray(wt*st/rt.data.BYTES_PER_ELEMENT,(wt+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,rt.width,rt.height,1,Mt,Vt,Rt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Vt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,rt.width,rt.height,rt.depth,0,Mt,Vt,rt.data);else if(A.isData3DTexture)Zt?(oe&&e.texStorage3D(i.TEXTURE_3D,Tt,At,rt.width,rt.height,rt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Vt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,At,rt.width,rt.height,rt.depth,0,Mt,Vt,rt.data);else if(A.isFramebufferTexture){if(oe)if(Zt)e.texStorage2D(i.TEXTURE_2D,Tt,At,rt.width,rt.height);else{let st=rt.width,wt=rt.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,At,st,wt,0,Mt,Vt,null),st>>=1,wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),rt.parentNode!==st){st.appendChild(rt),d.add(A),st.onpaint=wt=>{let Rt=wt.changedElements;for(let ht of d)Rt.includes(ht.image)&&(ht.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let Rt=i.RGBA,ht=i.RGBA,Xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,ht,Xt,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Zt&&oe){let st=de(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Tt,At,st.width,st.height)}for(let st=0,wt=Ht.length;st<wt;st++)St=Ht[st],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Mt,Vt,St):e.texImage2D(i.TEXTURE_2D,st,At,Mt,Vt,St);A.generateMipmaps=!1}else if(Zt){if(oe){let st=de(rt);e.texStorage2D(i.TEXTURE_2D,Tt,At,st.width,st.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Vt,rt)}else e.texImage2D(i.TEXTURE_2D,0,At,Mt,Vt,rt);p(A)&&v(Z),vt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Bt(P,A,W){if(A.image.length!==6)return;let Z=se(P,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let gt=n.get(tt);if(tt.version!==gt.__version||Z===!0){e.activeTexture(i.TEXTURE0+W);let vt=ge.getPrimaries(ge.workingColorSpace),nt=A.colorSpace===Wn?null:ge.getPrimaries(A.colorSpace),rt=A.colorSpace===Wn||vt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Vt=A.image[0]&&A.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!Mt&&!Vt?At[ht]=g(A.image[ht],!0,s.maxCubemapSize):At[ht]=Vt?A.image[ht].image:A.image[ht],At[ht]=Me(A,At[ht]);let St=At[0],Ht=r.convert(A.format,A.colorSpace),Zt=r.convert(A.type),oe=_(A.internalFormat,Ht,Zt,A.normalized,A.colorSpace),H=A.isVideoTexture!==!0,Tt=gt.__version===void 0||Z===!0,st=tt.dataReady,wt=S(A,St);Jt(i.TEXTURE_CUBE_MAP,A);let Rt;if(Mt){H&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,oe,St.width,St.height);for(let ht=0;ht<6;ht++){Rt=At[ht].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let zt=Rt[Xt];A.format!==Ln?Ht!==null?H?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,0,0,zt.width,zt.height,Ht,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,oe,zt.width,zt.height,0,zt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,0,0,zt.width,zt.height,Ht,Zt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,oe,zt.width,zt.height,0,Ht,Zt,zt.data)}}}else{if(Rt=A.mipmaps,H&&Tt){Rt.length>0&&wt++;let ht=de(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,oe,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Vt){H?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Ht,Zt,At[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,At[ht].width,At[ht].height,0,Ht,Zt,At[ht].data);for(let Xt=0;Xt<Rt.length;Xt++){let Ne=Rt[Xt].image[ht].image;H?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,0,0,Ne.width,Ne.height,Ht,Zt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,oe,Ne.width,Ne.height,0,Ht,Zt,Ne.data)}}else{H?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ht,Zt,At[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,Ht,Zt,At[ht]);for(let Xt=0;Xt<Rt.length;Xt++){let zt=Rt[Xt];H?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,0,0,Ht,Zt,zt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,oe,Ht,Zt,zt.image[ht])}}}p(A)&&v(i.TEXTURE_CUBE_MAP),gt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function xt(P,A,W,Z,tt,gt){let vt=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),rt=_(W.internalFormat,vt,nt,W.normalized,W.colorSpace),Mt=n.get(A),Vt=n.get(W);if(Vt.__renderTarget=A,!Mt.__hasExternalTextures){let At=Math.max(1,A.width>>gt),St=Math.max(1,A.height>>gt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,gt,rt,At,St,A.depth,0,vt,nt,null):e.texImage2D(tt,gt,rt,At,St,0,vt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,Vt.__webglTexture,0,te(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,Vt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(P,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let Z=A.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,gt=b(A.stencilBuffer,tt),vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(A),gt,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(A),gt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,gt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,P)}else{let Z=A.textures;for(let tt=0;tt<Z.length;tt++){let gt=Z[tt],vt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),rt=_(gt.internalFormat,vt,nt,gt.normalized,gt.colorSpace);ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(A),rt,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(A),rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(P,A,W){let Z=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(A.depthTexture);if(tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,A.depthTexture);let Mt=r.convert(A.depthTexture.format),Vt=r.convert(A.depthTexture.type),At;A.depthTexture.format===_i?At=i.DEPTH_COMPONENT24:A.depthTexture.format===ps&&(At=i.DEPTH24_STENCIL8);for(let St=0;St<6;St++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,At,A.width,A.height,0,Mt,Vt,null)}}else L(A.depthTexture,0);let gt=tt.__webglTexture,vt=te(A),nt=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,rt=A.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===_i)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,nt,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,rt,nt,gt,0);else if(A.depthTexture.format===ps)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,nt,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,rt,nt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let A=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=Z}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let Z=0;Z<6;Z++)Ee(A.__webglFramebuffer[Z],P,Z);else{let Z=P.texture.mipmaps;Z&&Z.length>0?Ee(A.__webglFramebuffer[0],P,0):Ee(A.__webglFramebuffer,P,0)}else if(W){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),kt(A.__webglDepthbuffer[Z],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),kt(A.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,A,W){let Z=n.get(P);A!==void 0&&xt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&at(P)}function dt(P){let A=P.texture,W=n.get(P),Z=n.get(A);P.addEventListener("dispose",y);let tt=P.textures,gt=P.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,a.memory.textures++),gt){W.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[nt]=[];for(let rt=0;rt<A.mipmaps.length;rt++)W.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else W.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)W.__webglFramebuffer[nt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(vt)for(let nt=0,rt=tt.length;nt<rt;nt++){let Mt=n.get(tt[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ie(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let nt=0;nt<tt.length;nt++){let rt=tt[nt];W.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[nt]);let Mt=r.convert(rt.format,rt.colorSpace),Vt=r.convert(rt.type),At=_(rt.internalFormat,Mt,Vt,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),St=te(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,W.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)xt(W.__webglFramebuffer[nt][rt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else xt(W.__webglFramebuffer[nt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(A)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let nt=0,rt=tt.length;nt<rt;nt++){let Mt=tt[nt],Vt=n.get(Mt),At=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Vt.__webglTexture),Jt(At,Mt),xt(W.__webglFramebuffer,P,Mt,i.COLOR_ATTACHMENT0+nt,At,0),p(Mt)&&v(At)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Z.__webglTexture),Jt(nt,A),A.mipmaps&&A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)xt(W.__webglFramebuffer[rt],P,A,i.COLOR_ATTACHMENT0,nt,rt);else xt(W.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,nt,0);p(A)&&v(nt),e.unbindTexture()}P.depthBuffer&&at(P)}function pt(P){let A=P.textures;for(let W=0,Z=A.length;W<Z;W++){let tt=A[W];if(p(tt)){let gt=M(P),vt=n.get(tt).__webglTexture;e.bindTexture(gt,vt),v(gt),e.unbindTexture()}}}let yt=[],jt=[];function Yt(P){if(P.samples>0){if(ie(P)===!1){let A=P.textures,W=P.width,Z=P.height,tt=i.COLOR_BUFFER_BIT,gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(P),nt=A.length>1;if(nt)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let rt=P.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Vt=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,W,Z,0,0,W,Z,tt,i.NEAREST),c===!0&&(yt.length=0,jt.length=0,yt.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(yt.push(gt),jt.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Vt=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function te(P){return Math.min(s.maxSamples,P.samples)}function ie(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function B(P){let A=a.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Me(P,A){let W=P.colorSpace,Z=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ea&&W!==Wn&&(ge.getTransfer(W)===Ae?(Z!==Ln||tt!==Pn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),A}function de(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=J,this.rebindTextures=ft,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ie,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function yx(i,t){function e(n,s=Wn){let r,a=ge.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===yh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===Th)return i.RGB;if(n===Ln)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Ia||n===Ca||n===Ra||n===Da)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===yc||n===bc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Tc||n===wc||n===Ac||n===Ec||n===Pa||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Tc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Rc||n===Dc||n===Pc||n===Lc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===La||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:bx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new Jh,p={},v=e.getContextAttributes(),M=null,_=null,b=[],S=[],T=new ut,y=null,w=null,E=new fn;E.viewport=new re;let C=new fn;C.viewport=new re;let R=[E,C],F=new ac,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=b[Q];return it===void 0&&(it=new br,b[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=b[Q];return it===void 0&&(it=new br,b[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=b[Q];return it===void 0&&(it=new br,b[Q]=it),it.getHandSpace()};function k(Q){let it=S.indexOf(Q.inputSource);if(it===-1)return;let mt=b[it];mt!==void 0&&(mt.update(Q.inputSource,Q.frame,l||a),mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<b.length;Q++){let it=S[Q];it!==null&&(S[Q]=null,b[Q].disconnect(it))}D=null,U=null,g.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(M),h=null,f=null,d=null,s=null,_=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(T.width,T.height,!1),w!==null){let Q=w.camera;Q.fov=w.fov,Q.zoom=w.zoom,Q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Bt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?ps:_i,Bt=v.stencil?Rr:ci);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new an(f.textureWidth,f.textureHeight,{format:Ln,type:Pn,depthTexture:new is(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new an(h.framebufferWidth,h.framebufferHeight,{format:Ln,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(Q){for(let it=0;it<Q.removed.length;it++){let mt=Q.removed[it],Bt=S.indexOf(mt);Bt>=0&&(S[Bt]=null,b[Bt].disconnect(mt))}for(let it=0;it<Q.added.length;it++){let mt=Q.added[it],Bt=S.indexOf(mt);if(Bt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=S.length){S.push(mt),Bt=kt;break}else if(S[kt]===null){S[kt]=mt,Bt=kt;break}if(Bt===-1)break}let xt=b[Bt];xt&&xt.connect(mt)}}let V=new N,X=new N;function J(Q,it,mt){V.setFromMatrixPosition(it.matrixWorld),X.setFromMatrixPosition(mt.matrixWorld);let Bt=V.distanceTo(X),xt=it.projectionMatrix.elements,kt=mt.projectionMatrix.elements,Ee=xt[14]/(xt[10]-1),at=xt[14]/(xt[10]+1),ft=(xt[9]+1)/xt[5],dt=(xt[9]-1)/xt[5],pt=(xt[8]-1)/xt[0],yt=(kt[8]+1)/kt[0],jt=Ee*pt,Yt=Ee*yt,te=Bt/(-pt+yt),ie=te*-pt;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ie),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),xt[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let B=Ee+te,Me=at+te,de=jt-ie,P=Yt+(Bt-ie),A=ft*at/Me*B,W=dt*at/Me*B;Q.projectionMatrix.makePerspective(de,P,A,W,B,Me),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function _t(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let it=Q.near,mt=Q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),F.near=C.near=E.near=it,F.far=C.far=E.far=mt,(D!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,U=F.far),F.layers.mask=Q.layers.mask|6,E.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let Bt=Q.parent,xt=F.cameras;_t(F,Bt);for(let kt=0;kt<xt.length;kt++)_t(xt[kt],Bt);xt.length===2?J(F,E,C):F.projectionMatrix.copy(E.projectionMatrix),w===null&&Q.isPerspectiveCamera&&(w={camera:Q,fov:Q.fov,zoom:Q.zoom}),bt(Q,F,Bt)};function bt(Q,it,mt){mt===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Q){return p[Q]};let Wt=null;function Jt(Q,it){if(u=it.getViewerPose(l||a),m=it,u!==null){let mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(_,h.framebuffer),t.setRenderTarget(_));let Bt=!1;mt.length!==F.cameras.length&&(F.cameras.length=0,Bt=!0);for(let at=0;at<mt.length;at++){let ft=mt[at],dt=null;if(h!==null)dt=h.getViewport(ft);else{let yt=d.getViewSubImage(f,ft);dt=yt.viewport,at===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let pt=R[at];pt===void 0&&(pt=new fn,pt.layers.enable(at),pt.viewport=new re,R[at]=pt),pt.matrix.fromArray(ft.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ft.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),at===0&&(F.matrix.copy(pt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Bt===!0&&F.cameras.push(pt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let at=d.getDepthInformation(mt[0]);at&&at.isValid&&at.texture&&g.init(at,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let at=0;at<mt.length;at++){let ft=mt[at].camera;if(ft){let dt=p[ft];dt||(dt=new ca,p[ft]=dt);let pt=d.getCameraImage(ft);dt.sourceTexture=pt}}}}for(let mt=0;mt<b.length;mt++){let Bt=S[mt],xt=b[mt];Bt!==null&&xt!==void 0&&xt.update(Bt,it,l||a)}Wt&&Wt(Q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}let se=new xd;se.setAnimationLoop(Jt),this.setAnimationLoop=function(Q){Wt=Q},this.dispose=function(){}}},Sx=new ce,Sd=new ee;Sd.set(-1,0,0,0,1,0,0,0,1);function Tx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ih(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let S=b.program;n.uniformBlockBinding(_,S)}function l(_,b){let S=s[_.id];S===void 0&&(g(_),S=u(_),s[_.id]=S,_.addEventListener("dispose",v));let T=b.program;n.updateUBOMapping(_,T);let y=t.render.frame;r[_.id]!==y&&(f(_),r[_.id]=y)}function u(_){let b=d();_.__bindingPointIndex=b;let S=i.createBuffer(),T=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Kt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=s[_.id],S=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,w=S.length;y<w;y++){let E=S[y];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)h(E[C],y,C,T);else h(E,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,S,T){if(x(_,b,S,T)===!0){let y=_.__offset,w=_.value;if(Array.isArray(w)){let E=0;for(let C=0;C<w.length;C++){let R=w[C],F=p(R);m(R,_.__data,E),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(E+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function m(_,b,S){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,S)}function x(_,b,S,T){let y=_.value,w=b+"_"+S;if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let E=T[w];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(_){let b=_.uniforms,S=0,T=16;for(let w=0,E=b.length;w<E;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let R=0,F=C.length;R<F;R++){let D=C[R],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,O=U.length;k<O;k++){let L=U[k],V=p(L),X=S%T,J=X%V.boundary,_t=X+J;S+=J,_t!==0&&T-_t<V.storage&&(S+=T-_t),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=V.storage}}}let y=S%T;return y>0&&(S+=T-y),_.__size=S,_.__cache={},this}function p(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),b}function v(_){let b=_.target;b.removeEventListener("dispose",v);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function M(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:M}}var Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Ex(){return Ei===null&&(Ei=new Ds(Ax,16,16,ms,An),Ei.name="DFG_LUT",Ei.minFilter=en,Ei.magFilter=en,Ei.wrapS=xi,Ei.wrapT=xi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var el=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Pn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=h,g=new Set([vc,xc,gc]),p=new Set([Pn,ci,Cr,Rr,dc,pc]),v=new Uint32Array(4),M=new Int32Array(4),_=new N,b=null,S=null,T=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,R=null,F=null,D=null,U=null;this._outputColorSpace=rn;let k=0,O=0,L=null,V=-1,X=null,J=new re,_t=new re,bt=null,Wt=new qt(0),Jt=0,se=e.width,Q=e.height,it=1,mt=null,Bt=null,xt=new re(0,0,se,Q),kt=new re(0,0,se,Q),Ee=!1,at=new Mr,ft=!1,dt=!1,pt=new ce,yt=new N,jt=new re,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ie(){return L===null?it:1}let B=n;function Me(I,G){return e.getContext(I,G)}let de,P,A,W,Z,tt,gt,vt,nt,rt,Mt,Vt,At,St,Ht,Zt,oe,H,Tt,st,wt,Rt,ht;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ne,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",ei,!1),B===null){let G="webgl2";if(B=Me(G,I),B===null)throw Me(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(I){throw e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ei,!1),Kt("WebGLRenderer: "+I.message),I}function Xt(){de=new N2(B),de.init(),wt=new yx(B,de),P=new T2(B,de,t,wt),A=new vx(B,de),P.reversedDepthBuffer&&f&&A.buffers.depth.setReversed(!0),F=B.createFramebuffer(),D=B.createFramebuffer(),U=B.createFramebuffer(),W=new O2(B),Z=new sx,tt=new _x(B,de,A,Z,P,wt,W),gt=new L2(E),vt=new zp(B),Rt=new M2(B,vt),nt=new U2(B,vt,W,Rt),rt=new z2(B,nt,vt,Rt,W),H=new B2(B,P,tt),Ht=new w2(Z),Mt=new ix(E,gt,de,P,Rt,Ht),Vt=new Tx(E,Z),At=new ax,St=new fx(de),oe=new b2(E,gt,A,rt,m,c),Zt=new xx(E,rt,P),ht=new wx(B,W,P,A),Tt=new S2(B,de,W),st=new F2(B,de,W),W.programs=Mt.programs,E.capabilities=P,E.extensions=de,E.properties=Z,E.renderLists=At,E.shadowMap=Zt,E.state=A,E.info=W}x!==Pn&&(w=new G2(x,e.width,e.height,o,s,r));let zt=new $h(E,B);this.xr=zt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=de.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=de.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(I){I!==void 0&&(it=I,this.setSize(se,Q,!1))},this.getSize=function(I){return I.set(se,Q)},this.setSize=function(I,G,$=!0){if(zt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}se=I,Q=G,e.width=Math.floor(I*it),e.height=Math.floor(G*it),$===!0&&(e.style.width=I+"px",e.style.height=G+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(se*it,Q*it).floor()},this.setDrawingBufferSize=function(I,G,$){se=I,Q=G,it=$,e.width=Math.floor(I*$),e.height=Math.floor(G*$),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(x===Pn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(J)},this.getViewport=function(I){return I.copy(xt)},this.setViewport=function(I,G,$,q){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,G,$,q),A.viewport(J.copy(xt).multiplyScalar(it).round())},this.getScissor=function(I){return I.copy(kt)},this.setScissor=function(I,G,$,q){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,G,$,q),A.scissor(_t.copy(kt).multiplyScalar(it).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(I){A.setScissorTest(Ee=I)},this.setOpaqueSort=function(I){mt=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,$=!0){let q=0;if(I){let Y=!1;if(L!==null){let Ct=L.texture.format;Y=g.has(Ct)}if(Y){let Ct=L.texture.type,Nt=p.has(Ct),It=oe.getClearColor(),Ft=oe.getClearAlpha(),Gt=It.r,le=It.g,pe=It.b;Nt?(v[0]=Gt,v[1]=le,v[2]=pe,v[3]=Ft,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Gt,M[1]=le,M[2]=pe,M[3]=Ft,B.clearBufferiv(B.COLOR,0,M))}else q|=B.COLOR_BUFFER_BIT}G&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ei,!1),oe.dispose(),At.dispose(),St.dispose(),Z.dispose(),gt.dispose(),rt.dispose(),Rt.dispose(),ht.dispose(),Mt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",yu),zt.removeEventListener("sessionend",bu),Ts.stop()};function Ne(I){I.preventDefault(),Ah("WebGLRenderer: Context Lost."),C=!0}function Se(){Ah("WebGLRenderer: Context Restored."),C=!1;let I=W.autoReset,G=Zt.enabled,$=Zt.autoUpdate,q=Zt.needsUpdate,Y=Zt.type;Xt(),W.autoReset=I,Zt.enabled=G,Zt.autoUpdate=$,Zt.needsUpdate=q,Zt.type=Y}function ei(I){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pi(I){let G=I.target;G.removeEventListener("dispose",pi),x0(G)}function x0(I){v0(I),Z.remove(I)}function v0(I){let G=Z.get(I).programs;G!==void 0&&(G.forEach(function($){Mt.releaseProgram($)}),I.isShaderMaterial&&Mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,$,q,Y,Ct){G===null&&(G=Yt);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,It=b0(I,G,$,q,Y);A.setMaterial(q,Nt);let Ft=$.index,Gt=1;if(q.wireframe===!0){if(Ft=nt.getWireframeAttribute($),Ft===void 0)return;Gt=2}let le=$.drawRange,pe=$.attributes.position,Ot=le.start*Gt,Te=(le.start+le.count)*Gt;Ct!==null&&(Ot=Math.max(Ot,Ct.start*Gt),Te=Math.min(Te,(Ct.start+Ct.count)*Gt)),Ft!==null?(Ot=Math.max(Ot,0),Te=Math.min(Te,Ft.count)):pe!=null&&(Ot=Math.max(Ot,0),Te=Math.min(Te,pe.count));let Qe=Te-Ot;if(Qe<0||Qe===1/0)return;Rt.setup(Y,q,It,$,Ft);let Be,Le=Tt;if(Ft!==null&&(Be=vt.get(Ft),Le=st,Le.setIndex(Be)),Y.isMesh)q.wireframe===!0?(A.setLineWidth(q.wireframeLinewidth*ie()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(Y.isLine){let mn=q.linewidth;mn===void 0&&(mn=1),A.setLineWidth(mn*ie()),Y.isLineSegments?Le.setMode(B.LINES):Y.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else Y.isPoints?Le.setMode(B.POINTS):Y.isSprite&&Le.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Le.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let mn=Y._multiDrawStarts,Pt=Y._multiDrawCounts,Tn=Y._multiDrawCount,_e=Ft?vt.get(Ft).bytesPerElement:1,$n=Z.get(q).currentProgram.getUniforms();for(let mi=0;mi<Tn;mi++)$n.setValue(B,"_gl_DrawID",mi),Le.render(mn[mi]/_e,Pt[mi])}else if(Y.isInstancedMesh)Le.renderInstances(Ot,Qe,Y.count);else if($.isInstancedBufferGeometry){let mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,mn);Le.renderInstances(Ot,Qe,Pt)}else Le.render(Ot,Qe)};function _u(I,G,$,q){R!==null&&I.isNodeMaterial&&R.setObject(q,I),ft===!0&&Ht.setState(I,$,!1),I.transparent===!0&&I.side===be&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,to(I,G,q),I.side=us,I.needsUpdate=!0,to(I,G,q),I.side=be):to(I,G,q)}this.compile=function(I,G,$=null){$===null&&($=I),R!==null&&R.renderStart(I,G,$),S=St.get($),S.init(G),y.push(S),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),I!==$&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,ft=Ht.init(this.clippingPlanes,dt),ft===!0&&Ht.setGlobalState(this.clippingPlanes,G),R!==null&&Zt.render(S.state.shadowsArray,$,G);let q=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ct=Y.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){let It=Ct[Nt];_u(It,$,G,Y),q.add(It)}else _u(Ct,$,G,Y),q.add(Ct)}),S=y.pop(),R!==null&&R.renderEnd(),q},this.compileAsync=function(I,G,$=null){let q=this.compile(I,G,$);return new Promise(Y=>{function Ct(){if(q.forEach(function(Nt){let Ft=Z.get(Nt).currentProgram;(Ft===void 0||Ft.isReady())&&q.delete(Nt)}),q.size===0){Y(I);return}setTimeout(Ct,10)}de.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let bl=null;function _0(I){bl&&bl(I)}function yu(){Ts.stop()}function bu(){Ts.start()}let Ts=new xd;Ts.setAnimationLoop(_0),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(I){bl=I,zt.setAnimationLoop(I),I===null?Ts.stop():Ts.start()},zt.addEventListener("sessionstart",yu),zt.addEventListener("sessionend",bu),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,G);let $=zt.enabled===!0&&zt.isPresenting===!0,q=w!==null&&(L===null||$)&&w.begin(E,L);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(G),G=zt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,G,L),S=St.get(I,y.length),S.init(G),S.state.textureUnits=tt.getTextureUnits(),y.push(S),pt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),at.setFromProjectionMatrix(pt,ai,G.reversedDepth),dt=this.localClippingEnabled,ft=Ht.init(this.clippingPlanes,dt),b=At.get(I,T.length),b.init(),T.push(b),zt.enabled===!0&&zt.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&Ml(Nt,G,-1/0,E.sortObjects)}Ml(I,G,0,E.sortObjects),b.finish(),R!==null&&R.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(mt,Bt),te=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,te&&oe.addToRenderList(b,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ft===!0&&Ht.beginShadows();let Y=S.state.shadowsArray;if(Zt.render(Y,I,G),ft===!0&&Ht.endShadows(),(q&&w.hasRenderPass())===!1){let Nt=b.opaque,It=b.transmissive;if(S.setupLights(),G.isArrayCamera){let Ft=G.cameras;if(It.length>0)for(let Gt=0,le=Ft.length;Gt<le;Gt++){let pe=Ft[Gt];Su(Nt,It,I,pe)}te&&oe.render(I);for(let Gt=0,le=Ft.length;Gt<le;Gt++){let pe=Ft[Gt];Mu(b,I,pe,pe.viewport)}}else It.length>0&&Su(Nt,It,I,G),te&&oe.render(I),Mu(b,I,G)}L!==null&&O===0&&(tt.updateMultisampleRenderTarget(L),tt.updateRenderTargetMipmap(L)),q&&w.end(E),I.isScene===!0&&I.onAfterRender(E,I,G),Rt.resetDefaultState(),V=-1,X=null,y.pop(),y.length>0?(S=y[y.length-1],tt.setTextureUnits(S.state.textureUnits),ft===!0&&Ht.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,R!==null&&R.renderEnd()};function Ml(I,G,$,q){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLightProbeGrid)S.pushLightProbeGrid(I);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(at)){q&&jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);let Nt=rt.update(I),It=I.material;It.visible&&b.push(I,Nt,It,$,jt.z,null,G)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(at))){let Nt=rt.update(I),It=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),jt.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),jt.copy(Nt.boundingSphere.center)),jt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let Ft=Nt.groups;for(let Gt=0,le=Ft.length;Gt<le;Gt++){let pe=Ft[Gt],Ot=It[pe.materialIndex];Ot&&Ot.visible&&b.push(I,Nt,Ot,$,jt.z,pe,G)}}else It.visible&&b.push(I,Nt,It,$,jt.z,null,G)}}let Ct=I.children;for(let Nt=0,It=Ct.length;Nt<It;Nt++)Ml(Ct[Nt],G,$,q)}function Mu(I,G,$,q){let{opaque:Y,transmissive:Ct,transparent:Nt}=I;S.setupLightsView($),ft===!0&&Ht.setGlobalState(E.clippingPlanes,$),q&&A.viewport(J.copy(q)),Y.length>0&&Qa(Y,G,$),Ct.length>0&&Qa(Ct,G,$),Nt.length>0&&Qa(Nt,G,$),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Su(I,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ot=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:Ot?An:Pn,minFilter:ds,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[q.id],Nt=q.viewport||J;Ct.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let It=E.getRenderTarget(),Ft=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(Wt),Jt=E.getClearAlpha(),Jt<1&&E.setClearColor(16777215,.5),E.clear(),te&&oe.render($);let le=E.toneMapping;E.toneMapping=Hn;let pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),ft===!0&&Ht.setGlobalState(E.clippingPlanes,q),Qa(I,$,q),tt.updateMultisampleRenderTarget(Ct),tt.updateRenderTargetMipmap(Ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Te=0,Qe=G.length;Te<Qe;Te++){let Be=G[Te],{object:Le,geometry:mn,material:Pt,group:Tn}=Be;if(Pt.side===be&&Le.layers.test(q.layers)){let _e=Pt.side;Pt.side=pn,Pt.needsUpdate=!0,Tu(Le,$,q,mn,Pt,Tn),Pt.side=_e,Pt.needsUpdate=!0,Ot=!0}}Ot===!0&&(tt.updateMultisampleRenderTarget(Ct),tt.updateRenderTargetMipmap(Ct))}E.setRenderTarget(It,Ft,Gt),E.setClearColor(Wt,Jt),pe!==void 0&&(q.viewport=pe),E.toneMapping=le}function Qa(I,G,$){let q=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Ct=I.length;Y<Ct;Y++){let Nt=I[Y],{object:It,geometry:Ft,group:Gt}=Nt,le=Nt.material;le.allowOverride===!0&&q!==null&&(le=q),It.layers.test($.layers)&&Tu(It,G,$,Ft,le,Gt)}}function Tu(I,G,$,q,Y,Ct){R!==null&&Y.isNodeMaterial&&R.setObject(I,Y),I.onBeforeRender(E,G,$,q,Y,Ct),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(E,G,$,q,I,Ct),Y.transparent===!0&&Y.side===be&&Y.forceSinglePass===!1?(Y.side=pn,Y.needsUpdate=!0,E.renderBufferDirect($,G,q,Y,I,Ct),Y.side=us,Y.needsUpdate=!0,E.renderBufferDirect($,G,q,Y,I,Ct),Y.side=be):E.renderBufferDirect($,G,q,Y,I,Ct),I.onAfterRender(E,G,$,q,Y,Ct)}function to(I,G,$){G.isScene!==!0&&(G=Yt);let q=Z.get(I),Y=S.state.lights,Ct=S.state.shadowsArray,Nt=Y.state.version,It=Mt.getParameters(I,Y.state,Ct,G,$,S.state.lightProbeGridArray),Ft=Mt.getProgramCacheKey(It),Gt=q.programs;q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let le=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;q.envMap=gt.get(I.envMap||q.environment,le),q.envMapRotation=q.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",pi),Gt=new Map,q.programs=Gt);let pe=Gt.get(Ft);if(pe!==void 0){if(q.currentProgram===pe&&q.lightsStateVersion===Nt)return Au(I,It),pe}else It.uniforms=Mt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,$,It),I.onBeforeCompile(It,E),pe=Mt.acquireProgram(It,Ft),Gt.set(Ft,pe),q.uniforms=It.uniforms;let Ot=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=Ht.uniform),Au(I,It),q.needsLights=S0(I),q.lightsStateVersion=Nt,q.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.lightProbe.value=Y.state.probe,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=S.state.lightProbeGridArray.length>0,q.currentProgram=pe,q.uniformsList=null,pe}function wu(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=Nr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Au(I,G){let $=Z.get(I);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function y0(I,G){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;_.setFromMatrixPosition(G.matrixWorld);for(let $=0,q=I.length;$<q;$++){let Y=I[$];if(Y.texture!==null&&Y.boundingBox.containsPoint(_))return Y}return null}function b0(I,G,$,q,Y){G.isScene!==!0&&(G=Yt),tt.resetTextureUnits();let Ct=G.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,It=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ge.workingColorSpace,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=gt.get(q.envMap||Nt,Ft),le=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!$.morphAttributes.position,Te=!!$.morphAttributes.normal,Qe=!!$.morphAttributes.color,Be=Hn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Be=E.toneMapping);let Le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mn=Le!==void 0?Le.length:0,Pt=Z.get(q),Tn=S.state.lights;if(ft===!0&&(dt===!0||I!==X)){let Ue=I===X&&q.id===V;Ht.setState(q,I,Ue)}let _e=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Tn.state.version||Pt.outputColorSpace!==It||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Gt||q.fog===!0&&Pt.fog!==Ct||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Ht.numPlanes||Pt.numIntersection!==Ht.numIntersection)||Pt.vertexAlphas!==le||Pt.vertexTangents!==pe||Pt.morphTargets!==Ot||Pt.morphNormals!==Te||Pt.morphColors!==Qe||Pt.toneMapping!==Be||Pt.morphTargetsCount!==mn||!!Pt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(_e=!0):(_e=!0,Pt.__version=q.version);let $n=Pt.currentProgram;_e===!0&&($n=to(q,G,Y),R&&q.isNodeMaterial&&R.onUpdateProgram(q,$n,Pt));let mi=!1,Yi=!1,$s=!1,Re=$n.getUniforms(),Je=Pt.uniforms;if(A.useProgram($n.program)&&(mi=!0,Yi=!0,$s=!0),q.id!==V&&(V=q.id,Yi=!0),Pt.needsLights){let Ue=y0(S.state.lightProbeGridArray,Y);Pt.lightProbeGrid!==Ue&&(Pt.lightProbeGrid=Ue,Yi=!0)}if(mi||X!==I){A.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(B,"projectionMatrix",I.projectionMatrix),Re.setValue(B,"viewMatrix",I.matrixWorldInverse);let Zi=Re.map.cameraPosition;Zi!==void 0&&Zi.setValue(B,yt.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Re.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,Yi=!0,$s=!0)}if(Pt.needsLights&&(Tn.state.sunShadowMap.length>0&&Re.setValue(B,"sunShadowMap",Tn.state.sunShadowMap,tt),Tn.state.directionalShadowMap.length>0&&Re.setValue(B,"directionalShadowMap",Tn.state.directionalShadowMap,tt),Tn.state.spotShadowMap.length>0&&Re.setValue(B,"spotShadowMap",Tn.state.spotShadowMap,tt),Tn.state.pointShadowMap.length>0&&Re.setValue(B,"pointShadowMap",Tn.state.pointShadowMap,tt)),Y.isSkinnedMesh){Re.setOptional(B,Y,"bindMatrix"),Re.setOptional(B,Y,"bindMatrixInverse");let Ue=Y.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Re.setValue(B,"boneTexture",Ue.boneTexture,tt))}Y.isBatchedMesh&&(Re.setOptional(B,Y,"batchingTexture"),Re.setValue(B,"batchingTexture",Y._matricesTexture,tt),Re.setOptional(B,Y,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",Y._indirectTexture,tt),Re.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",Y._colorsTexture,tt));let ji=$.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&H.update(Y,$,$n),(Yi||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,Re.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Je.envMapIntensity.value=G.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Ex()),Yi){if(Re.setValue(B,"toneMappingExposure",E.toneMappingExposure),Pt.needsLights&&M0(Je,$s),Ct&&q.fog===!0&&Vt.refreshFogUniforms(Je,Ct),Vt.refreshMaterialUniforms(Je,q,it,Q,S.state.transmissionRenderTarget[I.id]),Pt.needsLights&&Pt.lightProbeGrid){let Ue=Pt.lightProbeGrid;Je.probesSH.value=Ue.texture,Je.probesMin.value.copy(Ue.boundingBox.min),Je.probesMax.value.copy(Ue.boundingBox.max),Je.probesResolution.value.copy(Ue.resolution)}Nr.upload(B,wu(Pt),Je,tt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Nr.upload(B,wu(Pt),Je,tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Re.setValue(B,"center",Y.center),Re.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Re.setValue(B,"normalMatrix",Y.normalMatrix),Re.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ue=q.uniformsGroups;for(let Zi=0,Ks=Ue.length;Zi<Ks;Zi++){let Iu=Ue[Zi];ht.update(Iu,$n),ht.bind(Iu,$n)}}return $n}function M0(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function S0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,G,$){let q=Z.get(I);q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Z.get(I.texture).__webglTexture=G,Z.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let $=Z.get(I);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,$=0){L=I,k=G,O=$;let q=null,Y=!1,Ct=!1;if(I){let It=Z.get(I);if(It.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(B.FRAMEBUFFER,It.__webglFramebuffer),J.copy(I.viewport),_t.copy(I.scissor),bt=I.scissorTest,A.viewport(J),A.scissor(_t),A.setScissorTest(bt),V=-1;return}else if(It.__webglFramebuffer===void 0)tt.setupRenderTarget(I);else if(It.__hasExternalTextures)tt.rebindTextures(I,Z.get(I.texture).__webglTexture,Z.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let le=I.depthTexture;if(It.__boundDepthTexture!==le){if(le!==null&&Z.has(le)&&(I.width!==le.image.width||I.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(I)}}let Ft=I.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Gt=Z.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?q=Gt[G][$]:q=Gt[G],Y=!0):I.samples>0&&tt.useMultisampledRTT(I)===!1?q=Z.get(I).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[$]:q=Gt,J.copy(I.viewport),_t.copy(I.scissor),bt=I.scissorTest}else J.copy(xt).multiplyScalar(it).floor(),_t.copy(kt).multiplyScalar(it).floor(),bt=Ee;if($!==0&&(q=F),A.bindFramebuffer(B.FRAMEBUFFER,q)&&A.drawBuffers(I,q),A.viewport(J),A.scissor(_t),A.setScissorTest(bt),Y){let It=Z.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,$)}else if(Ct){let It=G;for(let Ft=0;Ft<I.textures.length;Ft++){let Gt=Z.get(I.textures[Ft]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ft,Gt.__webglTexture,$,It)}}else if(I!==null&&$!==0){let It=Z.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,$)}V=-1};function Eu(I){let G=Z.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=P.textureFormatReadable(I.format),G.__typeReadable=P.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,$,q,Y,Ct,Nt,It=0){if(!(I&&I.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Z.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){A.bindFramebuffer(B.FRAMEBUFFER,Ft);try{let Gt=I.textures[It],le=Gt.format,pe=Gt.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ot=Eu(Gt);if(Ot.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-q&&$>=0&&$<=I.height-Y&&B.readPixels(G,$,q,Y,wt.convert(le),wt.convert(pe),Ct)}finally{let Gt=L!==null?Z.get(L).__webglFramebuffer:null;A.bindFramebuffer(B.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,G,$,q,Y,Ct,Nt,It=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Z.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft)if(G>=0&&G<=I.width-q&&$>=0&&$<=I.height-Y){A.bindFramebuffer(B.FRAMEBUFFER,Ft);let Gt=I.textures[It],le=Gt.format,pe=Gt.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ot=Eu(Gt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(G,$,q,Y,wt.convert(le),wt.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Qe=L!==null?Z.get(L).__webglFramebuffer:null;A.bindFramebuffer(B.FRAMEBUFFER,Qe);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kf(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Te),B.deleteSync(Be),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(I.image.width*q),Ct=Math.floor(I.image.height*q),Nt=G!==null?G.x:0,It=G!==null?G.y:0;tt.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Nt,It,Y,Ct),A.unbindTexture()},this.copyTextureToTexture=function(I,G,$=null,q=null,Y=0,Ct=0){let Nt,It,Ft,Gt,le,pe,Ot,Te,Qe,Be=I.isCompressedTexture?I.mipmaps[Ct]:I.image;if($!==null)Nt=$.max.x-$.min.x,It=$.max.y-$.min.y,Ft=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,le=$.min.y,pe=$.isBox3?$.min.z:0;else{let Je=Math.pow(2,-Y);Nt=Math.floor(Be.width*Je),It=Math.floor(Be.height*Je),I.isDataArrayTexture?Ft=Be.depth:I.isData3DTexture?Ft=Math.floor(Be.depth*Je):Ft=1,Gt=0,le=0,pe=0}q!==null?(Ot=q.x,Te=q.y,Qe=q.z):(Ot=0,Te=0,Qe=0);let Le=wt.convert(G.format),mn=wt.convert(G.type),Pt;G.isData3DTexture?(tt.setTexture3D(G,0),Pt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(tt.setTexture2DArray(G,0),Pt=B.TEXTURE_2D_ARRAY):(tt.setTexture2D(G,0),Pt=B.TEXTURE_2D),A.activeTexture(B.TEXTURE0),A.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Tn=A.getParameter(B.UNPACK_ROW_LENGTH),_e=A.getParameter(B.UNPACK_IMAGE_HEIGHT),$n=A.getParameter(B.UNPACK_SKIP_PIXELS),mi=A.getParameter(B.UNPACK_SKIP_ROWS),Yi=A.getParameter(B.UNPACK_SKIP_IMAGES);A.pixelStorei(B.UNPACK_ROW_LENGTH,Be.width),A.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Be.height),A.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),A.pixelStorei(B.UNPACK_SKIP_ROWS,le),A.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let $s=I.isDataArrayTexture||I.isData3DTexture,Re=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let Je=Z.get(I),ji=Z.get(G),Ue=Z.get(Je.__renderTarget),Zi=Z.get(ji.__renderTarget);A.bindFramebuffer(B.READ_FRAMEBUFFER,Ue.__webglFramebuffer),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ks=0;Ks<Ft;Ks++)$s&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(I).__webglTexture,Y,pe+Ks),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(G).__webglTexture,Ct,Qe+Ks)),B.blitFramebuffer(Gt,le,Nt,It,Ot,Te,Nt,It,B.DEPTH_BUFFER_BIT,B.NEAREST);A.bindFramebuffer(B.READ_FRAMEBUFFER,null),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||Z.has(I)){let Je=Z.get(I),ji=Z.get(G);A.bindFramebuffer(B.READ_FRAMEBUFFER,D),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Ue=0;Ue<Ft;Ue++)$s?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,Y,pe+Ue):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,Y),Re?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ji.__webglTexture,Ct,Qe+Ue):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ji.__webglTexture,Ct),Y!==0?B.blitFramebuffer(Gt,le,Nt,It,Ot,Te,Nt,It,B.COLOR_BUFFER_BIT,B.NEAREST):Re?B.copyTexSubImage3D(Pt,Ct,Ot,Te,Qe+Ue,Gt,le,Nt,It):B.copyTexSubImage2D(Pt,Ct,Ot,Te,Gt,le,Nt,It);A.bindFramebuffer(B.READ_FRAMEBUFFER,null),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Re?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Pt,Ct,Ot,Te,Qe,Nt,It,Ft,Le,mn,Be.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,Ct,Ot,Te,Qe,Nt,It,Ft,Le,Be.data):B.texSubImage3D(Pt,Ct,Ot,Te,Qe,Nt,It,Ft,Le,mn,Be):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,Ot,Te,Nt,It,Le,mn,Be.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,Ot,Te,Be.width,Be.height,Le,Be.data):B.texSubImage2D(B.TEXTURE_2D,Ct,Ot,Te,Nt,It,Le,mn,Be);A.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),A.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e),A.pixelStorei(B.UNPACK_SKIP_PIXELS,$n),A.pixelStorei(B.UNPACK_SKIP_ROWS,mi),A.pixelStorei(B.UNPACK_SKIP_IMAGES,Yi),Ct===0&&G.generateMipmaps&&B.generateMipmap(Pt),A.unbindTexture()},this.initRenderTarget=function(I){Z.get(I).__webglFramebuffer===void 0&&tt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?tt.setTextureCube(I,0):I.isData3DTexture?tt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?tt.setTexture2DArray(I,0):tt.setTexture2D(I,0),A.unbindTexture()},this.resetState=function(){k=0,O=0,L=null,A.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Kh=new N(.085,.3,-1).normalize(),li=new N(-.8,.42,.62).normalize(),En=()=>({value:new N}),ae={LUNA:{value:Kh},t:{value:0},mar:{value:-210},playa:{value:-9999},dim:{value:1},viento:{value:1},luces:{value:[]},luzC:{value:[]},foco:{value:new re(0,0,0,0)},h0:En(),h1:En(),h2:En(),h3:En(),lat:En(),as0:En(),as1:En(),ast:En(),hal:En(),nu0:En(),nu1:En(),ma0:En(),ma1:En(),esp:En(),kk:{value:new re(1,.088,0,1)},modo:{value:0},RI:En()},Qh=i=>{for(let t in i)if(ae[t]){let e=ae[t].value;Array.isArray(i[t])?e.set(...i[t]):ae[t].value=i[t]}},Vs=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`,Td=Vs+`
uniform vec3 LUNA,h0,h1,h2,h3,lat,as0,as1,ast,hal,nu0,nu1,ma0,ma1,esp;uniform vec4 kk;uniform float modo;
vec3 cielo(vec3 d){float h=max(d.y,0.);
 vec3 c=mix(h0,h1,smoothstep(0.,.13,h));c=mix(c,h2,smoothstep(.09,.36,h));c=mix(c,h3,smoothstep(.3,.95,h));
 vec2 f=normalize(d.xz+1e-4);float s=max(dot(f,normalize(vec2(-.92,-.40))),0.);
 c+=lat*pow(s,5.)*exp(-h*6.)*.95;return c*.60;}
vec3 halo(vec3 d){float a=max(dot(d,LUNA),0.);return hal*(pow(a,900.)*.34+pow(a,90.)*.16+pow(a,14.)*.07);}
vec3 luna(vec3 d,float tam,float b){float a=acos(clamp(dot(d,LUNA),-1.,1.));return ast*(1.-smoothstep(tam-b,tam+b,a));}`;function wd(){let i=new Ie({depthWrite:!1,depthTest:!1,uniforms:{...ae,ip:{value:new ce},ojo:{value:new N}},vertexShader:"uniform mat4 ip;uniform vec3 ojo;varying vec3 vd;void main(){vec4 w=ip*vec4(position.xy,1.,1.);vd=w.xyz/w.w-ojo;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Td+`uniform float t,dim;varying vec3 vd;
void main(){vec3 d=normalize(vd);vec3 c=cielo(d);
 float a=acos(clamp(dot(d,LUNA),-1.,1.));float R=max(kk.y,1e-4);
 if(d.y>.14&&kk.x>0.){vec2 q=d.xy/abs(d.z)*62.;vec2 i=floor(q);float r=h21(i);vec2 o=vec2(h21(i+3.),h21(i+7.))-.5;float e=smoothstep(.16,.0,length(fract(q)-.5-o*.6));c+=vec3(1.,.92,.85)*e*step(.80,r)*(.35+.65*sin(t*(1.+r*3.)+r*40.)*.5+.3)*smoothstep(.16,.5,d.y)*1.3*kk.x;}
 if(kk.y>0.&&kk.z>.5){c=mix(c,mix(as0,as1,smoothstep(R,-R,(d.y-LUNA.y)*1.4)),smoothstep(R*1.02,R*.97,a));}else if(kk.y>0.&&a<R*1.03){vec3 x=normalize(cross(LUNA,vec3(0,1,0))),y=cross(x,LUNA);vec2 p=vec2(dot(d,x),dot(d,y))/R;float z=sqrt(max(0.,1.-dot(p,p)));
  float m=fbm(p*2.1+4.)*.65+fbm(p*5.+9.)*.35;float cr=0.;for(int i=0;i<7;i++){vec2 k=vec2(h21(vec2(float(i),2.)),h21(vec2(float(i),5.)))*1.5-.75;float w=.10+.13*h21(vec2(float(i),9.));float q=length(p-k)/w;cr+=smoothstep(1.,.7,q)*.16-smoothstep(.16,.0,abs(q-1.05))*.10;}
  vec3 l=mix(as0,as1,smoothstep(.36,.66,m))*(1.-cr)*(.62+.5*z);c=mix(c,l*.95,smoothstep(R*1.01,R*.985,a));}
 c+=halo(d);
 if(d.y>0.&&kk.w>0.){vec2 q=d.xz/(d.y+.10);float n=fbm(vec2(q.x*.55+t*.006,q.y*1.5));float k=smoothstep(.62-.12*kk.w,.80,n)*smoothstep(.015,.10,d.y)*smoothstep(.62,.22,d.y);float n2=fbm(vec2(q.x*.55+.10+t*.006,q.y*1.5-.22));
  vec3 nc=mix(nu0,nu1,clamp((n-n2)*3.4+.42,0.,1.));nc=mix(nc,hal,.4*pow(max(dot(d,LUNA),0.),40.));c=mix(c,nc,k*.86*min(1.,kk.w));}
 gl_FragColor=vec4(c*dim,1.);}`}),t=new Qt(new $e(2,2),i);return t.frustumCulled=!1,t.renderOrder=-100,t}function Ad(){let i=new $e(1,1,1,1);i.rotateX(-Math.PI/2);let t=new Ie({uniforms:ae,vertexShader:"uniform float mar;varying vec3 w;void main(){w=vec3(position.x*16000.,mar,position.z*9000.-4100.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Td+`uniform float t,playa,dim,mar;uniform vec4 luces[6];uniform vec3 luzC[6];uniform vec4 foco;varying vec3 w;
vec2 ola(vec2 p,vec2 d,float f,float s){float ph=dot(p,d)*f+t*s+sin(p.y*f*.31+p.x*f*.2)*2.5;return d*cos(ph);}
void main(){vec3 v=cameraPosition-w;float D=length(v);v/=D;vec2 p=w.xz;
 if(modo>.5){vec3 c;float lej=smoothstep(3800.,8200.,D)*.92;
  if(modo<1.5){vec2 q=p*.0021+vec2(t*.012,0.);float a=fbm(q)+.45*fbm(q*2.7+4.),b=fbm(q+vec2(-.12,-.10))+.45*fbm((q+vec2(-.12,-.10))*2.7+4.);float l=clamp((a-b)*3.4+.50,0.,1.);c=mix(ma0,ma1,l)*(.80+.38*a);c+=halo(normalize(vec3(-v.x,.08,-v.z)))*1.4;lej=smoothstep(1800.,6800.,D);}
  else if(modo<2.5){float n=vn(p*.9),m=fbm(p*.011),ch=smoothstep(.40,.56,m);vec2 g=(vec2(vn(p*.09+t*.8),vn(p*.09+vec2(9.,-t*.7)))-.5)*mix(.30,.05,ch);vec3 r=reflect(-v,normalize(vec3(-g.x,1.,-g.y)));r.y=abs(r.y);float F=.04+.96*pow(1.-max(v.y,0.),5.);
   c=ma0*(.7+.5*n);float x=abs(p.x),li=step(abs(x-150.),4.)*step(.42,fract(p.y/150.))+step(abs(x-330.),3.)+step(abs(x-9.),2.5);float ce=step(abs(p.y+560.),44.)*step(.5,fract(p.x/46.));c=mix(c,ma1*(.75+.4*n),clamp(li+ce,0.,1.)*.75*step(x,900.));
   c=mix(c,cielo(r)*.8+halo(r)*1.5,clamp(F*mix(.35,1.,ch)+.10*ch,0.,.9));for(int i=0;i<6;i++){if(luces[i].w<=0.)continue;vec3 l=vec3(luces[i].x,luces[i].y,luces[i].z)-w;l=normalize(l);vec3 q=r;q.y=mix(q.y,l.y,.6);c+=luzC[i]*pow(max(dot(normalize(q),l),0.),160.)*luces[i].w*(.25+F);}}
  else{vec2 q=p/64.,e=abs(fract(q-.5)-.5)/fwidth(q);float li=1.-min(min(e.x,e.y)*.8,1.);vec2 k=floor(q);float pr=step(.965,h21(k+floor(t*.7+h21(k)*9.)));float al=exp(-D*.00042);c=ma0+ma1*(li*.75+pr*.22)*al;vec3 r=reflect(-v,vec3(0.,1.,0.));c+=cielo(r)*.35;float on=exp(-abs(fract(length(p-vec2(0.,-500.))*.0011-t*.13)-.5)*60.);c+=ma1*on*li*1.6*al;}
  if(foco.w>0.){float q=length(p-foco.xy);c+=vec3(1.,.8,.7)*smoothstep(14.,0.,abs(q-foco.z))*foco.w*.8;}
  c=mix(c,cielo(vec3(-v.x,.004,-v.z)),lej);gl_FragColor=vec4(c*dim,1.);return;}
 float lj=smoothstep(200.,5200.,D);
 vec2 g=ola(p,normalize(vec2(.2,1.)),.020,.9)*.05+ola(p,normalize(vec2(-.5,1.)),.047,1.5)*.055+ola(p,normalize(vec2(.9,.6)),.11,2.3)*.045*(1.-lj);
 g+=(vec2(vn(p*vec2(.05,.12)+t*.5),vn(p*vec2(.05,.12)+vec2(40.,-t*.45)))-.5)*.24*(1.-lj*.45);
 g+=(vec2(vn(p*vec2(.16,.4)-t*.9),vn(p*vec2(.16,.4)+vec2(70.,t)))-.5)*.16*(1.-lj);
 vec3 n=normalize(vec3(-g.x*.75,1.,-g.y));vec3 r=reflect(-v,n);r.y=abs(r.y);
 float F=.03+.97*pow(1.-max(dot(n,v),0.),5.);F=mix(F,.62,smoothstep(900.,6000.,D)*.7);
 vec3 hondo=ma0+ma1*smoothstep(1600.,200.,D);
 vec3 c=mix(hondo,cielo(r)*.64,clamp(F,0.,.92));
 vec3 rl=normalize(vec3(r.x,r.y,r.z));c+=luna(rl,.125,.035)*.62*(.35+F);c+=halo(rl)*1.2;
 for(int i=0;i<6;i++){if(luces[i].w<=0.)continue;vec3 l=vec3(luces[i].x,luces[i].y,luces[i].z)-w;float dl=length(l);l/=dl;vec3 q=r;q.y=mix(q.y,l.y,.62);float e=pow(max(dot(normalize(q),l),0.),260.);c+=luzC[i]*e*luces[i].w*(.25+F);}
 float d=playa-w.z;
 if(playa>-9000.){float b=(vn(vec2(p.x*.012,t*.12))-.5)*46.+(vn(p*vec2(.05,.03))-.5)*22.;float q=d+b;
  float av=fract(t*.085),o1=smoothstep(26.,0.,abs(q-(1.-av)*170.))*av*(.35+.9*vn(p*vec2(.07,.16)+t*.3)),o2=smoothstep(20.,0.,abs(q-(1.-fract(t*.085+.5))*170.))*fract(t*.085+.5)*(.35+.9*vn(p*vec2(.07,.16)-t*.3));
  float or=smoothstep(26.,4.,q)*smoothstep(-30.,0.,q);c=mix(c,esp,clamp(o1+o2+or*.75*(.45+vn(p*.11+t*.2)),0.,1.)*.8);}
 float es=step(.86,vn(p*vec2(.010,.05)+vec2(t*.10,0.)))*smoothstep(.55,.8,vn(p*vec2(.05,.2)+t*.4))*(1.-lj);c=mix(c,esp*.85,es*.32);
 if(foco.w>0.){float q=length(p-foco.xy);c+=vec3(1.,.8,.7)*smoothstep(14.,0.,abs(q-foco.z))*foco.w*.8;}
 c=mix(c,cielo(vec3(-v.x,.004,-v.z)),smoothstep(3800.,8200.,D)*.92);
 gl_FragColor=vec4(c*dim,1.);}`}),e=new Qt(i,t);return e.frustumCulled=!1,e.renderOrder=-50,e}function Id(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new me,l=0;for(let u=0;u<i.length;++u){let d=i[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(e){let u=0,d=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let m=0;m<h.count;++m)d.push(h.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Ed(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let x=0;x<a[u].length;++x)h.push(a[u][x][f]);let m=Ed(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Ed(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new xe(a,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/e;for(let f=0,h=u.count;f<h;f++)for(let m=0;m<e;m++){let x=u.getComponent(f,m);o.setComponent(f+d,m,x)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var sl=7,Hs=i=>{sl=i},Ge=()=>(sl=sl*16807%2147483647,sl/2147483647),j=(i,t)=>i+Ge()*(t-i),Xn=i=>new qt(i),Fe=class{constructor(){this.g={}}mete(t,e,n,s=.72){e=e.index?e.toNonIndexed():e;let r=e.attributes.position.count,a=new Float32Array(r*3),o=Xn(n);e.computeBoundingBox();let c=e.boundingBox,l=Math.max(1,c.max.y-c.min.y),u=e.attributes.position;for(let d=0;d<r;d+=3){let f=.93+Ge()*.12;for(let h=d;h<d+3&&h<r;h++){let m=s+(1-s)*Math.min(1,(u.getY(h)-c.min.y)/l*1.6);a[h*3]=o.r*f*m,a[h*3+1]=o.g*f*m,a[h*3+2]=o.b*f*m}}e.setAttribute("color",new xe(a,3));for(let d of Object.keys(e.attributes))["position","normal","uv","color"].includes(d)||e.deleteAttribute(d);return e.attributes.uv||e.setAttribute("uv",new xe(new Float32Array(r*2),2)),(this.g[t]=this.g[t]||[]).push(e),e}caja(t,e,n,s,r,a,o,c,l={}){let u=new wn(n,s,r,1,1,1);if(l.punta){let d=u.attributes.position;for(let f=0;f<d.count;f++)d.getY(f)>0&&(d.setX(f,d.getX(f)*l.punta),d.setZ(f,d.getZ(f)*l.punta));u.computeVertexNormals()}return l.rx&&u.rotateX(l.rx),l.rz&&u.rotateZ(l.rz),l.ry&&u.rotateY(l.ry),u.translate(a,o,c),this.mete(t,u,e,l.osc)}palo(t,e,n,s,r,a,o,c,l={}){let u=new He(s,n,r,l.n||8,1);return l.rx&&u.rotateX(l.rx),l.rz&&u.rotateZ(l.rz),u.translate(a,o,c),this.mete(t,u,e,l.osc)}bola(t,e,n,s,r,a,o={}){let c=new We(n,o.n||14,o.m||10);return c.scale(o.sx||1,o.sy||1,o.sz||1),c.translate(s,r,a),this.mete(t,c,e,o.osc===void 0?.6:o.osc)}cierra(t,e,n,s){for(let r in this.g){let a=Id(this.g[r]),o=new Qt(a,t[r]);o.castShadow=r!=="luz"&&r!=="agua"&&r!=="neon",o.receiveShadow=r!=="luz"&&r!=="neon",o.layers.set(e),n.add(o)}}};function Ws(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ps(s);return r.colorSpace=n.lineal?Wn:rn,r.anisotropy=4,n.rep&&(r.wrapS=r.wrapT=gr),n.px&&(r.magFilter=Ye),r}var Cd=(i,t,e,n,s,r)=>{i.font=s+'px "Jersey 10",sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(t,e,n)};function nn(i,t,e,n,s,r={}){return Ws(t*4,e*4,(a,o,c)=>{a.fillStyle=n,a.fillRect(0,0,o,c),a.fillStyle="rgba(0,0,0,.14)";for(let u=0;u<60;u++)a.fillRect(u*137%o,u*71%c,14+u*13%40,2);r.borde&&(a.strokeStyle=r.borde,a.lineWidth=8,a.strokeRect(6,6,o-12,c-12));let l=Array.isArray(i)?i:[i];l.forEach((u,d)=>{let f=c/l.length*(l.length>1?.92:.86);a.font=f+'px "Jersey 10"';let h=a.measureText(u).width;h>o*.9&&(f*=o*.9/h),Cd(a,u,o/2+(r.dx||0),c*(d+.5)/l.length,f,Array.isArray(s)?s[d]:s)}),r.mas&&r.mas(a,o,c)},{})}function Ix(){let i=Ws(256,256,(e,n,s)=>{e.fillStyle="#fff",e.fillRect(0,0,n,s);for(let r=0;r<s;r+=32){e.fillStyle="rgba(60,30,30,.55)",e.fillRect(0,r,n,3),e.fillStyle="rgba(255,255,255,.5)",e.fillRect(0,r+3,n,2);for(let a=0;a<9;a++)e.fillStyle="rgba(70,40,30,"+j(.05,.16)+")",e.fillRect(j(0,n),r+j(6,28),j(20,90),j(1,3))}},{rep:1}),t={vertexColors:!0,roughness:.86,metalness:0};return{liso:new Ce(t),chato:new Ce({...t,flatShading:!0,roughness:.95}),tabla:new Ce({...t,map:i}),brillo:new Ce({...t,roughness:.28}),luz:new yn({vertexColors:!0,toneMapped:!1}),neon:new yn({vertexColors:!0,toneMapped:!1,color:new qt(3,3,3)}),doble:new Ce({vertexColors:!0,side:be,roughness:.85})}}function Cx(i={}){let t=new Ce({color:"#ffffff",vertexColors:!0,roughness:.96});return t.onBeforeCompile=e=>{e.uniforms.uPlaya=ae.playa,e.uniforms.uT=ae.t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uPlaya,uT;`+Vs+`
float alt(vec2 p){float r=sin(p.x*.16+p.y*.34+vn(p*.03)*7.)*.5+.5;return r*.55+vn(p*.32)*.5+vn(p*.9)*.22;}`).replace("#include <color_fragment>",`#include <color_fragment>
 float gr=vn(vW.xz*1.7),mz=fbm(vW.xz*.022);diffuseColor.rgb*=.80+.22*mz+.16*gr;
 float cq=step(.972,h21(floor(vW.xz*.33)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.86,.78),cq*.55);
 float mj=uPlaya>-9000.?smoothstep(uPlaya+64.,uPlaya+4.,vW.z+(vn(vec2(vW.x*.012,uT*.12))-.5)*30.):0.;diffuseColor.rgb*=1.-.52*mj;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,mj);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 p=vW.xz;float e=.9,a=alt(p);vec3 b=vec3(a-alt(p+vec2(e,0.)),0.,a-alt(p+vec2(0.,e)))*(1.-mj)*.85;normal=normalize(normal+(viewMatrix*vec4(b,0.)).xyz);}`)},t}function gs(i,t,e,n=1,s){let r=new me,a=[],o=[];for(let h=0;h<3;h++){let m=h*1.05,x=Math.cos(m),g=Math.sin(m),p=(h-1)*2.2;for(let[v,M]of[[-1,0],[1,0],[0,1]])a.push(p+v*1.1*x+(M?(h-1)*4:0),M*22,v*1.1*g),o.push(M)}r.setAttribute("position",new Lt(a,3)),r.setAttribute("k",new Lt(o,1)),r.computeVertexNormals();let c=new _a({color:"#fff",side:be});c.onBeforeCompile=h=>{h.uniforms.uT=ae.t,h.uniforms.uV=ae.viento,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float k;uniform float uT,uV;varying float vk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vk=k;vec3 o=instanceMatrix[3].xyz;transformed.x+=k*(sin(uT*1.9+o.x*.03+o.z*.02)*4.+5.+sin(uT*5.+o.x*.2)*1.4)*uV;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying float vk;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.42+.9*vk;`)};let l=new zn(r,c,i),u=new ce,d=new dn,f=new N(0,1,0);for(let h=0;h<i;h++){let[m,x,g,p]=t(h);d.setFromAxisAngle(f,j(0,6.3));let v=(p||1)*j(.6,1.25)*n;u.compose(new N(m,x,g),d,new N(v,v*j(.8,1.3),v)),l.setMatrixAt(h,u),l.setColorAt(h,Xn((s||["#7f9a48","#a5a552","#5f8240","#c4b465"])[h%4]))}return l.layers.set(e),l.receiveShadow=!0,l.frustumCulled=!1,l}function rl(i,t,e){let n=new Fe,s=[["#fff1d8","#e2604f","#2f8fae"],["#ffd76a","#2b2a4e","#e2604f"],["#6fe0c4","#fff1d8","#c0398a"],["#ffe45a","#1f9a5a","#2f6ae0"],["#1f9a5a","#ffe45a","#fff3dc"],["#fff3dc","#1f9a5a","#ffe45a"]][e%6],r=new Gn,a=t/2+3,o=15;r.moveTo(-a,0),r.bezierCurveTo(-a*.92,o*.75,-a*.45,o,0,o),r.bezierCurveTo(a*.55,o,a*.96,o*.62,a,0),r.bezierCurveTo(a*.96,-o*.62,a*.55,-o,0,-o),r.bezierCurveTo(-a*.45,-o,-a*.92,-o*.75,-a,0);let c=new Ti(r,{depth:4,bevelEnabled:!0,bevelSize:1.6,bevelThickness:1.6,bevelSegments:2,curveSegments:14});c.rotateX(-Math.PI/2),c.translate(0,-5.6,0),n.mete("brillo",c,s[0],.9);for(let[u,d]of[[-7,s[1]],[0,s[2]],[7,s[1]]])n.caja("brillo",d,t*(u?.86:.97),.5,u?2.4:4.4,0,.1,u,{osc:1});for(let u of[-1,1])n.caja("brillo",s[1],9,.6,26*.72,u*t*.27,.15,0,{osc:1});n.mete("brillo",(()=>{let u=new Gn;u.moveTo(0,0),u.quadraticCurveTo(-3,-10,-12,-14),u.quadraticCurveTo(-13,-5,-11,0);let d=new Ti(u,{depth:1.6,bevelEnabled:!1});return d.translate(t*.42,-6,-.8),d})(),s[1]);let l=new we;n.cierra(i,0,l);for(let u of[-t*.34,t*.34])for(let d of[0]){let f=new Qt(new He(.55,.55,900,4),i.liso),h=new Float32Array(f.geometry.attributes.position.count*3).fill(.1);f.geometry.setAttribute("color",new xe(h,3)),f.position.set(u,450,d),f.castShadow=!1,l.add(f)}return l}function Rd(i,t){let e=Ix();e.arena=Cx();let n=[],s={M:e,luces:n},r=new Ma("#a9a4ea","#6a3f34",1.25),a=new Us("#ffbd84",2.9),o=new Us("#ff5a3c",.9);a.position.copy(li).multiplyScalar(900),o.position.copy(Kh).multiplyScalar(900),a.castShadow=!0,a.shadow.mapSize.set(t.sm,t.sm),Object.assign(a.shadow.camera,{left:-560,right:560,top:430,bottom:-330,near:100,far:2200}),a.shadow.bias=-6e-4,a.shadow.normalBias=1.2,a.shadow.radius=3;for(let b of[r,o])b.layers.enable(1),i.add(b);a.layers.set(1),a.target.position.set(0,0,-330),a.position.z-=330,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,Object.assign(a.shadow.camera,{left:-820,right:820,top:470,bottom:-380});let c=new Us("#ffbd84",2.9);c.position.copy(li).multiplyScalar(900),c.castShadow=!0,c.shadow.mapSize.set(t.sm,t.sm),Object.assign(c.shadow.camera,{left:-470,right:470,top:470,bottom:-300,near:100,far:2e3}),c.shadow.bias=-8e-4,c.shadow.normalBias=1,c.layers.set(0),c.shadow.radius=2.5,i.add(a,a.target,c,c.target),s.sol=a,s.sol0=c,s.amb=r,s.con=o,s.pt=[0,1,2].map(()=>{let b=new wa("#fff",0,460,1.6);return b.layers.enable(1),i.add(b),b});let l=new we;i.add(l),s.fondo=l;let u=new Fe,d=[],f=(b,S,T,y,w,E,C,R={})=>{let F=new wn(S,T,y),D=new Ce({color:R.canto||"#2a1a20",roughness:.8}),U=new Qt(F,[D,D,D,D,new Ce({map:b,roughness:.7,emissive:"#fff",emissiveMap:b,emissiveIntensity:R.e===void 0?.55:R.e}),D]);return U.position.set(w,E,C),R.ry&&(U.rotation.y=R.ry),R.rz&&(U.rotation.z=R.rz),U.castShadow=!0,U.layers.set(1),l.add(U),U},h=(b,S,T,y,w)=>{n.push({p:new re(b,S,T,w),c:Xn(y)})},m=(b,S,T,y,w,E)=>{u.caja("liso","#fff0d6",y+7,w+7,4,b,S,T),u.caja(E?"luz":"brillo",E||"#27486a",y,w,3,b,S,T+2.4,{osc:1}),u.caja("liso","#fff0d6",2.4,w,2,b,S,T+4.4),u.caja("liso","#fff0d6",y,2.4,2,b,S,T+4.4)},x=(b,S,T,y,w)=>{let E=Math.round(T/13);for(let C=0;C<E;C++)u.caja("liso",["#a77448","#8f5f3a","#b98452"][C%3],T/E-1.1,5,y,b-T/2+(C+.5)*T/E,w-2.5+j(-.5,.5),S);u.caja("liso","#6d452b",T,7,5,b,w-8,S+y/2-4),u.caja("liso","#6d452b",T,7,5,b,w-8,S-y/2+4);for(let C=0;C<4;C++)for(let R of[-1,1])u.palo("liso","#5b3a27",4.2,3.6,330,b-T/2+10+(T-20)*C/3,w-168,S+R*(y/2-9));for(let C=0;C<=5;C++)u.palo("liso","#7a5033",2,2,26,b-T/2+4+(T-8)*C/5,w+13,S+y/2-3);u.caja("liso","#8f5f3a",T-6,2.6,3.4,b,w+25,S+y/2-3)},g=(b,S,T,y,w,E,C)=>{u.caja("tabla",E,T,y,w,b,C+y/2,S);let R=u.g.tabla[u.g.tabla.length-1],F=R.attributes.uv,D=R.attributes.position,U=R.attributes.normal;for(let k=0;k<F.count;k++)F.setXY(k,(Math.abs(U.getX(k))>.5?D.getZ(k):D.getX(k))/110,D.getY(k)/110);for(let k of[-1,1])u.caja("liso","#5b3a2c",5,y+2,5,b+k*(T/2-1),C+y/2,S+w/2-1)},p=-6;{let T=p+36,y=new We(300,40,16,0,6.3,0,1.57);y.scale(1.15,.3,.62),y.translate(-630,p-48,-490);let w=y.attributes.position;for(let R=0;R<w.count;R++)w.setY(R,w.getY(R)+Math.sin(w.getX(R)*.03)*5+Math.cos(w.getZ(R)*.05)*4);y.computeVertexNormals(),u.mete("arena",y,"#93924e",.6);let E=new He(345,320,330,30,5);E.scale(1,1,.62),E.translate(-630,p-212,-490);let C=E.attributes.position;for(let R=0;R<C.count;R++){let F=1+.06*Math.sin(C.getX(R)*.05+C.getY(R)*.04);C.setX(R,-630+(C.getX(R)- -590+40)*F)}E.computeVertexNormals(),u.mete("arena",E,"#c39a72",.55),g(-590,-470,150,78,96,"#b5683a",T);for(let R of[-1,1])u.caja("liso",R<0?"#4a3228":"#5d4032",96,6,118,-590+R*40,T+98,-470,{rz:-R*.56});{let R=new Gn;R.moveTo(-74,0),R.lineTo(74,0),R.lineTo(0,46);let F=new Ti(R,{depth:94,bevelEnabled:!1});F.translate(-590,T+77,-517),u.mete("tabla",F,"#a45c33")}u.caja("liso","#8a4632",16,52,16,-548,T+122,-480),u.caja("liso","#4a2a20",20,5,20,-548,T+148,-480),s.humo=[-548,T+154,-480],m(-634,T+42,-421,34,30,"#ffb04a"),m(-544,T+42,-421,34,30,"#ffb04a"),u.caja("liso","#4a2718",30,56,4,-588,T+28,-421),u.bola("luz","#ffe09a",2.4,-578,T+28,-417,{osc:1}),h(-610,T+45,-410,"#ff9a40",.9),f(nn("LA ESCONDIDA",104,22,"#3a2016","#ffd98a",{borde:"#7a4a2a"}),104,22,5,-590,T+86,-418,{e:.7}),f(nn(["TORNI","AFUERA"],44,26,"#fff3dc",["#2a1a20","#d8382a"]),44,26,3,-682,T+4,-386,{e:.25,rz:-.06}),u.palo("liso","#6d452b",2,2,30,-682,T-16,-388);for(let R=0;R<26;R++){let F=j(-2.9,.1),D=j(170,310),U=-610+Math.cos(F)*D*1.15,k=-480+Math.sin(F)*D*.55-R%3*10;if(Math.abs(U- -590)<104&&k>-540)continue;let O=j(120,215),L=T-14-Math.abs(U- -590)*.07;u.palo("liso","#5b3a27",5,3,40,U,L+14,k);for(let V=0;V<5;V++){let X=new Dn((36-V*6)*O/170,O*.34,9,1);X.rotateY(j(0,6)),X.translate(U+j(-1.5,1.5),L+O*(.24+V*.165),k),u.mete("chato",X,["#28583c","#1f4a38","#33694a"][R%3],.45)}}}{let T=p;x(-232,-337,196,150,T),g(-232,-359,146,78,84,"#7d4a30",T),m(-278,T+42,-316,32,28,"#ff9a4a"),m(-186,T+42,-316,32,28,"#ff9a4a"),u.caja("luz","#ffb45a",30,54,3,-232,T+27,-316,{osc:1}),u.caja("liso","#f4dcc0",37,4,8,-232,T+57,-315);for(let w=0;w<12;w++)u.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,3,44,-315+(w+.5)*166/12,T+80,-301,{rx:.34}),u.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,9,2,-315+(w+.5)*166/12,T+68,-280);u.caja("liso","#4a2c22",158,7,96,-232,T+82,-359),f(nn("LUNA ROJA",112,26,"#24121f","#ff8a5a",{borde:"#ff5a3a"}),112,26,8,-232,T+99,-315,{e:1.1});let y=new Qt(new We(36,28,20),new Ce({color:"#d8321f",roughness:.45,emissive:"#ff3a1c",emissiveIntensity:.75}));y.position.set(-232,T+146,-351),y.castShadow=!0,y.layers.set(1),l.add(y),s.bola=y;for(let[w,E,C]of[[.4,.5,9],[-.6,.1,12],[.1,-.5,8],[.75,-.1,6]])u.bola("liso","#a3200f",C,-232+Math.sin(w)*34*Math.cos(E),T+146+Math.sin(E)*34,-351+Math.cos(w)*34*Math.cos(E),{sz:.25});h(-232,T+120,-305,"#ff4a24",1.5),h(-232,T+34,-295,"#ff9a48",1);for(let w of[-1,1])u.palo("liso","#8f5f3a",12,12,3,-232+w*68,T+24,-287,{n:14}),u.palo("liso","#5b3a27",2,2,24,-232+w*68,T+12,-287),u.palo("luz","#ffc23a",2.6,3,9,-232+w*68-4,T+30,-287,{osc:1}),u.palo("luz","#ffc23a",2.6,3,9,-232+w*68+4,T+30,-285,{osc:1}),u.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68-4,T+35.4,-287,{osc:1}),u.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68+4,T+35.4,-285,{osc:1})}{let T=p;x(236,-337,206,150,T),g(236,-359,150,76,84,"#2c86a8",T),m(190,T+42,-316,32,28,"#ffd06a"),m(282,T+42,-316,32,28,"#ffd06a"),u.caja("brillo","#17384a",32,54,3,236,T+27,-316),u.caja("liso","#1f5f78",166,10,98,236,T+80,-359),f(nn("EL CALAMAR LOCO",136,24,"#fbe6c4","#7a1f5a",{borde:"#e0588f"}),136,24,7,236,T+94,-311,{e:.6}),h(236,T+44,-295,"#ffc05a",1.1),h(236,T+150,-345,"#ff5aa8",.7);for(let E=0;E<4;E++)u.palo("liso","#e8d0a8",13,13,3,154+E*14,T+3+E*0,-275-E%2*6,{n:12});s.cal=[236,T+86,-355];let y=354,w=-279;u.palo("liso","#6d452b",2.6,2.2,122,y,T+56,w),[["BAI BAI","#f0b43a",1,102],["S. CHAPA","#8fce5a",-1,84],["VENECIA","#e2604f",1,66]].forEach(([E,C,R,F],D)=>f(nn(E,50,14,C,"#2a1a20"),50,14,3,y+R*13,T+F,w+3,{e:.35,rz:[.05,-.04,.07][D]})),f(nn(["GALAXIA","DE","CAMAR\xD3N"],54,44,"#1f3a34",["#ffd98a","#fff3dc","#ff8a6a"],{borde:"#6d452b"}),54,44,4,110,T+30,-273,{e:.4,ry:.25})}{let T=p+14,y=new He(330,350,320,30,4);y.scale(1.1,1,.6),y.translate(660,T-162,-450);let w=y.attributes.position;for(let E=0;E<w.count;E++)w.setX(E,w.getX(E)+Math.sin(w.getY(E)*.05+w.getZ(E)*.03)*14);y.computeVertexNormals(),u.mete("arena",y,"#d6b78c",.62),g(600,-440,158,74,90,"#f0e2c6",T),u.caja("liso","#2a62a8",162,10,94,600,T+70,-440),u.caja("liso","#2a62a8",162,8,94,600,T+8,-440),m(552,T+38,-394,32,28,"#ffd98a"),m(648,T+38,-394,32,28,"#ffd98a"),u.caja("liso","#1c3560",30,54,4,600,T+27,-394),h(600,T+44,-380,"#ffd08a",.8),f(nn("CRUZ DEL SUR",164,38,"#142a5c","#fff6e0",{dx:70,mas:(E,C,R)=>{E.fillStyle="#ffe08a";for(let[F,D,U]of[[.1,.22,9],[.05,.52,8],[.155,.5,8],[.105,.84,11],[.13,.62,5]]){E.save(),E.translate(C*F,R*D);for(let k=0;k<4;k++)E.rotate(1.5708),E.beginPath(),E.moveTo(-U*.3,0),E.lineTo(0,-U*2),E.lineTo(U*.3,0),E.fill();E.restore()}}}),164,38,8,600,T+98,-404,{e:.8});for(let E=0;E<5;E++){let C=728+E*50,R=-410-E%2*16,F=E%2?"#e2604f":"#2f8fae";for(let D=0;D<6;D++)u.caja("liso",D%2?"#fff3dc":F,42/6,50,40,C-21+(D+.5)*7,T+25,R);for(let D=0;D<4;D++){let U=new me,k=D*1.5708,O=k+1.5708,L=33;U.setAttribute("position",new Lt([Math.sin(k+.785)*L,0,Math.cos(k+.785)*L,Math.sin(O+.785)*L,0,Math.cos(O+.785)*L,0,30,0],3)),U.computeVertexNormals(),U.translate(C,T+50,R),u.mete("liso",U,D%2?"#fff3dc":F)}u.palo("liso","#6d452b",1,1,16,C,T+86,R),u.caja("liso","#f0b43a",11,6,1,C+6,T+91,R)}}let v=(b,S,T)=>{let y=new oi(b.map(X=>new N(X[0],0,X[1]))),w=120,E=16,C=new $e(1,1,w,E+3),R=C.attributes.position,F=[],D=["#b98f66","#9c7452","#cfa67a","#86624c","#bf9468"].map(Xn),U=Xn("#6f7440"),k=Xn("#4f5a34"),O=new N;for(let X=0;X<=E+3;X++)for(let J=0;J<=w;J++){let _t=J/w;y.getPoint(_t,O);let bt=y.getTangent(_t),Wt=bt.z,Jt=-bt.x,se=X*(w+1)+J,Q=S(_t),it,mt=0,Bt,xt=Math.sin(_t*97)*.5+Math.sin(_t*41+1)*.7+Math.sin(_t*211)*.25;if(X>=3){let kt=1-(X-3)/E;it=-260+(Q+260)*kt,mt=-(1-kt)*(60+30*xt)+xt*26*(1-kt*.3)+Math.sin(kt*26+_t*30)*5,Bt=D[Math.floor(Math.abs(kt*9+Math.sin(_t*9)*.6+xt*.3))%5].clone().multiplyScalar(.55+.5*kt)}else it=Q+(3-X)*10+j(-3,3),mt=(3-X)*(X?120:600),Bt=(J%3?U:k).clone().multiplyScalar(j(.85,1.1));R.setXYZ(se,O.x+Wt*mt,it,O.z+Jt*mt),F.push(Bt.r,Bt.g,Bt.b)}C.setAttribute("color",new Lt(F,3));let L=C.toNonIndexed();L.computeVertexNormals();let V=new Qt(L,new Ce({vertexColors:!0,flatShading:!0,roughness:1,side:be}));V.layers.set(T),l.add(V)};v([[-1350,-300],[-1050,-900],[-980,-1700],[-760,-2700],[-520,-4200],[-420,-5600]],b=>520-140*b+Math.sin(b*14)*26,1),v([[620,-5200],[980,-4e3],[1500,-2900],[2300,-2100],[3200,-1500]],b=>300+160*b+Math.sin(b*17)*24,1);{for(let w=0;w<6;w++)u.palo("liso",w%2?"#e8dcc8":"#c23a30",34-w*2.6,31.6-w*2.6,56,1230,388+w*56,-3300,{n:16,osc:.95});u.palo("liso","#2a1a20",26,26,8,1230,700,-3300,{n:16}),u.palo("luz","#fff0b0",14,14,30,1230,719,-3300,{n:12,osc:1});let y=new Dn(24,26,14);y.translate(1230,747,-3300),u.mete("liso",y,"#c23a30"),s.faro=[1230,719,-3300]}let M=[],_=(b,S,T,y,w)=>{let E=[];for(let C=0;C<=y;C++){let R=C/y;E.push(new N(b[0]+(S[0]-b[0])*R,b[1]+(S[1]-b[1])*R-T*4*R*(1-R),b[2]+(S[2]-b[2])*R))}u.mete("liso",new ki(new oi(E),y*2,.7,4),"#2a1a20");for(let C=1;C<y;C++)M.push([E[C],w?w[C%w.length]:"#ffb95a"])};for(let[b,S]of[[-128,196],[128,196]])u.palo("liso","#6d452b",3.4,2.6,S+40,b,p+S/2-20,-262);_([-128,190,-262],[128,190,-262],34,13),_([-128,190,-262],[-330,150,-262],20,10),_([128,190,-262],[340,150,-262],20,10),_([-330,150,-262],[-520,130,-380],22,8),_([340,150,-262],[540,130,-370],22,8);{let b=new We(2.9,8,6),S=new yn({color:"#fff",toneMapped:!1}),T=new zn(b,S,M.length),y=new ce;M.forEach(([w,E],C)=>{y.setPosition(w.x,w.y-4,w.z),T.setMatrixAt(C,y),T.setColorAt(C,Xn(E).multiplyScalar(3.4))}),T.layers.set(1),T.frustumCulled=!1,l.add(T),s.focos=T}u.cierra(e,1,l),l.add(gs(300,()=>{let b=Ge()<.4,S=j(0,6.28),T=Math.sqrt(Ge());return b?[-630+Math.cos(S)*T*300,p-46+82*Math.sqrt(Math.max(0,1-T*T))*1.02,-490+Math.sin(S)*T*165,1.3]:[660+Math.cos(S)*T*340,p+12,-450+Math.sin(S)*T*185,1.2]},1));{let b=new we;b.position.set(...s.cal),l.add(b);let S=new Fe,T="#e0569a",y="#a8306e",w=[];for(let D=0;D<=12;D++){let U=D/12;w.push(new ut(Math.max(.1,26*Math.sin(Math.min(1,U*1.15)*2.2+.55)*(1-U*U*.55)),U*74))}let E=new Ns(w,18);E.translate(0,24,0),S.mete("brillo",E,T,.8);let C=new Dn(38,34,4);C.scale(1,1,.22),C.translate(0,90,-2),S.mete("brillo",C,y,.9);for(let D of[-1,1])S.bola("brillo","#fff",10.5,D*11.5,44,19,{osc:1}),S.bola("brillo","#1a1020",4.8,D*11.5+(D<0?-2:3),45+(D<0?-2:3),28,{osc:1});S.caja("liso","#3a1028",17,8,4,0,26,23),S.caja("liso","#fff",4,4,2,-5,28,25.4,{osc:1}),S.caja("liso","#fff",4,4,2,3,28,25.4,{osc:1}),S.caja("brillo","#ff5a6a",6,12,3,4,19,25,{osc:1});for(let D=0;D<7;D++)S.bola("brillo",y,j(2,4.5),j(-16,16),j(62,86),17,{sz:.4});S.cierra(e,1,b);let R=80,F=new zn(new We(1,8,6),new Ce({roughness:.35,color:"#fff"}),R);for(let D=0;D<R;D++)F.setColorAt(D,Xn(D%10%2?T:y));F.layers.set(1),F.castShadow=!0,F.frustumCulled=!1,b.add(F),s.calG=b,s.ten=F}{let b=new me;b.setAttribute("position",new Lt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2],3)),b.computeVertexNormals();let S=new yn({color:"#3a2038",side:be});S.onBeforeCompile=E=>{E.uniforms.uT=ae.t,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.6*sin(uT*7.+instanceMatrix[3].x*.02);`)};let T=new zn(b,S,9);T.layers.set(1),T.frustumCulled=!1,l.add(T),s.gav=T;let y=new Fe;y.mete("liso",(()=>{let E=new Gn;return E.moveTo(-60,0),E.lineTo(64,0),E.lineTo(46,-20),E.lineTo(-48,-20),new Ti(E,{depth:22,bevelEnabled:!1})})(),"#3a2434");for(let E of[[[0,8],[0,150],[56,14]],[[-6,8],[-6,130],[-44,16]]]){let C=new me;C.setAttribute("position",new Lt(E.flatMap(R=>[R[0],R[1],10]),3)),C.computeVertexNormals(),y.mete("chato2",C,"#ffd9b8",1)}e.chato2=new Ce({vertexColors:!0,side:be,roughness:.9});let w=new we;y.cierra(e,1,w),w.position.set(-420,0,-2600),w.scale.setScalar(1.5),l.add(w),s.velero=w}{s.playa=new we;let b=(T,y,w,E)=>{let C=new $e(2600,y-T,130,w);C.rotateX(-Math.PI/2),C.translate(0,0,(T+y)/2);let R=C.attributes.position,F=[],D=Xn("#e8cfa6"),U=Xn("#cfae84");for(let O=0;O<R.count;O++){let L=R.getX(O),V=R.getZ(O);R.setY(O,s.suelo(L,V));let X=D.clone().lerp(U,.5+.5*Math.sin(L*.013+V*.02));F.push(X.r,X.g,X.b)}C.setAttribute("color",new Lt(F,3)),C.computeVertexNormals();let k=new Qt(C,e.arena);k.receiveShadow=!0,k.layers.set(E),s.playa.add(k)};s.suelo=(T,y)=>{let w=0;y<-150&&(w=-Math.pow((-150-y)/300,1.4)*62);let E=Math.max(0,Math.abs(T)-300);return w+=Math.min(70,E*E*9e-4)*(y<-20?1:.35)*(y>-230?1:Math.max(0,1-(-230-y)/120)),y>60&&(w-=(y-60)*.06),w},b(-150,720,40,0),b(-560,-150,26,1),s.playa.add(gs(620,()=>{let T=Ge()<.5?-1:1,y=T*j(330,620),w=j(-146,-40);return[y,s.suelo(y,w)-1,w,1.25]},0));let S=new Fe;Dd(S,e,1),S.cierra(e,0,s.playa),i.add(s.playa)}return s.islas={},s.isla=b=>{if(s.islas[b])return s.islas[b];let S=xs(e,b);return i.add(S),s.islas[b]=S},s.pasto=gs,s}function Dd(i,t,e){let n=(c,l,u)=>{i.palo("liso","#e8dcc8",1.6,1.6,92,c,44,l,{rz:.1});for(let d=0;d<8;d++){let f=d*.7854,h=f+.7854,m=new me,x=46;m.setAttribute("position",new Lt([Math.cos(h)*x,0,Math.sin(h)*x,Math.cos(f)*x,0,Math.sin(f)*x,0,22,0],3)),m.computeVertexNormals(),m.rotateZ(.1),m.translate(c-5,84,l),i.mete("liso2",m,d%2?"#fff3dc":u,.95)}};t.liso2=t.liso2||new Ce({vertexColors:!0,side:be,roughness:.85});let s=e?-112:-58,r=e?[[-250,"#e2604f"],[262,"#2f8fae"]]:[[-150,"#e2604f"]];for(let[c,l]of r)n(c,s,l);let a=e?-205:-104;for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff3dc":"#2f8fae",5,2,26,a-14+c*5.4,12+Math.max(0,3-c)*4.4,s+4,{rz:c<3?-.7:0});i.caja("liso","#8f5f3a",34,2,2,a,8,s+16,{rz:.12}),i.caja("liso","#8f5f3a",34,2,2,a,8,s-8,{rz:.12});let o=e?206:112;i.caja("brillo","#d8463a",26,17,17,o,8.5,s+4,{osc:.9}),i.caja("brillo","#fff3dc",27,4,18,o,18.6,s+4,{osc:1}),i.palo("brillo","#4aa06a",4.4,3.8,20,o+24,10,s+8),i.palo("liso","#2a1a20",3,3,4,o+24,21.4,s+8),i.bola("liso","#7a4a2a",5.4,o+36,5,s+12),i.palo("liso","#d8d0c0",.6,.6,11,o+38.6,11,s+12,{rz:-.35});for(let[c,l,u,d]of e?[[-320,.1,"#ffd76a","#e2604f"],[-302,-.06,"#6fe0c4","#2b2a4e"],[330,.08,"#fff1d8","#e2604f"]]:[[162,.09,"#ffd76a","#e2604f"],[178,-.05,"#6fe0c4","#2b2a4e"]]){let f=new We(1,16,12);f.scale(11,56,2.4),f.rotateZ(l),f.translate(c,46,s-8),i.mete("brillo",f,u,.9);let h=new We(1,8,10);h.scale(2,54,2.9),h.rotateZ(l),h.translate(c,46,s-8),i.mete("brillo",h,d,1)}}function Pd(i,t,e,n,s){i.computeVertexNormals();let r=i.attributes.position,a=i.attributes.color;for(let o=0;o<r.count;o+=3){let c=(r.getX(o)+r.getX(o+1)+r.getX(o+2))/3,l=(r.getY(o)+r.getY(o+1)+r.getY(o+2))/3,u=Math.floor((l+s(c,l))/e),d=t[(u*7%t.length+t.length)%t.length],f=n(l)*(.93+.14*Ge());for(let h=0;h<3;h++)a.setXYZ(o+h,d.r*f,d.g*f,d.b*f)}return i}function xs(i,t,e={}){let n=new we,s=new Fe,r=30,a=-92;{let o=new $e(t*2,r-a,60,18);o.rotateX(-Math.PI/2),o.translate(0,0,(r+a)/2);let c=o.attributes.position,l=[],u=Xn((e.ca||["#ecd2a8","#d2b088"])[0]),d=Xn((e.ca||["#ecd2a8","#d2b088"])[1]);for(let h=0;h<c.count;h++){let m=c.getX(h),x=c.getZ(h),g=e.liso?0:Math.max(0,(-40-x)/52);c.setY(h,-.2+g*g*7+(g>0?Math.sin(m*.05)*1.6*g:0));let p=u.clone().lerp(d,.5+.5*Math.sin(m*.03+x*.05));l.push(p.r,p.g,p.b)}if(o.setAttribute("color",new Lt(l,3)),o.computeVertexNormals(),e.uv){let h=o.attributes.uv;for(let m=0;m<c.count;m++)h.setXY(m,c.getX(m)/e.uv,c.getZ(m)/e.uv)}let f=new Qt(o,e.tapa||i.arena);f.receiveShadow=!0,n.add(f)}{let l=new $e(1,1,112,22),u=l.attributes.position,d=Array.from({length:2576},()=>Ge()-.5),f=[],h=(e.es||["#c99f74","#a37a58","#dbb488","#86604a","#b98a62","#6b4a3e"]).map(Xn),m=2*(2*t+r-a);for(let p=0;p<=22;p++)for(let v=0;v<=112;v++){let M=p*113+v,_=p/22,b=v%112/112*m,S,T,y=2*t,w=r-a;b<y?(S=-t+b,T=r):b<y+w?(S=t,T=r-(b-y)):b<2*y+w?(S=t-(b-y-w),T=a):(S=-t,T=a+(b-2*y-w));let E=Math.pow(1-_,.55),C=d[v%112*23+p],R=-_*(118+t*.24)*(1+.12*Math.sin(S*.03)),F=_===0?1:E*(1+.07*C)+.035,D=h[(Math.floor(_*13+Math.sin(S*.02)*.9)+6)%6].clone().multiplyScalar(1-.45*_+.1*C);u.setXYZ(M,S*F+(_?C*5*_:0),R-(_?0:.2),(T-(r+a)/2)*F+(r+a)/2+(_&&_<1?C*5:0)),f.push(D.r,D.g,D.b)}l.setAttribute("color",new Lt(f,3));let x=Pd(l.toNonIndexed(),h,16,p=>1-.5*Math.min(1,-p/(118+t*.24)),(p,v)=>Math.sin(p*.019)*3+Math.sin(p*.05+2)*1.5),g=new Qt(x,new Ce({vertexColors:!0,flatShading:!0,roughness:1,side:be}));g.castShadow=g.receiveShadow=!0,n.add(g)}if(!e.sinraiz)for(let o=0;o<Math.round(t/5);o++){let c=j(-t+6,t-6),l=j(14,44);s.palo("liso",(e.ra||["#6d452b","#5b3a27"])[o%2],1.3,.3,l,c,-l/2-2,r+j(0,2),{rz:j(-.25,.25),n:5})}for(let o=0;o<9;o++){let c=j(-1,1);s.mete("chato",(()=>{let l=new Si(j(7,17),0);return l.rotateX(j(0,3)),l.translate(c*t*.86,-j(18,70),r+j(-3,4)-Math.abs(c)*6),l})(),(e.ro||["#9a7658","#7d5b48","#b08a64"])[o%3],.6)}return e.props?e.props(s,i,0,t,r,a,n):Dd(s,i,0),s.cierra(i,0,n),e.pasto!==0&&n.add(gs(Math.round(t*1.1*(e.pasto||1)),o=>{let c=o%5;return c<3?[j(-t+3,t-3),-1.5,r-j(-1,2.5),.42]:c===3?[(Ge()<.5?-1:1)*(t-j(1,9)),-1,j(a,r-6),.6]:[j(-t+6,t-6),4,j(a+2,a+22),1.05]},0,e.alto||1,e.pc)),n}var Ld=i=>new qt(i),tu=null;function Rx(){if(tu)return tu;let i=8,t=16,e=256,n=512,s=[],r=[];for(let o=0;o<i*t;o++){let c=Ge();s.push(c)}let a=o=>Ws(e,n,c=>{c.fillStyle=o?"#000":"#c9c4d2",c.fillRect(0,0,e,n);for(let l=0;l<t;l++)for(let u=0;u<i;u++){let d=s[l*i+u],f=u*32,h=l*32;o||(c.fillStyle="rgba(0,0,0,.16)",c.fillRect(f,h+28,32,4),c.fillStyle="rgba(255,255,255,.18)",c.fillRect(f,h,32,2)),d<.32?(c.fillStyle=o?["#ffd28a","#ffb75a","#ffe6b8","#ff9d5a"][(d*97|0)%4]:"#ffe2a8",c.fillRect(f+6,h+7,20,18),d<.14&&(c.fillStyle="rgba(40,20,30,.55)",c.fillRect(f+6,h+7,20,6))):(c.fillStyle=o?"#04060c":d<.66?"#2c3a5a":"#3f5278",c.fillRect(f+6,h+7,20,18),o||(c.fillStyle="rgba(190,215,255,.22)",c.beginPath(),c.moveTo(f+6,h+25),c.lineTo(f+16,h+7),c.lineTo(f+22,h+7),c.lineTo(f+12,h+25),c.fill()))}},{rep:1});return tu=[a(0),a(1)]}var Hi=class{constructor(t){this.M=t,this.F=new we,this.A=new Fe,this.luces=[],this.mov=[]}torres(t,e){let[n,s]=Rx();return this.M[t]||(this.M[t]=new Ce({vertexColors:!0,map:n,emissive:"#fff",emissiveMap:s,emissiveIntensity:e,roughness:.55})),t}letrero(t,e,n,s,r,a,o,c={}){let l=new wn(e,n,s),u=new Ce({color:c.canto||"#2a1a20",roughness:.8}),d=new Qt(l,[u,u,u,u,new Ce({map:t,roughness:.7,emissive:"#fff",emissiveMap:t,emissiveIntensity:c.e===void 0?.55:c.e}),u]);return d.position.set(r,a,o),c.ry&&(d.rotation.y=c.ry),c.rz&&(d.rotation.z=c.rz),d.castShadow=!0,d.layers.set(c.cap===void 0?1:c.cap),(c.en||this.F).add(d),d}foco(t,e,n,s,r){this.luces.push({p:new re(t,e,n,r),c:Ld(s)})}ventana(t,e,n,s,r,a,o="#fff0d6"){let c=this.A;c.caja("liso",o,s+7,r+7,4,t,e,n),c.caja(a?"luz":"brillo",a||"#27486a",s,r,3,t,e,n+2.4,{osc:1}),c.caja("liso",o,2.4,r,2,t,e,n+4.4),c.caja("liso",o,s,2.4,2,t,e,n+4.4)}muelle(t,e,n,s,r,a=["#a77448","#8f5f3a","#b98452"]){let o=this.A,c=Math.round(n/13);for(let l=0;l<c;l++)o.caja("liso",a[l%3],n/c-1.1,5,s,t-n/2+(l+.5)*n/c,r-2.5+j(-.5,.5),e);o.caja("liso","#6d452b",n,7,5,t,r-8,e+s/2-4),o.caja("liso","#6d452b",n,7,5,t,r-8,e-s/2+4);for(let l=0;l<4;l++)for(let u of[-1,1])o.palo("liso","#5b3a27",4.2,3.6,330,t-n/2+10+(n-20)*l/3,r-168,e+u*(s/2-9));for(let l=0;l<=5;l++)o.palo("liso","#7a5033",2,2,26,t-n/2+4+(n-8)*l/5,r+13,e+s/2-3);o.caja("liso","#8f5f3a",n-6,2.6,3.4,t,r+25,e+s/2-3)}tablado(t,e,n,s,r,a,o,c){let l=this.A;l.caja("tabla",a,n,s,r,t,o+s/2,e);let u=l.g.tabla[l.g.tabla.length-1],d=u.attributes.uv,f=u.attributes.position,h=u.attributes.normal;for(let m=0;m<d.count;m++)d.setXY(m,(Math.abs(h.getX(m))>.5?f.getZ(m):f.getX(m))/110,f.getY(m)/110);for(let m of[-1,1])l.caja("liso",c||"#5b3a2c",5,s+2,5,t+m*(n/2-1),o+s/2,e+r/2-1)}torre(t,e,n,s,r,a,o,c,l=11){let u=this.A,d=u.caja(t,e,n,s,r,a,o+s/2,c,{osc:.8}),f=d.attributes.uv,h=d.attributes.position,m=d.attributes.normal,x=(Ge()*8|0)/8,g=(Ge()*16|0)/16,p=Math.max(1,Math.round(n/l)),v=Math.max(1,Math.round(r/l)),M=Math.max(1,Math.round(s/l));for(let _=0;_<f.count;_++){if(Math.abs(m.getY(_))>.5){f.setXY(_,.004,.004);continue}let b=Math.abs(m.getX(_))>.5;f.setXY(_,x+(b?((h.getZ(_)-c)/r+.5)*v:((h.getX(_)-a)/n+.5)*p)/8,g+(h.getY(_)-o)/s*M/16)}return d}palmera(t,e,n,s,r={}){let a=this.A,o=r.cu===void 0?j(-.28,.28):r.cu,c=8,l=t,u=e;for(let m=0;m<c;m++){let x=o*(m+.5)/c*1.6,g=s/c,p=new He(5.6-m*.32,6.6-m*.32,g*1.08,7,1);p.rotateZ(-x);let v=l+Math.sin(x)*g,M=u+Math.cos(x)*g;p.translate((l+v)/2,(u+M)/2,n),a.mete("chato",p,m%2?r.tr||"#8a6248":r.tr2||"#74503c",.85),l=v,u=M}let d=11,f=(r.s||1)*s/150,h=r.ve||["#2f7a4a","#3f9455","#256640"];for(let m=0;m<d;m++){let x=m/d*6.283+j(-.15,.15),g=j(72,92)*f,p=j(.25,.75),v=[],M=6,_=(S,T)=>{let y=g*S,w=p*y*.9-S*S*g*.92,E=11*f*Math.sin(Math.min(1,S*1.05+.08)*3),C=Math.cos(x),R=Math.sin(x);return[l+C*y-R*E*T,u+w-Math.abs(T)*E*.55,n+R*y+C*E*T]};for(let S=0;S<M;S++){let T=S/M,y=(S+1)/M;for(let w of[-1,1])v.push(..._(T,0),..._(y,0),..._(y,w),..._(T,0),..._(y,w),..._(T,w))}let b=new me;b.setAttribute("position",new Lt(v,3)),b.computeVertexNormals(),a.mete("doble",b,h[m%3],.75)}for(let m=0;m<4;m++)a.bola("liso",r.co||"#6a4428",4.6*f,l+Math.cos(m*1.6)*6*f,u-5*f,n+Math.sin(m*1.6)*6*f,{n:8,m:6});return[l,u]}arbol(t,e,n,s,r,a={}){let o=this.A;o.palo("chato",a.tr||"#6a4a3a",5.4*s/120,3.2*s/120,s*.62,t,e+s*.31,n,{n:7});for(let l of[-1,1]){let u=new He(1.6*s/120,2.6*s/120,s*.34,6);u.rotateZ(-l*.62),u.translate(t+l*s*.1,e+s*.62,n),o.mete("chato",u,a.tr||"#6a4a3a")}let c=a.n||9;for(let l=0;l<c;l++){let u=l/c*6.283+j(0,.6),d=(l%3?.27:.1)*s*(a.an||1),f=new ss(s*j(.13,.21),1),h=f.attributes.position;for(let m=0;m<h.count;m++){let x=1+Math.sin(h.getX(m)*1.7+h.getY(m)*2.1+l)*.09;h.setXYZ(m,h.getX(m)*x,h.getY(m)*x*.8,h.getZ(m)*x)}f.computeVertexNormals(),f.translate(t+Math.cos(u)*d,e+s*(.76+j(-.08,.16)),n+Math.sin(u)*d*.8),o.mete("chato",f,r[l%r.length],.55)}}sierra(t,e,n,s,r={}){let a=r.nx||110,o=r.ny||12,c=new $e(1,1,a,o),l=c.attributes.position,u=[],d=[];for(let v=0;v<l.count;v++)d.push(Ge()-.5);for(let v=0;v<=o;v++)for(let M=0;M<=a;M++){let _=v*(a+1)+M,b=M/a,S=1-v/o,T=s(b),y=d[_];l.setXYZ(_,e+(n-e)*b+y*(n-e)/a*.9*(S<1?1:.3),(r.y||-260)+(T-(r.y||-260))*Math.pow(S,r.po||1.25)+(S>0&&S<1?y*T*.1:0),t+(1-S)*(r.fo||700)+(S<1?y*(r.fo||700)*.12:0)),u.push(1,1,1)}c.setAttribute("color",new Lt(u,3));let f=c.toNonIndexed();f.computeVertexNormals();let h=f.attributes.position,m=f.attributes.color,x=f.attributes.normal,g=new qt;for(let v=0;v<h.count;v+=3){let M=(h.getY(v)+h.getY(v+1)+h.getY(v+2))/3,_=(h.getX(v)+h.getX(v+1)+h.getX(v+2))/3;r.col(g,M,_,x.getY(v),s((_-e)/(n-e)),x.getX(v));for(let b=0;b<3;b++)m.setXYZ(v+b,g.r,g.g,g.b)}let p=new Qt(f,this.M.cerro=this.M.cerro||new Ce({vertexColors:!0,flatShading:!0,roughness:1,side:be}));return p.layers.set(1),this.F.add(p),p}hilo(t,e,n,s,r,a){let o=[];for(let c=0;c<=s;c++){let l=c/s;o.push(new N(t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l-n*4*l*(1-l),t[2]+(e[2]-t[2])*l))}if(this.A.mete("liso",new ki(new oi(o),s*2,.7,4),a||"#2a1a20"),r)for(let c=1;c<s;c++)(this.fo=this.fo||[]).push([o[c],r[c%r.length]]);return o}suelta(t,e=1){let n=new Fe,s=new we;return t(n,s),n.cierra(this.M,e,s),this.F.add(s),s}cierra(){if(this.fo){let t=new We(2.9,8,6),e=new yn({color:"#fff",toneMapped:!1}),n=new zn(t,e,this.fo.length),s=new ce;this.fo.forEach(([r,a],o)=>{s.setPosition(r.x,r.y-4,r.z),n.setMatrixAt(o,s),n.setColorAt(o,Ld(a).multiplyScalar(3.2))}),n.layers.set(1),n.frustumCulled=!1,this.F.add(n)}this.A.cierra(this.M,1,this.F)}};function Xs(i,t={}){let e=new we,n=t.suelo||(()=>0),s=t.uv||120,r=(a,o,c,l)=>{let u=new $e(2600,o-a,t.suelo?110:4,c);u.rotateX(-Math.PI/2),u.translate(0,0,(a+o)/2);let d=u.attributes.position,f=u.attributes.uv,h=[];for(let x=0;x<d.count;x++){let g=d.getX(x),p=d.getZ(x);d.setY(x,n(g,p)),f.setXY(x,g/s,p/s);let v=t.col?t.col(g,p):[1,1,1];h.push(v[0],v[1],v[2])}u.setAttribute("color",new Lt(h,3)),u.computeVertexNormals();let m=new Qt(u,i);m.receiveShadow=!0,m.layers.set(l),e.add(m)};return r(-150,720,t.suelo?40:4,0),r(t.z0||-560,-150,t.suelo?26:3,1),e}var za=(i,t,e,n={})=>new Ce({map:Ws(i,t,e,{rep:1}),roughness:n.r===void 0?.9:n.r,metalness:n.m||0,vertexColors:!!n.vc});function qn(i){let t=new Gn;return i.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function Nn(i,t,e){let n=new Gn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}var Ke=(i,t,e={})=>new Ti(i,{depth:t,bevelEnabled:!!e.b,bevelSize:e.b||0,bevelThickness:e.b||0,bevelSegments:e.bs||2,curveSegments:e.cs||6});function Fr(i,t,e,n=.1){for(let s of[-e*.36,e*.36]){let r=new Qt(new He(.55,.55,900,4),i.liso),a=new Float32Array(r.geometry.attributes.position.count*3).fill(n);r.geometry.setAttribute("color",new xe(a,3)),r.position.set(s,450,0),r.castShadow=!1,t.add(r)}}var Yn=i=>new qt(i),De=Math.PI,kd=new ce,Gd=new dn,Nd=new vn,Vd=new N,Hd=new N,ol={chapa:{h0:[.98,.4,.2],h1:[.7,.2,.26],h2:[.27,.11,.32],h3:[.055,.045,.19],lat:[1,.4,.1],as0:[1.12,.185,.075],as1:[.46,.055,.035],ast:[1.5,.3,.14],hal:[1,.17,.09],nu0:[.17,.06,.17],nu1:[.78,.26,.17],ma0:[.022,.045,.085],ma1:[.02,.055,.06],esp:[.7,.5,.52],kk:[1,.088,0,1],modo:0,RI:[1.45,.4,.22],amb:["#a9a4ea","#6a3f34",1.25],sol:["#ffbd84",2.9],con:["#ff5a3c",.9],to:[1,1,1],pol:null,ex:1.05,br:.55,mi:-225,mp:-14,gota:[1,1,1]},cala:{h0:[.92,1.08,1.18],h1:[.46,.84,1.22],h2:[.15,.45,1.02],h3:[.04,.17,.62],lat:[.35,.28,.12],as0:[2.6,2.4,2],as1:[2.6,2.4,2],ast:[1.6,1.5,1.3],hal:[.7,.62,.45],nu0:[.62,.74,.92],nu1:[1.45,1.45,1.42],ma0:[.035,.2,.24],ma1:[.05,.2,.2],esp:[1,1.1,1.12],kk:[0,.04,1,1.2],modo:0,RI:[.75,.85,1],amb:["#cfe4ff","#8a8f80",1.75],sol:["#fff0d2",3.3],con:["#bfe0ff",.9],to:[1.02,1.06,1.12],pol:[.92,1.28,1.75],ex:.92,br:.3,mi:-225,mp:-14,gota:[.9,1.35,1.5]},miami:{h0:[1.3,.42,.42],h1:[.95,.2,.52],h2:[.32,.09,.5],h3:[.045,.03,.2],lat:[1,.32,.4],as0:[1.45,.62,.2],as1:[1.25,.16,.36],ast:[1.5,.5,.36],hal:[.62,.2,.26],nu0:[.2,.05,.3],nu1:[.98,.24,.46],ma0:[.018,.03,.1],ma1:[.02,.05,.09],esp:[.8,.5,.7],kk:[.7,.094,1,.9],modo:0,RI:[1.35,.35,.95],amb:["#b79cff","#7a3a62",1.35],sol:["#ffb0a0",2.6],con:["#ff4fb8",1.1],to:[1.03,.96,1.08],pol:[1.05,1.1,1.6],ex:1.05,br:.62,mi:-225,mp:-14,gota:[1,.9,1.5]},micro:{h0:[1.42,.82,.42],h1:[1.02,.58,.46],h2:[.42,.38,.58],h3:[.11,.14,.36],lat:[.9,.45,.12],as0:[1.7,1.15,.5],as1:[1.6,.7,.22],ast:[1.6,.95,.42],hal:[.7,.38,.16],nu0:[.3,.24,.34],nu1:[1.15,.66,.42],ma0:[.03,.032,.045],ma1:[.62,.6,.52],esp:[.6,.6,.65],kk:[0,.066,1,1.1],modo:2,RI:[1.35,.62,.28],amb:["#aab4dc","#5c5058",1.35],sol:["#ffd09a",2.8],con:["#ff8a48",1],to:[1,1,1.02],pol:[.86,1.15,1.6],ex:1,br:.45,mi:-300,mp:-14,gota:[.6,.8,1]},origen:{h0:[1.05,1,.92],h1:[.46,.84,1.16],h2:[.17,.5,1.05],h3:[.05,.22,.72],lat:[.5,.32,.1],as0:[2.8,2.5,1.9],as1:[2.8,2.3,1.6],ast:[1.6,1.4,1],hal:[.8,.62,.36],nu0:[.7,.72,.88],nu1:[1.45,1.36,1.24],ma0:[.13,.25,.56],ma1:[1,.93,.86],esp:[1.1,1.05,1],kk:[0,.045,1,1.1],modo:1,RI:[1,.78,.5],amb:["#d6e2ff","#a08468",1.7],sol:["#ffe6bc",3.2],con:["#ffd0a0",.8],to:[1.05,1.03,1.02],pol:[1.05,1.35,1.75],ex:.94,br:.3,mi:-245,mp:-34,gota:[1.1,1.4,1.6]},grupo:{h0:[.03,.3,.25],h1:[.018,.155,.145],h2:[.008,.065,.075],h3:[.006,.035,.045],lat:[.02,.16,.14],as0:[0,0,0],as1:[0,0,0],ast:[0,0,0],hal:[.03,.22,.18],nu0:[.01,.08,.08],nu1:[.04,.3,.25],ma0:[.004,.03,.03],ma1:[.05,.62,.48],esp:[.3,1,.85],kk:[.5,0,0,.35],modo:3,RI:[.3,1.35,1.05],amb:["#a8e8dc","#1d4a48",1.45],sol:["#e6fff4",2.5],con:["#38ffc4",1.1],to:[.95,1.06,1.03],pol:[.55,1.45,1.9],ex:1.04,br:.62,mi:-225,mp:-14,gota:[.4,1.6,1.7]},brasil:{h0:[1.3,.88,.5],h1:[1.02,.62,.58],h2:[.26,.48,.86],h3:[.05,.2,.62],lat:[1,.5,.12],as0:[1.75,1.25,.48],as1:[1.7,.72,.2],ast:[1.8,1.1,.42],hal:[.72,.4,.14],nu0:[.52,.3,.4],nu1:[1.45,.86,.46],ma0:[.01,.16,.2],ma1:[.02,.42,.38],esp:[1.25,1,.8],kk:[0,.092,1,1.1],modo:0,RI:[1.55,.78,.3],amb:["#c4c6ff","#8a6a48",1.5],sol:["#ffd9a0",3.1],con:["#ffa24a",1.1],to:[1.03,1,1],pol:null,ex:1,br:.42,mi:-225,mp:-14,gota:[1,1.3,1.3]}},Dt=-6,sn=(i,t)=>i[t%i.length];function al(i,t,e,n,s,r=0,a=1){i.palo("liso","#e8dcc8",1.6*a,1.6*a,92*a,t,r+44*a,e,{rz:.1});for(let o=0;o<8;o++){let c=o*.7854,l=c+.7854,u=new me,d=46*a;u.setAttribute("position",new Lt([Math.cos(l)*d,0,Math.sin(l)*d,Math.cos(c)*d,0,Math.sin(c)*d,0,22*a,0],3)),u.computeVertexNormals(),u.rotateZ(.1),u.translate(t-5*a,r+84*a,e),i.mete("doble",u,o%2?n:s,.95)}}function Dx(i,t,e,n="#3a7a5a"){i.palo("liso","#2a2430",1.6,1.6,30,t,15,e),i.palo("brillo","#f4ead8",17,17,2.4,t,31,e,{n:18}),i.palo("liso","#2a2430",9,9,1.6,t,1,e,{n:12}),i.palo("brillo","#fff",3.2,2.6,5,t-5,35,e+3),i.palo("liso","#4a2a1a",2.6,2.6,.6,t-5,37.6,e+3),i.palo("brillo","#fff",3.2,2.6,5,t+6,35,e-3);for(let s of[-1,1]){i.caja("liso",n,18,2.4,17,t+s*31,17,e),i.caja("liso",n,2.4,22,17,t+s*39,29,e,{rz:-s*.1});for(let r of[-7,7])for(let a of[-6,6])i.palo("liso","#2a2430",.9,.9,17,t+s*31+r,8.5,e+a)}}function ka(i,t,e,n,s,r,a="#b8623e"){i.palo("liso",a,6*s,8*s,13*s,t,e+6.5*s,n,{n:12});for(let o=0;o<7;o++){let c=new ss(j(5,8.5)*s,0);c.translate(t+j(-7,7)*s,e+j(15,27)*s,n+j(-5,5)*s),i.mete("chato",c,sn(r,o),.6)}}function Px(i){Hs(71);let t=new Hi(i),e=t.A,n={K:t},s=["#e9f8ff","#cfeeff","#a9dcf6","#86c8ee","#f6fcff"];i.hielo=i.hielo||new Ce({vertexColors:!0,flatShading:!0,roughness:.32,emissive:"#2a78b0",emissiveIntensity:.16});for(let h=0;h<3;h++)for(let m=0;m<74;m++){let x=m/73,g=-2300+4600*x+j(-26,26),p=-1420-h*110-Math.abs(x-.5)*500+j(-24,24),v=(62+h*36)*(1+.22*Math.sin(x*23+h)+.14*Math.sin(x*61+h*2))*(1.15-.3*Math.abs(x-.5))+j(0,26),M=new He(j(18,36),j(38,56),v+240,5,1);M.rotateY(j(0,3));let _=M.attributes.position;for(let b=0;b<_.count;b++)_.getY(b)>0&&_.setY(b,_.getY(b)+j(-26,22));M.translate(g,v/2-120,p),e.mete("hielo",M,sn(s,m+h*2),.42)}let r=(h,m,x,g)=>x*Math.max(0,1-Math.abs(h-m)/g),a=h=>430+150*Math.sin(h*11)+70*Math.sin(h*37+1)+Math.max(r(h,.44,1150,.055),r(h,.5,820,.045),r(h,.385,760,.05),r(h,.56,520,.05),r(h,.72,420,.09),r(h,.22,560,.08),r(h,.12,380,.07),r(h,.88,520,.08)),o=Yn("#7f93b4"),c=Yn("#5c7198"),l=Yn("#ffffff"),u=Yn("#b79a8e");t.sierra(-4700,-6200,6200,a,{nx:190,ny:16,po:1.1,fo:1300,col:(h,m,x,g,p,v)=>{h.copy(v>0?c:o),p>1050&&h.lerp(u,.55);let M=m>p*.62?g*1.9-.35+(m-p*.62)/p*1.2:g*1.7-.75;h.lerp(l,Math.max(0,Math.min(1,M+.25*Ge()))),h.lerp(Yn("#a9c6e4"),.22)}}),t.sierra(-2900,-5200,-900,h=>420*(1-h*.8)+60*Math.sin(h*21)+30*Math.sin(h*57),{nx:70,fo:700,col:(h,m,x,g,p)=>{h.set(g>.75?"#6f7d58":"#6a6f7c").lerp(Yn("#9fbcd6"),.18),m>p*.72&&h.lerp(l,.6)}}),t.sierra(-2900,900,5200,h=>90+380*h+60*Math.sin(h*19+2)+30*Math.sin(h*53),{nx:70,fo:700,col:(h,m,x,g,p)=>{h.set(g>.75?"#6f7d58":"#6a6f7c").lerp(Yn("#9fbcd6"),.18),m>p*.72&&h.lerp(l,.6)}});let d=(h,m,x)=>{let p=Dt;t.muelle(h,-337,206,150,p),t.tablado(h,-359,152,76,84,x,p,"#4a2c1e");for(let v=0;v<6;v++)e.palo("liso",v%2?"#8a5a38":"#7a4c2e",5,5,160,h,p+8+v*13,-316,{rz:De/2,n:8});t.ventana(h-48,p+42,-313,34,30,"#ffc25a","#4a2c1e"),t.ventana(h+50,p+42,-313,34,30,"#ffc25a","#4a2c1e"),e.caja("liso","#3a2018",32,56,5,h+2,p+28,-312),e.bola("luz","#ffe09a",2.4,h+12,p+28,-308,{osc:1});{let v=Ke(qn([[-76,0],[76,0],[0,58]]),90);v.translate(h,p+75,-403),e.mete("tabla",v,x)}for(let v of[-1,1])e.caja("liso","#4a2c1e",108,6,112,h+v*42,p+101,-357,{rz:-v*.66}),e.caja("liso","#ffffff",112,9,116,h+v*43,p+109,-357,{rz:-v*.66,osc:.95});for(let v=0;v<9;v++){let M=new Dn(2.2,j(8,17),5);M.rotateX(De),M.translate(h-84+v*21,p+66+Math.max(0,28-Math.abs(v-4)*6)*1.2,-300),v!==4&&e.mete("hielo",M,"#e9f8ff")}return e.caja("liso","#7a6a62",18,58,18,h+44,p+126,-365),e.caja("liso","#fff",22,7,22,h+44,p+157,-365,{osc:.95}),t.letrero(nn(m,104,40,"#e8c98a",["#3a2016","#3a2016"],{borde:"#7a4a2a"}),104,40,6,h,p+104,-299,{e:.18}),t.foco(h,p+44,-290,"#ffb050",.8),[h+44,p+164,-365]};n.humos=[d(-236,["CAF\xC9","CON VISTA"],"#8f5a34"),d(236,["HUANACO","INN"],"#7e4a2c")];let f=(h,m,x,g)=>{let p=new We(x,36,12,0,6.3,0,1.57);p.scale(1.2,g/x,.6),p.translate(h,Dt-46,m);let v=p.attributes.position;for(let _=0;_<v.count;_++)v.setY(_,v.getY(_)+Math.sin(v.getX(_)*.05)*3);p.computeVertexNormals(),e.mete("chato",p,"#a99a5a",.6);let M=new He(x*1.2,x*1.05,300,26,4);M.scale(1,1,.6),M.translate(h,Dt-196,m),e.mete("chato",M,"#8a8478",.5)};f(-600,-470,270,58),f(610,-460,270,50);{let x=Dt+2;for(let g of[-70,70])e.palo("liso","#5b3a27",4,4,96,-600+g,x+30,-400);t.letrero(nn(["HUANACOS CRUZANDO","SIN AVISAR"],190,54,"#d98a3e",["#2a1a12","#2a1a12"],{borde:"#7a4422"}),190,54,6,-600,x+72,-397,{e:.14})}{let x=Dt,g=new Si(44,1);g.scale(1.25,.8,.7),g.translate(596,x+22,-400),e.mete("chato",g,"#6c7f9e",.6),t.letrero(nn("NORTE",58,24,"#e2604f","#fff"),58,24,4,596,x+76,-396,{e:.2,rz:.05}),e.palo("liso","#5b3a27",2.4,2.4,40,596,x+54,-400)}for(let[h,m,x]of[[-770,-520,150],[-470,-560,120],[470,-560,130],[720,-520,165],[800,-430,120],[-850,-430,130]])t.arbol(h,Dt+(Math.abs(h)>560?-6:-22),m,x,["#c8542e","#e07a34","#b5402a","#e8a03e"],{n:10});return n.hua=[[-690,Dt+8,-420],[-520,Dt+4,-470],[-740,Dt-2,-360],[540,Dt+2,-430]].map((h,m)=>{let x=t.suelta(g=>{let p=m%2?"#c58a52":"#b97a46",v="#f3e2c8";g.bola("chato",p,13,0,34,0,{sx:1.55,sz:.85}),g.bola("chato",v,10,1,28,0,{sx:1.6,sz:.8});for(let _ of[-13,13])for(let b of[-5,5])g.palo("chato",p,2.2,2,28,_,12,b);let M=new He(3.4,5.4,34,7);M.rotateZ(-.28),M.translate(20,56,0),g.mete("chato",M,p),g.bola("chato","#6a5a50",5.6,27,74,0,{sx:1.5});for(let _ of[-2.6,2.6])g.palo("chato","#4a3a34",1.1,.5,9,23,82,_);g.bola("chato",p,4,-22,40,0)});return x.position.set(...h),x.rotation.y=[.3,-2.6,.9,-2.8][m],x}),n.tem=[[-300,-900,1.5],[210,-1050,1.9],[620,-820,1.2],[-820,-1e3,1.6],[20,-760,.7]].map(([h,m,x],g)=>{let p=t.suelta(v=>{for(let M=0;M<5;M++){let _=new He(j(4,15),j(24,38),j(36,84),5);_.rotateY(j(0,3)),_.rotateZ(j(-.2,.2)),_.translate(j(-34,34),j(2,14),j(-14,14)),v.mete("hielo",_,sn(s,g+M),.5)}});return p.position.set(h,0,m),p.scale.setScalar(x),p}),n.troz=t.suelta(h=>{let m=new He(16,30,120,5);h.mete("hielo",m,"#cfeeff",.5)}),t.cierra(),t.F.add(gs(420,()=>{let h=Ge()<.5?-1:1,m=j(0,6.28),x=Math.sqrt(Ge());return[h*604+Math.cos(m)*x*300,Dt-46+(h<0?58:50)*Math.sqrt(Math.max(0,1-x*x))-2,-465+Math.sin(m)*x*150,1.2]},1,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"])),n.anima=(h,m,x,g,p)=>{n.hua.forEach((S,T)=>{S.rotation.z=Math.sin(h*.5+T*2)*.03,S.position.y=[Dt+8,Dt+4,Dt-2,Dt+2][T]+(x.fiesta>.5?Math.abs(Math.sin(h*9+T))*12:0)}),n.tem.forEach((S,T)=>{S.position.y=ae.mar.value-p+Math.sin(h*.7+T*1.7)*5,S.rotation.z=Math.sin(h*.5+T)*.05,S.rotation.x=Math.cos(h*.4+T)*.04});let v=h%17-1,M=v<0?0:v,_=130-M*M*150,b=ae.mar.value-p;if(n.troz.visible=_>b-90,n.troz.position.set(160,_,-1330+M*40),n.troz.rotation.z=M*.9,!n.pl&&_<b+20&&M>0){n.pl=1;for(let S=0;S<26;S++)g.nace({k:"humo",no:1,x:160+j(-60,60),y:b+p,z:-1320,sx:j(30,60),cr:2.2,vx:j(-60,60),vy:j(40,240),ro:.95,g:160,d:1.8,c:[.95,.85,.62],a:.8})}if(M===0&&(n.pl=0),Math.random()<m*2.2){let S=n.humos[Math.random()*2|0];g.nace({k:"humo",no:1,x:S[0],y:S[1]+p,z:S[2],sx:9,cr:3.4,vx:14,vy:26,d:3.6,c:[.9,.68,.52],a:.4})}Math.random()<m*12&&g.nace({k:"brillo",x:j(-520,520),y:j(150,420),z:j(-260,90),sx:j(1.4,2.6),vx:j(8,34),vy:j(-60,-30),d:5,c:[1.3,1.4,1.5],a:.85})},n.isla=h=>xs(i,h,{ca:["#cdbf9e","#a99a80"],es:["#8d94a4","#767e90","#a3a9b6","#646b7d","#98a0ae","#565c6e"],ra:["#6d5a45","#5b4a38"],ro:["#8a90a0","#747a8c","#a8adb8"],pc:["#c9b45a","#b89a44","#d8c878","#a48a3e"],pasto:1.4,props:(m,x,g,p)=>{Ud(m,-p*.62,p*.62)}}),n.playa=()=>{let h=(g,p)=>{let v=0;p<-150&&(v=-Math.pow((-150-p)/300,1.4)*62);let M=Math.max(0,Math.abs(g)-300);return v+Math.min(60,M*M*8e-4)*(p<-20?1:.35)*(p>-230?1:Math.max(0,1-(-230-p)/120))+(Math.abs(g)>300?Math.sin(g*.11)*2+Math.cos(p*.13)*2:0)-(p>60?(p-60)*.06:0)},m=Xs(i.arena,{suelo:h,col:(g,p)=>{let v=.5+.5*Math.sin(g*.013+p*.02),M=Yn("#cdbf9e").lerp(Yn("#a5967c"),v);return[M.r,M.g,M.b]}});m.add(gs(700,()=>{let g=Ge()<.5?-1:1,p=g*j(300,640),v=j(-146,-30);return[p,h(p,v)-1,v,1.2]},0,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"]));let x=new Fe;Ud(x,-300,300,-105);for(let g=0;g<9;g++){let p=new Si(j(9,24),0);p.translate((g%2?1:-1)*j(310,520),j(0,6),j(-130,-60)),x.mete("chato",p,"#8a90a0",.6)}return x.cierra(i,0,m),m},n.tabla=(h,m)=>{let x=new we,g=new Fe,p=9,v=[];for(let b=0;b<=p;b++)v.push([-h/2-3+(h+6)*b/p,(b%2?14:17)*(b===0||b===p?.55:1)]);for(let b=p;b>=0;b--)v.push([-h/2-3+(h+6)*b/p,-(b%2?16:13)*(b===0||b===p?.55:1)]);let M=Ke(qn(v),12,{b:1.4,bs:1});M.rotateX(-De/2),M.translate(0,-13.5,0),g.mete("hielo",M,"#a9e0fa",.55);let _=Ke(qn(v.map(b=>[b[0]*.985,b[1]*.94])),2.2,{b:.6,bs:1});_.rotateX(-De/2),_.translate(0,-2.6,0),g.mete("liso",_,"#ffffff",1);for(let b=0;b<8;b++){let S=new Dn(j(1.8,3.4),j(9,22),5);S.rotateX(De),S.translate(-h*.42+h*.84*b/7,-20,8+j(-3,5)),g.mete("hielo",S,"#d8f3ff")}return g.cierra(i,0,x),Fr(i,x,h,.22),x},n}function Ud(i,t,e,n=-58){i.caja("liso","#d2533a",22,28,13,t,14,n),i.caja("liso","#8a2f22",18,11,15,t,9,n+1),i.palo("liso","#5a8a5a",5,5,25,t,31,n,{rz:De/2,n:10});for(let r of[-1,1])i.palo("brillo","#cfd6e0",.9,.9,56,t+24+r*4,27,n-3,{rz:r*.13});let s=e;for(let r=0;r<4;r++)i.palo("liso","#6a4a34",1.8,1.8,30,s-42+r*28,14,n-8);for(let r of[10,20])i.palo("liso","#5a4a40",.5,.5,86,s,r,n-8,{rz:De/2});i.caja("liso","#e2604f",30,13,3,s-6,33,n-6,{rz:.06}),i.palo("liso","#5b3a27",1.6,1.6,34,s-6,16,n-9);for(let r=0;r<4;r++){let a=new We(j(10,18),10,6,0,6.3,0,1.57);a.scale(1.6,.28,.8),a.translate(t+(e-t)*j(.25,.75),0,n-6+j(-6,6)),i.mete("liso",a,"#ffffff",.95)}}function Lx(i){Hs(173);let t=new Hi(i),e=t.A,n={K:t},s=t.torres("torreN",1.5);for(let o=0;o<70;o++){let c=o/69,l=-3300+6600*c+j(-20,20),u=o%3,d=(150+u*70)*(1+.7*Math.pow(Math.abs(Math.sin(c*9+1)),2))+j(0,210)*(Math.abs(c-.5)>.07?1:.35),f=j(60,120);t.torre(s,sn(["#5b4a9a","#6a3f8a","#43407e","#7a4a92"],o),f,d+260,60,l,-260,-2600-u*170,18),o%4===1&&e.palo("neon",o%8===1?"#ff3a9a":"#38d8ff",1.6,1.2,46,l,d+22,-2600-u*170)}let r=(o,c,l,u,d,f,h,m,x)=>{let g=Dt,p=86;t.muelle(o,c+18,l+34,150,g,["#e8a8b4","#d892a2","#f2bcc4"]);let v=c+p/2;e.caja("liso",d,l,u,p,o,g+u/2,c,{osc:.8});for(let b of[-1,1])e.palo("liso",d,15,15,u-8,o+b*(l/2-4),g+(u-8)/2,v-10,{n:16,osc:.8}),e.palo("neon",h,1.3,1.3,u-14,o+b*(l/2+9),g+u/2,v-2);let M=26;e.caja("liso",f,M,u+44,16,o,g+(u+44)/2,v+3,{osc:.9});for(let b=0;b<3;b++)e.caja("liso",f,M-6-b*6,9,14-b*3,o,g+u+48+b*9,v+3);e.caja("neon",h,3,u+30,2,o-8,g+(u+30)/2+16,v+12),e.caja("neon",h,3,u+30,2,o+8,g+(u+30)/2+16,v+12);let _=Math.floor((u-62)/34);for(let b=0;b<_;b++){let S=g+66+b*34;for(let T of[-1,1]){let y=Ge()<.62,w=o+T*(l/4+5);e.caja(y?"luz":"brillo",y?sn(["#ffcf70","#ffb04a","#ffe2a0"],b+T+1):"#31407e",l*.26,17,3,w,S,v+.6,{osc:1}),e.caja("liso",f,2,17,3,w,S,v+2),e.caja("liso",f,l*.4,3.4,13,w-T*2,S+13,v+5)}}e.caja("liso",f,l+10,7,16,o,g+u,v-4),e.caja("luz","#ff9ec4",l-22,34,3,o,g+19,v+1,{osc:1});for(let b=0;b<5;b++)e.caja("liso",f,3,36,4,o-l/2+16+(l-32)*b/4,g+19,v+3);e.caja("neon",h,l+4,2.6,3,o,g+42,v+20),e.caja("liso",d,l+2,6,24,o,g+45.5,v+9),t.letrero(nn(m,l*.96,24,"#160f30",x,{borde:x}),l*.96,24,6,o,g+u-18,v+16,{e:1.5}),t.foco(o,g+u-14,v+30,x,1.5),t.foco(o,g+22,v+20,"#ff7ab0",.9)};r(-238,-372,150,176,"#f5a3b8","#ffe3e6","#38e8ff","MOTEL BUFFER","#5af0ff"),r(238,-372,150,196,"#ffd49a","#fff3da","#ff3aa0","RECONECTANDO","#ff6ac0"),r(-560,-430,136,140,"#96e6d6","#eafff8","#ff3aa0","SIN SE\xD1AL","#ff5ab8"),r(566,-430,136,158,"#c3b0f5","#f1eaff","#ffd23a","EL PIXEL","#ffe04a");for(let[o,c,l,u]of[[-128,-300,168,.24],[128,-296,182,-.22],[-372,-330,190,-.2],[374,-330,176,.2],[-690,-380,200,.2],[700,-380,190,-.2],[-455,-300,150,.3],[462,-300,158,-.3]])t.palmera(o,Dt-(Math.abs(o)<140?90:10),c,l+(Math.abs(o)<140?70:0),{cu:u,ve:["#1f6a5a","#2f8a6a","#174f4c"],tr:"#7a5068",tr2:"#603c54"});n.auto=t.suelta(o=>{o.caja("brillo","#f4f6ff",76,15,30,0,14,0,{punta:.97,osc:.9}),o.caja("brillo","#1c2440",46,14,27,-3,27,0,{punta:.8}),o.caja("brillo","#f4f6ff",36,2.4,23,-3,34.6,0),o.palo("brillo","#20243a",5,6,6,-3,39,0),o.palo("neon","#38e8ff",5.4,5.4,1.4,-3,40,0,{osc:1});for(let c of[-24,24])for(let l of[-14,14])o.palo("liso","#15131f",7.4,7.4,5,c,7.4,l,{rx:De/2,n:14});for(let c of[-9,9])o.caja("neon","#fff0c8",2,4,6,38,15,c,{osc:1}),o.caja("neon","#ff2a3a",2,4,6,-38,15,c,{osc:1})}),t.muelle(0,-470,1500,60,Dt-26,["#5a4a7a","#4e4070","#665488"]),t.letrero(nn("JACOB ONLY",74,20,"#1d2742","#ffe04a",{borde:"#ffe04a"}),74,20,4,0,Dt+34,-440,{e:1}),e.palo("liso","#3a3050",2.4,2.4,60,0,Dt+4,-442);for(let o=0;o<=8;o++){let c=-720+o*180;e.palo("liso","#4a4070",2.6,2,118,c,Dt+32,-505),e.bola("neon","#ffb0d8",6.5,c,Dt+94,-505,{osc:1})}for(let o of[-1,1])t.hilo([o*128,Dt+150,-292],[o*330,Dt+140,-300],18,9,["#ff6ac0","#5af0ff","#ffd23a"]);t.hilo([-128,Dt+150,-292],[128,Dt+158,-292],26,11,["#ff6ac0","#5af0ff","#ffd23a"]),t.cierra(),n.anima=(o,c,l,u,d)=>{let f=o*70%2100-1050;n.auto.position.set(f,Dt-25,-468),Math.random()<c*1.5&&u.nace({k:"pedazo",x:j(-600,600),y:j(60,300),z:-380,sx:j(6,16),sy:2,vx:0,d:.12,c:Math.random()<.5?[.4,1.8,2.2]:[2.2,.4,1.4],a:.7})};let a=()=>i.tablaR=i.tablaR||za(256,256,(o,c,l)=>{o.fillStyle="#f0b4bc",o.fillRect(0,0,c,l);for(let u=0;u<l;u+=32){o.fillStyle=u/32%3===1?"#e29aa8":u/32%3===2?"#f6c6c8":"#ecabb5",o.fillRect(0,u,c,32),o.fillStyle="rgba(90,30,60,.55)",o.fillRect(0,u,c,3),o.fillStyle="rgba(255,255,255,.35)",o.fillRect(0,u+3,c,2);let d=u*53%c;o.fillStyle="rgba(90,30,60,.5)",o.fillRect(d,u,3,32),o.fillRect((d+130)%c,u,3,32);for(let f=0;f<6;f++)o.fillStyle="rgba(120,40,80,.10)",o.fillRect(j(0,c),u+j(6,28),j(20,80),2)}},{r:.85});return n.isla=o=>xs(i,o,{tapa:a(),uv:96,ca:["#fff","#fff"],liso:1,es:["#7a4a86","#5c3a78","#8e5a92","#4a2f68","#6a4282","#3a2658"],ro:["#6a4282","#5c3a78","#8e5a92"],ra:["#3a7a6a","#2c5a58"],pasto:0,props:(c,l,u,d,f,h)=>{c.caja("liso","#c97a90",d*2+4,9,4,0,-5,f+1.5),c.caja("neon","#ff3aa0",d*2+4,2,2,0,-11,f+2.5);for(let m of[-1,1])c.caja("liso","#c97a90",4,9,f-h,m*(d+1),-5,(f+h)/2),c.caja("neon","#38e8ff",2,2,f-h,m*(d+2.6),-11,(f+h)/2);Fd(c,-d*.6,d*.62)}}),n.playa=()=>{let o=Xs(a(),{uv:96,z0:-250}),c=new Fe;Fd(c,-290,290,-110);for(let l=0;l<14;l++){let u=-650+l*100;c.palo("liso","#fff",2.2,2.2,30,u,15,-146),c.palo("neon",l%2?"#ff3aa0":"#38e8ff",2.6,2.6,2,u,31,-146,{osc:1})}return c.caja("liso","#fff",1320,3,4,0,27,-146),c.caja("liso","#fff",1320,2,3,0,15,-146),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new we,u=new Fe,d=["#38e8ff","#ff3aa0","#ffd23a"][c%3],f=Ke(Nn(o+4,28,10),7,{b:1.2});f.rotateX(-De/2),f.translate(0,-8.4,0),u.mete("brillo",f,"#2a1c50",.9);let h=Ke(Nn(o,24,8),1,{});h.rotateX(-De/2),h.translate(0,-1.2,0),u.mete("brillo",h,["#ffc6d6","#bff3ea","#dccfff"][c%3],1),u.caja("neon",d,o-8,2.4,1.6,0,-4.4,16.2,{osc:1});for(let m=0;m<5;m++)u.caja("liso","#ffffff",o*.1,.6,22,-o*.36+m*o*.18,.05,0,{osc:1});return u.cierra(i,0,l),Fr(i,l,o,.16),l},n}function Fd(i,t,e,n=-60){al(i,t-20,n,"#fff3ee","#ff5a9e");for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff":"#38c8e0",5,2,26,t+30+c*5.4,12+Math.max(0,3-c)*4.4,n+4,{rz:c<3?-.7:0});i.caja("liso","#d8b0b8",34,2,2,t+44,8,n+16),i.caja("liso","#d8b0b8",34,2,2,t+44,8,n-8);let s=e,r="#ff6aa8",a=new rs(19,7.5,10,22);a.rotateX(De/2),a.translate(s,8,n),i.mete("brillo",a,r,.85);let o=new oi([[13,9,0],[23,26,0],[16,42,0],[22,55,0],[31,53,0]].map(c=>new N(s+c[0],c[1],n+c[2])));i.mete("brillo",new ki(o,18,4.6,8),r,.9),i.bola("brillo",r,6.6,s+29,54,n,{}),i.bola("brillo","#2a1a28",4,s+37,51,n,{sx:1.4,sy:.8}),i.bola("brillo","#fff",1.8,s+31,57,n+5.4,{osc:1}),i.bola("brillo",r,9,s-19,17,n,{sx:.8,sy:1.2}),i.palo("liso","#5a5a72",1.6,1.6,64,s-62,32,n-6);for(let c=0;c<5;c++)i.palo("liso","#8a8aa4",.7,.7,30-c*4,s-62,44+c*5,n-6,{rz:De/2});i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:.785}),i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:-.785})}function Nx(i){Hs(311);let t=new Hi(i),e=t.A,n={K:t},s=t.torres("torreT",1.05),r=-330;for(let l of[-1,1])for(let u=0;u<13;u++){let d=-900-u*330,f=j(330,640)+(u%3===1?200:0);t.torre(s,sn(["#a7aec6","#c2ab96","#8d99ba","#b69aa4","#d0c4b0"],u+(l>0?2:0)),j(210,290),f-r,270,l*(560+j(0,60)+u%2*30),r,d,17),u%2?e.caja("liso","#7a7f94",60,40,60,l*600,f+20,d):(e.palo("liso","#6a6f84",2.6,1.6,120,l*620,f+60,d),e.bola("neon","#ff3a2a",5,l*620,f+122,d,{osc:1}))}for(let l=0;l<24;l++){let u=(l-11.5)*250;Math.abs(u)<620||t.torre(s,sn(["#8d99ba","#a7aec6","#b69aa4"],l),j(170,240),j(420,900),200,u,r,-1700-l%3*260,17)}{let d=new He(24,44,690,4,1);d.rotateY(De/4),d.translate(0,r+690/2,-1750),e.mete("liso",d,"#fdf6e8",.86);let f=new Dn(24,58,4);f.rotateY(De/4),f.translate(0,r+690+29,-1750),e.mete("liso",f,"#fff9ee",.95),e.caja("liso","#d8cbb4",130,16,130,0,r+8,-1750),e.caja("liso","#e8dcc6",100,14,100,0,r+22,-1750);for(let h=0;h<4;h++)e.caja("liso","#3a3448",5,9,3,(h-1.5)*0,r+690-40+h*0,-1730);for(let h=-3;h<=3;h++)h&&t.arbol(h*64,r,-1640,110,["#5a7a44","#6f8a4a","#4a6a3e"],{n:7})}let a=(l,u,d,f,h,m,x)=>{t.torre(s,h,d,f-r,120,l,r,u,15);let g=Dt,p=u+60;e.caja("liso","#2b2c3c",d+8,62,14,l,g+30,p+2);for(let v=0;v<4;v++)e.caja("luz",v===1?"#ffd9a0":"#ffc070",(d-28)/4-5,46,3,l-d/2+14+(v+.5)*(d-28)/4,g+27,p+9.6,{osc:1});e.caja("liso","#c8ccd8",d+20,6,34,l,g+62,p+14);for(let v of[-1,1])e.palo("liso","#c8ccd8",2.2,2.2,64,l+v*(d/2+4),g+30,p+27);e.caja("liso","#8a8c9c",d+44,9,66,l,g-4,p+16),e.caja("liso","#77798a",d+30,330,50,l,g-172,p+6),t.letrero(nn([m,x],d*.98,50,"#12131f",["#ffffff","#ffc23a"],{borde:"#3a3c52"}),d*.98,50,8,l,g+94,p+16,{e:1.15}),t.foco(l,g+92,p+30,"#ffc870",1.3)};a(-262,-420,206,330,"#94a2c4","TORRE SINERGIA","ATIENDE LA IA"),a(268,-420,206,390,"#cdb394","SALA DE REUNIONES","POD\xCDA SER UN MAIL"),a(-566,-500,210,470,"#c4a6a8","AFTER OFFICE","DESDE LAS 11 AM"),a(572,-500,210,420,"#a8a4c4","MEN\xDA EJECUTIVO","NO EJECUTA NADA");{e.caja("liso","#1a1b28",150,92,10,-262,214,-352);let f=[0,1].map(h=>nn(h?["TU LLAMADO","NOS IMPORTA"].map(m=>m):["ESPERE EN","L\xCDNEA\u2026"],140,82,h?"#1240c8":"#c8205a",["#fff","#ffe45a"]));n.pan=t.letrero(f[0],140,82,3,-262,214,-346,{e:1.5}),n.pc=f,t.foco(-262,214,-322,"#ff7ab0",.9)}for(let l of[-1,1])e.palo("liso","#2c2d3a",3,2.6,330,l*132,Dt-60,-330),e.caja("liso","#2c2d3a",60,4,4,l*106,Dt+104,-330),e.caja("liso","#20212c",13,34,10,l*80,Dt+92,-330),["#ff3a2a","#5a4a1a","#1a4a2a"].forEach((u,d)=>e.bola(d?"brillo":"neon",u,4,l*80,Dt+103-d*10.5,-324,{osc:1}));let o=(l,u)=>t.suelta(d=>{d.caja("brillo",l,60,14,26,0,12,0,{punta:.97}),d.caja("brillo","#1c2030",36,12,23,-2,24,0,{punta:.8}),d.caja("brillo",u?"#f2c230":l,28,2.4,20,-2,31,0),u&&d.caja("luz","#fff2b0",12,4,6,-2,34,0,{osc:1});for(let f of[-19,19])for(let h of[-12,12])d.palo("liso","#15131f",6.4,6.4,4.6,f,6.4,h,{rx:De/2,n:12});for(let f of[-8,8])d.caja("neon","#fff0c8",2,3.6,5,30,13,f,{osc:1}),d.caja("neon","#ff2a3a",2,3.6,5,-30,13,f,{osc:1})});n.autos=[["#1a1a22",1],["#d8dae4",0],["#1a1a22",1],["#b8323a",0],["#1a1a22",1],["#3a5a9a",0]].map(([l,u],d)=>({g:o(l,u),c:(d%2?1:-1)*(d<2?60:d<4?115:200),v:d%2?-190:170,f:d*560})),n.bondi=t.suelta(l=>{l.caja("brillo","#e23a34",150,42,38,0,32,0,{osc:.8}),l.caja("brillo","#f4ead8",150,8,38.4,0,46,0),l.caja("brillo","#f4ead8",146,5,36,0,56,0);for(let u=0;u<7;u++)l.caja("luz","#ffe0a0",15,15,39,-60+u*19,37,0,{osc:1});for(let u of[-48,46])for(let d of[-18,18])l.palo("liso","#15131f",9,9,5,u,9,d,{rx:De/2,n:14});l.caja("neon","#fff0c8",2,6,8,76,18,-12,{osc:1}),l.caja("neon","#fff0c8",2,6,8,76,18,12,{osc:1}),l.caja("luz","#ffb03a",3,9,28,75,50,0,{osc:1})}),t.cierra(),n.anima=(l,u,d,f,h)=>{let m=ae.mar.value-h;n.autos.forEach(v=>{let M=-420-(l*Math.abs(v.v)+v.f)%3e3;v.g.position.set(v.c,m,v.v>0?M:-3840-M),v.g.rotation.y=v.v>0?De/2:-De/2});let x=l*95%2600-1300;n.bondi.position.set(x,m,-620);let g=(l/2.6|0)%2,p=n.pan.material[4];n.k!==g&&(n.k=g,p.map=p.emissiveMap=n.pc[g]),p.emissiveIntensity=1.35+.25*Math.sin(l*31)*(Math.sin(l*3)>.8?1:0),Math.random()<u*2.4&&f.nace({k:"pedazo",no:1,x:j(-500,500),y:j(220,420),z:j(-280,40),sx:4.6,sy:6,r:j(0,6),vr:j(-3,3),vx:j(-26,26),vy:j(-52,-28),d:6,c:[1,.98,.92],a:.95})};let c=()=>i.bald=i.bald||za(256,256,(l,u,d)=>{for(let f=0;f<4;f++)for(let h=0;h<4;h++){l.fillStyle=sn(["#b9b8c0","#a9a8b2","#c5c3c8","#b0aeb8"],h*3+f*5+h*f),l.fillRect(h*64,f*64,64,64),l.fillStyle="rgba(40,38,54,.55)",l.fillRect(h*64,f*64,64,3),l.fillRect(h*64,f*64,3,64),l.fillStyle="rgba(60,58,76,.28)";for(let m=1;m<4;m++)l.fillRect(h*64+4,f*64+m*16,58,2),l.fillRect(h*64+m*16,f*64+4,2,58);l.fillStyle="rgba(255,255,255,.22)",l.fillRect(h*64+3,f*64+3,60,2)}for(let f=0;f<26;f++)l.fillStyle="rgba(50,46,66,.14)",l.beginPath(),l.arc(j(0,u),j(0,d),j(2,9),0,7),l.fill()},{r:.8});return n.isla=l=>xs(i,l,{tapa:c(),uv:128,ca:["#fff","#fff"],liso:1,es:["#7d7a86","#6b6572","#8f8a92","#5a4c4c","#746a70","#4a3e42"],ro:["#8a8690","#6b6572","#9a949c"],ra:["#8a5a3a","#6a6f84"],pasto:0,props:(u,d,f,h,m,x)=>{let g=Math.round(h/14);for(let p=0;p<g;p++)u.caja("liso",p%2?"#f2c230":"#e8e6ea",h*2/g-1,10,5,-h+(p+.5)*h*2/g,-5,m+1);for(let p of[-1,1])u.caja("liso","#d8d6dc",5,10,m-x,p*(h+1),-5,(m+x)/2);for(let p=0;p<3;p++)u.palo("liso",p%2?"#5a7a8a":"#8a5a3a",6,6,h*j(.3,.6),j(-h*.4,h*.4),-34-p*17,m-3-p*5,{rz:De/2,n:10});Od(u,-h*.62,h*.62)}}),n.playa=()=>{let l=Xs(c(),{uv:128,z0:-300}),u=new Fe;Od(u,-300,300,-108);for(let d=0;d<27;d++)u.caja("liso",d%2?"#f2c230":"#e8e6ea",50,8,8,-650+d*50,-1,-296);return u.cierra(i,0,l),l},n.tabla=(l,u)=>{let d=new we,f=new Fe;f.caja("brillo","#c9ccd8",l+4,3,28,0,-1.5,0,{osc:.95});for(let h=0;h<Math.round(l/9);h++)f.caja("liso",h%2?"#1d1d26":"#f2c230",l/Math.round(l/9),7,3,-l/2+(h+.5)*l/Math.round(l/9),-6,14,{osc:1});f.caja("liso","#5a5e70",l,5,22,0,-6,-1);for(let h of[-l*.36,l*.36])f.caja("liso","#e2604f",10,9,30,h,-7,0),f.palo("liso","#8a8fa4",1.4,1.4,52,h,26,-13);return f.caja("liso","#8a8fa4",l*.72,2,2,0,30,-13),f.caja("liso","#8a8fa4",l*.72,2,2,0,50,-13),f.palo("brillo","#4a90c8",5,6,11,l*.24,5.5,-8),f.cierra(i,0,d),Fr(i,d,l,.12),d},n}function Od(i,t,e,n=-60){i.palo("liso","#22222e",2,2,16,t,12,n);for(let s=0;s<5;s++){let r=s*1.257;i.caja("liso","#22222e",15,2.4,3,t+Math.cos(r)*7,3.4,n+Math.sin(r)*7,{ry:-r}),i.bola("liso","#111",2.4,t+Math.cos(r)*14,2.4,n+Math.sin(r)*14,{n:8,m:6})}i.caja("liso","#3a62c8",25,5,24,t,22,n),i.caja("liso","#3a62c8",4,30,22,t-12,40,n,{rz:.12}),i.palo("liso","#2f6a4a",9,11,26,e,13,n,{n:14}),i.palo("liso","#24543a",12,12,3,e,27,n,{n:14});for(let s=0;s<4;s++)i.caja("liso","#fff",6,7,1,e-6+s*4,31+j(0,4),n+j(-3,3),{rz:j(-.6,.6)});i.palo("liso","#2c2d3a",2.6,2,124,e+34,62,n-10),i.caja("liso","#2c2d3a",26,3,3,e+24,124,n-10),i.caja("luz","#ffe0a0",16,3,7,e+18,121,n-10,{osc:1}),i.caja("liso","#6a3f2a",24,17,8,t+36,8.5,n+6),i.caja("liso","#d8a83a",5,3,9,t+36,14,n+6.4),i.caja("liso","#4a2a1c",9,2.4,3,t+36,19,n+6)}function Ux(i,t){Hs(433);let e=new Hi(i),n=e.A,s={K:e},r=(f,h,m,x)=>{let g=document.createElement("canvas");g.width=m,g.height=x,g.getContext("2d").drawImage(t,f,h,m,x,0,0,m,x);let p=new Ps(g);return p.colorSpace=rn,p.magFilter=Ye,p.anisotropy=4,p},a=(f,h,m,x,g,p,v=.1)=>{let M=new Qt(new $e(h,m),new Ce({map:f,roughness:.85,alphaTest:.5,emissive:"#fff",emissiveMap:f,emissiveIntensity:v}));return M.position.set(x,g+m/2,p),M.receiveShadow=!0,M.layers.set(1),e.F.add(M),M},o=(f,h,m,x,g="#cbb89a")=>{n.caja("liso",g,m,12,x,f,Dt-6,h),n.caja("liso","#8a7a68",m-6,7,x-6,f,Dt-15,h);for(let p=0;p<5;p++){let v=new Dn(m*(.5-p*.055),70+p*22,7,1);v.rotateX(De),v.scale(1,1,x/m),v.translate(f+(p-2)*m*.1,Dt-48-p*9,h),n.mete("chato",v,sn(["#9a7a5e","#b08c6a","#86684f"],p),.5)}for(let p=0;p<12;p++)n.palo("liso","#5a7a3e",1.4,.4,j(18,54),f+j(-m/2,m/2),Dt-26,h+x/2-4,{rz:j(-.2,.2),n:5})},c=.6;s.casa=1;{let x=320*c*1;o(-262,-358,350,190);let g=r(0,80,496,520);a(g,300,314,-262,Dt,-328,.12),n.caja("liso","#1f6fd0",270,236,80,-272,Dt+118,-370),n.caja("liso","#1a5ab8",274,8,86,-272,Dt+240,-370);for(let p of[-34,30])ka(n,-262+p,Dt,-310,1.4,["#4a8a4a","#6aa85a","#3a7040"],"#e8e4da");e.foco(-262,Dt+60,-312,"#ffc070",.5)}{o(268,-358,300,190);let m=r(655,150,345,450);a(m,240,313,268,Dt,-328,.12),n.caja("liso","#c9714c",226,262,80,268,Dt+131,-370);for(let x=0;x<10;x++)n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,3,40,182+x*19,Dt+112,-310,{rx:.42}),n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,9,2,182+x*19,Dt+99,-292);for(let[x,g]of[[-70,"#e2604f"],[-16,"#f0b43a"]]){n.palo("liso","#2a2430",1.4,1.4,28,268+x,Dt+14,-288),n.palo("brillo","#fff6e4",15,15,2.4,268+x,Dt+29,-288,{n:16});for(let p of[-1,1])n.caja("liso",g,14,18,3,268+x+p*22,Dt+9,-288)}ka(n,340,Dt,-296,1.5,["#4a8a4a","#6aa85a","#3a7040"]),e.foco(248,Dt+60,-302,"#ffc878",.7),s.vapor=[198,Dt+38,-288]}let l=["#9a7ad8","#b294ea","#8462c4","#c8aef2"];for(let[f,h,m]of[[-92,-420,230],[96,-440,250],[-470,-360,210],[462,-366,220]])Math.abs(f)<100?o(f,h,120,110,"#b8a68a"):o(f,h,150,120,"#b8a68a"),e.arbol(f,Dt,h,m,l,{n:12,an:1.15});for(let f of[-430,-88,84,430])n.palo("liso","#26382e",3,2.2,150,f,Dt+75,-292),n.bola("luz","#fff0c8",8,f,Dt+156,-292,{osc:1,sy:1.2}),n.palo("liso","#26382e",7,3,6,f,Dt+166,-292);e.hilo([-430,Dt+148,-292],[-88,Dt+148,-292],24,14,["#ffd98a"]),e.hilo([-88,Dt+148,-292],[84,Dt+148,-292],16,8,["#ffd98a"]),e.hilo([84,Dt+148,-292],[430,Dt+148,-292],24,14,["#ffd98a"]);let u=["#e8a24e","#d8695a","#6fb3c8","#f0d27a","#a8c878","#c98ab0","#f3ead8"];for(let f=0;f<26;f++){let h=f%3,m=-1900+f*152+j(-30,30),x=-1100-h*420,g=j(110,170),p=j(120,250),v=-60+h*46+j(-20,20);if(Math.abs(m)<170&&h<1)continue;let M=sn(u,f*3+h);n.caja("liso",M,g,p,90,m,v+p/2,x,{osc:.85});for(let b=0;b<3;b++)for(let S=0;S<Math.floor(p/46);S++)n.caja("liso","#fff",22,28,3,m+(b-1)*g*.29,v+28+S*46,x+45),n.caja("brillo","#4a6a8a",16,22,3,m+(b-1)*g*.29,v+28+S*46,x+46.5,{osc:1});if(n.caja("liso","#fff6e4",g+8,8,96,m,v+p,x),f%2)n.palo("liso","#4a90b8",16,16,30,m+g*.2,v+p+22,x,{n:12});else for(let b=0;b<4;b++)n.bola("chato",sn(["#5a9a4a","#7ab85a"],b),j(12,20),m-g*.3+b*g*.2,v+p+12,x,{n:7,m:5});let _=new Dn(g*.66,130,7);_.rotateX(De),_.scale(1,1,.6),_.translate(m,v-64,x),n.mete("chato",_,"#a08468",.5)}s.globo=e.suelta(f=>{for(let h=0;h<12;h++){let m=new We(60,4,14,h*De/6,De/6);m.scale(1,1.12,1),m.translate(0,120,0),f.mete("liso",m,sn(["#e2604f","#fff3dc","#2f8fae"],h),.85)}f.caja("liso","#8a5a34",26,20,26,0,22,0);for(let h of[-1,1])for(let m of[-1,1])f.palo("liso","#3a2a20",.7,.7,44,h*14,50,m*14)}),e.cierra(),s.anima=(f,h,m,x,g)=>{s.globo.position.set(f*9%1800-900,230+Math.sin(f*.4)*16,-980),s.globo.rotation.y=f*.1,Math.random()<h*5&&x.nace({k:"pedazo",no:1,x:j(-480,480),y:j(180,330),z:j(-330,60),sx:2.6,sy:2,r:j(0,6),vr:j(-4,4),vx:j(6,34),vy:j(-42,-20),d:6,c:[.42,.28,.82],a:.95}),Math.random()<h*2&&x.nace({k:"humo",no:1,x:s.vapor[0],y:s.vapor[1]+g,z:s.vapor[2],sx:4,cr:2,vy:14,d:1.6,c:[1,.75,.55],a:.35})};let d=()=>i.ado=i.ado||za(256,256,(f,h,m)=>{f.fillStyle="#8a7c70",f.fillRect(0,0,h,m);for(let x=0;x<8;x++)for(let g=-1;g<6;g++){let p=g*48+x%2*24;f.fillStyle=sn(["#d9c7a8","#cbb797","#e3d4b8","#c2ad8f","#d2bd9e"],g*3+x*7+8),f.beginPath(),f.roundRect(p+2,x*32+2,44,28,5),f.fill(),f.fillStyle="rgba(255,255,255,.28)",f.fillRect(p+6,x*32+4,34,3),f.fillStyle="rgba(80,54,40,.16)",f.fillRect(p+6,x*32+25,34,4)}},{r:.88});return s.isla=f=>xs(i,f,{tapa:d(),uv:110,ca:["#fff","#fff"],liso:1,es:["#c08a62","#a87450","#d09a70","#94623f","#b57e58","#7a4e36"],ro:["#c8a078","#b0855f","#d8b48c"],ra:["#6d5a3a","#5a7a3e"],pc:["#6aa84a","#8ac05a","#4f8a3e","#a8c86a"],pasto:.5,props:(h,m,x,g,p,v)=>{let M=Math.round(g/16);for(let _=0;_<M;_++)h.caja("liso",_%3?"#e6d8bc":"#f0c43a",g*2/M-1,9,5,-g+(_+.5)*g*2/M,-4.5,p+1);for(let _ of[-1,1])h.caja("liso","#e6d8bc",5,9,p-v,_*(g+1),-4.5,(p+v)/2);Bd(h,-g*.6,g*.62)}}),s.playa=()=>{let f=Xs(d(),{uv:110,z0:-330}),h=new Fe;Bd(h,-300,300,-106);for(let m of[-430,430])ka(h,m,0,-100,2,["#4a8a4a","#6aa85a","#3a7040"]);return h.cierra(i,0,f),f},s.tabla=(f,h)=>{let m=new we,x=new Fe,g=["#2f7fd8","#d8785a","#f0c45a"][h%3];x.caja("liso","#f7f0e2",f+4,4,28,0,-2,0,{osc:.95}),x.caja("liso",g,f,8,24,0,-8,0);for(let p=0;p<Math.round(f/14);p++){let v=new ss(j(4.5,7.5),0);if(v.translate(-f*.46+p*14,-9+j(-6,1),14+j(0,3)),x.mete("chato",v,sn(["#4a9a4a","#6ab85a","#d86aa8","#3a7a40"],p),.65),p%2){let M=j(12,30);x.palo("chato","#5aa04a",1.6,.5,M,-f*.46+p*14,-12-M/2,15,{n:5})}}for(let p of[-f*.36,f*.36])x.caja("liso","#f7f0e2",7,12,22,p,-13,-2,{punta:1});return x.cierra(i,0,m),Fr(i,m,f,.14),m},s}function Bd(i,t,e,n=-60){Dx(i,t,n,"#d8574a"),al(i,t-2,n-8,"#fff6e4","#2f7a5a",4,1);let s=e,r=15;for(let o of[-17,17]){let c=new rs(13.5,1.5,6,20);c.translate(s+o,r,n),i.mete("liso",c,"#1d1b26"),i.palo("liso","#c8ccd8",2,2,3,s+o,r,n,{rx:De/2})}let a=(o,c,l="#e2604f",u=1.5)=>{let d=c[0]-o[0],f=c[1]-o[1],h=Math.hypot(d,f);i.palo("brillo",l,u,u,h,s+(o[0]+c[0])/2,(o[1]+c[1])/2,n,{rz:-Math.atan2(d,f)})};a([-17,15],[-6,34]),a([-6,34],[12,33]),a([12,33],[-1,14]),a([-1,14],[-6,34]),a([-17,15],[-1,14]),a([12,37],[17,15]),i.caja("liso","#3a2418",13,3,6,s-8,38,n),i.caja("liso","#3a2418",3,2.4,20,s+11,41,n),i.caja("liso","#a87848",15,10,13,s+20,37,n),ka(i,s-50,0,n-6,1.25,["#4a8a4a","#6aa85a","#d86aa8"]),ka(i,s+48,0,n-4,1,["#5a9a4a","#7ab85a","#f0c45a"],"#3f7fae")}function Fx(i,t,e){let n=t.t,s=t.w||158,r=26+n.length*21+(t.q?14:0),a=new we,o=new Fe,c=t.mio?"#178a66":"#25463f",l=Nn(s,r,11),u=Ke(l,12,{b:2.2,bs:2});u.translate(0,0,-12),o.mete("brillo",u,c,.8);let d=qn(t.mio?[[s/2-10,r/2],[s/2+17,r/2+1],[s/2-3,r/2-20]]:[[-s/2+10,r/2],[-s/2-17,r/2+1],[-s/2+3,r/2-20]]),f=Ke(d,10,{b:1});f.translate(0,0,-11),o.mete("brillo",f,c,.9),o.cierra(i.M,t.cap===void 0?1:t.cap,a);let h=Ws(s*4,r*4,(x,g,p)=>{x.fillStyle=c,x.fillRect(0,0,g,p),x.textBaseline="middle",x.textAlign="left";let v=30;if(t.q?(x.font='62px "Jersey 10"',x.fillStyle=t.c,x.fillText(t.q,34,v+8),v+=66):v+=16,n.forEach((M,_)=>{let b=84;x.font=b+'px "Jersey 10"';let S=x.measureText(M).width;S>g-68&&(b*=(g-68)/S),x.font=b+'px "Jersey 10"',x.fillStyle="#f4fffa",x.fillText(M,34,v+_*84+20)}),t.mio){x.strokeStyle="#5ad8ff",x.lineWidth=9;for(let M of[0,22])x.beginPath(),x.moveTo(g-104+M,p-40),x.lineTo(g-90+M,p-25),x.lineTo(g-60+M,p-58),x.stroke()}}),m=new Qt(new $e(s-6,r-5),new Ce({map:h,emissive:"#fff",emissiveMap:h,emissiveIntensity:.62,roughness:.5}));return m.position.z=2.7,m.layers.set(t.cap===void 0?1:t.cap),a.add(m),(e||i.F).add(a),a.userData={h:r},a}function Ox(i){Hs(599);let t=new Hi(i),e=t.A,n={K:t,g:[]},s={nacho:"#ff9a4a",agus:"#8fb8ff",benja:"#5ae0a8",alfre:"#ffd23a",juanse:"#ffb86a",mateo:"#8fe0ff"},r=[[-236,112,-330,1,"Nacho","nacho",["CHAPA ES MEJOR","QUE VENECIA"],0],[238,128,-340,1.02,"Alfre","alfre",["AGARR\xC1 LA BICI.","APUNT\xC1 AL NORTE."],0],[0,214,-470,1.12,"Benja","benja",["LA VIDA ES","UNA REUNI\xD3N"],0],[-560,70,-420,1.2,"Mateo","mateo",["\xBFESTAR\xCDAN PARA","IR A RODAR?"],0],[560,84,-420,1.15,"Juanse","juanse",["ALINEANDO MESAS"],1],[-540,240,-520,1.2,"Agus","agus",["RIDERS SIEMPRE","EN EL CORA"],0],[548,246,-520,1.2,"Agus","agus",["BRASIL 2027"],1],[-256,-4,-360,1.05,"Nacho","nacho",["ME BA\xD1O Y VOY"],1],[262,14,-372,1.05,"Benja","benja",["C\xC1GUENSE A PI\xD1AS","DE UNA VEZ"],0]];for(let[o,c,l,u,d,f,h,m]of r){let x=Fx(t,{q:d,c:s[f],t:h,mio:m,w:h[0].length>13?172:156});x.position.set(o,c,l),x.scale.setScalar(u),x.rotation.y=-o*55e-5,n.g.push({G:x,y:c,f:Ge()*6})}for(let o=0;o<54;o++){let c=o%2?1:-1,l=c*j(260,2300),u=j(-160,900),d=-j(900,3200),f=j(130,330),h=j(56,110),m=Ge()<.4,x=Ke(Nn(f,h,18),16,{b:2,bs:1});x.translate(l,u,d),e.mete("brillo",x,m?"#14674f":"#1c3a36",.6);for(let g=0;g<2;g++)e.caja("luz",m?"#4fd8a8":"#4a8a80",f*j(.4,.75),7,2,l-f*.08,u+10-g*22,d+20,{osc:1})}for(let[o,c,l,u]of[[-300,196,-430,"OCT 2022"],[318,206,-440,"2024"],[0,136,-520,"HOY"]]){let d=Ke(Nn(92,26,12),8,{b:1.4});d.translate(o,c,l),e.mete("brillo",d,"#0c211e"),t.letrero(nn(u,84,20,"#0c211e","#a8f0dc"),84,20,1,o,c,l+9.6,{e:.8,canto:"#0c211e"})}n.esc=t.suelta(o=>{let c=Ke(Nn(128,54,24),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#25463f")}),n.esc.position.set(0,52,-430),n.pun=[-28,0,28].map(o=>{let c=new Qt(new We(8.5,14,10),new yn({color:new qt(.55,2.2,1.7),toneMapped:!1}));return c.position.set(o,0,6),c.layers.set(1),n.esc.add(c),c}),t.letrero(nn("ALGUIEN EST\xC1 ESCRIBIENDO",170,18,"#06201d","#7af0d0"),170,18,1,0,10,-430,{e:1,canto:"#06201d"}),n.aud=t.suelta(o=>{let c=Ke(Nn(230,52,16),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#178a66");let l=Ke(qn([[-96,-12],[-96,12],[-76,0]]),4);o.mete("luz",l,"#eafff6",1)}),n.aud.position.set(0,318,-620);{let c=new zn(new wn(3.6,1,4),new yn({color:new qt(.5,2.1,2.4),toneMapped:!1}),26);c.layers.set(1),c.frustumCulled=!1,n.aud.add(c),n.bar=c}t.foco(-236,112,-300,"#5affc8",.8),t.foco(238,128,-300,"#5affc8",.8),t.foco(0,52,-400,"#9affe0",1),t.cierra(),n.anima=(o,c,l,u,d)=>{let f=l.fiesta||0;for(let h of n.g)h.G.position.y=h.y+Math.sin(o*.8+h.f)*5+Math.abs(Math.sin(o*8+h.f))*10*f,h.G.rotation.z=Math.sin(o*.6+h.f)*.018;n.pun.forEach((h,m)=>{h.position.y=Math.max(0,Math.sin(o*5-m*.9))*11-2}),n.esc.position.y=52+Math.sin(o*.9)*4,n.aud.position.y=318+Math.sin(o*.7)*6;for(let h=0;h<26;h++){let m=6+Math.abs(Math.sin(h*1.7)*Math.cos(h*.6+o*(2+f*6))*28);n.bar.setMatrixAt(h,kd.compose(Vd.set(-58+h*6.3,0,5),Gd.identity(),Hd.set(1,m,1)))}n.bar.instanceMatrix.needsUpdate=!0,Math.random()<c*8&&u.nace({k:"pedazo",x:j(-600,600),y:j(-120,60),z:j(-400,40),sx:j(1.4,3),vy:j(24,70),d:4,fa:"cola",c:Math.random()<.3?[.4,1.7,2.2]:[.25,1.7,1.2],a:.7})};let a=()=>i.lad=i.lad||za(256,256,(o,c,l)=>{o.fillStyle="#0d3f36",o.fillRect(0,0,c,l);for(let u=0;u<4;u++)for(let d=-1;d<3;d++){let f=d*128+u%2*64;o.fillStyle=sn(["#1f7a62","#1a6b57","#24866c","#17604e"],d*2+u*3+4),o.beginPath(),o.roundRect(f+4,u*64+4,120,56,10),o.fill(),o.fillStyle="rgba(255,255,255,.12)",o.fillRect(f+14,u*64+7,100,4),o.strokeStyle="rgba(120,225,255,.75)",o.lineWidth=5;for(let h of[0,11])o.beginPath(),o.moveTo(f+82+h,u*64+38),o.lineTo(f+89+h,u*64+46),o.lineTo(f+104+h,u*64+28),o.stroke()}},{r:.8});return n.isla=o=>xs(i,o,{tapa:a(),uv:120,ca:["#fff","#fff"],liso:1,es:["#1c5a4c","#144438","#237060","#0f342c","#1a5044","#0a2620"],ro:["#1f7a62","#17604e","#2a9478"],sinraiz:1,pasto:0,props:(c,l,u,d,f,h)=>{c.caja("neon","#2affb8",d*2+4,1.8,2,0,-3,f+2);for(let m of[-1,1])c.caja("neon","#2affb8",2,1.8,f-h,m*(d+2),-3,(f+h)/2);for(let m=0;m<7;m++){let x=j(-d*.75,d*.75),g=j(24,46),p=Ke(Nn(g,14,5),6,{b:.8,bs:1});p.translate(x,-j(20,62),f-2-Math.abs(x)*.05),c.mete("brillo",p,m%2?"#1f9a74":"#2c5a50",.8)}zd(c,-d*.62,d*.62)}}),n.playa=()=>{let o=Xs(a(),{uv:120,z0:-270}),c=new Fe;return zd(c,-300,300,-108),c.caja("neon","#2affb8",2600,2,3,0,0,-268),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new we,u=new Fe,d=c%2,f=["#25564c","#178a66","#2c5a78"][c%3],h=Ke(Nn(o+2,26,9),9,{b:1.4});h.rotateX(-De/2),h.translate(0,-10.5,0),u.mete("brillo",h,f,.95);let m=Ke(qn(d?[[o/2-16,0],[o/2+8,0],[o/2-6,-20]]:[[-o/2+16,0],[-o/2-8,0],[-o/2+6,-20]]),14,{b:1});m.translate(0,-8,-7),u.mete("brillo",m,f,.95),u.caja("neon","#2affb8",o-14,1.4,1.4,0,-9.4,14.6,{osc:1});for(let x=0;x<3;x++)u.caja("luz","#d8fff0",x===2?o*.2:o*.5,.5,3,x===2?-o*.28:-o*.13,.1,-7+x*7,{osc:1});return u.cierra(i,0,l),Fr(i,l,o,.05),l},n}function zd(i,t,e,n=-58){let s=Ke(Nn(44,84,7),7,{b:1.4});s.rotateY(.32),s.translate(t,46,n),i.mete("brillo",s,"#12141c");let r=Ke(Nn(38,74,4),1,{});r.rotateY(.32),r.translate(t+3,46,n+8),i.mete("luz",r,"#2fae88",1);for(let a=0;a<4;a++){let o=Ke(Nn(a%2?20:25,9,3),1,{});o.translate(a%2?6:-5,26-a*14,0),o.rotateY(.32),o.translate(t+3.6,46,n+9.4),i.mete("luz",o,a%2?"#c8ffe8":"#0f4438",1)}i.caja("brillo","#1b2430",34,48,24,e,24,n);for(let[a,o]of[[33,7],[15,12]])i.palo("brillo","#3affc0",o+1.6,o+1.6,2,e,a,n+12.4,{rx:De/2,n:20}),i.palo("liso","#0c1016",o,o*.5,3,e,a,n+13,{rx:De/2,n:20});for(let a=0;a<3;a++){let o=Ke(Nn(38-a*5,12,5),14,{b:1});o.translate(e+46-a*2,8+a*14,n-6),i.mete("brillo",o,a%2?"#25564c":"#178a66")}}function Bx(i){Hs(727);let t=new Hi(i),e=t.A,n={K:t},s=["#3a7a4e","#4c9058","#2f6644","#63a060"],r=(o,c,l,u,d=1)=>{let f=[];for(let b=0;b<=14;b++){let S=b/14;f.push(new ut(l*Math.pow(Math.max(0,Math.cos(S*1.5707)),.62*d)+.1,u*Math.sin(S*1.5708)))}let h=new Ns(f,22),m=h.attributes.position;for(let b=0;b<m.count;b++){let S=1+.09*Math.sin(m.getX(b)*.016+c)+.07*Math.sin(m.getZ(b)*.021+o)+.05*Math.sin(m.getY(b)*.03);m.setX(b,m.getX(b)*S),m.setZ(b,m.getZ(b)*S*.7)}let x=h.toNonIndexed();x.computeVertexNormals();let g=x.attributes.position,p=x.attributes.normal,v=[],M=new qt;for(let b=0;b<g.count;b+=3){let S=p.getY(b),T=g.getY(b),y=Math.sin(g.getX(b)*.021+T*.013)+Math.sin(g.getZ(b)*.03+T*.02);M.set(S<.2&&T>u*.3?y>0?"#8f7d78":"#7c6c6c":y>.7?"#58985a":y<-.6?"#33704a":"#43854f"),M.lerp(Yn("#d8a4a0"),Math.min(.3,-c/13e3));for(let w=0;w<3;w++)v.push(M.r,M.g,M.b)}x.setAttribute("color",new Lt(v,3)),x.translate(o,-60,c);let _=new Qt(x,i.cerro=i.cerro||new Ce({vertexColors:!0,flatShading:!0,roughness:1,side:be}));_.layers.set(1),t.F.add(_)};r(-560,-2700,230,640,1.3),r(-930,-2900,420,360),r(-250,-2850,260,250),r(760,-3e3,330,470,1.2),r(1250,-3100,560,620),r(420,-3200,280,240),r(-1600,-2700,620,720),r(1900,-2600,600,560),r(-2500,-3200,700,520);{let o=["#ff8a5a","#ffd23a","#4ac0b0","#ff5a7a","#6a9af0","#f7f0e0","#9ad05a"],c=(l,u)=>{let d=new We(330,30,12,0,6.3,0,1.57);d.scale(1.15,.62,.6),d.translate(l,Dt-60,u),e.mete("chato",d,"#4c8a50",.6);let f=new He(376,350,300,26,3);f.scale(1,1,.6),f.translate(l,Dt-208,u),e.mete("chato",f,"#a8764a",.55)};c(-720,-620),c(730,-620);for(let l of[-1,1])for(let u=0;u<4;u++)for(let d=0;d<7-u;d++){let f=(d-(6-u)/2)*62,h=l*725+f+j(-8,8),m=Dt+18+u*44-Math.abs(f)*.18,x=-470-u*52,g=j(44,58),p=j(34,46);e.caja("liso",sn(o,d*3+u*2+(l>0?1:0)),g,p,44,h,m+p/2,x),e.caja("liso",sn(["#b5523a","#8a4a3a"],d+u),g+6,4,50,h,m+p+2,x),e.caja(Ge()<.55?"luz":"brillo",Ge()<.55?"#ffd27a":"#34507a",11,13,3,h-g*.2,m+p*.5,x+22,{osc:1}),e.caja("liso","#4a2a22",10,22,3,h+g*.22,m+11,x+22)}}{let l=Dt;t.muelle(-240,-337,212,150,l),t.tablado(-240,-363,150,62,70,"#e8b04a",l,"#7a4a2a"),e.caja("liso","#3a2418",120,34,4,-240,l+42,-327),e.caja("tabla","#b5683a",160,8,34,-240,l+27,-313);for(let u=0;u<9;u++)e.palo("brillo",sn(["#4aa06a","#e2604f","#f0c43a","#fff3dc"],u),2.6,2.2,13,-292+u*13,l+38,-323,{n:8});for(let u=0;u<3;u++)e.bola("brillo","#58a840",7,-210+u*14,l+37,-307,{n:10,m:8}),e.palo("liso","#fff",.8,.8,11,-208+u*14,l+47,-307,{rz:-.3});for(let u=0;u<4;u++)for(let d=0;d<20;d++){let f=new Dn(8,30,4);f.translate(-335+d*10+u%2*5,l+73+u*13,-301-u*22),e.mete("chato",f,sn(["#c9a050","#b58a3e","#dcb868"],d+u),.6)}e.caja("liso","#a87a3a",196,6,90,-240,l+84,-345);for(let u of[-1,1])e.palo("liso","#7a4a2a",4,4,76,-240+u*88,l+38,-303);t.letrero(nn("LLEGARON LOS SEIS",150,27,"#137a4a","#ffe45a",{borde:"#ffe45a"}),150,27,7,-240,l+116,-309,{e:.6}),t.foco(-240,l+50,-295,"#ffc060",1),n.som=1,al(e,-112,-293,"#ffe45a","#1f9a5a",l,.9)}{let l=Dt;t.muelle(240,-337,212,150,l);for(let u of[-1,1]){e.palo("liso","#fff3dc",7,6,132,240+u*86,l+66,-325,{n:12});for(let d=0;d<4;d++)e.palo("liso","#1f9a5a",7.4,7.2,14,240+u*86,l+18+d*32,-325,{n:12})}t.letrero(nn(["BRASIL","2027"],196,64,"#1f9a5a",["#ffe45a","#ffffff"],{borde:"#ffe45a"}),196,64,10,240,l+134,-323,{e:.75}),t.foco(240,l+132,-305,"#ffe060",1.1),["#e2604f","#2f8fae","#f0b43a","#6a4aa8","#3a9a6a","#e8e0d0"].forEach((u,d)=>{let f=178+d*25,h=30+d%3*8;e.caja("brillo",u,19,h,12,f,l+h/2+3,-301),e.caja("liso","#2a2230",2,14,2,f-5,l+h+9,-303),e.caja("liso","#2a2230",2,14,2,f+5,l+h+9,-303),e.caja("liso","#2a2230",12,2,2,f,l+h+16,-303)})}for(let[o,c,l,u]of[[-116,-312,250,.3],[118,-316,268,-.28],[-392,-340,200,-.3],[388,-340,210,.26],[-500,-400,230,.24],[505,-400,220,-.22],[-880,-440,240,.2],[885,-440,240,-.2]])t.palmera(o,Dt-(Math.abs(o)<130?96:12),c,l,{cu:u});t.hilo([-116,Dt+130,-306],[118,Dt+140,-306],26,12,["#ffe45a","#4affa0","#6ab8ff"]);{let o=["#1f9a5a","#ffe45a","#2f6ae0"];for(let c of[-1,1]){let l=t.hilo([c*118,Dt+124,-306],[c*330,Dt+118,-300],18,16);for(let u=1;u<16;u++){let d=Ke(qn([[-6,0],[6,0],[0,-13]]),1);d.translate(l[u].x,l[u].y,l[u].z),e.mete("doble",d,o[u%3],1)}}}n.bar=[["#e2604f","#ffe45a"],["#2f8fae","#fff3dc"],["#6a4aa8","#4affa0"]].map((o,c)=>t.suelta(l=>{l.mete("doble",new zi(qn([[0,24],[16,4],[0,0]])),o[0],1),l.mete("doble",new zi(qn([[0,24],[-16,4],[0,0]])),o[1],1),l.mete("doble",new zi(qn([[16,4],[0,-26],[0,0]])),o[1],1),l.mete("doble",new zi(qn([[-16,4],[0,-26],[0,0]])),o[0],1);for(let u=0;u<5;u++)l.caja("liso",o[u%2],7,3,1,Math.sin(u)*4,-36-u*12,0,{rz:.4,osc:1})})),n.jan=[[-380,-1300,"#fff3dc"],[340,-1500,"#ffe45a"],[60,-1900,"#e2604f"]].map(([o,c,l])=>{let u=t.suelta(d=>{d.caja("liso","#8a5a34",70,7,20,0,4,0),d.palo("liso","#5b3a27",1.8,1.4,110,-6,58,0),d.mete("doble",new zi(qn([[-4,14],[-4,112],[52,22]])),l,1)});return u.position.set(o,0,c),u.scale.setScalar(1.5),u});{let o=new me;o.setAttribute("position",new Lt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2,0,0,-8,3,0,-24,-3,0,-24],3)),o.computeVertexNormals();let c=new yn({color:"#fff",side:be});c.onBeforeCompile=u=>{u.uniforms.uT=ae.t,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.7*sin(uT*11.+instanceMatrix[3].x*.02);`)};let l=new zn(o,c,8);for(let u=0;u<8;u++)l.setColorAt(u,Yn(sn(["#d8322a","#1f9a5a","#2f6ae0","#f0b43a"],u)));l.layers.set(1),l.frustumCulled=!1,t.F.add(l),n.lor=l}t.cierra(),n.anima=(o,c,l,u,d)=>{n.bar.forEach((f,h)=>{f.position.set(-430+h*430+Math.sin(o*.5+h*2)*46,300+Math.sin(o*.8+h)*24-(h===1?-40:0),-640),f.rotation.z=Math.sin(o*1.3+h)*.25,f.scale.setScalar(1.6)}),n.jan.forEach((f,h)=>{f.position.y=ae.mar.value-d+3+Math.sin(o*.9+h*2)*3,f.rotation.z=Math.sin(o*.8+h)*.04,f.position.x=[-380,340,60][h]+Math.sin(o*.05+h)*180});for(let f=0;f<8;f++){let h=o*(.16+.01*f)+f*.8,m=280+f*36;Nd.set(0,-h+De,.15),n.lor.setMatrixAt(f,kd.compose(Vd.set(Math.cos(h)*m*1.5,250+f*15+Math.sin(h*3)*18,-800+Math.sin(h)*m),Gd.setFromEuler(Nd),Hd.setScalar(.75)))}n.lor.instanceMatrix.needsUpdate=!0};let a=(o,c,l,u=-58)=>{al(o,c,u,"#ffe45a","#1f9a5a"),o.bola("brillo","#fff",9,c+46,9,u+10,{osc:.8});for(let d=0;d<6;d++){let f=d*1.05;o.bola("brillo",d%2?"#1f9a5a":"#2f6ae0",2.8,c+46+Math.cos(f)*6.4,9+Math.sin(f)*6.4,u+16.4,{sz:.4,n:6,m:5})}o.caja("brillo","#2f8fae",26,17,17,l,8.5,u+4),o.caja("brillo","#fff",27,4,18,l,18.6,u+4),o.bola("brillo","#58a840",7.4,l-28,7,u+8),o.palo("liso","#fff",.8,.8,12,l-26,17,u+8,{rz:-.3});for(let[d,f,h]of[[l+30,"#ffe45a","#1f9a5a"],[l+48,"#1f9a5a","#ffe45a"]]){let m=new We(1,16,12);m.scale(11,56,2.4),m.rotateZ(.08),m.translate(d,46,u-8),o.mete("brillo",m,f,.9);let x=new We(1,8,10);x.scale(2,54,2.9),x.rotateZ(.08),x.translate(d,46,u-8),o.mete("brillo",x,h,1)}};return n.isla=o=>xs(i,o,{ca:["#f6dfb0","#e2c08c"],es:["#c99a62","#a8764a","#dcb07a","#8a5c3a","#b98852","#5f7a44"],pc:["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"],ra:["#5a7a3e","#6d5a3a"],alto:1.15,props:(c,l,u,d)=>a(c,-d*.72,d*.6)}),n.playa=()=>{let o=(u,d)=>{let f=0;d<-150&&(f=-Math.pow((-150-d)/300,1.4)*62);let h=Math.max(0,Math.abs(u)-320);return f+Math.min(40,h*h*6e-4)*(d<-20?1:.35)*(d>-230?1:Math.max(0,1-(-230-d)/120))-(d>60?(d-60)*.06:0)},c=Xs(i.arena,{suelo:o,col:(u,d)=>{let f=Yn("#f6dfb0").lerp(Yn("#dcb884"),.5+.5*Math.sin(u*.013+d*.02));return[f.r,f.g,f.b]}});c.add(gs(420,()=>{let u=Ge()<.5?-1:1,d=u*j(360,650),f=j(-146,-60);return[d,o(d,f)-1,f,1.5]},0,1.2,["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"]));let l=new Fe;return a(l,-290,250,-110),l.cierra(i,0,c),c},n.tabla=(o,c)=>rl(i,o,c+3),n}var eu={cala:Px,miami:Lx,micro:Nx,origen:Ux,grupo:Ox,brasil:Bx};var zx=5,Ga={value:Array.from({length:6},()=>new re)},Or={value:Array.from({length:6},()=>new N)},Br={value:new re(1,1,1,1)},Va={value:1};function kx(i){let t=i.width,e=i.height,n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,t,e),a=r.data,o=t*e,c=new Float32Array(o),l=new Float32Array(o);for(let p=0;p<o;p++)c[p]=a[p*4+3]>127?1:0,l[p]=(a[p*4]*.3+a[p*4+1]*.59+a[p*4+2]*.11)/255*c[p];let u=9,d=new Float32Array(o),f=c.slice();for(let p=0;p<u;p++){let v=new Float32Array(o);for(let M=1;M<e-1;M++)for(let _=M*t+1,b=_+t-2;_<b;_++)f[_]&&f[_-1]&&f[_+1]&&f[_-t]&&f[_+t]&&(v[_]=1);for(let M=0;M<o;M++)d[M]+=f[M];f=v}let h=new Float32Array(o);for(let p=0;p<o;p++){let v=Math.min(1,d[p]/u);h[p]=Math.sqrt(1-(1-v)*(1-v))*7+l[p]*1.5}let m=new Float32Array(o);for(let p=1;p<e-1;p++)for(let v=p*t+1,M=v+t-2;v<M;v++)m[v]=(h[v]*4+(h[v-1]+h[v+1]+h[v-t]+h[v+t])*2+h[v-t-1]+h[v-t+1]+h[v+t-1]+h[v+t+1])/16;let x=new Uint8Array(o*4);for(let p=1;p<e-1;p++)for(let v=1;v<t-1;v++){let M=p*t+v,_=(m[M-1]-m[M+1])*.62,b=(m[M+t]-m[M-t])*.62,S=1/Math.sqrt(_*_+b*b+1);x[M*4]=(_*S*.5+.5)*255,x[M*4+1]=(b*S*.5+.5)*255,x[M*4+2]=Math.min(1,d[M]/u)*255,x[M*4+3]=255}let g=new Ds(x,t,e,Ln);return g.magFilter=g.minFilter=en,g.needsUpdate=!0,g}var Wd=`attribute vec4 iR,iP,iQ,iT,iE;attribute float cap;varying vec2 vU;varying vec4 vR;varying vec4 vT;varying vec4 vE;varying float vC;varying vec3 vW;varying vec2 vG;
vec3 ficha(vec2 q){vec2 l=vec2(q.x*iR.z-iQ.x,iQ.y-(1.-q.y)*iR.w);l.y*=iE.y;l.x*=pow(iE.y,-.7);l.x+=iE.z*l.y*sign(iQ.z);l*=iQ.w;l.x*=iQ.z;float c=cos(-iP.w),s=sin(-iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);
 vU=vec2(iR.x+q.x*iR.z,iR.y+(1.-q.y)*iR.w);vR=iR;vT=iT;vE=iE;vC=cap;vG=vec2(sign(iQ.z),-iP.w);vec2 bd=cap<.5?vec2(0.):cap<1.5?vec2(1.,-.4):cap<2.5?vec2(-1.,-.4):cap<3.5?vec2(.3,1.):vec2(-.3,-1.1);vW=vec3(iP.xy+l+bd*1.15,iP.z-cap*1.2*iQ.w);return vW;}`,Gx=`uniform sampler2D at;uniform vec2 tam;
vec4 pix(vec2 u,vec4 r){vec2 f=fwidth(u)*.7+1e-4;vec2 k=floor(u)+.5,o=u-k;vec2 p=k+clamp((abs(o)-.5+f)/f,0.,1.)*sign(o)*.5;p=clamp(p,r.xy+.5,r.xy+r.zw-.5);return texture2D(at,p/tam);}`,cl=class{constructor(t,e,n=96){let s=new un(t);s.flipY=!1,s.colorSpace=rn,s.magFilter=s.minFilter=en,s.generateMipmaps=!1,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r=kx(t),a={value:new ut(t.width,t.height)},o={...ae,at:{value:s},nm:{value:r},tam:a,lp:Ga,lc:Or,am:Br,rl:Va},c=(m,x)=>{let g=new Fs,p=[],v=[],M=[];for(let b=m-1;b>=0;b--){let S=p.length/3;p.push(0,0,0,1,0,0,1,1,0,0,1,0),v.push(b,b,b,b),M.push(S,S+1,S+2,S,S+2,S+3)}g.setAttribute("position",new Lt(p,3)),g.setAttribute("normal",new Lt(p.map((b,S)=>S%3===2?1:0),3)),g.setAttribute("uv",new Lt(new Float32Array(p.length/3*2),2)),g.setAttribute("cap",new Lt(v,1)),g.setIndex(M);let _={};for(let b of["iR","iP","iQ","iT","iE"])_[b]=new Mi(new Float32Array(n*4),4),_[b].setUsage(Vi),g.setAttribute(b,_[b]);return g.instanceCount=0,{g,A:_,n:0}},l=m=>Gx+`uniform sampler2D nm;uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am;uniform float mar,rl,t;uniform vec3 RI;varying vec2 vU,vG;varying vec4 vR,vT,vE;varying float vC;varying vec3 vW;
void main(){vec4 q=pix(vU,vR);${m?"":"float al=clamp((q.a-.5)/max(fwidth(q.a),.02)+.5,0.,1.);if(al<.04)discard;"}
 vec3 a=q.rgb/max(q.a,.02);vec4 m=texture2D(nm,vU/tam);vec3 N=vec3(m.xy*2.-1.,0.);N.x*=vG.x;float c=cos(vG.y),s=sin(vG.y);N.xy=vec2(c*N.x-s*N.y,s*N.x+c*N.y);N.z=sqrt(max(.04,1.-dot(N.xy,N.xy)));
 float bo=1.-smoothstep(.0,.42,m.z);
 vec3 L=am.rgb*mix(vec3(.82,.64,.68),vec3(1.10,.98,1.14),N.y*.5+.5);
 L+=vec3(1.55,.93,.55)*max(dot(N,vec3(${li.x.toFixed(3)},${li.y.toFixed(3)},${li.z.toFixed(3)})),0.)*am.w;
 vec3 c0=a*L;
 float rm=bo*max(dot(normalize(N.xy+1e-3),normalize(vec2(.62,.78))),0.);c0+=RI*rm*rm*(.25+a)*rl;
 for(int i=0;i<6;i++){if(lc[i].x+lc[i].y+lc[i].z<.001)continue;vec3 d=lp[i].xyz-vW;float l=length(d);d/=l;float f=1.-clamp(l/lp[i].w,0.,1.);c0+=lc[i]*f*f*(max(dot(N,d),0.)*1.2+.18+bo*.5*max(dot(N.xy,d.xy),0.))*(a+.04);}
 c0=mix(c0,vT.rgb*(.75+.5*a),vT.a);c0*=1.+min(vE.w,0.);c0+=max(vE.w,0.)*vec3(1.4,1.2,1.);
 if(vC>.5)c0=a*vec3(.05,.03,.07)+vec3(.018,.010,.028);{float l=max(c0.r,max(c0.g,c0.b));c0/=1.+max(0.,l-.62)*.75;}
 ${m?"gl_FragColor=vec4(c0*q.a*vE.x,q.a*vE.x*.75);if(q.a<.02)discard;":`if(vW.y<mar){float k=smoothstep(0.,60.,mar-vW.y);c0=mix(c0,vec3(.02,.06,.11),.45+.5*k);if(k>.96)discard;}
 if(vE.x<.99){float b=fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)));if(b>vE.x)discard;}gl_FragColor=vec4(c0,al);`}}`;this.a=c(zx),this.b=c(1);let u=Wd+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ficha(position.xy),1.);}",d=new Ie({uniforms:o,vertexShader:u,fragmentShader:l(0),side:be,alphaToCoverage:!0}),f=new Ie({uniforms:o,vertexShader:u,fragmentShader:l(1),side:be,transparent:!0,depthWrite:!1,blending:Ai,blendSrc:Qn,blendDst:Gi});this.ma=new Qt(this.a.g,d),this.mb=new Qt(this.b.g,f),this.ma.frustumCulled=this.mb.frustumCulled=!1,this.ma.castShadow=!0,this.mb.renderOrder=4,this.ma.renderOrder=5;let h=new as({depthPacking:Na,side:be});h.onBeforeCompile=m=>{Object.assign(m.uniforms,{at:o.at,tam:a}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+Wd).replace("#include <begin_vertex>","vec3 transformed=ficha(position.xy);"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;varying vec4 vR;varying float vC;uniform sampler2D at;uniform vec2 tam;`).replace("#include <clipping_planes_fragment>","if(vC>.5||texture2D(at,vU/tam).a<.5)discard;")},this.ma.customDepthMaterial=h,e.add(this.ma,this.mb),this.max=n}limpia(){this.a.n=this.b.n=0}pone(t,e,n,s,r){let a=r.a!==void 0&&r.a<.85,o=a?this.b:this.a;if(o.n>=this.max)return;let c=o.n++*4,l=o.A,u=t[6]||1;l.iR.array.set([t[0],t[1],t[2],t[3]],c),l.iP.array.set([e,n,s,r.r||0],c),l.iQ.array.set([t[4]*u,t[5]*u,r.d===void 0?1:Math.abs(r.d)<.06?.06*(r.d<0?-1:1):r.d,(r.s||1)/u],c);let d=r.t;l.iT.array.set(d?[d.r,d.g,d.b,r.ta||0]:[0,0,0,0],c),l.iE.array.set([r.a===void 0?1:r.a,r.sy||1,r.le||0,r.fl||0],c)}sube(){for(let t of[this.a,this.b]){t.g.instanceCount=t.n;for(let e in t.A)t.A[e].clearUpdateRanges(),t.A[e].addUpdateRange(0,t.n*4),t.A[e].needsUpdate=!0}this.ma.visible=this.a.n>0,this.mb.visible=this.b.n>0}};var Xd={chispa:0,humo:1,onda:2,impacto:3,tajo:4,columna:5,brillo:6,pedazo:7,orbe:8,burbuja:9,aura:10,fuego:11,rayo:12},Vx="attribute vec4 iP,iS,iC;attribute vec2 iF;varying vec2 p;varying vec4 vS,vC;varying float se;void main(){p=position.xy;vS=iS;vC=iC;se=iF.y;vec2 l=p*iS.xy;float c=cos(iP.w),s=sin(iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);vec3 w=iF.x>.5?iP.xyz+vec3(l.x,0.,-l.y):iP.xyz+vec3(l,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Hx=Vs+`uniform float t;varying vec2 p;varying vec4 vS,vC;varying float se;
void main(){float r=length(p),u=vS.w,a=0.;vec3 c=vC.rgb;int k=int(vS.z+.5);
 if(k==0){float w=1.-abs(p.x);a=smoothstep(0.,.5,w)*smoothstep(1.,.0,abs(p.y)/(.25+.75*smoothstep(-1.,.8,p.x)));c*=1.+1.6*smoothstep(.5,0.,abs(p.y));}
 else if(k==1){float n=fbm(p*1.6+se*17.+vec2(0.,-t*.25));a=smoothstep(1.,.25,r+(n-.5)*1.0)*.85;float n2=fbm(p*1.6+se*17.+vec2(.22,-t*.25-.22));c*=.72+1.6*clamp(n-n2+.2,0.,.6);a*=smoothstep(u-.15,u+.35,n+.25);}
 else if(k==2){float w=.035+.11*(1.-u);float d=abs(r-(1.-w));a=smoothstep(w,0.,d);float n=vn(vec2(atan(p.y,p.x)*3.+se*9.,r*4.-u*3.));a*=smoothstep(u*1.05-.35,u*1.05,n+.08);c*=1.+2.*smoothstep(w*.4,0.,d);}
 else if(k==3){float an=atan(p.y,p.x);float s=0.;for(int i=0;i<2;i++){float n=float(i)*2.+5.;s=max(s,pow(abs(cos(an*n*.5+se*6.3+float(i))),16.+float(i)*20.)*(1.-float(i)*.35));}float e=1.-u;a=smoothstep(s*.95+.10,0.,r/max(.05,.35+.65*e))*e;a+=smoothstep(.34*e+.02,0.,r)*e*1.5;c*=1.+3.*smoothstep(.4,0.,r);}
 else if(k==4){float an=atan(p.y,p.x);float cab=mix(-1.9,1.6,min(1.,u*1.9)),at=cab-an;float ck=clamp(1.-at/2.3,0.,1.)*step(0.,at)*step(-2.2,an);float g=.10+.34*ck;float d=(r-(.94-g))/g;a=smoothstep(0.,.25,d)*smoothstep(1.,.86,d)*ck*ck;a*=smoothstep(1.,.45,u);float n=vn(vec2(an*5.,r*26.+se*30.));a*=.55+.75*n;c=mix(c,vec3(2.6,2.4,2.1),smoothstep(.55,.95,d)*ck);}
 else if(k==5){float x=abs(p.x),n=vn(vec2(p.x*3.+se*8.,p.y*5.-t*9.));float w=(1.-u)*(.55+.4*n);a=smoothstep(w,w*.2,x)*smoothstep(1.,.55,abs(p.y));c=mix(c,vec3(3.),smoothstep(w*.5,0.,x));}
 else if(k==6){a=exp(-r*r*4.2)*smoothstep(1.,.7,r);}
 else if(k==7){a=step(max(abs(p.x),abs(p.y)),.98);c*=.75+.35*step(p.y,p.x);}
 else if(k==8){if(r<1.){float z=sqrt(1.-r*r);vec2 q=p/(.6+z*.6);float n=fbm(q*2.4+vec2(t*.7,-t*.5)),b=atan(q.y,q.x)+t*2.2+n*5.;vec3 h=.5+.5*cos(b+vec3(0.,2.1,4.2));c=h*h*1.7+vec3(2.)*pow(1.-z,3.)+vec3(2.6)*smoothstep(.36,.0,length(p+vec2(.32,-.36)));a=smoothstep(1.,.94,r);}}
 else if(k==9){float z=sqrt(max(0.,1.-r*r));vec2 q=p/(.55+z*.6)*3.6;q.y+=t*.5;vec2 s=vec2(1.,1.732);vec2 h1=mod(q,s)-s*.5,h2=mod(q-s*.5,s)-s*.5;vec2 h=dot(h1,h1)<dot(h2,h2)?h1:h2;float e=.5-max(abs(h.x),dot(abs(h),normalize(s)));a=smoothstep(1.,.965,r)*(pow(1.-z,2.2)*1.15+.10+.38*smoothstep(.07,.0,e)*(.4+.6*vn(q+t)));c+=vec3(1.2)*smoothstep(.93,.99,r);}
 else if(k==10){vec2 q=vec2(p.x,p.y*.5+.5);float n=fbm(vec2(p.x*2.6+se*7.,q.y*2.6-t*2.6));float b=1.-abs(p.x)/(.72*pow(max(0.,1.-q.y),.45)+.02);a=smoothstep(.0,.6,b*.8+n*.9-.55)*smoothstep(1.,.35,q.y)*smoothstep(0.,.08,q.y);a*=.55+.45*step(.42,n);}
 else if(k==11){vec2 q=vec2(p.x,p.y*.5+.5);float n=fbm(vec2(p.x*2.2+se*5.,q.y*2.2-t*1.9)),n2=vn(vec2(p.x*5.+se*3.,q.y*5.-t*3.6));float w=.62*pow(max(0.,1.-q.y),.7);float d=abs(p.x+(n-.5)*.7*q.y)/max(w,.01);float f=smoothstep(1.,.25,d+(n2-.5)*.7+q.y*.35);a=f*smoothstep(0.,.06,q.y);c=mix(vec3(1.7,.22,.03),vec3(3.2,1.7,.5),smoothstep(.3,.95,f*(1.1-q.y)));}
 else if(k==12){float n=vn(vec2(p.x*7.+floor(t*24.)*3.1+se*9.,2.))-.5;float d=abs(p.y-n*.9*(1.-abs(p.x)));a=smoothstep(.16,.02,d)*smoothstep(1.,.85,abs(p.x));c*=1.+2.*smoothstep(.06,0.,d);}
 a*=vC.a;if(a<.004)discard;gl_FragColor=vec4(c*a*FZA,ALFA);}`,ll=class{constructor(t,e,n){this.max=n;let s=new Fs;s.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),this.A={};for(let[a,o]of[["iP",4],["iS",4],["iC",4],["iF",2]]){let c=new Mi(new Float32Array(n*o),o);c.setUsage(Vi),s.setAttribute(a,c),this.A[a]=c}let r=new Ie({uniforms:ae,vertexShader:Vx,fragmentShader:Hx.replace("ALFA",e?"0.":"a").replace("FZA",e?".58":"1."),transparent:!0,depthWrite:!1,side:be,blending:Ai,blendSrc:Qn,blendDst:e?Qn:Gi});this.m=new Qt(s,r),this.m.frustumCulled=!1,this.g=s,this.n=0,t.add(this.m)}pone(t,e,n,s,r,a,o,c,l,u,d,f){if(this.n>=this.max)return;let h=this.n++,m=this.A;m.iP.array.set([e,n,s,o],h*4),m.iS.array.set([r,a,t,u],h*4),m.iC.array.set([c[0],c[1],c[2],l],h*4),m.iF.array.set([d,f],h*2)}sube(){this.g.instanceCount=this.n;for(let t in this.A){let e=this.A[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}this.m.visible=this.n>0,this.n=0}},qd={},Ut=(i,t=1)=>{let e=qd[i]||(qd[i]=new qt(i));return[e.r*t,e.g*t,e.b*t]},hl=class{constructor(t){this.no=new ll(t,0,700),this.ad=new ll(t,1,900),this.no.m.renderOrder=8,this.ad.m.renderOrder=9,this.v=[]}ya(t,e,n,s,r,a,o,c=1,l={}){(l.no?this.no:this.ad).pone(Xd[t],e,n,s,r,a===void 0?r:a,l.r||0,o,c,l.u||0,l.fl?1:0,l.se||0)}nace(t){return this.pol&&t.k==="humo"&&t.c&&(t.c=[t.c[0]*this.pol[0],t.c[1]*this.pol[1],t.c[2]*this.pol[2]]),this.v.length<900&&this.v.push(Object.assign({t:0,vx:0,vy:0,vz:0,g:0,ro:1,se:Math.random(),z:2,a:1,cr:0,sy:t.sx,r:0},t)),t}estalla(t,e,n,s){for(let r=0;r<t;r++)this.nace(s(r/t,Math.random()))}paso(t,e){let n=this.v,s=0;for(let r=0;r<n.length;r++){let a=n[r];if(a.t+=t,a.t>=a.d||(n[s++]=a,a.t<0))continue;let o=a.t/a.d;if(a.ro!==1){let m=Math.pow(a.ro,t*60);a.vx*=m,a.vy*=m,a.vz*=m}if(a.vy-=a.g*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.re&&a.vy<0&&e){let m=e(a.x,a.y);a.y<m+1&&a.y>m-14&&(a.y=m+1,a.vy*=-.42,a.vx*=.7,a.vr=(a.vr||0)*.5)}a.vr&&(a.r+=a.vr*t);let c=a.sal?1-Math.pow(1-o,a.sal):o,l=1+a.cr*c,u=a.sx*l,d=a.sy*l,f=a.r;if(a.k==="chispa"){let m=Math.hypot(a.vx,a.vy);f=Math.atan2(a.vy,a.vx),u=Math.max(a.sy,a.sx*Math.min(2.4,m/260))*(1-o*.5),d=a.sy*(1-o*.6)}let h=a.a*(a.fa==="plano"?1:a.fa==="cola"?Math.min(1,(1-o)*2.4):a.k==="onda"||a.k==="tajo"||a.k==="impacto"?1:Math.min(1,o*8)*(1-o));(a.no?this.no:this.ad).pone(Xd[a.k],a.x,a.y,a.z,u,d,f,a.c,h,o,a.fl?1:0,a.se)}n.length=s}sube(){this.no.sube(),this.ad.sube()}};var Wx="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ul=(i,t)=>new Ie({vertexShader:Wx,fragmentShader:"varying vec2 v;"+i,uniforms:t,depthTest:!1,depthWrite:!1}),fl=class{constructor(t,e){this.r=t,this.cam=new hs(-1,1,1,-1,0,1),this.q=new Qt(new $e(2,2)),this.q.frustumCulled=!1,this.es=new Rs,this.es.add(this.q),this.cal=e,this.fo=ul("uniform sampler2D a;uniform vec2 px;uniform float b;void main(){vec3 c=texture2D(a,v).rgb;float w=1.;for(int i=0;i<12;i++){float f=float(i),q=f*2.39996,r=sqrt((f+.5)/12.)*b;vec3 s=texture2D(a,v+vec2(cos(q),sin(q))*r*px).rgb;float k=1.+min(3.,dot(s,vec3(.3)));c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{a:{value:null},px:{value:new ut},b:{value:2}}),this.ba=ul("uniform sampler2D a;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture2D(a,v+o*px*.75).rgb,vec3(9.));}c*=.25;if(um>0.){float l=max(c.r,max(c.g,c.b));float k=max(0.,l-um);c*=k*k/(k*k+.35)/1.;}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new ut},um:{value:0}}),this.su=ul("uniform sampler2D a,b;uniform vec2 px;uniform float m;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture2D(a,v+o*px).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+c*.25*m,1.);}",{a:{value:null},b:{value:null},px:{value:new ut},m:{value:1}}),this.fi=ul(Vs+`uniform sampler2D a,b;uniform vec2 re;uniform float t,ex,br,fl,imp,cro,oscu;uniform vec4 on[3];
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v,as=vec2(re.x/re.y,1.);for(int i=0;i<3;i++){if(on[i].w<=0.)continue;vec2 d=(v-on[i].xy)*as;float l=length(d),q=(l-on[i].z)/.055;u-=normalize(d+1e-5)/as*exp(-q*q)*on[i].w;}
 vec3 c;vec2 e=(v-.5)*cro;c.r=texture2D(a,u+e).r;c.g=texture2D(a,u).g;c.b=texture2D(a,u-e).b;c+=texture2D(b,u).rgb*br;
 c*=ex;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.10);c=aces(c);
 c=mix(c,c*c*(3.-2.*c),.22);c=mix(c,vec3(.10,.05,.16)+c*.93,.35*(1.-smoothstep(0.,.35,dot(c,vec3(.333)))));
 vec2 q=(v-.5)*vec2(1.,.9);c*=1.-smoothstep(.30,.86,length(q))*.42;
 if(imp>0.){vec2 z=(v-.5)*as;float an=atan(z.y,z.x),l=length(z);float n=vn(vec2(an*15.,floor(t*22.)*7.)),s=smoothstep(.66,.70,n)*smoothstep(.20,.62,l+(n-.7)*.7);c=mix(c,vec3(.95,.17,.13),s*imp);}
 c=mix(c,vec3(1.,.96,.9),fl);c=pow(max(c,0.),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+fract(t)*61.)-.5)/255.*1.6;gl_FragColor=vec4(c,1.);}`,{a:{value:null},b:{value:null},re:{value:new ut},t:ae.t,ex:{value:1.05},br:{value:.55},fl:{value:0},imp:{value:0},cro:{value:0},oscu:{value:0},on:{value:[new re,new re,new re]}})}mide(t,e){for(let c of["bg","ma"])this[c]&&this[c].dispose();(this.m||[]).forEach(c=>c.dispose()),this.w=t,this.h=e;let n=this.cal,s={type:An,samples:n.ms,depthBuffer:!0},r=n.fo;this.bg=new an(Math.round(t*r),Math.round(e*r),s),this.ma=new an(t,e,s),this.m=[];let a=t,o=e;for(let c=0;c<n.mi;c++)a=Math.max(2,a>>1),o=Math.max(2,o>>1),this.m.push(new an(a,o,{type:An,depthBuffer:!1}));this.n=this.m.map(c=>new an(c.width,c.height,{type:An,depthBuffer:!1})),this.fi.uniforms.re.value.set(t,e)}pasa(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.es,this.cam)}dibuja(t,e,n){let s=this.r;s.autoClear=!1,e.layers.set(1),s.setRenderTarget(this.bg),s.clear(),s.render(t,e),s.setRenderTarget(this.ma),s.clear();let r=this.fo.uniforms;r.a.value=this.bg.texture,r.px.value.set(1/this.bg.width,1/this.bg.height),r.b.value=n,this.pasa(this.fo,this.ma),e.layers.set(0),s.render(t,e);let a=this.ma,o=this.ba.uniforms;this.m.forEach((u,d)=>{o.a.value=a.texture,o.px.value.set(1/a.width,1/a.height),o.um.value=d?0:.95,this.pasa(this.ba,u),a=u});let c=this.su.uniforms,l=this.m[this.m.length-1];for(let u=this.m.length-2;u>=0;u--)c.a.value=l.texture,c.b.value=this.m[u].texture,c.px.value.set(.6/l.width,.6/l.height),c.m.value=.86,this.pasa(this.su,this.n[u]),l=this.n[u];this.fi.uniforms.a.value=this.ma.texture,this.fi.uniforms.b.value=l.texture,this.pasa(this.fi,null)}};var _s=N,ln=()=>new _s,Ha=(i,t,e)=>Math.max(t,Math.min(e,i)),cu=38,nu={};async function Xx(i){let t=Uint8Array.from(atob(i),M=>M.charCodeAt(0)),e=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint8Array(e),s=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(n.subarray(4,4+s))),a=4+s,o=r.nv,c=r.nt*3,l=new me,u=new Float32Array(o*3),d=new Int8Array(o*3),f=new Uint8Array(o*3);for(let M=0;M<3;M++){let _=0;for(let b=0;b<o;b++)_=_+(n[a+b]|n[a+o+b]<<8)<<16>>16,u[b*3+M]=_/32767*r.q;a+=2*o}for(let M=0;M<3;M++){let _=0;for(let b=0;b<o;b++)_=_+n[a+b]<<24>>24,d[b*3+M]=_;a+=o}for(let M=0;M<3;M++){let _=0;for(let b=0;b<o;b++)_=_+n[a+b]&255,f[b*3+M]=_;a+=o}let h=new Float32Array(n.subarray(a,a+o));a+=o;let m=new Uint8Array(o*4),x=new Uint8Array(o*4);for(let M=0;M<4;M++){for(let _=0;_<o;_++)m[_*4+M]=n[a+_];a+=o}for(let M=0;M<4;M++){for(let _=0;_<o;_++)x[_*4+M]=n[a+_];a+=o}let g=new(o>65535?Uint32Array:Uint16Array)(c),p=-1;for(let M=0;M<c;M++){let _=p+1-(n[a+M]|n[a+c+M]<<8|n[a+2*c+M]<<16);g[M]=_,_>p&&(p=_)}a+=3*c;let v=new Uint16Array(o*2);if(r.uv)for(let M=0;M<2;M++){for(let _=0;_<o;_++)v[_*2+M]=n[a+_]|n[a+o+_]<<8;a+=2*o}return l.setAttribute("uv",new xe(v,2,!0)),l.setAttribute("position",new xe(u,3)),l.setAttribute("normal",new xe(d,3,!0)),l.setAttribute("tinta",new xe(f,3,!0)),l.setAttribute("mt",new xe(h,1)),l.setAttribute("si",new xe(m,4)),l.setAttribute("sw",new xe(x,4,!0)),l.setIndex(new xe(g,1)),{h:r,g:l}}var Jd="attribute vec4 si,sw;uniform mat4 hu[16];mat4 piel(){return hu[int(si.x+.5)]*sw.x+hu[int(si.y+.5)]*sw.y+hu[int(si.z+.5)]*sw.z+hu[int(si.w+.5)]*sw.w;}",iu=Jd+`attribute vec3 tinta;attribute float mt;varying vec3 n,c,w;varying vec2 at;varying float q0;uniform float gro;
void main(){mat4 k=piel();vec4 a=modelMatrix*(k*vec4(position,1.));n=normalize(mat3(modelMatrix)*(mat3(k)*normal));c=pow(tinta,vec3(2.2));q0=mt;at=uv;w=a.xyz;w+=n*gro*(mt>6.5&&uv.y<.5&&uv.x<.625&&abs(uv.x-.272)<.085?-1.:1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,qx=`uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am,tin;uniform float mar,rl,fl,alf;uniform vec3 RI;uniform sampler2D atl;varying vec3 n,c,w;varying vec2 at;varying float q0;
const vec3 S=vec3(${li.x.toFixed(3)},${li.y.toFixed(3)},${li.z.toFixed(3)});
void main(){float id=floor(q0+.5);vec3 c=c,V=normalize(cameraPosition-w),fc=normalize(cross(dFdx(w),dFdy(w)));if(dot(fc,V)<0.)fc=-fc;float te=step(6.5,id);if(te>.5){vec4 z=texture2D(atl,at);c*=pow(z.rgb,vec3(2.2))*1.12;id=id<7.5?1.:0.;}
 vec3 m=normalize(mix(normalize(n),fc,te>.5?.72:.86)),H=normalize(V+S),R=reflect(-V,m);float l=dot(m,S)*.5+.5+m.y*.04,nv=max(dot(m,V),0.),nh=max(dot(m,H),0.);
 if(id==1.)l=mix(l,.64,te>.5?.40:.25);float a=mix(smoothstep(.36,.60,l),smoothstep(.12,.92,l),.35),b=smoothstep(.12,.40,l),h=smoothstep(.80,.96,l)*.7;
 vec3 s1=id==1.?vec3(.74,.50,.47):vec3(.58,.52,.64),s2=id==1.?vec3(.50,.28,.32):vec3(.34,.30,.44);
 vec3 sol=mix(vec3(.80,.72,.86),vec3(1.17,1.08,.97),am.w*.8+.2);
 vec3 k=c*mix(mix(s2,s1,b)*vec3(1.02,.95,1.08),sol,a)*am.rgb;k+=c*vec3(.22,.17,.10)*h*am.w;
 if(id==3.){k+=vec3(.16)*smoothstep(-.1,.7,R.y)*c+.30*smoothstep(.93,.95,nh);}else if(id==5.){k+=vec3(.30,.16,.14)*smoothstep(.05,.6,R.y)*.6+.55*smoothstep(.965,.975,nh);}else if(id==6.){k+=(c+.02)*.9*smoothstep(.86,.95,nh)*am.w;}else if(id==1.){k+=c*vec3(.55,.18,.10)*pow(1.-nv,2.5)*.6;}else if(id==2.){k+=.05*smoothstep(.75,.9,nh);}
 float f=pow(1.-nv,2.4);vec3 L=normalize(vec3(.55,.55,-.62));k+=RI*smoothstep(.30,.62,f*(.45+.9*max(dot(m,L),0.)))*rl*(.35+c);
 for(int i=0;i<6;i++){if(lc[i].x+lc[i].y+lc[i].z<.001)continue;vec3 d=lp[i].xyz-w;float q=length(d);d/=q;float g=1.-clamp(q/lp[i].w,0.,1.);k+=lc[i]*g*g*(smoothstep(.05,.5,dot(m,d))*1.15+.12)*(c+.03);}
 {float q=max(k.r,max(k.g,k.b));k/=1.+max(0.,q-.72)*.7;}
 k=mix(k,tin.rgb*(.6+.6*c),tin.a);k+=fl*vec3(1.3,1.15,1.);
 if(w.y<mar){float q=smoothstep(0.,60.,mar-w.y);k=mix(k,vec3(.02,.06,.11),.45+.5*q);if(q>.96)discard;}
 if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(k,1.);}`,Yx="uniform float mar,alf;uniform vec4 am;varying vec3 n,c,w;varying float q0;uniform sampler2D atl;varying vec2 at;void main(){vec3 c=c;if(q0>6.5)c*=pow(texture2D(atl,at).rgb,vec3(2.2));if(w.y<mar-50.)discard;if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(c*.10+vec3(.012,.007,.02),1.);}",jx="uniform vec4 tin;varying vec3 n,c,w;varying float q0;void main(){float f=1.-max(dot(normalize(n),normalize(cameraPosition-w)),0.);gl_FragColor=vec4(tin.rgb*tin.a*(.25+1.3*f*f),0.);}",Xa={p:[0,-.12],r:[0,0,0],t:[.13,-.3,0],c:[.02,.05],D:[.3,1.34,.13],I:[.56,1.42,.1],pD:[-.33,.125,.2,0],pI:[.3,.125,.17,0],eD:[-.35,-.9,.55],eI:[-.2,-1,.5]},ct=(i,t=Xa)=>{let e={};for(let n in Xa)e[n]=i[n]||t[n];return e};var qa=(()=>{let i={};i.gd=[ct({})];let t=ct({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]});return i.pie=[ct({D:[.06,1.02,.36],I:[.06,1.02,.36],eD:[-1,-.2,.4],eI:[-1,-.2,.4]},t)],i.aj=[ct({t:[.12,-.1,0],I:[.24,1.52,.12]}),ct({p:[.1,-.12],t:[.2,-.62,0],I:[.92,1.62,-.1],D:[.2,1.55,.1],pI:[.42,.125,.16,0]}),ct({t:[.14,-.42,0],I:[.62,1.56,.02]})],i.ac=[ct({p:[-.04,-.13],t:[.08,-.62,0],D:[.02,1.46,.3],I:[.42,1.56,.1]}),ct({p:[.18,-.15],t:[.26,.72,0],D:[1.02,1.6,-.16],I:[.12,1.52,.16],pD:[-.4,.17,.18,.55],pI:[.42,.125,.18,0]}),ct({p:[.1,-.12],t:[.2,.35,0],D:[.66,1.5,-.02],I:[.3,1.5,.14]})],i.az=[ct({p:[-.16,-.2],t:[-.02,-1.02,.06],c:[0,.35],D:[-.52,1.58,.42],I:[.62,1.52,.02],eD:[-.7,.5,.5],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.15]}),ct({p:[.34,-.24],t:[.34,.95,0],c:[-.05,-.4],D:[1.1,1.56,-.24],I:[-.18,1.38,.34],pD:[-.52,.2,.18,.7],pI:[.58,.125,.2,0]}),ct({p:[.26,-.18],t:[.36,1.15,-.05],D:[.74,1.16,-.42],I:[-.1,1.4,.3],pD:[-.44,.19,.18,.6],pI:[.5,.125,.2,0]})],i.gz=[ct({p:[0,-.26],t:[.3,-.55,.1],D:[.05,1.05,.26]}),ct({p:[.02,-.38],t:[.42,-.72,.18],D:[-.08,.84,.28],I:[.46,1.4,.08],eD:[-1,-.1,.2]}),ct({p:[.1,-.16],t:[.1,.25,-.05],c:[-.12,0],D:[.66,1.46,0],I:[.18,1.4,.18]}),ct({p:[.14,.03],t:[-.14,.72,-.12],c:[-.42,-.2],D:[.52,2.4,-.02],I:[-.12,1.2,.3],pD:[-.18,.22,.18,.75],pI:[.26,.16,.16,.35],eD:[.4,0,1]}),ct({p:[.12,.02],t:[-.12,.8,-.1],c:[-.36,-.2],D:[.3,2.52,-.02],I:[-.1,1.16,.32],pD:[-.16,.22,.18,.75],pI:[.24,.16,.16,.35],eD:[.4,0,1]}),ct({p:[.04,-.1],t:[.1,.1,0],D:[.42,1.66,.1]})],i.ap=[ct({p:[-.04,-.02],t:[-.02,.25,0],D:[.2,1.5,.2],I:[.42,1.52,.12],pD:[.26,.74,.12,.5],pI:[.02,.125,.14,0]}),ct({p:[.06,0],t:[-.36,.55,.05],c:[.24,-.2],D:[-.18,1.36,.36],I:[.34,1.52,.2],pD:[1.02,1.06,.02,-.35],pI:[-.02,.125,.14,0]}),ct({p:[0,-.03],t:[-.08,.35,0],D:[.1,1.42,.24],I:[.4,1.5,.14],pD:[.36,.72,.1,.4],pI:[0,.125,.14,0]})],i.barr=[ct({p:[-.06,-.42],t:[.4,-.3,0],D:[-.1,1.1,.36],I:[.42,1.22,.16],pD:[.05,.2,.24,.2],pI:[.04,.125,.16,.1]}),ct({p:[-.12,-.52],t:[.14,.65,.12],c:[.05,-.3],D:[-.42,.62,.42],I:[.44,1.12,.22],pD:[.98,.17,.1,-.2],pI:[-.08,.15,.14,.5],eD:[-1,.3,.3]}),ct({p:[0,-.34],t:[.32,.2,0],D:[0,1.16,.3],I:[.44,1.26,.14],pD:[.4,.15,.22,0],pI:[.02,.125,.16,0]})],i.ar1=[ct({p:[-.05,-.06],t:[.02,-.5,0],D:[-.1,1.45,.38],I:[.46,1.52,.1],pD:[.2,.72,.18,.4],pI:[.02,.14,.12,.2]}),ct({p:[.04,.02],t:[-.5,.72,.18],c:[.35,-.35],D:[-.55,1.35,.42],I:[.1,1.55,.42],pD:[.98,1.36,.04,-.5],pI:[-.02,.15,.12,.35]})],i.av=[ct({p:[0,-.24],t:[.34,-.3,0],D:[-.18,1.12,.34],I:[.5,1.4,.12],pD:[-.1,.42,.18,.8],pI:[.2,.34,.16,.1]}),ct({p:[.06,.05],t:[-.22,.45,.06],c:[.12,-.2],D:[-.48,1.4,.36],I:[.48,1.52,.2],pD:[1,.86,.03,-.3],pI:[-.02,.6,.14,.9]}),ct({p:[0,-.12],t:[.16,.1,0],D:[-.02,1.26,.28],I:[.48,1.46,.12],pD:[.3,.36,.16,.4],pI:[-.1,.3,.16,.5]})],i.aba=[ct({p:[0,.05],t:[.45,0,0],c:[.4,0],D:[.1,1.9,.3],I:[.1,1.9,.3],pD:[.1,.75,.12,.3],pI:[.2,.75,.12,.3]}),ct({p:[0,.05],t:[.32,0,0],c:[.4,0],D:[-.35,1.75,.38],I:[-.35,1.75,.38],pD:[.05,.02,.06,.9],pI:[.1,.04,.06,.9]}),ct({p:[0,-.05],t:[.2,0,0],D:[.2,1.4,.3],I:[.3,1.4,.3],pD:[-.05,.25,.14,.4],pI:[.12,.25,.14,.4]})],i.asu=[ct({p:[0,0],t:[.1,-.15,0],D:[.1,1.34,.4],I:[.38,1.48,.3],pD:[-.22,.42,.16,.7],pI:[.28,.52,.14,.3]}),ct({p:[0,.06],t:[-.04,-.15,0],c:[-.18,0],D:[-.1,1.12,.4],I:[.38,2.22,.1],eI:[-.3,0,1],pD:[-.24,.16,.14,1],pI:[.26,.66,.13,.35]}),ct({p:[0,.02],t:[.16,-.1,0],c:[.2,0],D:[-.02,1.92,.44],I:[.26,1.98,.42],eD:[-.4,-.5,1],eI:[-.4,-.5,1],pD:[-.14,.2,.18,.5],pI:[.22,.36,.16,.25]})],i.aw=[ct({D:[.12,2.44,.16],I:[.1,2.4,.2],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.22,0],p:[0,.02]},t),ct({D:[.16,2.16,.3],I:[.14,2.12,.32],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.1,0],p:[0,-.1]},t)],i.al=[ct({p:[0,-.44],t:[.46,-.25,0],c:[-.18,0],D:[.36,1.16,.12],I:[.52,1.2,.12],pD:[-.34,.16,.22,.45],pI:[.26,.125,.2,0]}),ct({p:[0,-.24],t:[.28,-.25,0],D:[.28,1.26,.22],I:[.48,1.34,.16]})],i.cub=[ct({p:[-.05,-.2],t:[.22,-.15,0],c:[.12,0],D:[.38,1.72,.04],I:[.46,1.7,.05],eD:[.1,-1,.35],eI:[.1,-1,.35]})],i.ah=[ct({p:[-.16,-.1],t:[-.52,-.35,.14],c:[-.42,.3],D:[.44,1.3,.34],I:[.62,1.46,.3],pD:[-.36,.125,.2,0],pI:[.2,.2,.18,-.45]}),ct({p:[-.08,-.12],t:[-.2,-.25,.06],c:[-.15,.1],D:[.4,1.28,.26],I:[.56,1.36,.22]})],i.ahb=[ct({p:[-.1,-.22],t:[.72,.15,-.1],c:[.45,0],D:[.34,1.05,.1],I:[.36,1.06,.1],pD:[-.3,.125,.2,0],pI:[.16,.125,.2,0]})],i.hu=[ct({p:[-.06,-.06],t:[-.18,.1,.2],c:[-.1,.2],D:[.18,.98,.34],I:[.3,1.02,.34],eD:[-1,0,.3],eI:[-1,0,.3]},t)],i.at=[ct({p:[0,0],r:[-1.45,0,0],t:[-.1,0,0],c:[.3,0],D:[.3,1.7,.46],I:[.45,1.95,.4],pD:[.16,.28,.18,.2],pI:[.36,.52,.18,.2],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.vue=[ct({r:[-1.05,0,.15],t:[-.38,.2,.1],c:[-.45,.2],D:[.5,1.95,.48],I:[.62,1.66,.46],pD:[.4,.4,.22,.4],pI:[.62,.62,.2,.4],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.am=[ct({p:[-.05,-.12],t:[0,0,0],D:[.1,1.6,.62],I:[.3,1.6,.6]}),ct({p:[.26,-.24],t:[.62,.05,0],c:[-.35,0],D:[.96,1.4,.06],I:[.98,1.42,.06],pD:[-.52,.2,.18,.7],pI:[.46,.125,.2,0]}),ct({p:[.1,-.22],t:[.52,0,0],D:[.62,1.12,.14],I:[.64,1.14,.14]})],i.sup=[ct({p:[0,-.2],t:[.22,0,0],D:[.62,1.46,.08],I:[.66,1.48,.08],eD:[-.2,-1,.3],eI:[-.2,-1,.3]}),ct({p:[.02,.03],t:[-.22,0,0],c:[-.36,0],D:[.42,2.42,.14],I:[.44,2.42,.14],eD:[.2,0,1],eI:[.2,0,1]})],i.car=[ct({p:[-.06,0],t:[-.24,0,0],c:[-.1,0],D:[.02,2.36,.06],I:[.06,2.36,.06],eD:[.3,0,1],eI:[.3,0,1]}),ct({p:[.32,-.28],t:[.72,.05,0],c:[-.3,0],D:[.96,1.1,.03],I:[.98,1.1,.03],pD:[-.5,.19,.18,.6],pI:[.52,.125,.2,0]}),ct({p:[.24,-.22],t:[.58,.05,0],D:[.8,.92,.05],I:[.82,.92,.05],pD:[-.44,.18,.18,.5],pI:[.46,.125,.2,0]})],i.moo=[0,1,2,3].map(e=>ct({p:[0,-.03],t:[.1,-.15,0],c:[.12,0],D:[e%2?.3:-.12,1.18,.3],I:[e%2?-.08:.34,1.2,.28],pD:e<2?[-.36+.36*e,.125,.13,0]:[.28-.36*(e-2),.2,.13,.75],pI:e<2?[.28-.36*e,.2,.13,.75]:[-.36+.36*(e-2),.125,.13,0]},t)),i.sel=[ct({D:[.42,1.42,.12],I:[.4,1.1,.24]},t),ct({p:[.02,0],t:[-.1,.4,.06],c:[-.12,-.35],D:[.7,1.98,.06],I:[.1,1.05,.34],eD:[0,-1,.6]},t)],i.aud=[ct({D:[.3,1.62,.12],I:[.05,1.02,.34],eD:[.2,-1,.7],c:[.08,-.2]},t),ct({D:[.32,1.6,.12],I:[.3,1.3,.3],eD:[.2,-1,.7],c:[-.04,0]},t)],i.sil=[ct({D:[.26,1.76,-.05],I:[.06,1.02,.34],eD:[.2,-1,.8],c:[-.12,0]},t),ct({p:[.06,-.08],t:[.1,.45,0],D:[.98,1.66,-.08],I:[.02,1.04,.32]})],i.duc=[ct({t:[-.1,0,0],c:[-.35,0],D:[.02,2.46,.1],I:[.34,1.6,.12],eD:[.2,0,1]},t),ct({t:[-.02,0,0],c:[-.18,.2],D:[.26,1.62,-.02],I:[-.02,2.42,.12],eI:[.2,0,1]},t)],i.pan=[ct({p:[-.06,-.22],t:[.4,0,0],D:[-.1,1.12,.36],I:[-.06,1.14,.36]}),ct({p:[.44,.02],r:[-.2,0,0],t:[-.62,0,0],c:[.42,0],D:[-.62,1.28,.52],I:[-.6,1.3,.52],eD:[0,-.2,1],eI:[0,-.2,1],pD:[-.26,.22,.18,.9],pI:[.1,.3,.18,.8]}),ct({p:[.12,-.12],t:[-.1,0,0],D:[-.12,1.06,.36],I:[-.1,1.08,.36]})],i.cab=[ct({p:[-.18,-.14],t:[-.46,0,0],c:[-.4,0],D:[.22,1.06,.3],I:[.46,1.26,.26]}),ct({p:[.4,-.24],t:[1.12,0,0],c:[.3,0],D:[-.42,1.1,.4],I:[-.38,1.12,.4],eD:[-.5,.6,.8],eI:[-.5,.6,.8],pD:[-.54,.2,.18,.7],pI:[.44,.125,.2,0]}),ct({p:[.14,-.14],t:[.42,0,0],D:[.1,1.05,.3],I:[.44,1.2,.24]})],i.gol=[ct({p:[0,-.14],t:[.46,.1,0],c:[.22,0],D:[.46,1,.02],I:[.5,1.07,-.02]},t),ct({p:[-.04,-.1],t:[.1,-1.1,.05],c:[0,.7],D:[-.3,1.94,.16],I:[-.18,1.92,-.16],pD:[-.28,.125,.2,0],pI:[.28,.16,.18,.35]}),ct({p:[.04,-.16],t:[.48,.05,0],c:[.22,0],D:[.44,.96,.02],I:[.48,1.02,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]}),ct({p:[.14,-.06],t:[.1,.8,0],D:[.84,1.56,-.12],I:[.74,1.6,.1],pD:[-.3,.19,.2,.6],pI:[.3,.125,.18,0]}),ct({p:[.12,0],t:[-.12,1.25,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],eD:[.3,0,1],eI:[.3,0,1],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0]})],i.cam=[ct({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.88,.2],I:[.52,1.78,.02],eD:[.1,-1,.5]}),ct({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.86,.2],I:[.52,1.76,.02],eD:[.1,-1,.5]})],i.gri=[ct({p:[-.06,-.1],t:[-.3,0,0],c:[-.3,0],D:[-.12,1.34,.62],I:[0,1.36,.62]}),ct({p:[-.04,-.05],t:[-.46,0,0],c:[-.48,0],D:[-.16,1.62,.66],I:[-.1,1.64,.66]})],i.bur=[ct({p:[0,-.52],t:[.95,0,0],c:[-.5,0],D:[.44,.52,.18],I:[.46,.52,.18],pD:[-.3,.17,.2,.5],pI:[-.12,.14,.2,.3]}),ct({p:[0,.05],t:[-.14,0,0],c:[-.25,0],D:[.16,2.48,.12],I:[.14,2.48,.12],eD:[.1,0,1],eI:[.1,0,1],pD:[-.06,.1,.12,1],pI:[.1,.16,.12,.9]},t),ct({p:[0,-.42],t:[.62,0,0],c:[-.25,0],D:[.28,.86,.22],I:[.38,.92,.22]})],i.ket=[ct({p:[-.1,-.44],t:[.8,0,0],c:[-.45,0],D:[.06,1.02,-.06],I:[.06,1.02,-.06],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),ct({p:[.04,-.14],t:[.24,0,0],D:[.7,1.26,-.05],I:[.7,1.26,-.05],pD:[-.1,.125,.3,0],pI:[.14,.125,.3,0]}),ct({p:[.06,.02],t:[-.18,0,0],c:[-.3,0],D:[.4,2.4,-.05],I:[.4,2.4,-.05],eD:[.1,0,1],eI:[.1,0,1],pD:[-.1,.15,.28,.2],pI:[.14,.15,.28,.2]}),ct({p:[.06,-.12],t:[.2,0,0],D:[.8,1.46,-.05],I:[.8,1.46,-.05],pD:[-.16,.125,.28,0],pI:[.2,.125,.28,0]})],i.com=[ct({D:[.36,1.66,.06],I:[.36,1.3,.26],eD:[.2,-1,.8],c:[.1,0]},t),ct({D:[.4,1.58,.08],I:[.36,1.26,.26],eD:[.2,-1,.8],c:[-.04,0]},t)],i.dro=[ct({D:[.46,1.36,.07],I:[.48,1.36,.07],c:[.28,0],t:[.1,0,0]},t),ct({D:[.47,1.38,.07],I:[.47,1.34,.07],c:[.24,.05],t:[.08,0,0]},t)],i.moc=[ct({p:[-.12,-.16],t:[0,-1,0],c:[0,.5],D:[-.62,1.5,.4],I:[.5,1.5,.1],eD:[-.4,-.3,1]}),ct({p:[.3,-.22],t:[.36,.9,0],D:[1.02,1.44,-.18],I:[0,1.32,.32],pD:[-.5,.2,.18,.6],pI:[.52,.125,.2,0]}),ct({p:[.12,-.04],t:[-.05,.9,0],D:[.52,2.3,-.1],I:[-.06,1.24,.32],eD:[.3,0,1],pD:[-.3,.18,.18,.5]})],i.bas=[ct({p:[.1,-.18],t:[.3,.55,0],D:[.82,1.36,0],I:[.2,1.3,.18],pI:[.44,.125,.18,0]}),ct({p:[.1,-.18],t:[.3,-.55,0],D:[.16,1.28,.2],I:[.86,1.38,0],pI:[.44,.125,.18,0]})],i})();var $d=["p","r","t","c","D","I","pD","pI","eD","eI"],Zx=$d.map(i=>Xa[i].length),vs=Zx.reduce((i,t)=>i+t,0),au=(i,t)=>{let e=0;for(let n of $d)for(let s of i[n])t[e++]=s;return t},Jx=new _s(0,1,0),Yd=Math.PI*2,Wi=()=>new ce,kr=Wi(),Wa=Wi(),qs=new vn,hi=ln(),zr=ln(),jd=ln(),$x=ln(),su=ln(),Zd=ln();function ru(i,t,e,n){return su.crossVectors(n,e).normalize(),Zd.crossVectors(e,su),i.makeBasis(Zd,e,su),i.setPosition(t),i}var ou=class{constructor(t){this.h=t;let e=a=>new _s(a[0],a[1],a[2]);this.HO=e(t.ho),this.CA=e(t.ca),this.la=e(t.co).distanceTo(e(t.ho)),this.lb=e(t.mu).distanceTo(e(t.co)),this.lm=e(t.ma).distanceTo(e(t.mu)),this.pa=e(t.ro).distanceTo(e(t.ca)),this.pb=e(t.to).distanceTo(e(t.ro)),this.re=Array.from({length:16},Wi);let n=(a,o)=>[a[2],a[1],a[0]*o],s={p:[0,0],r:[0,0,0],t:[0,0,0],c:[0,0],D:[t.mu[2],t.mu[1],t.mu[0]],I:[t.mu[2],t.mu[1],t.mu[0]],pD:[t.to[2],t.to[1],t.to[0],0],pI:[t.to[2],t.to[1],t.to[0],0],eD:[-1,0,0],eI:[-1,0,0]},r=Array.from({length:16},Wi);this.arma(au(s,new Float32Array(vs)),r,0,0,1),r.forEach((a,o)=>this.re[o].copy(a).invert())}dos(t,e,n,s,r,a,o,c){hi.subVectors(e,t);let l=hi.length(),u=(n+s)*.999;l>u&&(hi.multiplyScalar(u/l),l=u),l<.12&&(hi.set(0,-.12,0),l=.12),c.copy(t).add(hi),hi.divideScalar(l);let d=(n*n-s*s+l*l)/(2*l),f=Math.sqrt(Math.max(0,n*n-d*d));zr.copy(r).addScaledVector(hi,-r.dot(hi)),zr.lengthSq()<1e-5&&zr.set(0,0,1),zr.normalize(),jd.copy(t).addScaledVector(hi,d).addScaledVector(zr,f);let h=$x.crossVectors(hi,zr).negate().normalize().clone(),m=jd.clone(),x=m.clone().sub(t).normalize(),g=c.clone().sub(m).normalize();return ru(a,t,x,h),ru(o,m,g,h),{N:h,w:g}}arma(t,e,n,s,r){let a=0,o=C=>{let R=t.subarray(a,a+C);return a+=C,R},c=o(2),l=o(3),u=o(3),d=o(2),f=o(3),h=o(3),m=o(4),x=o(4),g=o(3),p=o(3),v=kr.clone().makeRotationFromEuler(qs.set(l[0],l[1],l[2],"YXZ")),M=ln().set(0,1+c[1],c[0]),_=v.clone().setPosition(M.clone()).multiply(Wa.makeTranslation(0,-1,0)),b=e[0];b.makeTranslation(0,1,0).multiply(Wa.makeRotationFromEuler(qs.set(u[0]*.28,u[1]*.3,u[2]*.3,"YXZ"))),b.premultiply(_);let S=e[1];S.makeTranslation(0,1.18,0).multiply(Wa.makeRotationFromEuler(qs.set(u[0],u[1],u[2],"YXZ"))),S.premultiply(_);let T=(C,R,F)=>ln().set(C,R-1.18,F).applyMatrix4(S),y=T(0,1.86,-.01),w=e[2];w.makeRotationFromEuler(qs.set(u[0]*.3+d[0],u[1]*.18+d[1],u[2]*.35,"YXZ")),w.premultiply(v).setPosition(y);let E=(C,R,F)=>ln().set(F,R+c[1]*0,C).applyMatrix4(_);for(let[C,R,F,D]of[[-1,f,g,3],[1,h,p,6]]){let U=T(this.HO.x*C,this.HO.y,this.HO.z),k=E(R[0],R[1],R[2]*C);if(!r){let X=k.clone().sub(U),J=Math.min(1,X.length()/(this.la+this.lb));X.normalize(),U.addScaledVector(X,.055*J*J),U.y+=.05*Math.max(0,X.y)*J}let O=ln().set(F[2]*C,F[1],F[0]).transformDirection(v),L=ln(),V=this.dos(U,k,this.la,this.lb,O,e[D],e[D+1],L);ru(e[D+2],L,V.w,V.N)}for(let[C,R,F]of[[-1,m,9],[1,x,12]]){let D=ln().set(this.CA.x*C,this.CA.y-1,this.CA.z).applyMatrix4(b),U=ln().set(R[2]*C,R[1],R[0]);{let V=Math.min(1,2.5*(Math.abs(Math.sin(l[0]/2))+Math.abs(Math.sin(l[2]/2))));if(V>0||l[1]){let X=U.clone();X.y-=1,X.applyMatrix4(v).add(M),U.applyAxisAngle(Jx,l[1]),U.lerp(X,V)}}let k=ln().set(.22*C,0,1).transformDirection(v),O=ln(),L=this.dos(D,U,this.pa,this.pb,k,e[F],e[F+1],O);e[F+2].makeRotationFromEuler(qs.set(R[3],C*.16*(r?0:1),0,"YXZ")),e[F+2].premultiply(v),e[F+2].setPosition(O)}return this.h.id==="mateo"?e[15].makeTranslation(0,.42,-.2).multiply(Wa.makeRotationFromEuler(qs.set(n*.5,0,s*.4))).premultiply(S):e[15].makeTranslation(0,.42,-.1).multiply(Wa.makeRotationFromEuler(qs.set(n,0,s))).premultiply(w),e}salida(t,e){for(let n=0;n<16;n++)e[n].multiplyMatrices(t[n],this.re[n]);return e}};function Kx(i){let t={},e=new _s(...i.ma),n=new _s(i.ma[0]-i.mu[0],i.ma[1]-i.mu[1],i.ma[2]-i.mu[2]).normalize(),s=new _s(0,0,1),r=new _s().crossVectors(n,s),a=f=>{let h=Wi().makeBasis(r,n,s);return h.setPosition(e),f<0&&h.premultiply(Wi().makeScale(-1,1,1)),h},o=(f,h,m)=>{let x=[],g=[],p=[],v=[],M=[],_=a(h===5?-1:1),b=h===5;for(let[y,w,E]of m){let C=y.index?y.toNonIndexed():y;C.applyMatrix4(_);let R=new qt(w).convertLinearToSRGB(),F=C.attributes;for(let D=0;D<F.position.count;D+=3)for(let U of b?[0,2,1]:[0,1,2])x.push(F.position.getX(D+U),F.position.getY(D+U),F.position.getZ(D+U)),g.push(F.normal.getX(D+U),F.normal.getY(D+U),F.normal.getZ(D+U)),p.push(R.r,R.g,R.b),v.push(E),M.push(h,0,0,0)}let S=new me;S.setAttribute("position",new Lt(x,3)),S.setAttribute("normal",new Lt(g,3)),S.setAttribute("tinta",new Lt(p,3)),S.setAttribute("mt",new Lt(v,1)),S.setAttribute("si",new xe(new Uint8Array(M),4));let T=new Uint8Array(M.length);for(let y=0;y<T.length;y+=4)T[y]=255;S.setAttribute("sw",new xe(T,4,!0)),t[f]=S},c=(f,h,m,x,g,p,v={})=>{let M=new wn(f,h,m);return v.rx&&M.rotateX(v.rx),v.rz&&M.rotateZ(v.rz),M.translate(x,g,p),M},l=(f,h,m,x,g,p,v={})=>{let M=new He(h,f,m,v.n||14);return v.rx&&M.rotateX(v.rx),v.rz&&M.rotateZ(v.rz),M.translate(x,g,p),M},u=(f,h,m,x,g={})=>{let p=new We(f,16,12);return p.scale(g.sx||1,g.sy||1,g.sz||1),p.translate(h,m,x),p};o("tel",5,[[c(.035,.26,.15,-.02,.1,.1),"#1c1f28",3],[c(.012,.22,.125,-.042,.1,.1),"#7fe0b0",5]]),o("carp",5,[[c(.05,.52,.62,0,.2,.05),"#aeb6c4",3],[c(.054,.44,.54,0,.2,.05),"#2b3142",5],[c(.058,.05,.3,0,.32,.05),"#f0b43a",2]]),o("tarj",8,[[c(.012,.13,.2,-.02,.14,.02),"#ff8a1f",3],[c(.016,.03,.2,-.02,.17,.02),"#20222a",3]]);let d=(f,h,m)=>o(f,h,[[l(.27,.27,.022,-.02,.16,.1,{rz:1.57,n:22}),"#17171c",3],[l(.2,.2,.026,-.02,.16,.1,{rz:1.57,n:22}),"#2a2a32",2],[l(.1,.1,.032,-.02,.16,.1,{rz:1.57}),m,3]]);d("vin",5,"#ff4f86"),d("vin2",8,"#38c6f4"),o("almo",5,[[u(.34,0,.4,0,{sx:.48,sy:1.02,sz:.86}),"#f2efe8",0],[c(.1,.62,.52,0,.4,0),"#dfe6f2",0]]),o("hoja",5,[[c(.012,.34,.26,-.02,.18,.06),"#f6f2e6",0],[c(.016,.03,.18,-.02,.26,.06),"#5a6379",0],[c(.016,.03,.18,-.02,.18,.06),"#5a6379",0]]),o("claq",8,[[c(.4,.05,.34,0,.08,.1),"#20222a",0],[c(.42,.054,.07,0,.13,.1),"#f4f1e8",0]]),o("palo",5,[[l(.026,.026,.34,0,.05,.02,{rx:1.57}),"#20222a",2],[l(.013,.016,1.15,0,.05,.7,{rx:1.57}),"#dfe4ec",3],[c(.07,.17,.09,0,.11,1.28),"#c6ccd8",3]]),o("pesa",5,[[(()=>{let f=new rs(.115,.03,8,18);return f.rotateY(1.57),f.translate(0,.08,0),f})(),"#3a3d47",3],[u(.2,0,.32,0),"#2a2d36",3],[l(.115,.115,.402,0,.32,0,{rz:1.57}),"#e2562c",2]]),o("gall",5,[[l(.125,.125,.045,-.04,.06,.13,{rz:1.3}),"#d99a4a",2],...[[.03,.05],[-.05,.02],[0,-.06],[.06,-.03],[-.03,.08]].map(([f,h])=>[u(.02,-.065,.06+f,.13+h),"#4a2a18",2])]),o("ctrl",5,[[c(.1,.13,.36,-.05,.1,-.13),"#22252e",2],[c(.02,.2,.24,-.06,.24,-.13,{rz:.35}),"#58c8f0",5],[l(.008,.008,.24,-.02,.24,0),"#aeb6c4",3],[l(.008,.008,.24,-.02,.24,-.26),"#aeb6c4",3]]),o("camf",5,[[c(.24,.3,.44,-.12,.12,.06),"#22252e",2],[l(.09,.105,.24,-.12,.34,.1),"#14161c",3],[l(.085,.085,.02,-.12,.465,.1),"#7fc8f0",5],[c(.1,.14,.12,-.12,.1,.33),"#3a3f4c",2],[u(.022,-.25,.18,0),"#ff3b30",5]]),o("moch",5,[[u(.27,0,.34,0,{sx:.7,sy:1.05,sz:.95}),"#4e5640",0],[c(.1,.2,.3,-.17,.34,0),"#3a4130",0],[l(.02,.02,.2,0,.04,0,{rx:1.57}),"#14161d",2]]),o("espo",5,[[c(.12,.16,.24,0,.12,.03),"#ffd54a",0],...[[.05,.09],[-.03,0],[.02,-.06]].map(([f,h])=>[u(.05,.02,.2+f,.03+h),"#ffffff",4])]);for(let[f,h]of[["basD",5],["basI",8]])o(f,h,[[l(.024,.03,.22,0,.02,0),"#20222a",2],[l(.014,.016,1.1,0,.66,0),"#e23b34",3],[l(.045,.045,.012,0,1.1,0),"#20222a",2],[l(.012,.004,.1,0,1.25,0),"#cfd6e2",3]]);t.pt={};for(let[f,h,m,x,g]of[["palo",5,0,.11,1.24],["pesa",5,0,.34,0],["basD",5,0,1.1,0],["basI",8,0,1.1,0],["vin",5,0,.34,.14],["vin2",8,0,.34,.14],["almo",5,0,.62,0],["carp",5,0,.44,0],["moch",5,0,.5,0],["camf",5,-.12,.4,.1]])t.pt[f]=[h===5?0:1,new _s(m,x,g).applyMatrix4(a(h===5?-1:1)),h];return t}var Qx={car:["carp"],sel:["tel"],aud:["tel"],gol:["palo"],ket:["pesa"],com:["gall"],dro:["ctrl"],cam:["camf"],moc:["moch"],duc:["espo"],bas:["basD","basI"]},tv=()=>({...ae,lp:Ga,lc:Or,am:Br,rl:Va}),Ya=class{constructor(t){this.esc=t,this.l={},this.f=[],this.n=0}static async carga(t,e){let n=await fetch(t+"cuerpos.json");if(!n.ok)throw new Error("cuerpos "+n.status);let s=await n.json();await Promise.all(e.map(async r=>{let a=await Xx(s[r]);a.h.id=r,a.at=await new ba().loadAsync(t+r+".webp"),a.at.flipY=!1,a.at.colorSpace=Wn,a.at.anisotropy=4,a.hu=new ou(a.h),a.co=Kx(a.h),a.pt=a.co.pt,delete a.co.pt,nu[r]=a}))}static hay(t){return!!nu[t]}crea(t,e){let n=nu[t],s=Array.from({length:16},Wi),r={...tv(),hu:{value:s},tin:{value:new re},fl:{value:0},alf:{value:1},gro:{value:0},atl:{value:n.at}},a={...r,gro:{value:.85}},o=new we;o.matrixAutoUpdate=!1;let c=new Ie({uniforms:r,vertexShader:iu,fragmentShader:qx}),l=new Ie({uniforms:a,vertexShader:iu,fragmentShader:Yx,side:pn}),u=new as({depthPacking:Na});u.onBeforeCompile=h=>{h.uniforms.hu=r.hu,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+Jd).replace("#include <begin_vertex>","vec3 transformed=(piel()*vec4(position,1.)).xyz;")};let d=h=>{let m=new Qt(h,c),x=new Qt(h,l);m.frustumCulled=x.frustumCulled=!1,m.castShadow=!0,m.customDepthMaterial=u,m.renderOrder=5,x.renderOrder=5;let g=new we;return g.add(m,x),g};o.add(d(n.g));let f={};for(let h in n.co)f[h]=d(n.co[h]),f[h].visible=!1,o.add(f[h]);return this.esc.add(o),{id:t,m:n,g:o,u:r,hu:s,co:f,o:Array.from({length:16},Wi),q:au(ct({}),new Float32Array(vs)),ob:new Float32Array(vs),of:new Float32Array(vs),ov:new Float32Array(vs),vq:new Float32Array(vs),pu:[ln(),ln(),ln(),ln()],ex:0,ez:0,vx:0,vz:0,px:0,py:0,uso:0,nue:1}}empieza(){this.n++}pone(t,e,n,s,r,a,o){let c=this.l[t];c&&c.id!==e&&(this.esc.remove(c.g),c=null),c||(c=this.l[t]=this.crea(e)),c.uso=this.n,c.g.visible=!0;let l=a.po,u=Array.isArray(l)?qa[l[0]][Math.min(l[1],qa[l[0]].length-1)]:l;au(u,c.ob);let d=a.clip||(Array.isArray(l)?l[0]+l[1]:"libre");if(a.k!==0)if(c.nue)c.of.fill(0),c.ov.fill(0),c.q.set(c.ob),c.nue=0,c.cv=d;else{if(c.cv!==d){c.cv=d;for(let w=0;w<vs;w++){let E=c.q[w]-c.ob[w];w>1&&w<5&&(E-=Math.round(E/Yd)*Yd),c.of[w]=E,c.ov[w]=w>1&&w<5?0:Ha(c.vq[w],-9,9)*.6}}let T=(a.k||22)*1.15,y=Math.exp(-T*o);for(let w=0;w<vs;w++){let E=c.ov[w]+T*c.of[w],C=(c.of[w]+E*o)*y;c.ov[w]=(c.ov[w]-T*E*o)*y,c.of[w]=C;let R=c.ob[w]+C;o>0&&(c.vq[w]=c.vq[w]*.4+.6*(R-c.q[w])/o),c.q[w]=R}}let f=(n-c.px)*Math.sign(a.d||1),h=s-c.py;if(c.px=n,c.py=s,o>0&&Math.abs(f)<60&&Math.abs(h)<60&&c.uso2){o=Math.min(o,1/30);let T=Ha(f*.05,-1,.55)-Ha(h*.035,-.35,.9);c.vx+=((-T*.9-c.ex)*150-c.vx*11)*o,c.vz+=((Math.sin(ae.t.value*2.1+n)*.05-c.ez)*90-c.vz*8)*o,c.ex=Ha(c.ex+c.vx*o,-1.1,.75),c.ez=Ha(c.ez+c.vz*o,-.5,.5)}c.uso2=1;let m=a.vivo?Math.sin(ae.t.value*3.2+(a.fa||0)):0,x=c.q[1],g=c.q[9];c.q[1]+=m*.012;{let T=(a.r||a.gira||a.yaw!==void 0&&!a.pe?0:1)*Math.max(0,1-1.6*Math.abs(Math.sin(c.q[3]/2))-1.6*Math.abs(Math.sin(c.q[2]/2)));c.q[9]-=(.3+Math.max(0,(a.yaw||.8)-.8)*.75)*T*Math.sign(a.d||1)}c.m.hu.arma(c.q,c.o,c.ex,c.ez),c.q[1]=x,c.q[9]=g,a.sinm&&c.o[15].scale(hi.set(.01,.01,.01)),c.m.hu.salida(c.o,c.hu);let p=cu*(a.s||1),v=a.sy||1,M=(a.yaw===void 0?.8:a.yaw)*(a.d===void 0?1:a.d)+(a.gira||0),_=c.g.matrix;if(_.makeScale(.94*p*Math.pow(v,-.5),1.04*p*v,.94*p*Math.pow(v,-.5)),_.premultiply(kr.makeRotationY(M)),a.r){let T=(a.y0===void 0?1:a.y0)*p;_.premultiply(kr.makeTranslation(0,-T,0)).premultiply(kr.makeRotationZ(-a.r)).premultiply(kr.makeTranslation(0,T,0))}if(_.premultiply(kr.makeTranslation(n,s,r)),c.g.matrixWorldNeedsUpdate=!0,[5,8,11,14].forEach((T,y)=>c.pu[y].setFromMatrixPosition(c.o[T]).applyMatrix4(_)),a.lle)for(let T of a.lle){let y=c.m.pt[T];y&&c.pu[y[0]].copy(y[1]).applyMatrix4(c.hu[y[2]]).applyMatrix4(_)}let b=a.t;c.u.tin.value.set(b?b.r:0,b?b.g:0,b?b.b:0,b&&a.ta||0),c.u.fl.value=a.fl||0,c.u.alf.value=a.a===void 0?1:a.a;let S=a.lle||Array.isArray(l)&&Qx[l[0]]||[];for(let T in c.co)c.co[T].visible=S.includes(T);return c}estela(t,e,n,s){let r=this.f.find(a=>a.t<=0);if(!r){if(this.f.length>=8)return;let a=Array.from({length:16},Wi),o=new Ie({uniforms:{...ae,hu:{value:a},tin:{value:new re},gro:{value:.3}},vertexShader:iu,fragmentShader:jx,transparent:!0,depthWrite:!1,blending:Ai,blendSrc:Qn,blendDst:Qn}),c=new Qt(t.m.g,o);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=4,this.esc.add(c),r={q:c,m:o,hu:a,t:0},this.f.push(r)}r.q.geometry=t.m.g,r.q.visible=!0,r.q.matrix.copy(t.g.matrix),r.q.matrix.elements[14]-=6,r.q.matrixWorldNeedsUpdate=!0,t.hu.forEach((a,o)=>r.hu[o].copy(a)),r.t=r.d=s,r.a=n,r.m.uniforms.tin.value.set(e.r,e.g,e.b,n)}termina(t){for(let e in this.l)this.l[e].uso!==this.n&&(this.l[e].g.visible=!1,this.l[e].nue=1);for(let e of this.f)e.t<=0||(e.t-=t,e.m.uniforms.tin.value.w=e.a*Math.max(0,e.t/e.d),e.t<=0&&(e.q.visible=!1))}vacia(){for(let t in this.l)this.l[t].g.visible=!1,this.l[t].nue=1;for(let t of this.f)t.t=0,t.q.visible=!1}};var Kd=Math.PI*2,Mn=Math.sin,ev=Math.cos,In={pD:[-.5,.19,.18,.6],pI:[.54,.125,.2,0]},ve={pD:[-.38,.17,.18,.4],pI:[.44,.125,.17,0]},Pe={pD:[-.3,.16,.21,.4],pI:[.28,.125,.19,0]},Oe={pD:[-.18,.125,.3,0],pI:[.2,.125,.3,0]},je={pD:[.18,.66,.12,.5],pI:[.26,.7,.12,.4]},Ri={pD:[-.14,.2,.14,.7],pI:[.2,.32,.14,.3]},jn={pD:[-.06,.1,.1,1],pI:[.04,.13,.1,.95]},ys={pD:[-.08,.2,.18,.6],pI:[.1,.2,.18,.6]},lt=(i,t,e,n={})=>({D:[i,t,e],I:[i,t,e],...n}),z=(...i)=>Object.assign({},...i),nv={juanse:{x:["carp"],s1:["tel"],s4:["tel"],j1:["tarj"]},agus:{t:["vin"],d:["vin"],z:["vin","vin2"],s1:{n:["vin"],h:11}},nacho:{t:["almo"],y:["almo"],s1:{n:["hoja"],h:10},s4:["espo"]},benja:{j1:["palo"],j2:["palo"],j3:["palo"],t:["palo"],u:["palo"],d:["palo"],b:["palo"],x:["palo"],y:["palo"],z:["palo"],s1:["palo"],h:["camf"],n:["camf"],f:["camf"],a:["camf"],v:["camf"],s2:["camf"],s3:["camf"],s4:["claq"]},alfre:{u:["pesa"],v:["pesa"],x:["pesa"],y:["pesa"],z:["pesa"],s4:["pesa"],s1:{n:["gall"],h:26}},mateo:{j1:["basD","basI"],j2:["basD","basI"],j3:["basD","basI"],t:["basD","basI"],u:["basD","basI"],d:["basD","basI"],h:["basD","basI"],n:["basD","basI"],a:["basD","basI"],v:["basD","basI"],z:["basD","basI"],y:["basD","basI"],s2:["basD","basI"],s4:{n:["basD","basI"],h:99},x:["moch"],s1:["ctrl"],U:["ctrl"]}},dl=(i,t,e)=>{let n=(nv[i]||{})[t];return n?Array.isArray(n)?n:e<=n.h?n.n:[]:[]},Qd=(i,t)=>{let e={j1:[{p:[-.02,-.14],t:[.08,.32,0],D:[.2,1.4,.16],I:[.34,1.52,-.22]},z({p:[.13,-.14],t:[.2,-.72,0],c:[0,.5],I:[.98,1.58,.02],D:[0,1.34,.3]},ve),z({p:[.12,-.13],t:[.16,-.94,.04],c:[0,.6],I:[.66,1.5,.48],D:[.02,1.34,.3]},ve)],j2:[{p:[0,-.15],t:[.1,-.74,0],c:[0,.4],D:[-.1,1.4,.46],I:[.34,1.44,.2]},z({p:[.19,-.16],t:[.24,.86,0],c:[0,-.5],D:[1.04,1.52,-.08],I:[-.04,1.3,.34]},ve),z({p:[.17,-.15],t:[.22,1.16,-.04],c:[0,-.6],D:[.64,1.3,-.44],I:[-.04,1.32,.32]},ve)],j3:[{p:[-.12,-.1],t:[-.48,0,.1],c:[-.5,0],D:[-.2,1.1,.42],I:[.06,1.12,.42]},z(lt(-.44,1.22,.42),{p:[.28,-.26],t:[1,0,-.1],c:[.42,0]},In),z(lt(-.4,1.16,.42),{p:[.26,-.28],t:[1.14,0,-.05],c:[.5,0]},In)],t:[{p:[-.06,-.16],t:[.06,1.05,0],c:[0,-.6],D:[.26,1.52,-.46],I:[.1,1.24,.38]},z({p:[.24,-.18],t:[.2,.18,0],c:[0,-.1],D:[1.08,1.5,.12],I:[-.2,1.3,.42]},In),z({p:[.22,-.16],t:[.12,-.66,0],c:[0,.4],D:[.34,1.52,.88],I:[-.16,1.34,.4]},In)],u:[z({p:[0,-.36],t:[.34,-.46,.08],D:[.06,.96,.28],I:[.34,1.18,.22]},Pe),{p:[.04,.05],t:[-.16,.55,-.08],c:[-.42,0],D:[.2,2.58,0],I:[-.1,1.2,.4],pD:[-.12,.14,.14,.95],pI:[.32,.66,.12,.4],y:24},{p:[.03,.05],t:[-.12,.45,-.05],c:[-.36,0],D:[.16,2.44,.1],I:[-.08,1.22,.4],pD:[-.12,.14,.14,.95],pI:[.28,.52,.12,.4],y:26},z({p:[0,-.26],t:[.3,-.1,0],y:0},Pe)],d:[z({p:[-.04,-.44],t:[.62,.8,0],c:[-.3,-.4],D:[.16,.66,-.34],I:[.1,1.1,.36]},Pe),{p:[.08,-.48],t:[.8,.2,0],c:[-.42,-.1],D:[1.02,.34,.1],I:[-.16,1.1,.42],pD:[-.52,.2,.2,.7],pI:[.42,.125,.22,0]},{p:[.06,-.46],t:[.7,-.5,0],c:[-.35,.3],D:[.48,.36,.78],I:[-.12,1.12,.42],pD:[-.5,.2,.2,.7],pI:[.42,.125,.22,0]}],h:[z({p:[0,-.26],t:[.36,-.1,0],D:[0,1.3,.36],I:[.4,1.5,.2]},ve),z(lt(.14,2.5,.36),{r:[1.2,0,0],p:[0,.02],t:[-.16,0,0],c:[-.7,0],pD:[-.14,.15,.15,1.1],pI:[-.04,.24,.15,1.1],y:4}),z(lt(.1,2.46,.44),{r:[1.32,0,0],p:[0,-.1],t:[-.2,0,0],c:[-.75,0],pD:[-.1,.2,.16,1.1],pI:[-.08,.18,.16,1.1],y:-18}),z({p:[0,-.46],t:[.55,0,0],D:[.3,.8,.28],I:[.4,.9,.24],y:0},Pe)],n:[z({r:[-.8,.7,0],p:[0,.02],D:[.1,1.6,.55],I:[.2,1.6,.55]},je),{r:[-1.5,3,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]},{r:[-1.5,14.2,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]}],f:[z({r:[-.25,0,0],p:[0,.04],t:[.3,0,0],D:[.2,1.4,.36],I:[.3,1.42,.34]},je),z(lt(-.16,1.72,.6),{r:[-1.18,0,0],p:[.04,.04],t:[.18,0,0],c:[.5,0],pD:[.14,.06,.08,-.3],pI:[.18,.07,.08,-.3]}),z(lt(-.1,1.64,.6),{r:[-1.1,0,0],p:[.04,.04],t:[.16,0,0],c:[.5,0],pD:[.16,.1,.09,-.2],pI:[.2,.11,.09,-.2]})],b:[z({t:[.42,.45,0],c:[.3,-.2],D:[.62,1.44,-.06],I:[.44,1.44,.2]},je),z({p:[-.12,.02],t:[-.44,-.95,0],c:[-.5,-.75],D:[-.74,1.62,.3],I:[.34,1.34,.2],eD:[-1,.2,.1]},Ri),z({p:[-.12,.02],t:[-.38,-1,0],c:[-.4,-.8],D:[-.7,1.56,.34],I:[.32,1.32,.2],eD:[-1,.2,.1]},Ri)],a:[z(lt(.36,1.2,.2),{t:[.66,0,0],c:[.45,0]},je),z(lt(.1,2.58,.22),{p:[0,.06],t:[-.34,0,0],c:[-.62,0],eD:[-.2,0,1],eI:[-.2,0,1]},jn),z(lt(0,2.46,.42),{p:[0,.06],t:[-.26,0,0],c:[-.4,0],eD:[-.2,0,1],eI:[-.2,0,1]},jn)],v:[z(lt(.06,2.52,.18),{p:[0,.06],t:[-.26,0,0],c:[-.1,0]},je),z(lt(.38,.5,.12),{p:[0,.02],t:[.82,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]}),z(lt(.38,.48,.12),{p:[0,.02],t:[.84,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]})],x:[{p:[-.2,-.26],t:[-.02,-1.05,.08],c:[0,.7],D:[-.6,1.16,.4],I:[.6,1.52,.06],pD:[-.42,.125,.22,0],pI:[.32,.125,.18,-.1]},{p:[.38,-.26],t:[.38,1,0],c:[-.05,-.5],D:[1.12,1.52,-.24],I:[-.24,1.34,.38],pD:[-.56,.2,.18,.7],pI:[.6,.125,.2,0],pre:{D:[-.1,2.44,.4],t:[-.1,-.1,0],p:[.1,-.1]}},{p:[.34,-.24],t:[.44,1.26,-.05],c:[-.05,-.5],D:[.7,.96,-.44],I:[-.2,1.34,.36],pD:[-.52,.2,.18,.6],pI:[.58,.125,.2,0]}],y:[z({p:[0,-.46],t:[.62,-.2,0],c:[-.3,0],D:[.52,1,.1],I:[.26,1.44,.2]},Oe),z(lt(.1,2.56,.3),{p:[0,.06],t:[-.24,0,0],c:[-.5,0],pD:[-.2,.44,.3,.8],pI:[-.1,.46,.3,.8],y:44}),z(lt(.04,2.5,.4),{p:[0,.06],t:[-.2,0,0],c:[-.46,0],pD:[-.2,.4,.3,.8],pI:[-.1,.42,.3,.8],y:56}),z({p:[0,-.3],t:[.34,0,0],y:0},Oe)],z:[z({p:[0,-.34],t:[.34,-.8,0],D:[-.24,1.16,.5],I:[.36,1.2,.3]},Oe),z(lt(.06,1.16,.96),{r:[0,2.6,0],p:[0,-.24],t:[.16,0,.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},Oe),z(lt(.06,1.2,.96),{r:[0,12.2,0],p:[0,-.2],t:[.14,0,-.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},Oe)],s1:[{p:[-.1,-.2],t:[.1,1.15,0],c:[0,-.6],D:[.2,1.4,-.5],I:[.1,1.24,.4],...Pe},z({p:[.28,-.22],t:[.24,-.1,0],D:[1.06,1.54,.16],I:[-.24,1.3,.44]},In),z({p:[.24,-.18],t:[.12,-.86,0],c:[0,.5],D:[.36,1.62,.86],I:[-.18,1.34,.42]},In)],s2:[{p:[-.02,-.03],t:[-.1,-.1,0],c:[-.14,0],D:[.26,1.8,-.03],I:[.05,1.02,.34],eD:[.2,-1,.8]},z({p:[.14,-.12],t:[.18,.6,0],c:[0,-.4],D:[1.04,1.52,-.1],I:[0,1.04,.34]},ve),z({p:[.13,-.11],t:[.16,.56,0],c:[0,-.4],D:[1.02,1.58,-.08],I:[0,1.04,.34]},ve)],s3:[z({p:[0,-.4],t:[.5,-.6,0],D:[-.1,1,.5],I:[.34,1.1,.4]},Pe),z(lt(0,1.76,.86),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},jn),z(lt(0,1.66,.9),{r:[0,24.6,0],p:[0,.04],t:[.1,0,-.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},jn)],s4:[z({p:[.04,-.34],t:[.56,.4,0],c:[-.25,-.3],D:[.56,.92,.04],I:[.1,1.72,.22],eI:[0,-1,.6]},Oe),z({p:[0,-.1],t:[-.24,.1,0],c:[-.5,0],D:[.4,2.4,.3],I:[.26,1.8,.18],eI:[0,-1,.6]},Oe),z({p:[0,-.2],t:[.2,.1,0],c:[.3,0],D:[.42,2.36,.32],I:[.26,1.76,.18],eI:[0,-1,.6]},Oe),z({p:[0,-.1],t:[-.1,.05,0],c:[-.3,0],D:[.36,2.2,.34],I:[.28,1.6,.2]},Oe)],U:u=>{let d=u<20?0:Math.abs(Mn((u-20)*.21));return i(u<18?z({p:[-.04,-.06],t:[-.12,.3,0],c:[-.1,-.3],D:[.4,1.7,.1],I:[.06,1.04,.34],eD:[0,-1,.5]},ys):u<70?z(lt(.16,2.44-.3*d,.4),{p:[0,-.04-.16*d],t:[-.1+.34*d,0,0],c:[-.4+.5*d,0],eD:[0,0,1],eI:[0,0,1]},Oe):{})}},n=z(lt(-.42,1.24,.58),{t:[-.62,0,0],c:[.42,0],eD:[0,-.2,1],eI:[0,-.2,1]}),s={j1:[{p:[-.02,-.12],t:[.04,-.8,0],c:[0,.5],D:[-.24,1.66,.62],I:[.36,1.36,.22]},z({p:[.17,-.12],t:[.2,.82,0],c:[0,-.5],D:[1,1.68,-.04],I:[-.02,1.26,.38]},ve),z({p:[.16,-.12],t:[.2,1.14,0],c:[0,-.6],D:[.58,1.54,-.5],I:[-.02,1.26,.38]},ve)],j2:[{p:[.1,-.12],t:[.12,1.1,0],c:[0,-.6],D:[.46,1.56,-.5],I:[0,1.3,.36]},z({p:[.2,-.12],t:[.16,0,0],D:[1.04,1.62,.2],I:[-.1,1.26,.42]},ve),z({p:[.18,-.12],t:[.1,-.62,0],c:[0,.4],D:[.4,1.6,.82],I:[-.06,1.28,.4]},ve)],j3:[z(lt(-.1,1.14,.4),{p:[-.14,-.16],t:[.34,0,0],c:[.05,0]},Pe),z(n,{p:[.46,-.02],pD:[-.26,.2,.2,.6],pI:[.24,.125,.2,0]}),z(n,{p:[.4,-.04],t:[-.5,0,0],pD:[-.24,.18,.2,.5],pI:[.26,.125,.2,0]})],t:[{p:[-.12,-.14],t:[0,-1.15,.06],c:[0,.8],D:[-.52,1.7,.3],I:[-.24,1.72,-.1],...Pe},z({p:[.26,-.2],t:[.28,.72,0],c:[0,-.4],D:[.98,1.36,-.08],I:[.9,1.4,.14]},In),z({p:[.24,-.18],t:[.24,1.32,0],c:[0,-.8],D:[.42,1.12,-.58],I:[.5,1.16,.2]},In)],u:[z(lt(.34,1.44,.16),{p:[0,-.24],t:[.34,0,0],c:[.15,0]},Oe),z(lt(-.02,2.52,.34),{p:[0,.06],t:[-.4,0,.08],c:[-.5,0],eD:[-.4,0,1],eI:[-.4,0,1]},ys),z(lt(-.12,2.4,.62),{p:[0,.05],t:[-.44,0,-.14],c:[-.54,0],eD:[-.4,0,1],eI:[-.4,0,1]},ys)],d:[z({p:[-.04,-.46],t:[.3,0,0],D:[-.2,.9,.36],I:[.2,1,.34]},Pe),{r:[-1.34,0,0],p:[-.24,-.72],t:[.12,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.12,.14,.1,0]},{r:[-1.38,0,0],p:[-.24,-.74],t:[.1,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.1,.12,.1,0]},z({r:[-.3,0,0],p:[-.1,-.5],t:[.5,0,0],D:[-.2,.8,.4],I:[.2,1,.34]},Pe)],h:[z(lt(.2,1.2,.36),{p:[0,-.32],t:[.72,0,0],c:[-.4,0]},ve),z(lt(.62,2.02,.34),{r:[.92,0,0],p:[.08,-.2],t:[.1,0,0],c:[-.62,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.3,.18,.16,1],pI:[.06,.28,.16,.9]}),z(lt(.66,1.92,.1),{r:[1.16,0,0],p:[.08,-.44],t:[.1,0,0],c:[-.7,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.26,.2,.18,1.1],pI:[0,.24,.18,1]}),z({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Pe)],n:[z(lt(.4,1.24,.2),{t:[.4,0,0]},je),z(lt(.46,.84,.08),{r:[2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]}),z(lt(.46,.84,.08),{r:[12.2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]})],f:[z(lt(.1,1.9,.5),{r:[.3,0,0],t:[-.2,0,0]},Ri),z(lt(.02,1.96,.86),{r:[1.34,0,0],p:[0,.04],t:[-.2,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),z(lt(-.02,1.9,.88),{r:[1.44,0,0],p:[0,.02],t:[-.24,0,0],c:[-.74,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.42,1.1],pI:[-.06,.14,.42,1.1]})],b:[z(lt(0,1.3,.44),{p:[.1,.04],t:[-.2,0,0]},Ri),z(lt(.62,1.2,.3),{p:[-.3,0],t:[1.06,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]}),z(lt(.6,1.18,.3),{p:[-.3,0],t:[1.04,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]})],a:[z(lt(.1,1.7,.6),{t:[-.52,0,0],c:[-.42,0]},je),z(lt(-.36,1.16,.5),{p:[.04,.1],t:[.3,0,0],c:[-.3,0],y:8},jn),z(lt(-.3,1.2,.52),{p:[.04,.08],t:[.44,0,0],c:[-.1,0],y:6},jn)],v:[z(lt(.2,1.8,.5),{p:[0,.06],t:[.2,0,0]},je),z(lt(0,2.1,.66),{p:[0,-.08],t:[-.06,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.84,.22,-.2],pI:[.8,.88,.22,-.2]}),z(lt(0,2.16,.62),{p:[0,-.08],t:[-.02,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.8,.22,-.2],pI:[.8,.84,.22,-.2]})],x:[z(lt(-.06,1.14,.5),{p:[-.28,-.16],t:[-.62,0,0],c:[-.46,0],pD:[-.4,.125,.24,0],pI:[.26,.18,.2,-.3]}),z(lt(-.5,1.16,.42),{p:[.48,-.28],t:[1.2,0,0],c:[.34,0],pD:[-.58,.2,.18,.7],pI:[.54,.125,.2,0]}),z(lt(-.46,1.12,.42),{p:[.44,-.3],t:[1.28,0,0],c:[.38,0],pD:[-.54,.2,.18,.7],pI:[.54,.125,.2,0]})],y:[z({p:[-.02,-.48],t:[.8,-.4,0],c:[-.4,.2],D:[-.2,.62,.24],I:[-.02,.64,.06]},Oe),z({p:[.06,.04],t:[-.24,.4,0],c:[-.46,-.1],D:[.5,2.36,.02],I:[.42,2.36,.16],y:14},ys),z({p:[.04,.04],t:[-.42,.6,0],c:[-.4,-.2],D:[-.1,2.4,-.04],I:[-.06,2.34,.22],y:10},ys)],z:[{p:[-.1,-.1],t:[.1,0,.42],c:[0,-.1],D:[.24,1.02,.52],I:[.24,1.02,.52],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[-.02,.125,.1,0],pI:[.1,.92,.9,0]},z(lt(.3,.92,.52),{p:[0,-.46],t:[.52,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]}),z(lt(.3,.9,.52),{p:[0,-.48],t:[.54,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]})],s1:[{p:[-.06,-.1],t:[0,-.7,0],c:[0,.4],D:[-.1,1.84,.44],I:[.46,1.4,.16],...Pe},z({p:[.2,-.14],t:[.2,.6,0],c:[0,-.3],D:[1.04,1.56,-.04],I:[.1,1.1,.4]},ve),z({p:[.18,-.12],t:[.16,.9,0],c:[0,-.4],D:[.76,1.3,-.26],I:[.1,1.1,.4]},ve)],s2:[z(lt(-.1,1.12,.4),{p:[-.04,-.42],t:[.5,0,0]},Pe),z(n,{r:[.2,0,0],p:[.3,.04],pD:[-.3,.24,.2,1],pI:[-.1,.36,.2,.9]}),z(lt(0,1.94,.84),{r:[1.3,0,0],p:[.04,-.1],t:[-.24,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),z({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Pe)],s3:[z(lt(-.1,.92,.44),{p:[0,-.46],t:[.56,0,0],c:[-.2,0]},Pe),z(lt(0,.96,.24),{r:[0,1.6,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},jn),z(lt(0,.96,.24),{r:[0,18.4,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},jn)],s4:u=>{let d=Mn(u*.42),f=ev(u*.42),h=u<30;return i(z(h?{D:[.1+.1*d,2.36+.1*f,.1],I:[.36+.05*f,1.52+.16*d,-.04],eD:[-.2,0,1],c:[-.28,.12*d]}:{D:[.36+.04*f,1.4+.22*d,-.1],I:[.02+.1*d,2.34+.1*f,.1],eI:[-.2,0,1],c:[-.22,.12*d]},{p:[0,-.05+.02*f],t:[-.04,.14*d,.06*f],pD:[-.06,.125,.17,0],pI:[.08,.125+.03*Math.max(0,d),.17,0]}))},U:u=>{let d=Math.max(0,u-18)/9,f=d%1,h=Math.min(1,f*2.6),m=h*h*(3-2*h);return u<14?i(z({p:[-.02,-.02],t:[-.1,.1,0],c:[-.1,-.2],D:[.34,1.7,.06],I:[.34,1.4,.14],eD:[0,-1,.5]},ys)):u>86?i({}):i(z({p:[.04,-.08],t:[.06,.7-1.1*m*(1-Math.max(0,f-.6)*2.5),0],c:[-.08,-.3],D:[.8,1.86-.2*m,-.4+1.2*m*(1-Math.max(0,f-.6)*2.5)],I:[.14,1.06,.36]},ve))}},r=(u,d=3.6,f=1.62)=>h=>{let m=t(h*f/60,d,0);return{...m,...u(h,m)}},a={j1:[{p:[-.02,-.1],t:[0,-.3,0],D:[.12,2.12,.14],I:[.16,2.02,.06]},z({p:[.15,-.14],t:[.32,.34,0],D:[.78,1.18,0],I:[.74,1.24,.08]},ve),z({p:[.15,-.15],t:[.4,.4,0],D:[.62,.96,0],I:[.6,1.02,.08]},ve)],j2:[{p:[.06,-.18],t:[.44,.3,0],D:[.4,.9,.1],I:[.4,.94,.12]},z({p:[.18,-.12],t:[.1,.62,0],D:[.92,1.52,-.04],I:[.82,1.5,.1]},ve),z({p:[.16,-.08],t:[-.04,.8,0],D:[.66,2,-.1],I:[.56,1.94,.1]},ve)],j3:[{p:[-.05,-.12],t:[.14,-1.05,0],c:[0,.7],D:[-.3,1.84,.2],I:[-.18,1.84,-.12],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.3]},z({p:[.08,-.18],t:[.5,.2,0],c:[.1,-.1],D:[.56,.92,0],I:[.58,.98,0]},ve),z({p:[.16,-.02],t:[-.08,1.1,0],c:[-.05,-.6],D:[.44,2.16,-.2],I:[.3,2.08,.16],pD:[-.3,.21,.2,.8],pI:[.34,.125,.18,0]})],t:[{p:[-.08,-.12],t:[.1,-1.25,.05],c:[0,.9],D:[-.42,1.86,.24],I:[-.28,1.86,-.14],pD:[-.32,.125,.21,0],pI:[.26,.18,.18,.35]},z({p:[.16,-.18],t:[.46,.34,0],c:[.05,-.2],D:[.68,.98,0],I:[.7,1.04,.02]},In),z({p:[.22,-.04],t:[-.06,1.34,-.05],c:[-.05,-.9],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.36,.22,.2,.85],pI:[.4,.125,.18,0]})],u:[z({p:[-.02,-.38],t:[.62,-.7,0],c:[-.1,.4],D:[-.22,.8,.18],I:[-.04,.8,.02]},Pe),{p:[.1,0],t:[-.1,.5,0],c:[-.4,-.2],D:[.72,1.98,-.04],I:[.66,1.94,.1],pD:[-.28,.2,.19,.7],pI:[.32,.125,.18,0]},{p:[.08,.02],t:[-.3,.9,0],c:[-.44,-.5],D:[.02,2.44,-.1],I:[.04,2.34,.2],pD:[-.26,.21,.19,.8],pI:[.3,.125,.18,0]}],d:[z({p:[-.06,-.42],t:[.74,-.5,0],c:[-.2,.3],D:[-.06,.72,.2],I:[.06,.72,.06]},Oe),{p:[.04,-.46],t:[.8,.24,0],c:[-.3,-.1],D:[.66,.58,.02],I:[.64,.64,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]},{p:[.05,-.44],t:[.74,.5,0],c:[-.34,-.2],D:[.86,.78,-.06],I:[.82,.84,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]}],h:r((u,d)=>({p:[.08,d.p[1]-.1],t:[.46,.46,0],c:[-.28,-.3],D:[.74+.05*Mn(u*.9),1.62,.06],I:[.7,1.44,.12]})),n:[z({r:[0,.6,0],p:[0,.02],D:[.36,1.6,.2],I:[.44,1.5,.14]},je),z({r:[0,2.6,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},Ri),z({r:[0,12,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},Ri)],f:[z({p:[-.06,.02],t:[-.1,-.5,0],c:[0,.3],D:[-.02,1.6,.34],I:[.2,1.46,.22]},je),{r:[.34,0,0],p:[.06,.04],t:[.2,.55,0],c:[-.3,-.3],D:[1.02,1.76,-.02],I:[.94,1.66,.1],pD:[-.52,.34,.13,1.1],pI:[-.06,.56,.12,1]},{r:[.36,0,0],p:[.06,.04],t:[.2,.6,0],c:[-.3,-.3],D:[1.06,1.76,-.04],I:[.98,1.66,.08],pD:[-.54,.34,.13,1.1],pI:[-.08,.54,.12,1]}],b:[z({t:[.1,.6,0],c:[0,-.1],D:[.4,1.96,-.1],I:[.42,1.5,.16]},je),z({p:[-.08,.02],t:[-.1,-1.2,0],c:[0,-.8],D:[-.84,1.42,.36],I:[.3,1.44,.24],eD:[-.2,.4,1]},Ri),z({p:[-.08,.02],t:[-.04,-1.3,0],c:[0,-.8],D:[-.8,1.02,.36],I:[.3,1.42,.24],eD:[-.2,.4,1]},Ri)],a:[z({p:[0,-.02],t:[.36,0,0],D:[.36,1.3,.14],I:[.4,1.24,.16]},je),z({p:[0,.08],t:[-.18,.1,0],c:[-.5,0],D:[.16,2.56,.05],I:[.2,2.34,.16],eD:[.1,0,1],eI:[.1,0,1]},jn),z({p:[0,.08],t:[-.2,.1,0],c:[-.5,0],D:[.1,2.54,.06],I:[.14,2.32,.17],eD:[.1,0,1],eI:[.1,0,1]},jn)],v:[z({p:[0,.08],t:[-.2,0,0],D:[.16,2.4,.08],I:[.2,2.24,.16]},je),{p:[0,.04],t:[.86,0,0],c:[-.2,0],D:[.34,.52,.06],I:[.4,.66,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]},{p:[0,.04],t:[.88,0,0],c:[-.2,0],D:[.34,.5,.06],I:[.4,.64,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]}],x:[{p:[-.1,-.12],t:[.08,-1.38,.06],c:[0,1],D:[-.46,1.92,.22],I:[-.32,1.92,-.18],pD:[-.32,.125,.22,0],pI:[.26,.2,.18,.5]},z({p:[.2,-.22],t:[.52,.3,0],c:[.05,-.1],D:[.7,.94,0],I:[.72,1,.02]},In),{r:[0,1.5,0],p:[.12,-.02],t:[-.06,1.3,-.05],c:[-.05,-.6],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.1,.2,.2,.7],pI:[.24,.125,.18,0]},{r:[0,5.4,0],p:[.02,-.08],t:[0,.5,0],D:[.4,1.9,0],I:[.36,1.8,.1],pD:[-.14,.16,.18,.3],pI:[.18,.125,.18,0]}],y:[z({p:[-.02,-.48],t:[.76,-.8,0],c:[-.1,.5],D:[-.3,.7,.2],I:[-.12,.7,.02]},Oe),{r:[0,.8,0],p:[.06,.04],t:[-.1,.5,0],c:[-.46,-.2],D:[.62,2.2,-.04],I:[.56,2.14,.1],pD:[-.14,.18,.14,.9],pI:[.3,.7,.12,.4],y:28},{r:[0,4.6,0],p:[.04,.04],t:[-.26,.7,0],c:[-.44,-.3],D:[.06,2.48,-.1],I:[.08,2.38,.2],pD:[-.14,.18,.14,.9],pI:[.26,.6,.12,.4],y:44},z({r:[0,6.28,0],p:[0,-.28],t:[.3,0,0],D:[.4,1.1,.1],I:[.42,1.14,.12],y:0},Pe)],z:[z({p:[-.04,-.44],t:[.6,-.8,0],c:[-.2,.4],D:[-.2,.8,.3],I:[-.02,.8,.1]},Oe),{r:[0,2.4,0],p:[0,-.46],t:[.62,.2,0],c:[-.3,0],D:[.76,.8,.02],I:[.74,.86,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]},{r:[0,12,0],p:[0,-.42],t:[.56,.2,0],c:[-.3,0],D:[.78,.86,.02],I:[.76,.92,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]}],s1:[{p:[-.06,-.1],t:[.1,-1.2,.05],c:[0,.8],D:[-.36,1.98,.18],I:[-.22,1.96,-.18],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.4],u:8},{p:[.06,-.17],t:[.5,.1,0],c:[.2,0],D:[.48,.94,.02],I:[.52,1,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]},{p:[.12,0],t:[-.12,1.26,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0],u:20}],s2:r((u,d)=>({p:[.1,d.p[1]-.06],t:[.4,.4+.1*Mn(u*.5),0],c:[-.22,-.3],D:[.8+.1*Math.max(0,Mn(u*.9)),1.66,.06],I:[.74+.1*Math.max(0,Mn(u*.9)),1.46,.12]})),s3:[z({p:[0,-.42],t:[.5,-.4,0],D:[.3,1.1,.2],I:[.4,1.1,.16]},Pe),z({r:[0,2.4,0],p:[0,.06],t:[-.06,.3,0],c:[-.2,-.2],D:[.78,2.1,.04],I:[.7,1.94,.14]},jn),z({r:[0,24,0],p:[0,.06],t:[.1,.3,0],c:[-0,-.2],D:[.88,1.7,.04],I:[.8,1.56,.14]},jn)],s4:[{p:[-.04,-.06],t:[-.16,.1,0],c:[-.1,-.1],D:[.66,2.16,.16],I:[.62,1.14,.14],eD:[0,-.2,1]},z({p:[.1,-.14],t:[.16,.1,0],c:[-.1,-.1],D:[.8,1.56,.1],I:[.78,1.38,.1]},ve),z({p:[.1,-.13],t:[.1,.1,0],c:[-.24,-.1],D:[.78,1.6,.1],I:[.76,1.4,.1]},ve)],U:u=>{if(u<20){let f=Math.min(1,u/14);return i(z(lt(-.1-.1*f,1.3+.1*f,.5+.1*f),{p:[-.1*f,-.06-.12*f],t:[-.36*f,0,0],c:[-.3*f,0]},Pe))}if(u>64)return i({});let d=Mn(u*2.4)*.02;return i(z(lt(-.22+d,1.36,.72),{p:[.16+d,-.2],t:[.46,d*2,0],c:[-.66,d*3],eD:[-.4,-.2,1],eI:[-.4,-.2,1]},In))}},o={j1:[{p:[-.02,-.13],t:[.1,.1,0],D:[.3,1.52,.1],I:[.26,1.5,.12]},z({p:[.14,-.13],t:[.18,-.66,0],c:[0,.5],I:[1,1.66,-.06],D:[.22,1.56,.1]},ve),{p:[.06,-.12],t:[.14,-.42,0],c:[0,.3],I:[.6,1.56,.04],D:[.26,1.54,.1]}],j2:[{p:[-.02,-.16],t:[.12,-.8,0],c:[0,.5],D:[-.1,1.46,.36],I:[.3,1.56,.1]},z({p:[.2,-.16],t:[.26,.92,0],c:[0,-.6],D:[1,1.66,-.22],I:[.2,1.56,.1],eD:[-.2,.3,1]},ve),z({p:[.18,-.15],t:[.22,1.14,0],c:[0,-.6],D:[.74,1.6,-.44],I:[.2,1.54,.1],eD:[-.2,.3,1]},ve)],j3:[{p:[-.04,-.14],t:[.22,-.3,0],D:[.6,1.66,.12],I:[.66,1.66,.12],...Pe},{p:[.24,.05],t:[-.26,.34,0],c:[.1,-.3],D:[.26,1.16,.22],I:[.34,1.18,.2],pD:[.5,1.1,.06,1.1],pI:[-.06,.18,.12,.5]},{p:[.22,.04],t:[-.2,.3,0],c:[.1,-.3],D:[.28,1.2,.22],I:[.36,1.22,.2],pD:[.46,1.02,.07,1],pI:[-.05,.17,.12,.45]}],t:[{p:[-.08,-.02],t:[-.04,.3,0],c:[0,-.2],D:[.2,1.4,.26],I:[.4,1.46,.22],pD:[.4,1.14,.08,.2],pI:[-.02,.125,.13,0]},{p:[.16,0],t:[-.42,.24,0],c:[.28,-.1],D:[-.26,1.28,.44],I:[.1,1.4,.42],pD:[1.16,1.18,.02,-.6],pI:[-.1,.16,.13,.35]},{p:[.15,0],t:[-.38,.24,0],c:[.26,-.1],D:[-.24,1.28,.44],I:[.12,1.4,.42],pD:[1.12,1.14,.02,-.55],pI:[-.08,.15,.13,.3]}],u:[{p:[-.06,-.42],t:[.86,-.1,0],c:[-.45,0],D:[.02,.76,0],I:[.3,1.26,.46],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]},z({p:[.04,.02],t:[-.1,.3,0],c:[-.3,0],D:[.54,2.22,.02],I:[-.1,1.24,.52]},Oe),z({p:[.02,0],t:[-.14,.2,0],c:[-.3,0],D:[.1,2.52,.06],I:[-.06,1.4,.62]},Oe)],d:[z({p:[-.04,-.36],t:[.4,-.8,0],c:[0,.4],D:[-.3,1.1,.36],I:[.46,1.24,.1]},Pe),{p:[.32,-.52],t:[.72,.64,0],c:[-.42,-.4],D:[1.06,.52,-.04],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]},{p:[.32,-.52],t:[.72,.72,0],c:[-.42,-.4],D:[1.02,.5,-.08],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]}],h:r((u,d)=>({p:[.12,d.p[1]-.16],t:[.86,d.t[1]*.4,0],c:[-.6,0],D:[1,1.24,.18],I:[1,1.24,.18]}),2.9,1.9),n:[z(lt(.4,1.1,.1),{r:[0,.2,0],p:[0,.02],t:[.6,0,0],c:[.2,0]},je),{r:[0,.35,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.14,.86],I:[0,2.14,.86],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.34,.92,.2],pI:[.04,.34,.92,.2]},{r:[0,-.25,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.1,.9],I:[0,2.1,.9],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.36,.9,.2],pI:[.04,.36,.9,.2]}],f:[z({p:[-.04,0],t:[.24,-.4,0],D:[.5,1.6,.16],I:[.6,1.64,.12]},je),{r:[.12,0,0],p:[.12,.06],t:[-.12,.44,0],c:[0,-.3],D:[-.1,1.1,.36],I:[.52,1.76,.12],pD:[.54,1.14,.05,1.1],pI:[-.5,.36,.13,1.2]},{r:[.14,0,0],p:[.12,.06],t:[-.1,.44,0],c:[0,-.3],D:[-.12,1.1,.36],I:[.5,1.74,.12],pD:[.52,1.1,.05,1.1],pI:[-.5,.36,.13,1.2]}],b:[z({r:[.3,0,0],t:[.4,0,0],D:[.4,1.4,.22],I:[.46,1.42,.2]},je),{r:[.78,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.6,.3],I:[.56,1.7,.24],pD:[-.72,.48,.06,.7],pI:[.24,.56,.13,.9]},{r:[.8,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.58,.3],I:[.54,1.68,.24],pD:[-.7,.46,.06,.7],pI:[.24,.56,.13,.9]}],a:[z(lt(.1,2.5,.26),{p:[0,.04],t:[-.2,0,0],c:[-.2,0],pD:[-.3,.26,.12,1],pI:[-.26,.28,.12,1]}),z(lt(.2,2.5,.26),{r:[-.62,0,0],p:[0,.06],t:[.2,0,0],c:[.1,0],pD:[.86,1.54,.08,-.4],pI:[.88,1.56,.08,-.4]}),z(lt(.2,2.46,.26),{r:[-.7,0,0],p:[0,.06],t:[.24,0,0],c:[.1,0],pD:[.86,1.5,.08,-.4],pI:[.88,1.52,.08,-.4]})],v:[z(lt(.1,2.46,-.04),{p:[0,.08],t:[-.24,0,0],eD:[.1,0,1],eI:[.1,0,1]},je),z(lt(.34,.56,-.04),{p:[0,.02],t:[.8,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]}),z(lt(.34,.54,-.04),{p:[0,.02],t:[.82,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]})],x:[z(lt(0,.9,-.05),{p:[-.12,-.46],t:[.94,0,0],c:[-.55,0],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),z(lt(1,1.44,-.05),{p:[.14,-.06],t:[0,0,0],c:[-.1,0],pD:[-.2,.14,.3,.2],pI:[.24,.125,.3,0]}),z(lt(.64,2.2,-.05),{p:[.12,.02],t:[-.26,0,0],c:[-.3,0],pD:[-.2,.2,.28,.5],pI:[.24,.125,.28,0]})],y:[z(lt(0,.86,-.05),{p:[-.1,-.52],t:[1,0,0],c:[-.55,0]},Oe),z(lt(.42,2.38,-.05),{p:[.02,.06],t:[-.2,0,0],c:[-.42,0],pD:[-.1,.12,.26,.9],pI:[.06,.14,.26,.9],y:20}),z(lt(.14,2.56,-.05),{p:[0,.06],t:[-.24,0,0],c:[-.42,0],pD:[-.1,.14,.34,.8],pI:[.06,.16,.34,.8],y:36}),z(lt(.62,1.1,-.05),{p:[0,-.34],t:[.44,0,0],y:0},Oe)],z:[z(lt(-.1,.96,.1),{p:[-.06,-.38],t:[.6,-.8,0],c:[-.2,.4]},Oe),z(lt(.96,1.18,-.05),{r:[0,2.2,0],p:[-.14,-.2],t:[-.16,0,0],c:[0,0]},Oe),z(lt(.96,1.24,-.05),{r:[0,12.1,0],p:[-.14,-.16],t:[-.18,0,0],c:[0,0]},Oe)],s1:u=>{if(u<20){let d=Math.min(1,u/8);return i({p:[0,-.02],t:[-.04,.1,0],c:[.02,-.2],D:[.36,1.5+.22*d,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}if(u<27){let d=Mn(u*1.5);return i({p:[0,-.03],t:[0,.1,0],c:[.04+.08*d,-.1],D:[.34,1.7,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}return u>38?i({}):i(z(lt(.06,2.04,.44),{p:[0,-.02],t:[-.12,0,0],c:[-.12,-.2],eD:[-.3,.1,1],eI:[-.3,.1,1]},Oe))},s2:r((u,d)=>{let f=Mn(u*.9),h=Math.max(0,f),m=Math.max(0,-f);return{p:[.08,d.p[1]-.05],t:[.36,f*.55,0],c:[-.2,-f*.4],D:[.3+.74*h,1.58+.08*h,.1-.16*h],I:[.3+.74*m,1.58+.08*m,.1-.16*m]}}),s3:[z(lt(.56,1.4,.2),{r:[1,0,0],p:[0,-.56],t:[.1,0,0],c:[-.5,0],pD:[-.1,.16,.18,1],pI:[-.06,.16,.18,1]}),z(lt(.16,2.54,.06),{p:[0,.06],t:[-.16,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1]},jn),z(lt(.1,2.56,.04),{p:[0,.06],t:[-.18,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.22,.4,.18,1.1],pI:[-.12,.42,.18,1.1]})],s4:[z(lt(.3,2.46,-.05),{p:[0,.03],t:[-.2,0,0],c:[-.3,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.12,.2,.28,.5],pI:[.16,.2,.28,.5],u:10}),z(lt(.62,.66,-.05),{p:[-.06,-.52],t:[.76,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]}),z(lt(.62,.62,-.05),{p:[-.06,-.54],t:[.78,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]})],U:u=>{if(u<16)return i(z({p:[-.03,-.03],t:[-.12,-.1,0],c:[-.16,0],D:[.26,1.8,-.03],I:[.26,1.8,-.03],eD:[.2,-1,.8],eI:[.2,-1,.8]},ys));if(u<21)return i(z({p:[-.1,-.12],t:[-.1,-.9,0],c:[0,.6],D:[-.2,2.3,.4],I:[.4,1.4,.2]},Pe));if(u>72)return i({});let d=u>34?Mn((u-34)*.35)*.16:0;return i(z({p:[.26,-.22],t:[.3,.8,0],c:[-.1,-.5],D:[1.06,1.62+d,-.14],I:[-.06,1.08,.36]},In))}},c={p:[0,-.02],t:[0,0,0],c:[0,0],D:[0,1.6,.98],I:[0,1.6,.98],eD:[-.3,0,1],eI:[-.3,0,1],pD:[0,.125,.17,0],pI:[0,.125,.17,0]},l={j1:[{p:[-.02,-.13],t:[.1,-.5,0],c:[0,.3],D:[-.14,1.36,.3],I:[.44,1.3,.2]},z({p:[.16,-.14],t:[.2,.66,0],c:[0,-.4],D:[.86,1.5,-.02],I:[.1,1.26,.34]},ve),z({p:[.1,-.13],t:[.16,.4,0],c:[0,-.3],D:[.52,1.46,.06],I:[.2,1.28,.3]},ve)],j2:[{p:[.04,-.13],t:[.12,.5,0],c:[0,-.3],I:[-.08,1.36,.3],D:[.44,1.34,.16]},z({p:[.2,-.14],t:[.2,-.66,0],c:[0,.4],I:[.88,1.5,-.02],D:[.1,1.26,.34]},ve),z({p:[.14,-.13],t:[.16,-.4,0],c:[0,.3],I:[.54,1.46,.06],D:[.2,1.28,.3]},ve)],j3:[z(lt(.06,2.06,.62),{p:[-.06,-.08],t:[-.2,0,0]},Pe),z(lt(.72,1.4,-.18),{p:[.2,-.18],t:[.38,0,0],c:[-.1,0]},ve),z(lt(.34,.98,-.34),{p:[.2,-.2],t:[.5,0,0],c:[-.2,0]},ve)],t:[z(lt(-.16,1.36,.34),{p:[-.14,-.2],t:[.06,0,0]},Pe),z(lt(.88,1.48,.08),{p:[.36,-.26],t:[.4,0,0],c:[-.2,0]},In),z(lt(.84,1.46,.09),{p:[.35,-.25],t:[.38,0,0],c:[-.2,0]},In)],u:[z(lt(.3,1,.3),{p:[0,-.38],t:[.44,0,0]},Pe),z(lt(.14,2.52,.24),{p:[.02,.05],t:[-.18,0,0],c:[-.36,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:16}),z(lt(.06,2.44,.44),{p:[.02,.05],t:[-.16,0,0],c:[-.32,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:18}),z({p:[0,-.22],t:[.24,0,0],y:0},Pe)],d:[z({p:[-.04,-.46],t:[.52,-.9,0],c:[-.2,.5],D:[-.3,.86,.48],I:[.3,1.16,.3]},Pe),{p:[.1,-.48],t:[.72,.36,0],c:[-.35,-.2],D:[.76,.56,.04],I:[-.1,1.2,.44],pD:[-.5,.2,.2,.6],pI:[.4,.125,.22,0]},{p:[.08,-.46],t:[.66,1.1,0],c:[-.3,-.6],D:[.36,.56,-.5],I:[-.1,1.22,.44],pD:[-.48,.2,.2,.6],pI:[.4,.125,.22,0]}],h:u=>i(u>26?{}:z(lt(-.26,1.04+.03*Mn(u*.5),.34),{p:[-.04,-.44+.02*Mn(u*.7)],t:[.84,.14*Mn(u*.22),.1*Mn(u*.22)],c:[-.62,0],eD:[-1,.4,.4],eI:[-1,.4,.4],pD:[.02,.125,.14,0],pI:[.14,.125,.14,0]})),n:[z(lt(.2,1.6,.4),{r:[0,.6,0],p:[0,.02]},je),z(lt(.02,1.56,.8),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},Ri),z(lt(.02,1.56,.8),{r:[0,12.1,0],p:[0,.04],t:[.1,0,-.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},Ri)],f:[z(lt(.2,2.4,.12),{r:[.1,0,0],p:[0,.04],t:[.1,0,0]},je),z(lt(.34,2.5,.1),{r:[-.52,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.8,.82,.1,-.4],pI:[.84,.86,.1,-.4]}),z(lt(.34,2.48,.1),{r:[-.56,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.82,.82,.1,-.4],pI:[.86,.86,.1,-.4]})],b:[z(lt(.34,1.5,.12),{t:[.5,0,0]},je),z(lt(.26,1.56,.14),{r:[-.62,0,0],p:[-.16,.04],t:[-.4,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]}),z(lt(.26,1.56,.14),{r:[-.66,0,0],p:[-.16,.04],t:[-.42,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]})],a:[z({t:[.24,-.4,0],D:[.1,1.4,.36],I:[.3,1.9,.2]},je),{p:[.02,.08],t:[-.14,.44,-.1],c:[-.44,-.1],D:[.24,2.56,.02],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.36,.86,.11,.3]},{p:[.02,.08],t:[-.14,.4,-.1],c:[-.44,-.1],D:[.18,2.54,.04],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.34,.8,.11,.3]}],v:[z(lt(.24,2.1,.24),{p:[0,.06],t:[-.16,0,0]},je),z(lt(.26,.98,.16),{p:[0,.02],t:[.5,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]}),z(lt(.26,.96,.16),{p:[0,.02],t:[.52,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]})],x:[{r:[0,-.55,0],p:[-.18,-.24],t:[.02,-.9,0],c:[0,.9],D:[-.62,1.42,.42],I:[.46,1.44,.14],...Pe},{r:[0,Kd,0],p:[.34,-.24],t:[.38,.86,0],c:[-.05,-.5],D:[1.06,1.46,-.18],I:[-.06,1.28,.36],pD:[-.52,.2,.18,.6],pI:[.56,.125,.2,0],pre:{r:[0,3.2,0],p:[.06,-.1],D:[.5,1.7,.5],pD:[-.14,.16,.18,.3],pI:[.2,.125,.18,0]}},{r:[0,Kd,0],p:[.3,-.16],t:[.12,1.24,0],c:[0,-.6],D:[.5,1.92,-.4],I:[-.06,1.26,.36],pD:[-.48,.2,.18,.6],pI:[.54,.125,.2,0]}],y:[z(lt(.56,.96,.12),{p:[-.04,-.44],t:[.6,0,0],c:[-.3,0]},ve),z(lt(.1,2.46,.16),{r:[-2.35,0,0],p:[0,.04],t:[-.1,0,0],c:[-.3,0],pD:[.34,.16,.08,.6],pI:[.44,.34,.09,.6],y:34}),z(lt(.1,2.44,.16),{r:[-2.9,0,0],p:[0,.04],t:[-.06,0,0],c:[-.3,0],pD:[.1,.08,.08,.7],pI:[.24,.26,.09,.7],y:46}),z(lt(.3,1.6,.4),{r:[-5.6,0,0],p:[0,-.02],t:[.2,0,0],pD:[.1,.24,.16,.2],pI:[.24,.28,.16,.1],y:14})],z:[z(lt(.1,1.1,.34),{p:[0,-.4],t:[.5,-.4,0]},Oe),z(lt(.1,.94,.78),{r:[0,2.2,0],p:[0,-.4],t:[.3,0,.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},Oe),z(lt(.1,.94,.78),{r:[0,12,0],p:[0,-.4],t:[.3,0,-.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},Oe)],s1:[{p:[0,-.04],t:[.16,.05,0],c:[.3,0],D:[.46,1.34,.07],I:[.48,1.34,.07],...ys},{p:[0,-.02],t:[-.08,.05,0],c:[-.2,0],D:[.48,1.56,.07],I:[.5,1.56,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]},{p:[0,-.04],t:[.02,.05,.1],c:[-.1,0],D:[.46,1.46,.07],I:[.5,1.4,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]}],s2:u=>{if(u>36)return i({});let d=Mn(u*Math.PI/6),f=Math.max(0,d),h=Math.max(0,-d),m=x=>Math.pow(x,.6);return i(z({p:[.16,-.17+.02*Math.abs(d)],t:[.26,d*.6,0],c:[-.1,-d*.4],D:[.14+.76*m(f),1.36+.14*m(f),.26-.28*m(f)],I:[.14+.76*m(h),1.36+.14*m(h),.26-.28*m(h)]},ve))},s3:u=>i(u<24?c:{}),s4:u=>u<17?i(u%6<3?c:{...c,t:[0,.12,0],D:[.04,1.58,.96]}):u<28?i(z(lt(.88,1.5,.06),{p:[.34,-.26],t:[.42,0,0],c:[-.2,0]},In)):i({}),U:u=>{if(u<14)return i({p:[0,-.03],t:[.14,.05,0],c:[.28,0],D:[.46,1.36,.07],I:[.48,1.36,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]});if(u<24)return i(z({p:[.04,-.1],t:[.1,.4,0],c:[-.1,-.2],D:[.9,1.64,.02],I:[.86,1.4,.08]},ve));if(u>66)return i({});let d=.04*Mn(u*.3);return i({p:[-.1,-.04],t:[-.2,.1,0],c:[-.12,-.2],D:[.3,1.3,.22],I:[.6,1.92+d,.2],eI:[0,-1,.4],pD:[-.18,.125,.18,0],pI:[.2,.18,.18,-.3]})}};return{agus:e,nacho:s,benja:a,alfre:o,mateo:l}};var Zn=Math.sin,t0=Math.cos,Ze=Math.PI*2,ye=(i,t,e)=>i+(t-i)*e,Gr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),fi=(i,t,e)=>{let n=Gr((e-i)/(t-i));return n*n*(3-2*n)},r0=Object.keys(Xa),Ys=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s of r0)n[s]=i[s].map((r,a)=>ye(r,t[s][a],e));return n},k3=ct({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]}),ml=ct({}),hu=i=>fi(1.45,2.75,i),a0=i=>({ap:ye(.6,.31,i),ad:ye(.4,.44,i),at:ye(-.42,-.6,i)}),uu=i=>ye(.8,1.24,fi(.35,2.6,i)),o0=i=>{let t=a0(hu(i));return(t.ad-t.at)/t.ap*cu*.94*Math.sin(uu(i))*ye(1.06,1.16,hu(i))};function e0(i,t,e){if(i=(i%1+1)%1,i<t.ap){let f=i/t.ap,h=fi(.62,1,f);return[ye(t.ad,t.at,f),.125+h*ye(.07,.12,e),ye(-.26,-.12,e)*(1-fi(0,.16,f))+h*ye(.55,.75,e)]}let n=(i-t.ap)/(1-t.ap),s=t.ad-t.at,r=-s/t.ap*(1-t.ap)*.55,a=n*n*(3-2*n),o=n*(1-n)*(1-n),c=-n*n*(1-n),l=t.at+s*a+r*o+r*c*.8,u=ye(.13,.44,e)*Math.pow(Zn(Math.PI*Math.pow(n,ye(.8,.72,e))),1.15),d=(1-n)*(1-n)*ye(.07,.12,e);return[l+ye(0,.1,e)*Zn(Math.PI*n)*(n>.5?1:.2),.125+u+d,ye(ye(.55,1.25,e)*(1-fi(.1,.62,n)),ye(-.26,-.12,e),fi(.5,1,n))]}function fu(i,t,e){let n=hu(t),s=a0(n),r=e0(i,s,n),a=e0(i+.5,s,n),o=t0(Ze*(i-.02)),c=t0(2*Ze*(i-s.ap/2)),l=ye(.55,1,fi(.2,1.2,t)),u=ye(-.055+.028*c,-.125-.062*c,n),d=ye(.145,.105,n),f=h=>n>.999?[.12+.42*h,1.33+.21*h*(h>0?1:.35),.24-.11*Math.max(0,h)]:[ye(.06+.25*h,.12+.42*h,n),ye(1.02+.07*Math.abs(h)+.03*h,1.33+.21*h*(h>0?1:.35),n),ye(.29,.24-.11*Math.max(0,h),n)];return ct({p:[ye(.02,.05,n),u],r:[0,0,0],t:[ye(.05,.27,n)+Gr(e,-.5,.4)*.45,-o*ye(.2,.4,n)*l,Zn(Ze*i)*ye(.045,.03,n)],c:[ye(-.03,-.2,n)-Gr(e,-.4,.4)*.2,o*ye(.12,.3,n)*l],pD:[r[0]*l,r[1],d,r[2]],pI:[a[0]*l,a[1],d,a[2]],D:f(-o*l),I:f(o*l),eD:[-1,-.45,.35],eI:[-1,-.45,.35]})}var du=(i,t,e)=>{let n=Zn(i*2.3+t),s=Zn(i*.9+t*2),r=e?1:.6;return Ys(ml,ct({p:[.02*s,-.12+.014*n],t:[.13+.015*n,-.3+.05*s,0],c:[.02-.01*n,.05-.04*s],D:[.3+.02*Zn(i*2.3+t-.5),1.34+.024*n,.13],I:[.56+.025*Zn(i*2.3+t-.9),1.42+.026*n,.1]}),r)},iv=ct({p:[.02,.04],t:[.02,-.28,0],c:[-.16,0],D:[-.24,1.3,.38],I:[.36,1.98,.16],eI:[-.3,-.2,1],pD:[-.26,.2,.13,1.05],pI:[.3,.66,.13,.3]}),n0=ct({p:[0,.02],t:[.14,-.1,0],c:[.02,0],D:[.02,1.66,.6],I:[.26,1.72,.54],eD:[-.5,-.5,1],eI:[-.5,-.5,1],pD:[-.1,.44,.15,.7],pI:[.26,.58,.14,.4]}),c0=ct({p:[0,.02],t:[.16,-.04,.02],c:[.2,0],D:[-.08,2.02,.5],I:[.16,2.08,.46],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[-.14,.14,.17,.35],pI:[.24,.24,.16,.12]});function l0(i,t,e){let n=i>1.2?Ys(n0,iv,fi(1.2,6.5,i)):Ys(c0,n0,fi(-5.2,.6,i)),s=Zn(t*11+e)*fi(-1,-5,i)*.05;return Ys(n,ct({...n,D:[n.D[0],n.D[1]+s,n.D[2]],I:[n.I[0],n.I[1]-s,n.I[2]]}),1)}var et=(i,t,e={})=>({t:i,q:t?ct(t):ml,...e}),ui={r:[0,Ze,0]},i0={r:[0,-Ze,0]},sv={j1:[et(0),et(1.4,{p:[-.03,-.14],t:[.08,.34,0],c:[.02,-.2],D:[.16,1.42,.18],I:[.3,1.56,-.26],pI:[.3,.125,.17,0]}),et(3.4,{p:[.14,-.14],t:[.2,-.7,.05],c:[0,.5],D:[.02,1.36,.26],I:[1,1.64,.02],pD:[-.38,.18,.18,.4],pI:[.44,.125,.16,0]}),et(8,{p:[.12,-.13],t:[.16,-.92,.04],c:[0,.6],D:[.06,1.38,.24],I:[.7,1.6,.52],pI:[.42,.125,.16,0]}),et(15)],j2:[et(0),et(1.5,{p:[-.02,-.16],t:[.1,-.72,0],c:[0,.4],D:[-.12,1.4,.44],I:[.4,1.5,.14]}),et(3.6,{p:[.2,-.16],t:[.26,.86,-.04],c:[0,-.5],D:[1.06,1.74,-.12],I:[-.04,1.3,.34],pD:[-.42,.2,.18,.6],pI:[.46,.125,.18,0]}),et(8,{p:[.18,-.15],t:[.24,1.16,-.05],c:[0,-.6],D:[.68,1.52,-.44],I:[-.06,1.34,.32],pD:[-.4,.19,.18,.5],pI:[.44,.125,.18,0]}),et(16)],j3:[et(0),et(3,{r:[0,-1.1,0],p:[.02,-.24],t:[.24,-.5,0],D:[.2,1.36,-.05],I:[.24,1.4,-.05],pD:[-.1,.14,.16,.3],pI:[.22,.125,.14,0]}),et(5.4,{r:[0,-4,0],p:[.06,-.06],t:[-.1,-.3,0],c:[.1,-.5],D:[.1,1.44,.3],I:[.3,1.46,.2],pD:[.36,.86,.2,.4],pI:[.04,.125,.1,0]}),et(8,{r:[0,-5.9,0],p:[.06,0],t:[-.58,-.34,.12],c:[.36,.2],D:[-.4,1.34,.46],I:[.24,1.56,.34],pD:[1.08,1.34,.1,-.2],pI:[-.04,.15,.12,.35]}),et(11,{r:[0,-6.6,0],p:[.05,-.02],t:[-.42,-.5,.08],c:[.26,.2],D:[-.3,1.36,.42],I:[.3,1.52,.26],pD:[.84,1.1,.46,0],pI:[-.02,.13,.12,.2]}),et(17,{...i0,p:[.04,-.12],t:[.05,-.1,0],pD:[.2,.42,.24,.3]}),et(26,{...i0})],t:[et(0),et(3.4,{p:[.02,-.06],t:[-.16,.62,0],c:[.05,-.4],D:[.1,1.4,.24],I:[.42,1.5,.12],pD:[.3,1,.08,.6],pI:[.06,.125,.12,0]}),et(6.6,{p:[.18,.02],t:[-.7,1.02,.02],c:[.42,-.5],D:[-.42,1.26,.36],I:[.22,1.58,.36],pD:[1.2,1.22,0,-.35],pI:[-.08,.17,.1,.4]}),et(11,{p:[.17,.01],t:[-.64,1,.02],c:[.38,-.5],D:[-.4,1.24,.36],I:[.22,1.56,.36],pD:[1.14,1.18,0,-.3],pI:[-.06,.16,.1,.3]}),et(16.5,{p:[.06,-.06],t:[-.14,.5,0],D:[.1,1.36,.24],I:[.44,1.48,.14],pD:[.4,.74,.1,.5]}),et(26)],u:[et(0),et(2,{p:[0,-.36],t:[.34,-.1,0],D:[-.3,1.02,.34],I:[-.24,1.04,.34],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),et(5,{r:[-.85,0,0],p:[.02,.02],t:[-.3,0,0],c:[-.3,0],D:[-.1,2.2,.34],I:[-.06,2.22,.34],pD:[.96,1.18,.06,-.2],pI:[.12,.34,.12,.5]},{y:14}),et(8.5,{r:[-2.05,0,0],p:[.02,.04],t:[-.16,0,0],c:[-.35,0],D:[-.16,2.1,.42],I:[-.12,2.12,.42],pD:[1.02,1,.06,-.1],pI:[.42,.52,.12,.4]},{y:36}),et(13.5,{r:[-3.75,0,0],p:[0,0],t:[.36,0,0],c:[.2,0],D:[.36,1.36,.24],I:[.4,1.38,.24],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]},{y:38}),et(19,{r:[-5.6,0,0],p:[0,.02],t:[.1,0,0],D:[.1,1.6,.5],I:[.2,1.6,.5],pD:[.04,.2,.16,.3],pI:[.2,.26,.16,.2]},{y:15}),et(22.5,{r:[-Ze,0,0],p:[0,-.36],t:[.4,-.1,0],D:[.2,1.2,.4],I:[.42,1.26,.36],pD:[-.16,.125,.18,0],pI:[.24,.125,.18,0]}),et(30,{r:[-Ze,0,0]})],d:[et(0),et(3,{p:[-.06,-.5],t:[.62,-.3,0],c:[-.3,0],D:[.16,.52,.34],I:[.4,.98,.2],pD:[-.2,.2,.22,.6],pI:[.14,.125,.14,.1]}),et(5,{r:[0,.9,0],p:[-.08,-.56],t:[.52,.3,.18],c:[-.3,-.2],D:[-.1,.44,.44],I:[.2,1.02,.34],pD:[.98,.15,.06,-.2],pI:[-.02,.16,.1,.5]}),et(9.5,{r:[0,3.9,0],p:[-.1,-.56],t:[.5,.2,.18],c:[-.3,0],D:[-.14,.44,.44],I:[.12,1.06,.4],pD:[1.02,.15,.04,-.2],pI:[-.04,.16,.1,.5]}),et(14,{r:[0,6,0],p:[-.08,-.52],t:[.46,.3,.14],c:[-.3,0],D:[-.04,.56,.42],I:[.2,1.1,.34],pD:[.94,.16,.08,-.1],pI:[-.02,.15,.12,.4]}),et(19,{...ui,p:[-.02,-.3],t:[.3,0,0],D:[.06,1.14,.3],I:[.46,1.3,.14],pD:[.3,.14,.2,0]}),et(26,{...ui})],h:[et(0),et(3,{p:[0,-.3],t:[.16,-.2,0],D:[-.1,1.3,.34],I:[.4,1.5,.14],pD:[-.4,.3,.16,1],pI:[.3,.125,.14,0]}),et(7,{p:[.1,-.5],t:[-.52,-.24,.06],c:[-.42,.2],D:[.3,1.02,.02],I:[.24,2.26,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),et(13,{p:[.12,-.52],t:[-.66,.16,-.06],c:[-.55,-.2],D:[.3,1.14,.08],I:[.18,2.34,.3],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),et(20,{p:[.1,-.5],t:[-.5,-.1,0],c:[-.45,.1],D:[.3,.98,.02],I:[.28,2.22,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),et(27,{p:[.02,-.34],t:[.26,-.1,0],D:[.12,1.12,.24],I:[.42,1.3,.16],pD:[-.3,.17,.2,.9],pI:[.26,.125,.16,0]}),et(34)],n:[et(0),et(3,{r:[0,.8,0],p:[0,0],t:[.2,.3,0],D:[.2,1.5,.3],I:[.3,1.5,.3],pD:[.2,.6,.16,.5],pI:[.1,.6,.16,.5]}),et(6,{r:[0,3.4,0],p:[0,.06],t:[.06,.2,.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.92,1.04,.1,0],pI:[-.8,.9,.14,1]}),et(12,{r:[0,8.2,0],p:[0,.06],t:[.06,.2,-.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.94,1.06,.1,0],pI:[-.82,.92,.14,1]}),et(18,{r:[0,12,0],p:[0,.04],t:[.1,.2,0],D:[0,1.66,.56],I:[.2,1.66,.56],pD:[.66,.78,.14,.2],pI:[-.5,.62,.14,.9]}),et(27,{r:[0,Ze*2,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.3,.16,.5],pI:[.24,.36,.15,.3]})],f:[et(0),et(3.4,{r:[.14,0,0],p:[-.02,.02],t:[-.06,-.8,0],c:[0,.5],D:[-.5,1.62,.4],I:[.62,1.58,.06],pD:[-.1,.5,.14,.9],pI:[.36,.66,.12,.4]}),et(6,{r:[.78,0,0],p:[.06,.04],t:[.18,.92,0],c:[-.55,-.6],D:[.66,2.34,-.1],I:[-.2,1.24,.34],pD:[-.56,.4,.1,1],pI:[-.04,.58,.12,1]}),et(11,{r:[.86,0,0],p:[.06,.04],t:[.18,.96,0],c:[-.6,-.6],D:[.62,2.36,-.12],I:[-.22,1.22,.34],pD:[-.58,.4,.1,1],pI:[-.02,.56,.12,1]}),et(19,{r:[.34,0,0],p:[.02,.02],t:[.16,.3,0],D:[.52,1.46,.1],I:[.1,1.42,.32],pD:[-.24,.36,.15,.8],pI:[.14,.44,.14,.5]}),et(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],b:[et(0),et(3.6,{r:[.4,0,0],p:[.02,.02],t:[.5,0,0],c:[-.2,.4],D:[.46,1.3,.2],I:[.5,1.3,.2],pD:[.2,.74,.12,.6],pI:[.24,.76,.12,.6]}),et(6.2,{r:[.86,0,0],p:[.02,.06],t:[-.22,0,0],c:[-.5,.9],D:[.44,1.86,.4],I:[.48,1.88,.4],pD:[-.7,.44,.07,.7],pI:[-.66,.4,.1,.7]}),et(11,{r:[.9,0,0],p:[.02,.06],t:[-.24,0,0],c:[-.5,.9],D:[.42,1.84,.42],I:[.46,1.86,.42],pD:[-.7,.45,.07,.7],pI:[-.66,.41,.1,.7]}),et(19,{r:[.36,0,0],p:[0,.02],t:[.24,0,0],D:[.36,1.46,.36],I:[.42,1.48,.34],pD:[0,.48,.14,.6],pI:[.14,.52,.13,.5]}),et(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],a:[et(0),et(2,{r:[-.45,0,0],p:[0,.02],t:[-.1,0,0],D:[-.2,1.5,.5],I:[-.1,1.52,.5],pD:[.06,.34,.12,.7],pI:[.5,.98,.1,.3]}),et(5.4,{r:[-1.55,0,0],p:[0,.04],t:[-.14,.2,0],c:[.3,0],D:[-.24,1.8,.62],I:[-.16,1.82,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.06,1.26,.04,-.5],pI:[.3,.44,.14,.7]}),et(9,{r:[-2.45,0,0],p:[0,.04],t:[-.06,.2,0],c:[.35,0],D:[-.2,1.78,.62],I:[-.12,1.8,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.04,.9,.05,-.2],pI:[.1,.34,.14,.8]}),et(15,{r:[-4,0,0],t:[.34,0,0],c:[.1,0],D:[.36,1.36,.26],I:[.4,1.38,.26],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]}),et(24,{r:[-Ze,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.28,.16,.4],pI:[.24,.34,.15,.3]}),et(30,{r:[-Ze,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.24,.16,.4],pI:[.24,.3,.15,.3]})],v:[et(0),et(5,{r:[0,.6,0],p:[0,.1],t:[.3,0,0],c:[.35,0],D:[.24,1.7,-.02],I:[.28,1.66,-.02],pD:[.22,.8,.1,.4],pI:[.26,.8,.1,.4]}),et(9,{r:[0,4,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),et(17,{r:[0,16,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),et(24,{r:[0,Ze*3,0],p:[0,0],t:[.16,0,0],D:[.02,1.7,.54],I:[.2,1.72,.52],pD:[-.06,.16,.14,.5],pI:[.16,.2,.14,.3]}),et(34,{r:[0,Ze*3,0],p:[0,-.02],t:[.16,0,0],D:[.1,1.6,.46],I:[.3,1.62,.42],pD:[-.1,.2,.16,.4],pI:[.22,.28,.15,.2]})],x:[et(0),et(6,{r:[0,-.75,0],p:[-.18,-.3],t:[-.04,-.7,.05],c:[0,.9],D:[-.62,1.62,.34],I:[.44,1.46,.16],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.1]}),et(9,{r:[0,3.4,0],p:[.1,.02],t:[-.22,.1,0],c:[-.1,0],D:[0,2.36,.1],I:[.06,2.3,.14],pD:[-.1,.4,.14,.8],pI:[.24,.6,.13,.4]},{y:26}),et(11.4,{...ui,p:[.24,0],t:[.1,.1,0],c:[-.2,0],D:[.52,2.22,.03],I:[.54,2.2,.05],pD:[-.3,.34,.16,.9],pI:[.46,.34,.17,-.1]},{y:16}),et(13,{...ui,p:[.36,-.38],t:[.86,.05,0],c:[-.4,0],D:[1,.92,.02],I:[1.02,.92,.02],pD:[-.54,.19,.18,.6],pI:[.56,.125,.2,0]}),et(19,{...ui,p:[.34,-.36],t:[.8,.05,0],c:[-.4,0],D:[.96,.86,.02],I:[.98,.86,.02],pD:[-.52,.19,.18,.6],pI:[.54,.125,.2,0]}),et(30,{...ui,p:[.14,-.18],t:[.36,-.1,0],D:[.6,1.1,.08],I:[.62,1.12,.08],pD:[-.4,.16,.18,.3],pI:[.4,.125,.18,0]}),et(44,{...ui})],y:[et(0),et(5,{p:[.02,-.44],t:[.46,-.8,.12],c:[-.1,.6],D:[-.22,.78,.32],I:[.46,1.3,.1],pD:[-.24,.14,.18,.2],pI:[.28,.125,.18,0]}),et(8,{r:[0,.9,0],p:[.06,-.1],t:[.1,.3,0],c:[-.3,0],D:[.5,1.5,.04],I:[.1,1.3,.34],pD:[-.24,.18,.18,.6],pI:[.26,.14,.17,.2]},{y:4}),et(11,{r:[0,3.6,0],p:[.06,.06],t:[-.16,.7,-.1],c:[-.5,-.2],D:[.24,2.58,0],I:[-.14,1.14,.32],eD:[.4,0,1],pD:[-.2,.18,.12,1.05],pI:[.4,1,.08,.4]},{y:36}),et(17,{...ui,p:[.04,.06],t:[-.18,.8,-.1],c:[-.52,-.3],D:[.16,2.6,.02],I:[-.14,1.1,.32],eD:[.4,0,1],pD:[-.16,.16,.12,1.05],pI:[.36,.94,.08,.4]},{y:58}),et(26,{...ui,p:[0,.02],t:[.06,.2,0],D:[.1,1.96,.44],I:[.16,1.6,.5],pD:[-.1,.2,.16,.5],pI:[.22,.34,.15,.3]},{y:26}),et(32,{...ui,p:[0,-.34],t:[.36,0,0],D:[.2,1.2,.34],I:[.44,1.3,.28],pD:[-.18,.125,.19,0],pI:[.24,.125,.18,0]}),et(42,{...ui})],z:[et(0),et(5,{p:[-.02,-.5],t:[.7,-.4,0],c:[-.3,0],D:[.24,.56,.3],I:[.34,.6,.26],pD:[-.3,.16,.22,.5],pI:[.1,.125,.16,.1]}),et(8,{r:[-.95,1.6,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.58,-.2],pI:[.86,1.02,.58,-.2]},{y:-4}),et(14,{r:[-1.05,7.4,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.6,-.2],pI:[.86,1.02,.6,-.2]},{y:-4}),et(20,{r:[-.9,11.8,0],p:[0,-.44],t:[-.06,0,0],c:[.35,0],D:[-.4,1.1,.44],I:[-.4,1.1,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.8,.92,.44,-.1],pI:[.8,.92,.44,-.1]},{y:-4}),et(27,{r:[-.2,Ze*2,0],p:[0,-.42],t:[.4,0,0],D:[-.06,.8,.36],I:[.2,.96,.3],pD:[.1,.2,.2,0],pI:[.24,.18,.18,0]}),et(34,{r:[0,Ze*2,0],p:[0,-.24],t:[.24,-.1,0],D:[.2,1.2,.24],I:[.48,1.34,.14]}),et(42,{r:[0,Ze*2,0]})],s1:[et(0),et(4,{p:[-.02,-.05],t:[-.06,-.24,0],c:[.1,-.3],D:[.27,1.7,.06],I:[.05,1.02,.34],eD:[.2,-1,.7]}),et(8,{p:[-.02,-.07],t:[-.14,-.28,.05],c:[-.1,-.3],D:[.25,1.76,.07],I:[.05,1.02,.34],eD:[.2,-1,.7]}),et(11,{p:[-.1,-.14],t:[-.1,-.8,0],c:[0,.3],D:[-.34,1.7,.34],I:[.4,1.4,.16],pI:[.36,.2,.17,-.2]}),et(14,{p:[.2,-.18],t:[.24,.8,0],c:[0,-.4],D:[1.06,1.72,-.08],I:[-.06,1.12,.36],pD:[-.44,.2,.18,.6],pI:[.48,.125,.18,0]}),et(22,{p:[.17,-.15],t:[.16,.7,0],c:[-.1,-.4],D:[1,1.74,-.06],I:[-.02,1.08,.36],pD:[-.42,.19,.18,.5],pI:[.46,.125,.18,0]}),et(40)],s3:[et(0),et(2,{p:[.02,-.4],t:[.4,-.6,.1],D:[-.14,.86,.28],I:[.44,1.3,.1]}),et(5,{r:[0,2.4,0],p:[.04,.04],t:[-.12,.5,-.08],c:[-.5,-.2],D:[.2,2.6,0],I:[-.1,1.14,.32],eD:[.4,0,1],pD:[-.1,.1,.1,1.1],pI:[.4,1.04,.08,.4]}),et(12,{r:[0,11.5,0],p:[.04,.05],t:[-.1,.5,-.08],c:[-.52,-.2],D:[.12,2.62,.02],I:[-.1,1.12,.32],eD:[.4,0,1],pD:[-.06,.08,.08,1.1],pI:[.38,1.02,.08,.4]}),et(20,{r:[0,Ze*3,0],p:[.04,.05],t:[-.14,.4,-.05],c:[-.5,-.2],D:[.14,2.6,.04],I:[-.06,1.16,.34],eD:[.4,0,1],pD:[-.08,.14,.1,1],pI:[.32,.84,.1,.4]}),et(30,{r:[0,Ze*3,0],p:[0,.02],t:[.08,.1,0],D:[.04,2.04,.46],I:[.14,1.8,.52],pD:[-.1,.24,.15,.6],pI:[.24,.42,.14,.3]}),et(42,{r:[0,Ze*3,0],p:[0,.02],t:[.14,-.05,0],D:[-.02,1.9,.5],I:[.18,1.94,.48],pD:[-.1,.2,.16,.4],pI:[.24,.28,.15,.2]})],s4:[et(0),et(6,{r:[0,-.5,0],p:[0,-.1],t:[.06,.3,0],D:[.24,1.3,.22],I:[.3,1.3,.24],pI:[.24,.18,.17,.1]}),et(12,{p:[-.06,-.05],t:[-.26,.56,.16],c:[-.06,-.62],D:[.7,2.06,.04],I:[.26,1.86,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),et(20,{p:[-.07,-.05],t:[-.3,.56,.18],c:[-.12,-.62],D:[.7,2.08,.04],I:[.28,1.9,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),et(32,{p:[-.05,-.05],t:[-.22,.5,.14],c:[-.02,-.6],D:[.66,1.98,.06],I:[.22,1.6,.38],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.28,.17,.19,.4]}),et(42)],U:[et(0),et(5,{p:[0,-.24],t:[.3,0,0],c:[.1,0],D:[-.1,1,.52],I:[-.06,1,.52],pD:[-.18,.125,.2,0],pI:[.2,.125,.2,0]}),et(12,{p:[0,.02],t:[-.16,0,0],c:[-.34,0],D:[.1,2.36,.44],I:[.12,2.36,.44],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.18,.17,.5],pI:[.16,.18,.17,.5]}),et(18,{p:[-.02,.05],t:[-.3,0,0],c:[-.42,0],D:[.02,2.5,.3],I:[.04,2.5,.3],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.22,.17,.7],pI:[.16,.22,.17,.7]}),et(22,{p:[.14,-.4],t:[.72,0,0],c:[-.34,0],D:[.76,.86,.3],I:[.78,.86,.3],pD:[-.4,.18,.2,.5],pI:[.4,.125,.2,0]}),et(46,{p:[.12,-.36],t:[.62,0,0],c:[-.4,0],D:[.7,.9,.32],I:[.72,.9,.32],pD:[-.38,.17,.2,.4],pI:[.38,.125,.2,0]}),et(66,{p:[-.02,-.04],t:[-.04,-.2,0],c:[-.04,-.2],D:[.04,1.1,.26],I:[.3,1.44,.02],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),et(86)]},rv=i=>{let t=i/6.2,e=t*Math.PI,n=(t%2+2)%2,s=n<1?n:2-n,r=s*s*(3-2*s),a=.38,o=d=>Zn(Math.PI*d),c=n<1,l=ye(a,-a,r),u=-l;return ct({p:[-.02,-.05-.02*Math.abs(Zn(e))],t:[.2,Zn(e)*.14,0],c:[.14,0],D:[.1+Zn(e)*.05,1.06,.24],I:[.33,2.2+Zn(e)*.02,.06],eI:[.1,0,1],eD:[-1,-.2,.5],pD:[l,c?.125:.21,.12,c?0:.85*(1-.35*o(s))],pI:[u,c?.21:.125,.12,c?.85*(1-.35*o(s)):0]})},av=[et(28,{p:[0,-.06],t:[.1,0,0],c:[.1,0],D:[.12,1.1,.24],I:[.33,2.2,.06],eI:[.1,0,1]}),et(33,{r:[0,-3.6,0],p:[0,.02],t:[0,0,0],D:[.14,1.44,-.06],I:[.18,1.46,-.06],pD:[-.02,.16,.06,.6],pI:[.05,.2,.06,.6]}),et(37,{r:[0,-Ze,0],p:[.04,.05],t:[-.3,.3,.08],c:[-.1,-.3],D:[-.24,1.3,.5],I:[.4,2.46,.06],eI:[.1,0,1],pD:[.9,.72,.06,.2],pI:[-.02,.22,.1,.9]}),et(44,{r:[0,-Ze,0]})];function lu(i,t){let e=0;for(;e<i.length-1&&t>=i[e+1].t;)e++;let n=i[e],s=i[Math.min(e+1,i.length-1)];if(n===s||t<=n.t)return[n.q,n.y||0];let r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s.t-n.t,c=(t-n.t)/o,l=c*c,u=l*c,d=2*u-3*l+1,f=u-2*l+c,h=3*l-2*u,m=u-l,x=(p,v,M,_)=>{let b=(M-p)/Math.max(.01,s.t-r.t)*o*.75,S=(_-v)/Math.max(.01,a.t-n.t)*o*.75,T=(M-v)*(v-p)<=0?0:b,y=(_-M)*(M-v)<=0?0:S;return d*v+f*T+h*M+m*y},g={};for(let p of r0)g[p]=n.q[p].map((v,M)=>x(r.q[p][M],v,s.q[p][M],a.q[p][M]));return[g,x(r.y||0,n.y||0,s.y||0,a.y||0)]}var ov=Qd(ct,fu),s0={},cv=i=>Math.round(i/Ze)*Ze;function lv(i,t){let e=t.a,n=t.z,s=t.d,r=[{t:0,q:ml}],[a,o,c,l]=i,u=(m,x)=>r.push({t:x.u||m,q:ct(x),y:x.y||0});a&&u(t.cg||Math.max(1.4,e*.55),a),o.pre&&r.push({t:(r[r.length-1].t+e)/2+.4,q:ct({...o,...o.pre}),y:o.y||0}),u(e+.4,o);let d=c||o;u(Math.max(n,e+1.6),d),l&&u(n+(s-n)*.5,l);let f=l||d,h=(f.r||[0,0,0]).map(cv);return r.push({t:s,q:t.aire||t.sube?{...c0,r:h}:ct({r:h}),y:0}),r}var hv={juanse:sv};function pu(i,t,e,n){let s=ov[i];if(s){let o=s[t];if(!o||!n)return null;if(typeof o=="function"){let c=o(e,n),l=e>(n.d||99)-8?fi(n.d-8,n.d,e):0;return[Ys(c,ml,l),0]}return lu(s0[i+t]||(s0[i+t]=lv(o,n)),e)}let r=hv[i];if(!r)return null;if(i==="juanse"&&t==="s2")return e<28?[rv(e),0,1]:[...lu(av,e),1];let a=r[t];return a?lu(a,e):null}var pl=class{constructor(t,e=10,n=13,s=3){this.N=n,this.S=s,this.m=e;let r=e*(n*s+1)*2;this.pos=new Float32Array(r*3),this.col=new Float32Array(r*4),this.g=new me,this.g.setAttribute("position",new xe(this.pos,3).setUsage(Vi)),this.g.setAttribute("col",new xe(this.col,4).setUsage(Vi)),this.ix=new Uint16Array(e*n*s*6),this.g.setIndex(new xe(this.ix,1).setUsage(Vi)),this.q=new Qt(this.g,new Ie({transparent:!0,depthWrite:!1,side:be,blending:Ai,blendSrc:Qn,blendDst:Gi,vertexShader:"attribute vec4 col;varying vec4 k;varying float b;void main(){k=col;b=position.z;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 k;void main(){gl_FragColor=vec4(k.rgb*k.a,k.a*.35);}"})),this.q.frustumCulled=!1,this.q.renderOrder=7,t.add(this.q),this.h=new Map}punto(t,e,n,s,r){let a=this.h.get(t);a||this.h.set(t,a=[]);let o=a[0];o&&Math.hypot(e.x-o.x,e.y-o.y)>140&&(a.length=0),a.unshift({x:e.x,y:e.y,z:e.z,f:n,c:s,w:r,t:0}),a.length>this.N&&(a.length=this.N)}vacia(){this.h.clear()}pasa(t){let e=0,n=0,s=0;for(let[r,a]of this.h){for(let l of a)l.t+=t;for(;a.length&&a[a.length-1].t>.17;)a.pop();if(a.length<3||s>=this.m||!a.some(l=>l.f>.05))continue;s++;let o=(a.length-1)*this.S,c=e;for(let l=0;l<=o;l++){let u=l/this.S,d=Math.min(a.length-2,u|0),f=u-d,h=a[Math.max(0,d-1)],m=a[d],x=a[d+1],g=a[Math.min(a.length-1,d+2)],p=(R,F,D,U)=>.5*(2*F+(D-R)*f+(2*R-5*F+4*D-U)*f*f+(3*F-R-3*D+U)*f*f*f),v=(R,F,D,U)=>.5*(D-R+2*(2*R-5*F+4*D-U)*f+3*(3*F-R-3*D+U)*f*f),M=p(h.x,m.x,x.x,g.x),_=p(h.y,m.y,x.y,g.y),b=ye(m.z,x.z,f),S=v(h.x,m.x,x.x,g.x),T=v(h.y,m.y,x.y,g.y),y=Math.hypot(S,T)||1;S/=y,T/=y;let w=ye(m.t,x.t,f)/.17,E=ye(m.f,x.f,f)*Math.pow(1-Gr(w),1.4)*Gr(l/2.2),C=m.w*(1-Gr(w)*.75);for(let R of[-1,1]){let F=e*3,D=e*4;this.pos[F]=M-T*C*R,this.pos[F+1]=_+S*C*R,this.pos[F+2]=b;let U=m.c,k=R>0?.55:0;this.col[D]=U[0]*(1-k)+2.2*k,this.col[D+1]=U[1]*(1-k)+2.1*k,this.col[D+2]=U[2]*(1-k)+1.9*k,this.col[D+3]=E*(R>0?.85:.12),e++}if(l<o){let R=e-2;this.ix.set([R,R+1,R+2,R+1,R+3,R+2],n),n+=6}}}this.g.setDrawRange(0,n),n&&(this.g.attributes.position.needsUpdate=this.g.attributes.col.needsUpdate=this.g.index.needsUpdate=!0),this.q.visible=n>0}};var uv=[{n:"baja",dpr:1,ms:0,fo:.6,mi:4,sm:1024},{n:"media",dpr:1.5,ms:2,fo:.7,mi:5,sm:1024},{n:"alta",dpr:2,ms:4,fo:.85,mi:6,sm:2048}],Di=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Un=(i,t,e)=>Math.max(t,Math.min(e,i)),K=()=>Math.random(),h0={juanse:"#ff9a3a",agus:"#ff4f9a",nacho:"#ffe2ae",benja:"#a6ff7a",alfre:"#ff6a2a",mateo:"#7fe0ff"},Xe=ol.chapa,qe=null,di={},u0="chapa",f0={},ke=null,Vr=null,Fn,Sn,Jn,ne,gl,ot,ja,Hr,mu,js,xl=1,vl=1,Za=1,Zs=1,ue=0,gu="",d0,_l=[],p0="",fv={},Cn=0,bs=0,Ms=0,Xi=0,dv=null,Ja=[],$a=[],qi=0,pv={},yl=[],Js={n:0,s:0,q:0},mv=[],xu=!1,vu=!1,Ka=new N(.05,.1,-1),g0={listo:()=>xu&&!vu,async prepara(i,t){mu=t,f0=t.fondos||{},Hr=i,d0=mu.atlas;let e=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,n=+new URLSearchParams(location.search).get("q");n>=1&&n<=3||(n=e?2:3),js={...uv[n-1]},Fn=new el({canvas:Hr,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Fn.toneMapping=Hn,Fn.shadowMap.enabled=!0,Fn.shadowMap.type=Os,Fn.info.autoReset=!1,Hr.addEventListener("webglcontextlost",s=>{s.preventDefault(),vu=!0}),Hr.addEventListener("webglcontextrestored",()=>{vu=!1}),Sn=new Rs,Jn=new fn(50,1,20,16e3),Jn.matrixAutoUpdate=!0,this.cielo=wd(),this.cielo.layers.set(1),this.mar=Ad(),this.mar.layers.set(1),Sn.add(this.cielo,this.mar),Qh(ol.chapa),ne=Rd(Sn,js),gl=new cl(mu.img,Sn),ot=new hl(Sn),ja=new fl(Fn,js);try{let s=new Ya(Sn);await Ya.carga("mod/",["agus","juanse","nacho","benja","alfre","mateo"]),ke=s,Vr=new pl(Sn,14)}catch(s){console.warn("gente",s)}Sn.fog=null,this.tema("chapa");{let s=new Fe;for(let r=0;r<7;r++){let a=r*.9;s.palo("liso",r%2?"#5b3a27":"#7a5033",4,3,46,Math.cos(a)*8,10,-26+Math.sin(a)*8,{rx:Math.sin(a)*1,rz:-Math.cos(a)*1})}for(let r=0;r<11;r++){let a=r*.571,o=new Si(6.5,0);o.translate(Math.cos(a)*27,2,-26+Math.sin(a)*20),s.mete("chato",o,["#8a7a72","#6d6068","#a08c7c"][r%3])}ne.fogon=new we,s.cierra(ne.M,0,ne.fogon),Sn.add(ne.fogon)}this.mide(),xu=!0},mide(){if(!Fn)return;let i=innerWidth,t=innerHeight;Za=Math.min(js.dpr,devicePixelRatio||1)*Zs,xl=Math.max(2,Math.round(i*Za)),vl=Math.max(2,Math.round(t*Za)),Fn.setPixelRatio(1),Fn.setSize(xl,vl,!1),Hr.style.width=i+"px",Hr.style.height=t+"px",ja.mide(xl,vl)},calidad:()=>js.n+" "+Math.round(Zs*100)+"%",info:()=>({...Fn.info.render,prog:Fn.info.programs.length,geo:Fn.info.memory.geometries,tex:Fn.info.memory.textures,fx:ot.v.length,w:xl,h:vl}),reinicia(){ot&&(ot.v.length=0),ke&&ke.vacia(),Vr&&Vr.vacia(),yl=[],mv=[],Cn=bs=Ms=Xi=0,Ja=[],$a=[],dv=null,pv={},fv={}},sacude(i){Cn=Math.max(Cn,i)},tema(i){if(u0=i,Xe=ol[i],Qh(Xe),ne.amb.color.set(Xe.amb[0]),ne.amb.groundColor.set(Xe.amb[1]),ne.sol.color.set(Xe.sol[0]),ne.sol0.color.set(Xe.sol[0]),ne.con.color.set(Xe.con[0]),ot.pol=Xe.pol,ja.fi.uniforms.br.value=Xe.br,i!=="chapa"&&!di[i]){for(let n in di){let s=di[n];for(let r of[s.K.F,s.pg,...Object.values(s.is)])r&&(Sn.remove(r),r.traverse(a=>{a.geometry&&a.geometry.dispose();let o=a.material?Array.isArray(a.material)?a.material:[a.material]:[];for(let c of o)Object.values(ne.M).includes(c)||(c.map&&c.map.dispose(),c.dispose())}));delete di[n]}let e=di[i]=eu[i](ne.M,f0.origen);e.is={},Sn.add(e.K.F)}qe=i==="chapa"?null:di[i],ne.fondo.visible=!qe;for(let e in di)di[e].K.F.visible=di[e]===qe;let t=qe?qe.K.luces:ne.luces;for(let e of t)e.y0=e.y0===void 0?e.p.y:e.y0;this.lu=t,ae.luces.value=Array.from({length:6},(e,n)=>t[n]?t[n].p:new re),ae.luzC.value=Array.from({length:6},(e,n)=>t[n]?new N(t[n].c.r,t[n].c.g,t[n].c.b).multiplyScalar(2.2):new N)},pon(i,t,e="chapa"){e!=="chapa"&&!eu[e]&&(e="chapa");let n=e+i+(t?t.m:"");if(gu===n)return;gu=n,u0!==e&&this.tema(e);let s=i==="isla";for(let c in ne.islas)ne.islas[c].visible=!1;ne.playa.visible=!s&&!qe,ne.fogon.visible=i==="menu";for(let c in di){let l=di[c];for(let u in l.is)l.is[u].visible=!1;l.pg&&(l.pg.visible=!1)}qe?(s?(qe.is[t.m]||Sn.add(qe.is[t.m]=qe.isla(t.m)),qe.is[t.m].visible=!0):qe.pg||Sn.add(qe.pg=qe.playa()),qe.pg&&(qe.pg.visible=!s)):s&&(ne.isla(t.m).visible=!0);let r=qe?qe.K.F:ne.fondo,a=s?-34:0;ae.mar.value=s?Xe.mi:Xe.mp,ae.playa.value=s||Xe.modo?-9999:-253,r.position.y=a;for(let c of this.lu)c.p.y=c.y0+a;ne.velero.position.y=ae.mar.value-ne.fondo.position.y+4,ne.sol.shadow.needsUpdate=!0;let o=s?e+JSON.stringify(t.pl):"";if(o!==p0){for(let c of _l)Sn.remove(c),c.traverse(l=>l.geometry&&l.geometry.dispose());_l=s?t.pl.map((c,l)=>{let u=qe?qe.tabla(c.w,l):rl(ne.M,c.w,l);return u.position.set(c.x,c.y,-15),u.userData=c,Sn.add(u),u}):[],p0=o}},lente(i,t,e,n,s,r,a){let o=Un((n-r)*.5/a,.062,.185);Ka.set(.05,Di(Ka.y/-Ka.z,o,Ka.z?3:999,.03),-1),ae.LUNA.value.copy(Ka).normalize();let c=20,l=16e3,u=c/a;Jn.position.set(s,r,a),Jn.rotation.set(0,0,0),Jn.updateMatrixWorld(!0),Jn.projectionMatrix.makePerspective((i-s)*u,(t-s)*u,(n-r)*u,(e-r)*u,c,l,Jn.coordinateSystem),Jn.projectionMatrixInverse.copy(Jn.projectionMatrix).invert();let d=this.cielo.material.uniforms;d.ip.value.multiplyMatrices(Jn.matrixWorld,Jn.projectionMatrixInverse),d.ojo.value.copy(Jn.position)},luz(i,t,e,n,s,r,a){$a.push({x:i,y:t,z:e,c:Ut(n),i:s,r,t:0,d:a||.25})},ficha(i,t,e,n,s,r,a={}){let o=(d0[i]||{})[t];if(!o)return;let c=o[(e%o.length+o.length)%o.length];gl.pone(c,n,s,r,a)},aro(i,t,e){Ja.push({x:i,y:t,t:0,f:e})},termina(i,t){let e=t.lento?.35:1;ue+=i,ae.t.value=ue,ot.paso(i*(t.lento?.45:1),t.suelo),$a=$a.filter(o=>(o.t+=i)<o.d);let n=[];for(let o of $a){let c=Math.pow(1-o.t/o.d,1.6);n.push([o.x,o.y,o.z,o.r,o.c,o.i*c])}for(let o of t.fijas||[])n.push(o);n.sort((o,c)=>c[5]-o[5]);for(let o=0;o<6;o++){let c=n[o];c?(Ga.value[o].set(c[0],c[1],c[2],c[3]),Or.value[o].set(c[4][0]*c[5]*.5,c[4][1]*c[5]*.5,c[4][2]*c[5]*.5)):Or.value[o].set(0,0,0)}ne.pt.forEach((o,c)=>{let l=n[c];l?(o.position.set(l[0],l[1],l[2]+16),o.color.setRGB(l[4][0],l[4][1],l[4][2]),o.distance=l[3]*1.5,o.decay=1.1,o.intensity=l[5]*62):o.intensity=0});let s=Ms>0;Xi=s?1:Di(Xi,t.oscu||0,t.oscu?16:5,i);let r=s?.1:1-.74*Xi;if(ae.dim.value=s?.05:1-.8*Xi,ne.amb.intensity=Xe.amb[2]*r,ne.sol.intensity=ne.sol0.intensity=Xe.sol[1]*(1-.85*Xi),ne.con.intensity=Xe.con[1]*r,s?Br.value.set(1.05,1.05,1.1,1):Br.value.set(r*Xe.to[0],r*Xe.to[1],r*1.04*Xe.to[2],1-.6*Xi),Va.value=1+Xi,qe)qe.anima(ue,i,t,ot,qe.K.F.position.y);else{ne.bola.rotation.y=ue*.3,ne.bola.material.emissiveIntensity=.75+.12*Math.sin(ue*2.2);{let o=new ce,c=new dn,l=new N,u=new N;qi=Di(qi,t.fiesta||0,3,i);for(let d=0;d<8;d++){let f=d<2,h=d%2?1:-1,m=f?h*18:(d-4.5)*8.5,x=f?30:24,g=f?6:10+d%3*3,p=f?h*(1.15+.5*qi*-1):0;for(let v=0;v<10;v++){let M=f?6.4-v*.42:6-v*.45;f?(p=h*(1.25-.95*Math.min(1,v*.16)*(1+.35*qi))+Math.sin(ue*(1.6+qi*5)-v*.55+d)*(.35+.35*qi),m+=Math.sin(p)*8.2,x+=Math.cos(p)*8.2):(m+=Math.sin(ue*1.7+v*.7+d*1.3)*1.6,x-=6.4,g+=1.1+Math.sin(ue*1.3+v*.5+d)*.8);let _=f&&v===9?2.1:1;l.setScalar(M*_),o.compose(u.set(m,x,g),c,l),ne.ten.setMatrixAt(d*10+v,o)}}ne.ten.instanceMatrix.needsUpdate=!0,ne.calG.rotation.z=Math.sin(ue*1.1)*.05+Math.sin(ue*9)*.05*qi,ne.calG.position.y=ne.cal[1]+Math.abs(Math.sin(ue*6))*9*qi,ne.calG.scale.setScalar(1.12+.08*qi)}{let o=new ce,c=new dn,l=new vn,u=new N,d=new N;for(let f=0;f<9;f++){let h=ue*(.1+.01*f)+f*1.7,m=300+f*46;l.set(0,-h+1.57,.2),c.setFromEuler(l);let x=.5+.12*(f%3);ne.gav.setMatrixAt(f,o.compose(u.set(-120+Math.cos(h)*m*1.5,300+f*17+Math.sin(h*2)*24,-900+Math.sin(h)*m),c,d.setScalar(x)))}ne.gav.instanceMatrix.needsUpdate=!0}ne.velero.position.x=-420+ue*7%1500,ne.velero.rotation.z=Math.sin(ue*.8)*.03,K()<i*3&&!t.quieto&&ot.nace({k:"humo",no:1,x:ne.humo[0],y:ne.humo[1]+ne.fondo.position.y,z:ne.humo[2],sx:10,cr:3.4,vx:12,vy:26,d:4,c:[.32,.22,.3],a:.3})}for(let o of _l){let c=o.userData;c.h=Di(c.h||0,c.pi?-3.4:0,c.pi?22:7,i),o.position.y=c.y+c.h*0,o.rotation.z=c.gz=Di(c.gz||0,(c.pi||0)*-.02,9,i),c.pi=0}gl.sube(),ot.sube(),Vr&&Vr.pasa(i),ke&&ke.termina(i),bs=Math.max(0,bs-i*4.5),Ms=Math.max(0,Ms-i),Cn=Math.max(0,Cn-i*40);let a=ja.fi.uniforms;Ja=Ja.filter(o=>(o.t+=i)<.5);for(let o=0;o<3;o++){let c=Ja[o],l=a.on.value[o];if(c&&t.aPant){let u=t.aPant(c.x,c.y),d=c.t/.5;l.set(u[0],u[1],d*.62,c.f*(1-d))}else l.w=0}if(a.fl.value=bs,a.imp.value=Ms>0?1:0,a.cro.value=8e-4+Math.min(.012,Cn*6e-4),a.ex.value=t.ex||Xe.ex,Fn.info.reset(),ja.dibuja(Sn,Jn,(t.bo===void 0?1.15:t.bo)*Za+Xi*1.6*Za),gl.limpia(),Js.s+=i,Js.n++,Js.s>1.6){let o=Js.n/Js.s;document.visibilityState==="visible"&&!this.fija&&(gu!=="chapamenu"&&(this.corto=o<23&&Zs<=.56?(this.corto||0)+1:0),o<48&&Zs>.55&&(Zs=Math.max(.55,Zs-.12),Zs<.8&&js.ms>2&&(js.ms=2),this.mide())),Js.s=Js.n=0}},cuadro(i,t){let{dt:e,M:n,cam:s}=t;ke&&ke.empieza(),this.pon(i.plano?"plano":"isla",t.mm,t.esc);let r=(h,m)=>{let x=i.plano||Math.abs(h)<t.mm.m?0:-9999;for(let g of t.mm.pl)m>=g.y-16&&Math.abs(h-g.x)<g.w/2&&(x=Math.max(x,g.y));return x};t.sue=r;let a=s.H/s.z,o=s.W/s.z,c=1.42*Math.max(o*.95,a*.62);this.lente(s.x0-s.sx/s.z,s.x0-s.sx/s.z+o,(s.Y0-s.H)/s.z,s.Y0/s.z,s.cx,Un(s.cy+66,112,330),c);let l=[],u=i.cong>0,d=0;[...i.P].sort((h,m)=>(h.e==="a")-(m.e==="a")||m.i-h.i).forEach((h,m)=>{n.vivo(h)&&this.pers(i,h,t,m,l)});for(let h of i.T)this.cosa(i,h,t,l);if(i.or){let h=i.or,m=h.y+Math.sin(ue*3)*3,x=h.sl>0?1.25:1;ot.ya("brillo",h.x,m,4,64*x,64*x,[.9,.35,1.3],.75),ot.ya("orbe",h.x,m,5,20*x,20*x,[1,1,1],1,{no:1});for(let g=0;g<3;g++){let p=ue*2.4+g*2.094;ot.ya("brillo",h.x+Math.cos(p)*30,m+Math.sin(p)*13,5+Math.sin(p)*20,7,7,Ut(["#ff7ac0","#ffd44a","#6ef0ff"][g],2.4),1)}K()<e*22&&ot.nace({k:"brillo",x:h.x+K()*50-25,y:m+K()*50-25,sx:3,vy:24,d:.7,c:Ut("#e0a8ff",2.6)}),l.push([h.x,m,24,300,Ut("#c98aff"),1.5])}(Ms>0||i.fase==="fronda")&&(d=1),u&&(d=.7),Xe.modo!==3&&K()<e*(Xe.pol?3:9)&&ot.nace({k:"humo",no:1,x:s.x0-40+K()*o*.6,y:(i.plano?4:2)+K()*8,z:-60*K(),sx:16,cr:2,vx:90,vy:5,d:1.6,c:[.85,.58,.42],a:.1}),this.termina(e,{oscu:u||t.cinta?1:0,fijas:l,suelo:r,fiesta:d,lento:t.lento,aPant:(h,m)=>[((h-s.x0)*s.z+s.sx)/s.W,1-(s.Y0-m*s.z)/s.H]})},pers(i,t,e,n,s){let{dt:r,M:a,pose:o,RID:c,LIN:l}=e,[u,d,f]=o(t),h=yl[t.i]=yl[t.i]||{sy:1,vy:0,le:0,d:t.d,e:"",g:"",aire:0,y:t.y,pa:0,hv:0},m=Math.hypot(t.vx,t.vy),x=c[t.id].c,g=t.x,p=t.y,v=e.sue(t.x,t.y),M=t.y<=v+1.5;h.aire&&M&&t.e!=="l"&&(h.vy=-Un(Math.abs(h.uy||0)*.55,1.4,5.5)),!h.aire&&!M&&t.vy>3&&(h.vy=4.2),t.e==="a"&&(h.e!=="a"||h.g!==t.g||t.t<h.t)&&(h.vy=-2.2),t.sl>0&&t.e==="h"&&(h.vy=Math.min(h.vy,-1.4));let _=t.e==="s"||t.e==="cl"?1+Un(Math.abs(t.vy)*.01,0,.09):t.e==="a"&&a.M(t,t.g)&&t.t>=a.M(t,t.g).a-1&&t.t<=a.M(t,t.g).z?1.03:1;h.vy+=((_-h.sy)*190-h.vy*15)*r,h.sy=Un(h.sy+h.vy*r,.72,1.26),h.uy=t.vy,h.aire=M?0:1;let b=t.e==="c"?Un(t.vx*.028*t.d,-.1,.13):t.e==="s"?Un(t.vx*.016*t.d,-.1,.1):t.e==="h"||t.e==="ma"?-.1:0;h.le=Di(h.le,b,14,r),h.d=Math.abs(t.d-h.d)<.03?t.d:Di(h.d,t.d,t.e==="c"||t.e==="q"?15:26,r);let S=h.d,T,y,w=0,E=0,C=g,R=p+(t.e==="p"?-2:0),F=h.sy,D=h.le,U=(f||0)*t.d,k=t.e==="a"?a.M(t,t.g):null;if((t.e==="q"||t.e==="g")&&(F*=1+.011*Math.sin(ue*3.1+t.i*1.7)),t.e==="q"&&(D+=.012*Math.sin(ue*1.5+t.i*2)),t.e==="bo"||t.e,t.e==="c"&&M&&m>2.2&&(h.pa+=m*r*60,h.pa>(ke?46:34))){h.pa=0;for(let O=0;O<2;O++)ot.nace({k:"humo",no:1,x:g-t.d*12,y:p+3,z:8+K()*8,sx:7+K()*5,cr:1.5,vx:-t.d*(20+K()*40),vy:14+K()*20,ro:.95,d:.5,c:[.82,.56,.4],a:.5})}if(t.e==="a"&&k){if((h.e!=="a"||h.g!==t.g||t.t<h.t)&&(h.taj=0),k.gira&&t.t>k.a&&t.t<k.z){let L=Math.cos(t.t*.55);S=t.d*(Math.abs(L)<.06?.06*(L<0?-1:1):L),t.t%3===0&&ot.nace({k:"tajo",x:g,y:p+44+K()*16-8,z:9,sx:56,sy:22,r:K()*.4-.2+(K()<.5?3.14:0),vx:t.vx*30,vy:t.vy*30,d:.22,c:Ut(x,1.6),a:.9})}if(t.g==="b"&&(S=-t.d),k.cg&&t.ca>0&&t.t<=k.cg){let L=t.ca/54;if(y="#ffd9a0",w=(t.ca>>2)%2?.35+L*.3:.12,ot.ya("aura",g,p+58,-4,46+L*16,78+L*26,Ut(x,1.1+L*1.6),.85,{se:t.i}),ot.ya("brillo",g,p+46,-6,70+L*50,70+L*50,Ut("#ffb04a",.8+L),.6),s.push([g,p+40,40,240,Ut("#ffb04a"),.7+L*1.4]),K()<.5){let V=K()*6.28;ot.nace({k:"chispa",x:g+Math.cos(V)*70,y:p+46+Math.sin(V)*70,z:8,sx:9,sy:1.6,vx:-Math.cos(V)*240,vy:-Math.sin(V)*240,d:.24,c:Ut("#ffd9a0",2.4)})}}if(k.lag&&t.t<k.lag+3&&t.t>4){y=t.t%4<2?"#6ef0ff":"#ff4fd8",w=.7,T=.55;for(let L=0;L<2;L++)ot.ya("pedazo",g+K()*70-35,p+K()*90,10,3+K()*14,2,Ut(L?"#6ef0ff":"#ff4fd8",2),.9)}if(!h.taj&&t.t>=k.a&&!k.gira&&!k.tira&&!k.lluvia&&!k.agarre&&k.x&&t.sl<=0){h.taj=1;let L=((k.lo||20)+(k.hi||80))/2,V=(k.dm||4)>=10,X=k.an||[1,.2],J=t.g==="b"?-t.d:t.d,_t=X[1]>.92&&X[0]<.3,bt=X[1]<-.5,Wt=/^j[12]$/.test(t.g),Jt=Wt?30:V?82:58,se=_t?1.35:bt?-1.5:t.g==="d"?-.35:.25,Q=g+J*(Wt?28:_t?8:V?20:18)+t.vx*2;ot.nace({k:"tajo",x:Q,y:p+(_t?70:bt?18:L),z:11,sx:Jt*J,sy:Jt*(Wt?.42:.72),r:se*J,vx:t.vx*40,vy:t.vy*40,d:Wt?.13:V?.26:.19,c:Ut(x,V?2.2:1.5),a:(Wt?.7:1)*(ke?V?.6:.28:1)}),V&&(ot.nace({k:"tajo",x:Q-J*6,y:p+L,z:-6,sx:Jt*1.2*J,sy:Jt*.8,r:se*J+.2,d:.32,c:Ut("#ff7a4a",1.2),a:.7}),this.luz(Q,p+L,30,x,1.4,220,.2),M&&ot.estalla(7,0,0,()=>({k:"humo",no:1,x:g-J*10,y:p+4,sx:9,cr:1.6,vx:-J*(40+K()*90),vy:10+K()*30,ro:.93,d:.55,c:[.82,.56,.4],a:.55})))}if("x y z h s2 s3 f a b".split(" ").includes(t.g))if(ke)t.t%3===0&&h.g3&&t.sl<=0&&t.t>2&&ke.estela(h.g3,Ss(t.t%6?"#ff7a4a":"#5ab4f0"),.34,.2);else for(let L=1;L<3;L++)this.ficha(t.id,u,d,g-(t.vx||t.d*3)*L*2.6,p-(t.vy||0)*L*2.4,-2-L,{d:S,r:U,t:Ss(L===1?"#ff7a4a":"#5ab4f0"),ta:.8,a:.34-L*.09,sy:F,le:D});if(t.g==="s4"&&t.id==="nacho"&&t.t>6){this.ficha("_","ducha",0,g,p+112,3,{});for(let L=0;L<4;L++)ot.nace({k:"chispa",x:g-20+K()*40,y:p+108,z:12,sx:9,sy:1.3,vx:K()*20-10,vy:-260,g:300,d:.4,c:Ut("#a8dcff",1.7),re:1});t.t%6===0&&ot.nace({k:"humo",no:1,x:g+K()*50-25,y:p+12,sx:16,cr:1.6,vy:22,d:.8,c:[.62,.62,.72],a:.4})}if(t.g==="s4"&&t.id==="juanse"&&t.t>=14&&t.t<22){let L=(22-t.t)/9;for(let V=0;V<5;V++)ot.ya("brillo",g+t.d*(34+V*22),p+62,9,20+V*17,18+V*18,[2.4,2.2,1.7],L*.55);s.push([g+t.d*70,p+60,40,320,[1,.94,.78],2.4*L])}}if(t.id==="juanse"&&t.e==="a"&&k&&t.t!==h.t&&t.sl<=0){let O=t.t,L=t.g,V=t.d;if(L==="h"&&O>5&&O<21&&M&&(ot.estalla(3,0,0,()=>({k:"chispa",x:g-V*6,y:p+3,z:10,sx:11,sy:1.6,vx:-V*(90+K()*220),vy:30+K()*150,g:520,d:.3+K()*.2,re:1,fa:"cola",c:K()<.4?[3,2.5,1.6]:Ut("#ffb04a",2.2)})),O%2&&ot.nace({k:"humo",no:1,x:g-V*16,y:p+4,z:6,sx:9,cr:1.7,vx:-V*60,vy:18,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),L==="s2"&&M&&O%4===1&&O<36){let X=["#ff5fae","#6ef0ff","#ffd44a","#8fff9a","#b58aff"][(O>>2)%5];ot.nace({k:"pedazo",fl:1,x:Math.round(g/22)*22,y:p+1.4,z:4,sx:10,sy:10,d:.55,c:Ut(X,1.7),a:.85,fa:"cola"}),ot.nace({k:"brillo",x:g,y:p+4,z:0,sx:34,sy:12,d:.4,c:Ut(X,.9)})}if(L==="s2"&&O===36&&ot.nace({k:"impacto",x:g+V*18,y:p+112,z:12,sx:26,d:.22,c:[2.4,2.2,1.6]}),L==="s3"&&O>3&&O<22&&(ot.nace({k:"columna",x:g+Math.sin(O*.9)*16,y:p+20,z:Math.cos(O*.9)*16,sx:7,sy:42,d:.26,c:Ut("#ffb83a",1.1),a:.4}),ot.estalla(2,0,0,()=>({k:"chispa",x:g+K()*40-20,y:p+K()*40,z:8,sx:12,sy:1.7,vx:0,vy:90+K()*200,d:.4,fa:"cola",c:Ut("#ffd86a",2.4)})),O%5===4&&ot.nace({k:"onda",fl:1,x:g,y:p+20,z:0,sx:16,cr:2.6,sal:2,d:.35,c:Ut("#ffd04a",1.5)})),L==="x"&&O===13){for(let X=0;X<16;X++)ot.nace({k:"pedazo",no:1,x:g+V*46+K()*20-10,y:p+30+K()*20,z:12,sx:4.2,sy:5.4,r:K()*6,vr:K()*14-7,vx:V*(20+K()*170)-40+K()*60,vy:120+K()*230,g:330,ro:.965,d:.9+K()*.6,c:[1.05,1,.9],fa:"cola"});M&&(ot.nace({k:"onda",fl:1,x:g+V*50,y:p+2,z:4,sx:16,cr:4.4,sal:2.4,d:.4,c:Ut("#ffd9a0",1.6)}),Cn=Math.max(Cn,6))}(L==="u"||L==="a"||L==="y")&&O===k.a&&ot.nace({k:"onda",x:g+V*8,y:p+(L==="u"?64:86),z:-4,sx:18,cr:2.1,sal:2.2,d:.26,c:Ut("#ffb04a",1)}),L==="v"&&O>7&&O<20&&O%3===0&&ot.nace({k:"onda",fl:1,x:g,y:p+18+K()*26,z:0,sx:18,cr:1.4,sal:1.8,d:.26,c:[1.5,1.5,1.7]}),L==="j1"&&O===3&&ot.nace({k:"brillo",x:g+V*40,y:p+64,z:14,sx:16,d:.16,c:Ut("#ffb04a",1.6)}),L==="U"&&O===22&&M&&ot.nace({k:"onda",fl:1,x:g,y:p+2,z:4,sx:20,cr:7,sal:2.4,d:.5,c:Ut(x,1.8)})}if(t.id!=="juanse"&&t.e==="a"&&k&&t.t!==h.t&&t.sl<=0&&ke){let O=t.t,L=t.g,V=t.d,X=t.id,J=O===k.a+1,_t=O>=k.a&&O<=k.z,bt=h0[X],Wt=(it,mt,Bt,xt,kt=1.1)=>ot.nace({k:"onda",fl:xt,x:g,y:p+mt,z:xt?2:-4,sx:18,cr:Bt,sal:2.2,d:.32,c:Ut(it,kt)}),Jt=(it,mt)=>ot.estalla(it,0,0,()=>({k:"humo",no:1,x:g+mt+K()*30-15,y:p+4,z:6,sx:9+K()*6,cr:1.8,vx:(K()-.5)*150,vy:20+K()*30,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),se=(it,mt,Bt,xt,kt={})=>ot.estalla(it,0,0,()=>({k:"pedazo",no:1,x:g+V*mt+K()*16-8,y:p+Bt+K()*14,z:10,sx:3+K()*2,sy:3+K()*2,r:K()*6,vr:K()*14-7,vx:V*(30+K()*150),vy:90+K()*190,g:380,ro:.97,d:.6+K()*.4,c:typeof xt=="function"?xt():xt,fa:"cola",...kt})),Q=(it,mt,Bt,xt)=>ot.estalla(it,0,0,()=>({k:"chispa",x:g+V*mt,y:p+Bt,z:10,sx:12,sy:1.7,vx:(K()-.35)*V*320,vy:(K()-.2)*300,g:420,re:1,d:.32+K()*.2,fa:"cola",c:Ut(xt,2.2)}));X==="agus"&&((L==="n"||L==="z"||L==="s3")&&_t&&O%4===0&&Wt(O%8?"#ff4f9a":"#38c6f4",L==="z"?46:40,2,1),J&&(L==="y"||L==="a"||L==="u")&&Wt("#ff4f9a",90,2.2,0),J&&L==="s4"&&(Wt("#38c6f4",4,5,1,1.6),Wt("#ff4f9a",44,3.2,0)),J&&L==="v"&&Wt("#38c6f4",10,2.6,1),J&&(L==="t"||L==="d"||L==="s1")&&Q(8,48,L==="d"?14:58,"#ff4f9a"),L==="U"&&O>=20&&O<70&&O%15===5&&Wt(O%2?"#ff4f9a":"#38c6f4",4,5,1,1.4)),X==="nacho"&&(J&&(L==="t"||L==="y")&&se(14,L==="t"?48:10,L==="t"?48:110,[1.05,1.05,1],{sx:4.5,sy:2,g:60,ro:.92,d:1.2+K(),vy:40+K()*120}),J&&L==="z"&&M&&(Wt("#ffd9a0",3,5.2,1,1.6),Jt(9,0),Cn=Math.max(Cn,7)),J&&(L==="d"||L==="j3")&&M&&Jt(4,V*26),(L==="h"||L==="s2")&&_t&&O%3===0&&M&&Jt(1,-V*14),L==="s3"&&_t&&O%4===0&&Wt("#ffe2ae",20,1.6,1),J&&(L==="v"||L==="f")&&Wt("#ffe2ae",20,1.8,0,.9)),X==="benja"&&(J&&["j3","t","d","x","z","s1"].includes(L)&&M&&se(L==="x"?14:7,40,6,()=>Ut(K()<.6?"#5fae3a":"#8a5a34",1.1)),J&&["f","n","a","v"].includes(L)&&ot.nace({k:"brillo",x:g+V*(L==="f"?60:L==="a"?6:20),y:p+(L==="a"?118:L==="v"?6:66),z:16,sx:40,d:.16,c:[2.2,2.3,2.6]}),J&&L==="s4"&&(ot.nace({k:"impacto",x:g+V*46,y:p+64,z:14,sx:40,d:.26,c:[2.4,2.4,2.2]}),Wt("#ffffff",60,3.4,0)),(L==="z"||L==="y")&&_t&&O%4===0&&Wt(bt,L==="z"?16:70,2,L==="z"?1:0,.9)),X==="alfre"&&(J&&["x","y","u","v","z"].includes(L)&&Q(12,L==="x"?56:L==="z"?40:16,L==="v"?8:L==="x"?60:110,bt),(L==="h"||L==="s2")&&_t&&O%4===0&&M&&Jt(1,-V*16),J&&L==="s4"&&M&&(Wt(bt,3,5,1,1.6),Jt(9,0),Cn=Math.max(Cn,7)),J&&L==="n"&&Wt("#ffd44a",46,2.4,0),L==="s1"&&O===28&&Wt("#8fff9a",60,2.4,0,1.3),L==="z"&&_t&&O%4===0&&Wt(bt,44,2,1,.9)),X==="mateo"&&(L==="h"&&_t&&M&&se(2,-20,2,()=>K()<.6?[1.2,1.25,1.35]:Ut("#9fdcff",1.3),{vx:-V*(40+K()*170),vy:50+K()*150}),(L==="n"||L==="z")&&_t&&O%4===0&&Wt(bt,L==="z"?22:62,2.6,1,.9),J&&(L==="v"||L==="t"||L==="j3")&&Q(7,L==="v"?10:60,L==="v"?4:58,bt),J&&(L==="u"||L==="a")&&ot.nace({k:"impacto",x:g+V*10,y:p+148,z:12,sx:24,d:.2,c:[2,2.3,2.6]}),(L==="s3"&&O<14||L==="s4"&&O<18)&&se(2,0,20+K()*70,()=>Ut(["#ff3a6a","#3affd0","#5a7bff","#ffffff"][K()*4|0],1.5),{sx:3+K()*9,sy:2+K()*3,r:0,vr:0,vx:(K()-.5)*160,vy:0,g:0,d:.22}))}if(t.fu>0&&(ot.ya("aura",g,p+58,-4,44,76,Ut("#ffc23a",1.5),.8,{se:3+t.i}),s.push([g,p+40,40,200,Ut("#ffc23a"),.7])),t.m>=100&&(ot.ya("aura",g,p+60,-5,42,72,[.62,.2,1.15],.5,{se:7+t.i}),K()<r*26&&ot.nace({k:"brillo",x:g+K()*46-23,y:p+K()*50,z:9,sx:2.6,vy:60+K()*50,d:.7,c:Ut("#d79aff",3)}),K()<r*7&&ot.nace({k:"rayo",x:g+K()*30-15,y:p+20+K()*70,z:10,sx:26,sy:15,r:K()*6,d:.1,c:Ut("#d9a8ff",1.5),fa:"plano",a:.8}),s.push([g,p+46,36,210,Ut("#b066ff"),.8+.25*Math.sin(ue*10)])),t.sl>3&&(t.e==="h"||t.e==="l")?(y="#ffffff",w=ke?.38:.8,E=ke?.12:.5):t.inv>0&&(t.inv>>2)%2&&t.e!=="a"?T=.5:i.P.some(O=>O.i<t.i&&O.id===t.id)&&!y&&(y="#4a5cff",w=.3),t.sl>0&&(t.e==="h"||t.e==="ma")&&(U+=t.sl%2?.04:-.04,t.e==="h"&&(C+=t.sl%2?2:-2)),t.e==="l"&&m>7){let O=Math.min(3,1+(m>13)+(m>18));for(let L=0;L<O;L++)ot.nace({k:"humo",no:1,x:g+K()*20-10-t.vx*L*.4,y:p+44+K()*22-11-t.vy*L*.4,z:-3,sx:10+K()*9,cr:1.7,vx:-t.vx*8,vy:-t.vy*8+16,ro:.94,d:.6,c:m>13?[.75,.42,.34]:[.72,.6,.62],a:.5});if(m>11){if(ot.nace({k:"fuego",x:g,y:p+40,z:-4,sx:18,sy:26,cr:-.5,r:Math.atan2(t.vy,t.vx)+1.57,d:.22,c:[1,1,1],a:.8}),ke)t.t%3===0&&h.g3&&ke.estela(h.g3,Ss(x),.5,.26);else for(let L=1;L<3;L++)this.ficha(t.id,u,d,g-t.vx*L*1.7,p-t.vy*L*1.7,-3-L,{d:S,r:U,t:Ss(x),ta:.75,a:.36-L*.1});s.push([g,p+44,30,200,Ut("#ff7a3a"),1])}}if(t.e==="g"||t.e==="eg"){let O=t.es/100,L=O>.35?l[t.i%6]:"#ff6a4a";ot.ya("burbuja",g,p+45,14,24+O*28,28+O*32,Ut(L,1.15),1),s.push([g,p+45,40,170,Ut(L),.45])}if(t.e==="re"&&(ot.ya("brillo",g,p-4,0,60,16,[2,1.7,1.2],1),ot.ya("columna",g,p+90,-6,30,110,[1.6,1.1,.6],.7,{u:.3})),t.e==="ma")for(let O=0;O<4;O++){let L=ue*5+O*1.57;ot.ya("impacto",g+Math.cos(L)*22,p+102+Math.sin(L)*4,8+Math.sin(L)*16,8,8,Ut("#ffd24a",1.6),1,{u:.2,se:O})}(h.y>ae.mar.value&&t.y<=ae.mar.value||h.y<ae.mar.value&&t.y>=ae.mar.value)&&this.splash(g,ae.mar.value,Math.min(1.6,.5+m*.06)),h.y=t.y,h.e=t.e,h.g=t.g,h.t=t.t,ke?t.e!=="bo"&&(h.g3=this.cuerpo(t,h,a,[u,d,f],C,p,n*5-4,r,{suelo:M,ci:x,sy:Un(1+(F-1)*(M?.35:.6),.86,1.15),t:y&&Ss(y),ta:w,fl:E,a:T===void 0?1:Math.max(.86,T)})):t.e!=="bo"&&this.ficha(t.id,u,d,C,R,n*2-2,{d:S,r:U,sy:Un(F,.7,1.3),le:D,t:y&&Ss(y),ta:w,a:T===void 0?void 0:Math.max(.86,T),fl:E})},cuerpo(i,t,e,[n,s,r],a,o,c,l,u){let d=[n,s],f=20,h=0,m=0,x=t.d,g=1.25,p=0,v,M,_,b=0,S=i.e,T=S==="a"?e.M(i,i.g):null,y=Math.hypot(i.vx,i.vy),w=i.sl>0;(t.e3!==S||S==="a"&&t.g3k!==i.g||i.t<t.t3)&&(t.nh=(t.nh||0)+1,t.e3=S,t.g3k=i.g),t.t3=i.t;let E=t.vl=t.vl||{v:0,a:0,f:0,w:0,y:.8,dip:0,dv:0},C=S==="c"||S==="q",R=C?Math.max(0,i.vx*i.d):0,F=E.v;w||(E.v=Di(E.v,R,R>E.v?13:9,l),E.a=Di(E.a,l>0?(E.v-F)/l/60*2.2:0,10,l),C?E.f=(E.f+E.v*60*l/o0(E.v))%1:(S==="s"||S==="cl")&&(E.f=0),E.w=C?Un((E.v-.1)/.75,0,1):0),t.pt3&&u.suelo&&(E.dv=-Un(Math.abs(t.uy3||0)*.42,.6,3.2)),t.pt3=!u.suelo,t.uy3=i.vy,w||(E.dv+=(-E.dip*230-E.dv*21)*l,E.dip=Un(E.dip+E.dv*l,-.34,.06));let D=C?uu(E.v*E.w):.8;if(E.y=Di(E.y,D,9,l),C){let k=du(ue,i.i*1.9,1);d=E.w>0?Ys(k,fu(E.f,Math.max(.25,E.v),E.a),E.w*E.w*(3-2*E.w)):k,M="anda",f=t.pr3==="a"?13:18,v=E.y}else if(S==="s"||S==="cl")i.dj&&i.t<20?(d=["aba",0],h=i.t*.33,f=30):(d=l0(i.vy,ue,i.i),M="aire",f=i.t<5&&!i.dj?26:17);else if(S==="g"||S==="eg")d=["cub",0],f=32;else if(S==="ro")d=["aba",0],h=-i.t*.3,g=.95,f=34,o-=8;else if(S==="ed")d=["aba",0],h=i.t*.27,f=34,g=1;else if(S==="h")d=i.t<6?[t.nh%2?"ah":"ahb",0]:["ah",1],f=i.t<6?60:14;else if(S==="l")y>8?(d=["vue",0],h=-i.t*.42,g=1):i.vy>1.5?(d=["ah",0],h=-.4):d=["at",0],f=24;else if(S==="p")d=["at",0],o-=27,f=26;else if(S==="lv"||S==="at")d=["al",i.t<8?0:1],f=16;else if(S==="ma")d=["hu",0],f=8,h=Math.sin(ue*3)*.08;else if(S==="re")d=du(ue,i.i,1),M="anda",f=15;else if(S==="w")d=["aw",(i.t>>3)%2],f=13,x=t.d*.45;else if(S==="a"&&T){f=38,b=i.t>=(T.a||9)-3&&i.t<=(T.z||12)+3?1:0;let k=pu(i.id,i.g,i.t,T);if(k)d=k[0],o+=k[1],M=i.g+t.nh,f=i.t<3?46:30,_=dl(i.id,i.g,i.t),k[2]&&i.t<28&&(x=-i.d),T.cg&&i.ca>0&&i.t<=T.cg&&(a+=Math.sin(ue*70)*(i.ca/54)*1.4);else{if(i.g==="d")d=["barr",s];else if(T.an&&T.an[1]<-.5)d=["aba",i.t<T.a-1?0:i.t<=T.z?1:2];else if(T.gira){let O=Un((i.t-T.a+3)/(T.z-T.a+4),0,1);m=-(O>=1?0:O*6.283*(T.z-T.a>16?2:1))*Math.sign(i.d),O>0&&O<1&&(d=["ar1",1])}else i.g==="b"?x=-i.d:T.gi&&i.t>=T.a-2&&i.t<=T.z+3&&(h=T.gi);T.cg&&i.ca>0&&i.t<=T.cg?(d=[n,0],a+=Math.sin(ue*70)*(i.ca/54)*1.4,f=26):i.t>=T.a-3&&i.t<=T.z?f=62:i.t>T.z+3&&(f=14)}}t.pr3=C?t.pr3==="a"&&E.w<1&&i.t<14?"a":"q":S,E.dip&&u.suelo&&(C||S==="a")&&(M=M||n+s,d=Array.isArray(d)?qa[d[0]][Math.min(d[1],qa[d[0]].length-1)]:d,d={...d,p:[d.p[0],d.p[1]+E.dip]}),w&&!(S==="h"||S==="l")&&(f=0);let U=ke.pone("p"+i.i,i.id,a,o,c,{po:d,k:f,d:x,r:h?h*i.d:0,y0:g,gira:m,vivo:p,yaw:v,pe:1,clip:M,lle:_,fa:i.i*1.9,sinm:n==="moc",...u},l);if(!w){let k=Ut(h0[i.id]||u.ci||"#fff",1.4),O=T&&T.dm>=10?8.5:5.5;for(let L=0;L<4;L++){let V=t.pu3&&t.pu3[L],X=U.pu[L],J=V?Math.hypot(X.x-V.x-i.vx,X.y-V.y-i.vy):0;Vr.punto(i.i*4+L,X,b*Un((J-2.6)/6,0,1)*.9,k,O),(t.pu3=t.pu3||[])[L]={x:X.x,y:X.y}}}return U},splash(i,t,e){let n=Xe.gota,s=r=>[r[0]*n[0],r[1]*n[1],r[2]*n[2]];if(Xe.modo===1){for(let r=0;r<14;r++)ot.nace({k:"humo",no:1,x:i+K()*70-35,y:t+K()*20,z:K()*30-10,sx:22,cr:2.4,vx:(K()-.5)*170,vy:90*K()*e,ro:.94,d:1.1,c:[1.2,.95,.72],a:.75});return}ot.estalla(Math.round(26*e),0,0,()=>({k:"chispa",x:i+K()*36-18,y:t+2,z:K()*20-6,sx:9,sy:2.2,vx:(K()-.5)*240*e,vy:(150+K()*320)*e,g:760,d:.9,c:s([.95,.68,.62]),fa:"cola"}));for(let r=0;r<8;r++)ot.nace({k:"humo",no:1,x:i+K()*60-30,y:t+8,sx:18,cr:2,vx:(K()-.5)*90,vy:60*K()*e,ro:.94,d:.8,c:s([.85,.62,.6]),a:.5});ot.nace({k:"onda",fl:1,x:i,y:t+1,z:0,sx:16,cr:7*e,sal:2,d:1,c:s([1,.75,.68]),a:.9})},cosa(i,t,e,n){let s=t.y;switch(t.k){case"vinilo":ot.ya("brillo",t.x,s,2,44,44,Ut("#8fc4ff",.8),.7),ot.ya("onda",t.x,s,5,32,32,[1.6,1.5,1.3],.8,{u:.55}),t.t%2===0&&ot.nace({k:"brillo",x:t.x,y:s,z:-2,sx:20,cr:-.7,d:.24,c:Ut("#8fc4ff",1),a:.8}),this.ficha("_","vinilo",t.t>>1,t.x,s,4,{s:1.45,r:t.t*.3*t.d}),n.push([t.x,s,30,190,Ut("#8fc4ff"),.9]);break;case"perro":t.t%7===0&&ot.nace({k:"humo",no:1,x:t.x-t.d*18,y:4,z:8,sx:8,cr:1.6,vx:-t.d*50,vy:16,d:.45,c:[.82,.56,.4],a:.6}),this.ficha("_","drun",t.t>>2,t.x,Math.abs(Math.sin(t.t*.25))*6,6,{d:t.d,s:1.15});break;case"papel":this.ficha("_","papel",0,t.x,s-Math.sin(t.t*.15+t.n)*4,4,{r:Math.sin(t.t*.12+t.n)*.7,d:Math.cos(t.t*.13+t.n)});break;case"golf":ot.nace({k:"brillo",x:t.x,y:s,z:2,sx:9,cr:-.8,d:.26,c:[2.2,2,1.6],a:.9}),this.ficha("_","golf",0,t.x,s,5,{}),n.push([t.x,s,20,120,[1,.9,.7],.7]);break;case"audio":{let r=t.t/60;for(let a=0;a<4;a++){let o=(r*2.2+a/4)%1;ot.ya("tajo",t.x-t.d*10,s,5,(20+o*34)*t.d,24+o*38,a%2?[1.9,1.1,.3]:[1.7,1.6,1.4],1-o,{u:.42,se:a})}for(let a=0;a<5;a++){let o=3+Math.abs(Math.sin(r*14+a*1.3))*11;ot.ya("pedazo",t.x-12+a*6,s,7,2.2,o+1.4,[.02,.02,.04],1,{no:1}),ot.ya("pedazo",t.x-12+a*6,s,8,1.7,o,[.5,2.2,.45],1)}n.push([t.x,s,30,170,Ut("#74e06a"),.8]);break}case"dron":if(this.ficha("_","dron",t.t>>1,t.x,s-Math.sin(t.t*.08)*3,5,{}),ot.ya("brillo",t.x,s-4,6,9,9,(t.t>>3)%2?[2.6,.3,.2]:[.2,1.8,2.4],1),t.ti>0){let r=t.ti/8;ot.ya("columna",t.x,s-58,7,13,54,[.5,2.2,2.6],r,{u:.25}),ot.ya("brillo",t.x,s-110,8,34,14,[.6,2.4,2.8],r),n.push([t.x,s-60,30,260,Ut("#6ef0ff"),2.2*r])}break;case"huanaco":(t.t+t.n*3)%5===0&&ot.nace({k:"humo",no:1,x:t.x-t.d*22,y:t.y-24,z:10,sx:15,cr:1.9,vx:-t.d*40,vy:26,d:.75,c:[.86,.6,.42],a:.7}),this.ficha("_","hcorre",(t.t/5|0)+t.n,t.x,t.y-30,t.n%3*7-7,{d:t.d,s:1.15});break;case"auto":{for(let r of[14,40])ot.nace({k:"brillo",x:t.x-t.d*76,y:r,z:-3,sx:30,sy:7,cr:.2,vx:-t.d*40,d:.3,c:r<20?Ut("#ff4fd8",1.6):Ut("#6ef0ff",1.6)});for(let r=0;r<6;r++)ot.ya("brillo",t.x+t.d*(96+r*26),30-r*2,8,30+r*12,14+r*6,[1.1,1,.8],.3-r*.045);n.push([t.x+t.d*190,40,50,330,[1,.93,.8],1.5]),t.t%2===0&&ot.nace({k:"humo",no:1,x:t.x-t.d*60,y:5,z:12,sx:14,cr:2.4,vx:-t.d*90,vy:22,d:.7,c:[.8,.56,.44],a:.7}),this.ficha("_","jacob",0,t.x,-2,8,{d:t.d,s:1.6,fl:-.3});break}case"cae":if(t.t<22&&t.t>=0){let r=t.t/22;ot.ya("onda",t.x,(t.y0||0)+1,0,46*(1.5-.5*r),46*(1.5-.5*r)*.62,[2.2,.35,.2],.5+.5*r,{fl:1,u:.35}),ot.ya("brillo",t.x,(t.y0||0)+3,2,40*r+8,12,[1.8,.3,.15],r*.7)}break}},T3:i=>Ss(i),fichaT(i,t,e,n,s,r){this.ficha(i,t,e,n,-s,r.z===void 0?6:r.z,{d:r.d,s:r.s,r:r.r,a:r.a,t:r.t&&Ss(r.t),ta:r.ta,fl:-.34})},evento(i,t,e){let[n,s,r,a]=i,o=s>=0?t.P[s]:null,c=o?o.x:r,l=o?o.y:0,u=o?e.RID[o.id].c:"#fff",d=e.calma?.45:1;if(xu)if(n==="pega"){let f=r/10,h=f>7,m=f>13,x=o.ul!==void 0&&t.P[o.ul]?t.P[o.ul]:null,g=x?Math.sign(c-x.x)||1:-o.d,p=c-g*8,v=l+56,M=Math.round((h?m?46:28:14)*d);ot.nace({k:"impacto",x:p,y:v,z:16,sx:h?m?112:74:36,d:h?.18:.11,c:h?[1.7,.7,.24]:[1.1,.85,.5],r:K()*6}),ot.nace({k:"brillo",x:p,y:v,z:14,sx:h?110:46,d:.14,c:h?[1.1,.42,.16]:[.55,.4,.25]}),h&&(ot.nace({k:"onda",x:p,y:v,z:15,sx:20,cr:m?6:4,sal:3,d:.32,c:[2,1.3,.8]}),this.aro(p,v,m?.034:.022));let _=x&&x.e==="a"?1:0;ot.estalla(M,0,0,()=>{let S=(K()-.5)*(h?1.7:2.6)+(o.vy>4?.7:.15),T=(h?300:190)*(.35+K()*1.2);return{k:"chispa",x:p,y:v,z:14+K()*10,sx:h?16:10,sy:h?2.3:1.7,vx:Math.cos(S)*T*g,vy:Math.sin(S)*T+60,g:520,ro:.97,d:.28+K()*.4,re:1,fa:"cola",c:K()<.3?[3,2.6,2]:K()<.5?Ut("#ffb04a",2.2):Ut(u,1.9)}}),h&&ot.estalla(Math.round(9*d),0,0,()=>({k:"pedazo",no:1,x:p,y:v,z:12,sx:1.6+K()*2.4,vx:g*(60+K()*260),vy:80+K()*240,g:640,vr:K()*20-10,d:.7+K()*.4,re:1,fa:"cola",c:Ut(u,.9)})),this.luz(p,v,34,h?"#ffb070":"#ffe0b8",h?m?5.5:3.6:1.8,h?330:190,h?.28:.16);let b=yl[o.i];b&&(b.vy=-2.6),h&&(Cn=Math.max(Cn,m?13:7))}else if(n==="cubre")ot.nace({k:"onda",x:r,y:a,z:16,sx:16,cr:2.2,sal:2,d:.22,c:[.8,1.5,2.2]}),ot.estalla(10,0,0,()=>({k:"chispa",x:r,y:a,z:14,sx:9,sy:1.5,vx:(K()-.5)*360,vy:(K()-.3)*280,g:300,d:.26,c:[1,1.8,2.5]})),this.luz(r,a,30,"#8fd0ff",1.6,180);else if(n==="super"){bs=.35,this.luz(c,l+50,50,u,5,420,.7),ot.nace({k:"columna",x:c,y:l+190,z:-8,sx:52,sy:260,d:.7,c:Ut(u,1)});for(let f=0;f<2;f++)ot.nace({k:"onda",x:c,y:l+48,z:-6,t:-f*.12,sx:24,cr:7,sal:2.2,d:.55,c:Ut(u,.75)});ot.estalla(44,0,0,f=>{let h=f*6.28;return{k:"chispa",x:c+Math.cos(h)*190,y:l+50+Math.sin(h)*190,z:6,sx:20,sy:2,vx:-Math.cos(h)*430,vy:-Math.sin(h)*430,d:.42,c:Ut(u,2.6)}}),this.aro(c,l+50,-.05)}else if(n==="lag")ot.estalla(30,0,0,()=>({k:"pedazo",x:r+K()*50-25,y:l+K()*90,z:10,sx:2+K()*13,sy:1.6,vx:(K()-.5)*200,d:.3+K()*.2,fa:"cola",c:K()<.5?Ut("#6ef0ff",2):Ut("#ff4fd8",2)}));else if(n==="grito"){for(let f=0;f<4;f++)ot.nace({k:"onda",x:c,y:l+60,z:10,t:-f*.1,sx:26,cr:8.5,sal:1.8,d:.6,c:Ut(u,1.9)});this.aro(c,l+60,.06),this.luz(c,l+60,40,u,4,420,.5)}else if(n==="onda"){for(let f=0;f<2;f++)ot.nace({k:"onda",fl:1,x:c,y:l+2,z:4,t:-f*.08,sx:20,cr:r/22,sal:2.4,d:.5,c:Ut(u,2)});ot.estalla(22,0,0,f=>({k:"humo",no:1,x:c+Math.cos(f*6.28)*20,y:l+5,z:Math.sin(f*6.28)*20,sx:12,cr:1.8,vx:Math.cos(f*6.28)*190,vz:Math.sin(f*6.28)*70,vy:20+K()*30,ro:.92,d:.6,c:[.85,.6,.42],a:.7})),this.aro(c,l+12,.035),this.luz(c,l+20,40,u,3,300,.35)}else if(n==="cayo")ot.nace({k:"impacto",x:r,y:10+(a||0),z:16,sx:88,d:.2,c:[2.2,1.3,.6]}),ot.nace({k:"onda",fl:1,x:r,y:(a||0)+2,z:4,sx:18,cr:5,sal:2.4,d:.45,c:[1.8,1.2,.8]}),ot.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:6+(a||0),z:8,sx:13,cr:1.9,vx:(K()-.5)*320,vy:20+K()*90,ro:.92,d:.65,c:[.86,.62,.44],a:.75})),ot.estalla(12,0,0,()=>({k:"pedazo",no:1,x:r,y:10+(a||0),z:10,sx:2+K()*3,vx:(K()-.5)*300,vy:120+K()*220,g:650,vr:12,re:1,d:.9,fa:"cola",c:[.45,.26,.14]})),this.luz(r,24,60,"#ffb070",1.8,280,.3),this.aro(r,10,.03);else if(n==="pisa"||n==="cae"){let f=n==="cae";ot.estalla(f?14:7,0,0,h=>({k:"humo",no:1,x:c+(h-.5)*22,y:l+3,z:6+K()*8,sx:f?12:8,cr:1.7,vx:(h-.5)*(f?320:180),vy:10+K()*24,ro:.91,d:.5,c:[.84,.6,.43],a:.62}));for(let h of _l)Math.abs(h.userData.x-c)<h.userData.w/2&&Math.abs(h.userData.y-l)<3&&(h.userData.gz=(c-h.userData.x)*-.0016)}else if(n==="salta")ot.estalla(6,0,0,f=>({k:"humo",no:1,x:c+(f-.5)*16,y:l+3,z:8,sx:8,cr:1.5,vx:(f-.5)*150,vy:6,ro:.92,d:.4,c:[.84,.6,.43],a:.55}));else if(n==="salta2")ot.nace({k:"onda",fl:1,x:c,y:l+4,z:0,sx:14,cr:2.4,sal:2,d:.35,c:[1.8,1.7,1.6]}),ot.nace({k:"onda",fl:1,x:c,y:l-6,z:0,t:-.05,sx:12,cr:1.8,sal:2,d:.35,c:Ut(u,1.6)});else if(n==="persigue")ot.estalla(12,0,0,()=>({k:"chispa",x:c-o.vx*K()*10,y:l+20+K()*60,z:-4,sx:26,sy:2,vx:o.vx*30,vy:o.vy*30,d:.24,c:Ut(u,2)}));else if(n==="fuerte")ot.nace({k:"onda",x:c,y:l+54,z:12,sx:24,cr:7,sal:3,d:.4,c:[2.4,1.2,.6]}),this.aro(c,l+54,.036),r>130&&(Ms=e.calma?0:.1,this.luz(c,l+54,50,"#ff8a4a",7,520,.4));else if(n==="rompe"||n==="orberompe")ot.estalla(34,0,0,()=>({k:"chispa",x:c,y:l+50,z:12,sx:14,sy:2,vx:(K()-.5)*620,vy:(K()-.3)*560,g:420,d:.6,fa:"cola",c:n==="rompe"?Ut("#ff8a5a",2.4):Ut(["#ff7ac0","#ffd44a","#6ef0ff"][K()*3|0],2.2)})),this.aro(c,l+50,.05),this.luz(c,l+50,40,n==="rompe"?"#ff7a4a":"#c98aff",5,420,.45);else if(n==="llena"||n==="perfecto"){let f=n==="llena"?[1.5,.7,2.5]:[1.1,1.9,2.6];for(let h=0;h<2;h++)ot.nace({k:"onda",x:c,y:l+46,z:10,t:-h*.1,sx:20,cr:5,sal:2.4,d:.5,c:f});this.luz(c,l+46,36,n==="llena"?"#c98aff":"#bfe6ff",3.4,300,.4),n==="perfecto"&&(bs=.12)}else if(n==="fuera"||n==="nocaut"){let f=n==="fuera"?r:c,h=n==="fuera"?a:l+50,m=Math.atan2(80-h,-f),x=e.LIN[s%6];for(let g=0;g<9;g++)ot.nace({k:"columna",x:f+Math.cos(m+(g-4)*.1)*250,y:h+Math.sin(m+(g-4)*.1)*250,z:14-g,r:m+(g-4)*.1-1.571,sx:20+K()*32,sy:270,d:.5+K()*.3,c:g%3===0?[2.6,2.4,2.2]:g%3===1?Ut(x,2):Ut("#ffb04a",1.8)});ot.nace({k:"onda",x:f,y:h,z:14,sx:40,cr:9,sal:2.5,d:.7,c:Ut(x,2)}),ot.estalla(60,0,0,()=>{let g=m+(K()-.5)*1.3,p=260+K()*760;return{k:"chispa",x:f,y:h,z:14,sx:26,sy:2.8,vx:Math.cos(g)*p,vy:Math.sin(g)*p,g:260,ro:.98,d:.6+K()*.7,fa:"cola",c:K()<.4?[3,2.7,2.2]:Ut(x,2.4)}}),this.luz(f*.8,h,60,x,8,700,.7),this.aro(f,h,.07),bs=e.calma?0:.35,Cn=20,n==="nocaut"&&(Ms=e.calma?0:.14),!t.plano&&n==="fuera"&&a<0&&this.splash(f,ae.mar.value,2)}else n==="pared"?(ot.nace({k:"onda",x:r,y:a+50,z:10,sx:18,cr:5,sal:2.4,d:.4,c:[2,1.6,1.2]}),ot.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:a+50+K()*60-30,z:6,sx:13,cr:1.7,vx:-Math.sign(r)*(40+K()*160),vy:(K()-.4)*120,ro:.92,d:.6,c:[.84,.62,.46],a:.7})),this.aro(r,a+50,.035)):n==="ko"?bs=e.calma?0:.5:n==="come"?ot.estalla(12,0,0,()=>({k:"brillo",x:c+K()*50-25,y:l+K()*70,z:12,sx:4,vy:60+K()*40,d:.8,c:Ut("#7fe89a",2.6)})):n==="manada"&&this.luz(0,60,80,"#ffb070",2,700,1)},menu(i){let{dt:t,W:e,H:n,ids:s,port:r}=i;ke&&ke.empieza(),this.pon("menu");let a=r?e/400:Math.min(n/330,e/700),o=r?n*.455:n*.7,c=Math.sin(ue*.13)*(r?16:46),l=-e/2/a+c*.3,u=e/a,d=n/a,f=1.3*Math.max(u*.95,d*.62);this.lente(l,l+u,(o-n)/a,o/a,c,112+Math.sin(ue*.2)*6,f);let h=[-158,-104,-58,60,108,160],m=[-14,-46,-64,-60,-40,-8];s.forEach((g,p)=>{let v=p<3?1:-1,M=(ue*.23+p*.37)%3<.34;ke?ke.pone("m"+p,g,h[p],0,m[p],{po:M?["aw",(ue*5|0)%2]:g==="benja"&&(ue*.2|0)%3===0?["gri",(ue*3|0)%2]:g==="alfre"&&(ue*.17|0)%3===1?["com",(ue*2|0)%2]:g==="juanse"&&(ue*.15|0)%3===2?["sel",1]:g==="nacho"?["hu",0]:["pie",0],d:v,yaw:[.95,.75,.55,.55,.75,.95][p],k:9,vivo:1,fa:p*1.7,s:1},t):this.ficha(g,M?"aw":"gd",M?ue*7|0:ue*3.4+p*1.3|0,h[p],0,m[p],{d:v,sy:1+.012*Math.sin(ue*3+p*1.9)})}),K()<t*30&&ot.nace({k:"fuego",x:K()*16-8,y:26,z:-26+K()*8,sx:15,sy:30,cr:-.25,vy:26,d:.6,c:[1,1,1],a:.85}),K()<t*16&&ot.nace({k:"chispa",x:K()*24-12,y:40,z:-20,sx:4,sy:1.3,vx:(K()-.4)*40,vy:60+K()*90,d:1.6,ro:.99,c:[2.8,1.1,.3],fa:"cola"}),K()<t*4&&ot.nace({k:"humo",no:1,x:0,y:70,z:-30,sx:16,cr:2.6,vx:14,vy:44,d:2.6,c:[.3,.2,.26],a:.22});let x=.85+.2*Math.sin(ue*13)+.12*Math.sin(ue*29);ot.ya("brillo",0,30,-20,110,96,[1.1,.42,.12],.6*x),this.termina(t,{fijas:[[0,34,10,330,[1,.48,.16],2.5*x]],suelo:()=>0,ex:i.ex||.94,bo:1.4,fiesta:.15})}},m0={},Ss=i=>m0[i]||(m0[i]=new qt(i));g0.foto=function(i,t){ke&&ke.empieza(),this.pon(t.pl?"plano":"isla",t.mm,i);let e=t.z,n=innerWidth/e,s=innerHeight/e,r=-n/2+(t.x||0),a=t.Y;this.lente(r,r+n,a/e-s,a/e,t.ex||0,t.ey||150,1.42*Math.max(n*.95,s*.62)),(t.g||[]).forEach((o,c)=>{if(o.a){let l=Motor.M({id:o.id},o.a[0]),u=pu(o.id,o.a[0],o.a[1],l);u&&(o.po=u[0],o.y=(o.y0||0)+u[1],o.lle=dl(o.id,o.a[0],o.a[1]),o.pe=1)}ke.pone("f"+c,o.id,o.x,o.y||0,o.z||0,{po:o.po,d:o.d,r:o.r||0,yaw:o.yaw===void 0?.8:o.yaw,k:0,sinm:o.sinm,pe:o.pe,lle:o.lle,gira:o.gira||0,suelo:o.su,s:1},1/60)}),t.imp&&ot.ya("impacto",t.imp[0],t.imp[1],16,t.imp[2],t.imp[2],[2,1,.4],1,{u:.15,se:.3}),this.termina(t.dt===void 0?1/60:t.dt,{suelo:()=>0})};window.Escena3D=g0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
