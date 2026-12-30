(()=>{var uf=0,lh=1,ff=2;var zs=1,df=2,Cr=3,ms=0,_n=1,Se=2,Ii=0,Rr=1,hh=2,uh=3,fh=4,Ci=5;var ks=100,pf=101,mf=102,gf=103,xf=104,vf=200,ei=201,_f=202,yf=203,dh=204,Wi=205,Mf=206,bf=207,Sf=208,Tf=209,wf=210,Af=211,Ef=212,If=213,Cf=214,Po=0,Lo=1,No=2,xr=3,Uo=4,Fo=5,Oo=6,Bo=7,dc=0,Rf=1,Df=2,qn=0,ph=1,mh=2,gh=3,xh=4,vh=5,_h=6,yh=7;var Mh=300,gs=301,Gs=302,pc=303,mc=304,Ra=306,vr=1e3,yi=1001,zo=1002,Ze=1003,Pf=1004;var Da=1005;var rn=1006,gc=1007;var xs=1008;var Un=1009,bh=1010,Sh=1011,Dr=1012,xc=1013,hi=1014,ni=1015,In=1016,vc=1017,_c=1018,Pr=1020,Th=35902,wh=35899,Ah=1021,Eh=1022,Fn=1023,bi=1026,vs=1027,yc=1028,Mc=1029,_s=1030,bc=1031;var Sc=1033,Pa=33776,La=33777,Na=33778,Ua=33779,Tc=35840,wc=35841,Ac=35842,Ec=35843,Ic=36196,Cc=37492,Rc=37496,Dc=37488,Pc=37489,Fa=37490,Lc=37491,Nc=37808,Uc=37809,Fc=37810,Oc=37811,Bc=37812,zc=37813,kc=37814,Gc=37815,Vc=37816,Hc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,jc=36492,Zc=36494,Jc=36495,$c=36283,Kc=36284,Oa=36285,Qc=36286;var sa=2300,ko=2301,Co=2302,Kl=2303,Ql=2400,th=2401,eh=2402;var Lf=3200,Ba=3201;var za=0,Nf=1,Yn="",en="srgb",ra="srgb-linear",aa="linear",Ee="srgb";var Ro=7680;var Uf=519,Ff=512,Of=513,Bf=514,tl=515,zf=516,kf=517,el=518,Gf=519,Vf=35044,Xi=35048;var Ih="300 es",ci=2e3,_r=2001;function I0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=yr("canvas");return i.style.display="block",i}var Nu={},Mr=null;function Ch(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function Wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Wf(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Wf(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ps(...i){let t=i.join(" ");t in Nu||(Nu[t]=!0,Qt(...i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qf={[Po]:Lo,[No]:Oo,[Uo]:Bo,[xr]:Fo,[Lo]:Po,[Oo]:No,[Bo]:Uo,[Fo]:xr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Go=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function R0(i,t){return(i%t+t)%t}function El(i,t,e){return(1-e)*i+e*t}function jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Uh=class Uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var ut=Uh,vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==u||h!==m){let g=c*f+l*u+h*m+d*x;g<0&&(f=-f,u=-u,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,c=c*p+f*o,l=l*p+u*o,h=h*p+m*o,d=d*p+x*o}else{c=c*p+f*o,l=l*p+u*o,h=h*p+m*o,d=d*p+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-o*u,t[e+2]=l*m+h*u+o*f-c*d,t[e+3]=h*m-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fh=class Fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fh.prototype.isVector3=!0;var N=Fh,Il=new N,Uu=new vn,Oh=class Oh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],b=s[4],_=s[7],M=s[2],S=s[5],T=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*g+o*b+c*S,r[6]=a*p+o*_+c*T,r[1]=l*x+h*v+d*M,r[4]=l*g+h*b+d*S,r[7]=l*p+h*_+d*T,r[2]=f*x+u*v+m*M,r[5]=f*g+u*b+m*S,r[8]=f*p+u*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var ie=Oh,Cl=new ie,Fu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var xe=D0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{er===void 0&&(er=yr("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},P0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var L0=0,Dl=new N,mn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=rn,a=xs,o=Fn,c=Un,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Lr(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Mh;mn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(u+1)/2,M=(p+1)/2,S=(h+f)/4,T=(d+x)/4,y=(m+g)/4;return b>_&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=T/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var ae=Bh,Ho=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new mn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fc=class fc{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,x,g)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,m=l*h,x=l*d;e[0]=f+x*o,e[4]=m*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,m=l*h,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=u*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,u=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,U0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ts.crossVectors(n,kn),ts.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ts.crossVectors(n,kn)),ts.normalize(),ao.crossVectors(kn,ts),s[0]=ts.x,s[4]=ao.x,s[8]=kn.x,s[1]=ts.y,s[5]=ao.y,s[9]=kn.y,s[2]=ts.z,s[6]=ao.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],b=n[7],_=n[11],M=n[15],S=s[0],T=s[4],y=s[8],w=s[12],E=s[1],C=s[5],R=s[9],F=s[13],D=s[2],U=s[6],k=s[10],O=s[14],L=s[3],H=s[7],q=s[11],$=s[15];return r[0]=a*S+o*E+c*D+l*L,r[4]=a*T+o*C+c*U+l*H,r[8]=a*y+o*R+c*k+l*q,r[12]=a*w+o*F+c*O+l*$,r[1]=h*S+d*E+f*D+u*L,r[5]=h*T+d*C+f*U+u*H,r[9]=h*y+d*R+f*k+u*q,r[13]=h*w+d*F+f*O+u*$,r[2]=m*S+x*E+g*D+p*L,r[6]=m*T+x*C+g*U+p*H,r[10]=m*y+x*R+g*k+p*q,r[14]=m*w+x*F+g*O+p*$,r[3]=v*S+b*E+_*D+M*L,r[7]=v*T+b*C+_*U+M*H,r[11]=v*y+b*R+_*k+M*q,r[15]=v*w+b*F+_*O+M*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15],v=c*u-l*f,b=o*u-l*d,_=o*f-c*d,M=a*u-l*h,S=a*f-c*h,T=a*d-o*h;return e*(x*v-g*b+p*_)-n*(m*v-g*M+p*S)+s*(m*b-x*M+p*T)-r*(m*_-x*S+g*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=e*o-n*a,b=e*c-s*a,_=e*l-r*a,M=n*c-s*o,S=n*l-r*o,T=s*l-r*c,y=h*x-d*m,w=h*g-f*m,E=h*p-u*m,C=d*g-f*x,R=d*p-u*x,F=f*p-u*g,D=v*F-b*R+_*C+M*E-S*w+T*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*F-c*R+l*C)*U,t[1]=(s*R-n*F-r*C)*U,t[2]=(x*T-g*S+p*M)*U,t[3]=(f*S-d*T-u*M)*U,t[4]=(c*E-a*F-l*w)*U,t[5]=(e*F-s*E+r*w)*U,t[6]=(g*_-m*T-p*b)*U,t[7]=(h*T-f*_+u*b)*U,t[8]=(a*R-o*E+l*y)*U,t[9]=(n*E-e*R-r*y)*U,t[10]=(m*S-x*_+p*v)*U,t[11]=(d*_-h*S-u*v)*U,t[12]=(o*w-a*C-c*y)*U,t[13]=(e*C-n*w+s*y)*U,t[14]=(x*b-m*M-g*v)*U,t[15]=(h*M-d*b+f*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,m=r*d,x=a*h,g=a*d,p=o*d,v=c*l,b=c*h,_=c*d,M=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*M,s[1]=(u+_)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(u-_)*S,s[5]=(1-(f+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+b)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),c=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,d=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ci)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ci)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fc.prototype.isMatrix4=!0;var le=fc,nr=new N,si=new le,N0=new N(0,0,0),U0=new N(1,1,1),ts=new N,ao=new N,kn=new N,Bu=new le,zu=new vn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,ku=new N,ir=new vn,Ni=new le,oo=new N,Zr=new N,O0=new N,B0=new vn,Gu=new N(1,0,0),Vu=new N(0,1,0),Hu=new N(0,0,1),Wu={type:"added"},z0={type:"removed"},sr={type:"childadded",child:null},Pl={type:"childremoved",child:null},Tn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Sn,n=new vn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ie}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Zr,oo,this.up):Ni.lookAt(oo,Zr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ni),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),sr.child=t,this.dispatchEvent(sr),sr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new N(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},co={h:0,s:0,l:0};function Ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=R0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return xe.workingToColorSpace(bn.copy(this),t),Math.round(fe(bn.r*255,0,255))*65536+Math.round(fe(bn.g*255,0,255))*256+Math.round(fe(bn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=en){xe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(co);let n=El(es.h,co.h,e),s=El(es.s,co.s,e),r=El(es.l,co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new kt;kt.NAMES=Yf;var Ls=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new N,Ui=new N,Nl=new N,Fi=new N,rr=new N,ar=new N,Xu=new N,Ul=new N,Fl=new N,Ol=new N,Bl=new ae,zl=new ae,kl=new ae,rs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Ui.subVectors(n,e),Nl.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Ui),c=ri.dot(Nl),l=Ui.dot(Ui),h=Ui.dot(Nl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Ui.subVectors(t,e),ri.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ri.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),Ul.subVectors(t,n);let c=rr.dot(Ul),l=ar.dot(Ul);if(c<=0&&l<=0)return e.copy(n);Fl.subVectors(t,s);let h=rr.dot(Fl),d=ar.dot(Fl);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(rr,a);Ol.subVectors(t,r);let u=rr.dot(Ol),m=ar.dot(Ol);if(m>=0&&u<=m)return e.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ar,o);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Xu.subVectors(r,s),o=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Xu,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),ho.subVectors(this.max,Jr),or.subVectors(t.a,Jr),cr.subVectors(t.b,Jr),lr.subVectors(t.c,Jr),ns.subVectors(cr,or),is.subVectors(lr,cr),Is.subVectors(or,lr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Is.z,Is.y,ns.z,0,-ns.x,is.z,0,-is.x,Is.z,0,-Is.x,-ns.y,ns.x,0,-is.y,is.x,0,-Is.y,Is.x,0];return!Gl(e,or,cr,lr,ho)||(e=[1,0,0,0,1,0,0,0,1],!Gl(e,or,cr,lr,ho))?!1:(uo.crossVectors(ns,is),e=[uo.x,uo.y,uo.z],Gl(e,or,cr,lr,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,lo=new Ti,or=new N,cr=new N,lr=new N,ns=new N,is=new N,Is=new N,Jr=new N,ho=new N,uo=new N,Cs=new N;function Gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new N,fo=new ut,G0=0,ve=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var la=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},V0=new Ti,$r=new N,Vl=new N,as=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):V0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(Vl)),this.expandByPoint($r.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},H0=0,ti=new le,Hl=new Tn,hr=new N,Gn=new Ti,Kr=new Ti,pn=new N,ge=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I0(t)?ha:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Gn.min,Kr.min),Gn.expandByPoint(pn),pn.addVectors(Gn.max,Kr.max),Gn.expandByPoint(pn)):(Gn.expandByPoint(Kr.min),Gn.expandByPoint(Kr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)pn.fromBufferAttribute(o,l),c&&(hr.fromBufferAttribute(t,l),pn.add(hr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new N,c[y]=new N;let l=new N,h=new N,d=new N,f=new ut,u=new ut,m=new ut,x=new N,g=new N;function p(y,w,E){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,y),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),h.sub(l),d.sub(l),u.sub(f),m.sub(f);let C=1/(u.x*m.y-m.x*u.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(C),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(C),o[y].add(x),o[w].add(x),o[E].add(x),c[y].add(g),c[w].add(g),c[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let y=0,w=v.length;y<w;++y){let E=v[y],C=E.start,R=E.count;for(let F=C,D=C+R;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new N,_=new N,M=new N,S=new N;function T(y){M.fromBufferAttribute(s,y),S.copy(M);let w=o[y];b.copy(w),b.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(S,w);let C=_.dot(c[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,C)}for(let y=0,w=v.length;y<w;++y){let E=v[y],C=E.start,R=E.count;for(let F=C,D=C+R;F<D;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new ve(f,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new N,W0=new N,X0=new ie,oi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wl.subVectors(n,e).cross(W0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||X0.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},q0=0,ki=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Rr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=Wi,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new N,Xl=new N,po=new N,mo=new N,Xo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xl.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(Xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),c=-mo.dot(po),l=mo.lengthSq(),h=Math.abs(1-a*a),d,f,u,m;if(h>0)if(d=a*c-o,f=a*o-c,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xl).addScaledVector(po,f),u}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,b=n.z-a.z,_=Math.abs(c),M=Math.abs(l),S=Math.abs(h),T,y,w,E,C,R,F,D,U,k,O,L;if(_>=M&&_>=S?(w=c,R=d,U=m,L=p,c>=0?(T=l,y=h,E=f,C=u,F=x,D=g,k=v,O=b):(T=h,y=l,E=u,C=f,F=g,D=x,k=b,O=v)):M>=S?(w=l,R=f,U=x,L=v,l>=0?(T=h,y=c,E=u,C=d,F=g,D=m,k=b,O=p):(T=c,y=h,E=d,C=u,F=m,D=g,k=p,O=b)):(w=h,R=u,U=g,L=b,h>=0?(T=c,y=l,E=d,C=f,F=m,D=x,k=p,O=v):(T=l,y=c,E=f,C=d,F=x,D=m,k=v,O=p)),w===0)return null;let H=T/w,q=y/w,$=1/w,_t=E-H*R,Mt=C-q*R,Xt=F-H*U,Kt=D-q*U,re=k-H*L,tt=O-q*L,st=re*Kt-tt*Xt,mt=_t*tt-Mt*re,Bt=Xt*Mt-Kt*_t;if(s){if(st<0||mt<0||Bt<0)return null}else if((st<0||mt<0||Bt<0)&&(st>0||mt>0||Bt>0))return null;let xt=st+mt+Bt;if(xt===0)return null;let Gt=$*(st*R+mt*U+Bt*L);return(xt>0?Gt<0:Gt>0)?null:this.at(Gt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new le,Rs=new Xo,go=new as,Yu=new N,xo=new N,vo=new N,_o=new N,ql=new N,yo=new N,ju=new N,Mo=new N,Zt=class extends Tn{constructor(t=new ge,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ql.fromBufferAttribute(d,t),a?yo.addScaledVector(ql,h):yo.addScaledVector(ql.sub(e),h))}e.add(yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(go.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(go,Yu)===null||Rs.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,M=b;_<M;_+=3){let S=o.getX(_),T=o.getX(_+1),y=o.getX(_+2);s=bo(this,p,t,n,l,h,d,S,T,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=bo(this,a,t,n,l,h,d,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,M=b;_<M;_+=3){let S=_,T=_+1,y=_+2;s=bo(this,p,t,n,l,h,d,S,T,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,b=g+1,_=g+2;s=bo(this,a,t,n,l,h,d,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Y0(i,t,e,n,s,r,a,o){let c;if(t.side===_n?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ms,o),c===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:i}}function bo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,xo),i.getVertexPosition(c,vo),i.getVertexPosition(l,_o);let h=Y0(i,t,e,n,xo,vo,_o,ju);if(h){let d=new N;rs.getBarycoord(ju,xo,vo,_o,d),s&&(h.uv=rs.getInterpolatedAttribute(s,o,c,l,d,new ut)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,c,l,d,new ut)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};rs.getNormal(xo,vo,_o,f.normal),h.face=f,h.barycoord=d}return h}var Ns=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new le,Zu=new le,So=[],Ju=new Ti,j0=new le,Qr=new Zt,ta=new as,Vn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),Ju.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),ta.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),t.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Zu.multiplyMatrices(n,ur),Qr.matrixWorld=Zu,Qr.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let c=So[a];c.instanceId=r,c.object=this,e.push(c)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,yc,ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new as,Z0=new ut(.5,.5),To=new N,Tr=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],b=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-a,u-h,p-m,M-v).normalize(),s[1].setComponents(l+a,u+h,p+m,M+v).normalize(),s[2].setComponents(l+o,u+d,p+x,M+b).normalize(),s[3].setComponents(l-o,u-d,p-x,M-b).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,u-f,p-g,M-_).normalize();else if(s[4].setComponents(l-c,u-f,p-g,M-_).normalize(),e===ci)s[5].setComponents(l+c,u+f,p+g,M+_).normalize();else if(e===_r)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=Z0.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ua=class extends mn{constructor(t=[],e=gs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gi=class extends mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends mn{constructor(t,e,n=hi,s,r,a,o=Ze,c=Ze,l,h=bi,d=1){if(h!==bi&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends os{constructor(t,e=hi,n=gs,s,r,a=Ze,o=Ze,c,l=bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function m(x,g,p,v,b,_,M,S,T,y,w){let E=_/T,C=M/y,R=_/2,F=M/2,D=S/2,U=T+1,k=y+1,O=0,L=0,H=new N;for(let q=0;q<k;q++){let $=q*C-F;for(let _t=0;_t<U;_t++){let Mt=_t*E-R;H[x]=Mt*v,H[g]=$*b,H[p]=D,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),d.push(_t/T),d.push(1-q/y),O+=1}}for(let q=0;q<y;q++)for(let $=0;$<T;$++){let _t=f+$+U*q,Mt=f+$+U*(q+1),Xt=f+($+1)+U*(q+1),Kt=f+($+1)+U*q;c.push(_t,Mt,Kt),c.push(Mt,Xt,Kt),L+=6}o.addGroup(u,L,w),u+=L,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ve=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function v(){let _=new N,M=new N,S=0,T=(e-t)/n;for(let y=0;y<=r;y++){let w=[],E=y/r,C=E*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,D=F*c+o,U=Math.sin(D),k=Math.cos(D);M.x=C*U,M.y=-E*n+g,M.z=C*k,d.push(M.x,M.y,M.z),_.set(U,T,k).normalize(),f.push(_.x,_.y,_.z),u.push(F,1-E),w.push(m++)}x.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let E=x[w][y],C=x[w+1][y],R=x[w+1][y+1],F=x[w][y+1];(t>0||w!==0)&&(h.push(E,C,F),S+=3),(e>0||w!==r-1)&&(h.push(C,R,F),S+=3)}l.addGroup(p,S,0),p+=S}function b(_){let M=m,S=new ut,T=new N,y=0,w=_===!0?t:e,E=_===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*E,0),f.push(0,E,0),u.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let D=R/s*c+o,U=Math.cos(D),k=Math.sin(D);T.x=w*k,T.y=g*E,T.z=w*U,d.push(T.x,T.y,T.z),f.push(0,E,0),S.x=U*.5+.5,S.y=k*.5*E+.5,u.push(S.x,S.y),m++}for(let R=0;R<s;R++){let F=M+R,D=C+R;_===!0?h.push(D,D+1,F):h.push(D+1,D,F),y+=3}l.addGroup(p,y,_===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nn=class i extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new N,_=new N,M=new N;for(let S=0;S<e.length;S+=3)u(e[S+0],b),u(e[S+1],_),u(e[S+2],M),c(b,_,M,v)}function c(v,b,_,M){let S=M+1,T=[];for(let y=0;y<=S;y++){T[y]=[];let w=v.clone().lerp(_,y/S),E=b.clone().lerp(_,y/S),C=S-y;for(let R=0;R<=C;R++)R===0&&y===S?T[y][R]=w:T[y][R]=w.clone().lerp(E,R/C)}for(let y=0;y<S;y++)for(let w=0;w<2*(S-y)-1;w++){let E=Math.floor(w/2);w%2===0?(f(T[y][E+1]),f(T[y+1][E]),f(T[y][E])):(f(T[y][E+1]),f(T[y+1][E+1]),f(T[y+1][E]))}}function l(v){let b=new N;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new N;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(_,1-M)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],_=a[v+2],M=a[v+4],S=Math.max(b,_,M),T=Math.min(b,_,M);S>.9&&T<.1&&(b<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){let v=new N,b=new N,_=new N,M=new N,S=new ut,T=new ut,y=new ut;for(let w=0,E=0;w<r.length;w+=9,E+=6){v.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),M.copy(v).add(b).add(_).divideScalar(3);let C=g(M);x(S,E+0,v,C),x(T,E+2,b,C),x(y,E+4,_,C)}}function x(v,b,_,M){M<0&&v.x===1&&(a[b]=v.x-1),_.x===0&&_.z===0&&(a[b]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ai=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new le;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(fe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $u=new N,Ku=new N,Yl=new Rh,jl=new Rh,Zl=new Rh,li=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ku.subVectors(s[0],s[1]).add(s[0]),l=Ku);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Yl.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,m,x,g),jl.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,m,x,g),Zl.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),jl.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Zl.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Yl.calc(c),jl.calc(c),Zl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function J0(i,t){let e=1-i;return e*e*t}function $0(i,t){return 2*(1-i)*i*t}function K0(i,t){return i*i*t}function na(i,t,e,n){return J0(i,t)+$0(i,e)+K0(i,n)}function Q0(i,t){let e=1-i;return e*e*e*t}function tp(i,t){let e=1-i;return 3*e*e*i*t}function ep(i,t){return 3*(1-i)*i*i*t}function np(i,t){return i*i*i*t}function ia(i,t,e,n,s){return Q0(i,t)+tp(i,e)+ep(i,n)+np(i,s)}var pa=class extends Hn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Hn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Hn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Hn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Hn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Hn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Qu(o,c.x,l.x,h.x,d.x),Qu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:li,CubicBezierCurve:pa,CubicBezierCurve3:jo,EllipseCurve:wr,LineCurve:ma,LineCurve3:Zo,QuadraticBezierCurve:ga,QuadraticBezierCurve3:xa,SplineCurve:va}),$o=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jo[s.type]().fromJSON(s))}return this}},_a=class extends $o{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ma(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ga(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new pa(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new wr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wn=class extends _a{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=cp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,d=c;for(let f=e;f<s;f+=e){let u=i[f],m=i[f+1];u<o&&(o=u),m<c&&(c=m),u>h&&(h=u),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ya(r,a,e,o,c,l,0),a}function jf(i,t,e,n,s){let r;if(s===_p(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tf(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(ba(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ya(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?rp(i,n,s,r):sp(i)){t.push(c.i,i.i,l.i),ba(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ap(Us(i),t),ya(i,t,e,n,s,r,2)):a===2&&op(i,t,e,n,s,r):ya(Us(i),t,e,n,s,r,1);break}}}function sp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),u=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&ea(s,o,r,c,a,l,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,c,l),m=Math.min(h,d,f),x=Math.max(o,c,l),g=Math.max(h,d,f),p=nh(u,m,t,e,n),v=nh(x,g,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=v;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ea(o,h,c,d,l,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ea(o,h,c,d,l,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ea(o,h,c,d,l,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ea(o,h,c,d,l,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ap(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ar(n,s)&&Jf(n,e,e.next,s)&&Ma(n,s)&&Ma(s,n)&&(t.push(n.i,e.i,s.i),ba(e),ba(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function op(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gp(a,o)){let c=$f(a,o);a=Us(a,a.next),c=Us(c,c.next),ya(a,t,e,n,s,r,0),ya(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=jf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mp(l))}s.sort(lp);for(let r=0;r<s.length;r++)e=hp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hp(i,t){let e=up(i,t);if(!e)return t;let n=$f(e,i);return Us(n,n.next),Us(e,e.next)}function up(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,e))return e;do{if(Ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Zf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ma(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&fp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function fp(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function dp(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ea(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Zf(i,t,e,n,s,r,a,o)}function gp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xp(i,t)&&(Ma(i,t)&&Ma(t,i)&&vp(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Ar(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function Jf(i,t,e,n){let s=Ao(Xe(i,t,e)),r=Ao(Xe(i,t,n)),a=Ao(Xe(e,n,i)),o=Ao(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&wo(i,e,t)||r===0&&wo(i,n,t)||a===0&&wo(e,i,n)||o===0&&wo(e,t,n))}function wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ma(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function vp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){let e=ih(i.i,i.x,i.y),n=ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tf(i,t,e,n){let s=ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var sh=class{static triangulate(t,e,n=2){return ip(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ef(t),nf(n,t);let a=t.length;e.forEach(ef);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,nf(n,e[c]);let o=sh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends ge{constructor(t=new Wn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:yp,b,_=!1,M,S,T,y;if(p){b=p.getSpacedPoints(h),_=!0,f=!1;let ot=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(h,ot),S=new N,T=new N,y=new N}f||(g=0,u=0,m=0,x=0);let w=o.extractPoints(l),E=w.shape,C=w.holes;if(!Mi.isClockWise(E)){E=E.reverse();for(let ot=0,ft=C.length;ot<ft;ot++){let dt=C[ot];Mi.isClockWise(dt)&&(C[ot]=dt.reverse())}}function F(ot){let dt=10000000000000001e-36,pt=ot[0];for(let yt=1;yt<=ot.length;yt++){let Jt=yt%ot.length,jt=ot[Jt],ee=jt.x-pt.x,se=jt.y-pt.y,B=ee*ee+se*se,Te=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(pt.x),Math.abs(pt.y)),de=dt*Te*Te;if(B<=de){ot.splice(Jt,1),yt--;continue}pt=jt}}F(E),C.forEach(F);let D=C.length,U=E;for(let ot=0;ot<D;ot++){let ft=C[ot];E=E.concat(ft)}function k(ot,ft,dt){return ft||te("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(ft,dt)}let O=E.length;function L(ot,ft,dt){let pt,yt,Jt,jt=ot.x-ft.x,ee=ot.y-ft.y,se=dt.x-ot.x,B=dt.y-ot.y,Te=jt*jt+ee*ee,de=jt*B-ee*se;if(Math.abs(de)>Number.EPSILON){let P=Math.sqrt(Te),A=Math.sqrt(se*se+B*B),X=ft.x-ee/P,J=ft.y+jt/P,et=dt.x-B/A,gt=dt.y+se/A,vt=((et-X)*B-(gt-J)*se)/(jt*B-ee*se);pt=X+jt*vt-ot.x,yt=J+ee*vt-ot.y;let it=pt*pt+yt*yt;if(it<=2)return new ut(pt,yt);Jt=Math.sqrt(it/2)}else{let P=!1;jt>Number.EPSILON?se>Number.EPSILON&&(P=!0):jt<-Number.EPSILON?se<-Number.EPSILON&&(P=!0):Math.sign(ee)===Math.sign(B)&&(P=!0),P?(pt=-ee,yt=jt,Jt=Math.sqrt(Te)):(pt=jt,yt=ee,Jt=Math.sqrt(Te/2))}return new ut(pt/Jt,yt/Jt)}let H=[];for(let ot=0,ft=U.length,dt=ft-1,pt=ot+1;ot<ft;ot++,dt++,pt++)dt===ft&&(dt=0),pt===ft&&(pt=0),H[ot]=L(U[ot],U[dt],U[pt]);let q=[],$,_t=H.concat();for(let ot=0,ft=D;ot<ft;ot++){let dt=C[ot];$=[];for(let pt=0,yt=dt.length,Jt=yt-1,jt=pt+1;pt<yt;pt++,Jt++,jt++)Jt===yt&&(Jt=0),jt===yt&&(jt=0),$[pt]=L(dt[pt],dt[Jt],dt[jt]);q.push($),_t=_t.concat($)}let Mt;if(g===0)Mt=Mi.triangulateShape(U,C);else{let ot=[],ft=[];for(let dt=0;dt<g;dt++){let pt=dt/g,yt=u*Math.cos(pt*Math.PI/2),Jt=m*Math.sin(pt*Math.PI/2)+x;for(let jt=0,ee=U.length;jt<ee;jt++){let se=k(U[jt],H[jt],Jt);mt(se.x,se.y,-yt),pt===0&&ot.push(se)}for(let jt=0,ee=D;jt<ee;jt++){let se=C[jt];$=q[jt];let B=[];for(let Te=0,de=se.length;Te<de;Te++){let P=k(se[Te],$[Te],Jt);mt(P.x,P.y,-yt),pt===0&&B.push(P)}pt===0&&ft.push(B)}}Mt=Mi.triangulateShape(ot,ft)}let Xt=Mt.length,Kt=m+x;for(let ot=0;ot<O;ot++){let ft=f?k(E[ot],_t[ot],Kt):E[ot];_?(T.copy(M.normals[0]).multiplyScalar(ft.x),S.copy(M.binormals[0]).multiplyScalar(ft.y),y.copy(b[0]).add(T).add(S),mt(y.x,y.y,y.z)):mt(ft.x,ft.y,0)}for(let ot=1;ot<=h;ot++)for(let ft=0;ft<O;ft++){let dt=f?k(E[ft],_t[ft],Kt):E[ft];_?(T.copy(M.normals[ot]).multiplyScalar(dt.x),S.copy(M.binormals[ot]).multiplyScalar(dt.y),y.copy(b[ot]).add(T).add(S),mt(y.x,y.y,y.z)):mt(dt.x,dt.y,d/h*ot)}for(let ot=g-1;ot>=0;ot--){let ft=ot/g,dt=u*Math.cos(ft*Math.PI/2),pt=m*Math.sin(ft*Math.PI/2)+x;for(let yt=0,Jt=U.length;yt<Jt;yt++){let jt=k(U[yt],H[yt],pt);mt(jt.x,jt.y,d+dt)}for(let yt=0,Jt=C.length;yt<Jt;yt++){let jt=C[yt];$=q[yt];for(let ee=0,se=jt.length;ee<se;ee++){let B=k(jt[ee],$[ee],pt);_?mt(B.x,B.y+b[h-1].y,b[h-1].x+dt):mt(B.x,B.y,d+dt)}}}re(),tt();function re(){let ot=s.length/3;if(f){let ft=0,dt=O*ft;for(let pt=0;pt<Xt;pt++){let yt=Mt[pt];Bt(yt[2]+dt,yt[1]+dt,yt[0]+dt)}ft=h+g*2,dt=O*ft;for(let pt=0;pt<Xt;pt++){let yt=Mt[pt];Bt(yt[0]+dt,yt[1]+dt,yt[2]+dt)}}else{for(let ft=0;ft<Xt;ft++){let dt=Mt[ft];Bt(dt[2],dt[1],dt[0])}for(let ft=0;ft<Xt;ft++){let dt=Mt[ft];Bt(dt[0]+O*h,dt[1]+O*h,dt[2]+O*h)}}n.addGroup(ot,s.length/3-ot,0)}function tt(){let ot=s.length/3,ft=0;st(U,ft),ft+=U.length;for(let dt=0,pt=C.length;dt<pt;dt++){let yt=C[dt];st(yt,ft),ft+=yt.length}n.addGroup(ot,s.length/3-ot,1)}function st(ot,ft){let dt=ot.length;for(;--dt>=0;){let pt=dt,yt=dt-1;yt<0&&(yt=ot.length-1);for(let Jt=0,jt=h+g*2;Jt<jt;Jt++){let ee=O*Jt,se=O*(Jt+1),B=ft+pt+ee,Te=ft+yt+ee,de=ft+yt+se,P=ft+pt+se;xt(B,Te,de,P)}}}function mt(ot,ft,dt){c.push(ot),c.push(ft),c.push(dt)}function Bt(ot,ft,dt){Gt(ot),Gt(ft),Gt(dt);let pt=s.length/3,yt=v.generateTopUV(n,s,pt-3,pt-2,pt-1);Ie(yt[0]),Ie(yt[1]),Ie(yt[2])}function xt(ot,ft,dt,pt){Gt(ot),Gt(ft),Gt(pt),Gt(ft),Gt(dt),Gt(pt);let yt=s.length/3,Jt=v.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);Ie(Jt[0]),Ie(Jt[1]),Ie(Jt[3]),Ie(Jt[1]),Ie(Jt[2]),Ie(Jt[3])}function Gt(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function Ie(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,t.options)}},yp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-d),new ut(f,1-m),new ut(x,1-p)]:[new ut(o,1-c),new ut(h,1-d),new ut(u,1-m),new ut(g,1-p)]}};function Mp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cs=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fs=class i extends ge{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new N,f=new ut,u=new N,m=new N,x=new N,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let v=0;v<=e;v++){let b=n+v*h*s,_=Math.sin(b),M=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*_,d.y=t[S].y,d.z=t[S].x*M,a.push(d.x,d.y,d.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let T=c[3*S+0]*_,y=c[3*S+1],w=c[3*S+0]*M;l.push(T,y,w)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,M=_,S=_+t.length,T=_+t.length+1,y=_+1;r.push(M,S,y),r.push(T,y,S)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-a;for(let b=0;b<l;b++){let _=b*d-r;m.push(_,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let b=v+l*p,_=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;u.push(b,_,S),u.push(_,M,S)}this.setIndex(u),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vi=class i extends ge{constructor(t=new Wn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(a,2));function l(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;Mi.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];Mi.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=Mi.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];u=u.concat(v)}for(let g=0,p=u.length;g<p;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],b=v[0]+d,_=v[1]+d,M=v[2]+d;n.push(b,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function bp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ye=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new N,f=new N,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,_=a+b*o,M=t*Math.cos(_),S=Math.sqrt(t*t-M*M),T=0;p===0&&a===0?T=.5/e:p===n&&c===Math.PI&&(T=-.5/e);for(let y=0;y<=e;y++){let w=y/e,E=s+w*r;d.x=-S*Math.cos(E),d.y=M,d.z=S*Math.sin(E),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(w+T,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],_=h[p][v],M=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&u.push(b,_,S),(p!==n-1||c<Math.PI)&&u.push(_,M,S)}this.setIndex(u),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ls=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=new N,u=new N,m=new N;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,_=(s+1)*x+g;c.push(p,v,_),c.push(v,b,_)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hi=class i extends ge{constructor(t=new xa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new ut,h=new N,d=[],f=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),p()}function g(b){h=t.getPointAt(b/e,h);let _=a.normals[b],M=a.binormals[b];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,y=Math.sin(T),w=-Math.cos(T);c.x=w*_.x+y*M.x,c.y=w*_.y+y*M.y,c.z=w*_.z+y*M.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let M=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),T=(s+1)*b+_,y=(s+1)*(b-1)+_;m.push(M,S,y),m.push(S,T,y)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)l.x=b/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sf(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Kf={clone:Vs,merge:wn},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ko=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hs=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-n;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case th:a=t,c=2*n-e;break;case eh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+v*a[l+M]+b*a[c+M]+_*a[d+M];return r}},ec=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},nc=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let f=o*2,u=t-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],p=u*f+m*2,v=d[p],b=d[p+1],_=t*f+m*2,M=h[_],S=h[_+1],T=Ep(n,e,v,M,s);r[m]=Qf(T,x,b,S,g)}return r}};function Qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ap(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ep(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ap(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jl(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case Kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jl(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&C0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ko;var fs=class extends Xn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=sa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="color";var rc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="number";var ac=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ta=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Xn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=sa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="vector";var Do={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(af(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!af(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function af(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var cc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new cc,Er=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,lc=class extends Er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Do.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=dr.get(a);d===void 0&&(d=[],dr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=yr("img");function c(){h(),e&&e(this);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Do.remove(`image:${t}`);let f=dr.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onError&&m.onError(d)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Do.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var wa=class extends Er{constructor(t){super(t)}load(t,e,n,s){let r=new mn,a=new lc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ir=class extends Tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$l=new le,of=new N,cf=new N,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($l,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new N,Io=new vn,_i=new N,Ia=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,Io,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Io,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Eo,Io,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Io,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new N,lf=new ut,hf=new ut,xn=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,lf,hf),e.subVectors(hf,lf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rh=class extends Ea{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends Ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ps=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends Ea{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pr=-90,mr=1,hc=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new xn(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new xn(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new xn(pr,mr,t,e);o.layers=this.layers,this.add(o);let c=new xn(pr,mr,t,e);c.layers=this.layers,this.add(c);let l=new xn(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},uc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ph="\\[\\]\\.:\\/",Ip=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Cp="[^"+Ph.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Dp=/(WCOD+)?/.source.replace("WCOD",Cp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Np=new RegExp("^"+Rp+Dp+Pp+Lp+"$"),Up=["material","materials","bones","map"],oh=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=oh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var zh=class zh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zh.prototype.isMatrix2=!0;var ch=zh;function Nh(i,t,e,n){let s=Fp(n);switch(e){case Ah:return i*t;case yc:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case _s:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Ic:case Cc:case Dc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Fa:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jc:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(i){switch(i){case Un:case bh:return{byteLength:1,components:1};case Dr:case Sh:case In:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case hi:case xc:case ni:return{byteLength:4,components:1};case Th:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,K1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`uniform float scale;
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,r2=`uniform vec3 diffuse;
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
}`,a2=`#define LAMBERT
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
}`,o2=`#define LAMBERT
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
}`,c2=`#define MATCAP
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
}`,l2=`#define MATCAP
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
}`,h2=`#define NORMAL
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
}`,u2=`#define NORMAL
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
}`,f2=`#define PHONG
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
}`,d2=`#define PHONG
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
}`,p2=`#define STANDARD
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
}`,m2=`#define STANDARD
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
}`,g2=`#define TOON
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
}`,x2=`#define TOON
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
}`,v2=`uniform float size;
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
}`,_2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,M2=`uniform vec3 color;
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
}`,b2=`uniform float rotation;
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
}`,S2=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:jp,alphatest_pars_fragment:Zp,aomap_fragment:Jp,aomap_pars_fragment:$p,batching_pars_vertex:Kp,batching_vertex:Qp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:cm,color_fragment:lm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:vm,emissivemap_pars_fragment:_m,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Tm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:Em,fog_pars_vertex:Im,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:km,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:c1,normal_fragment_maps:l1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:v1,packing:_1,premultiplied_alpha_fragment:y1,project_vertex:M1,dithering_fragment:b1,dithering_pars_fragment:S1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:E1,shadowmap_vertex:I1,shadowmask_pars_fragment:C1,skinbase_vertex:R1,skinning_pars_vertex:D1,skinning_vertex:P1,skinnormal_vertex:L1,specularmap_fragment:N1,specularmap_pars_fragment:U1,tonemapping_fragment:F1,tonemapping_pars_fragment:O1,transmission_fragment:B1,transmission_pars_fragment:z1,uv_pars_fragment:k1,uv_pars_vertex:G1,uv_vertex:V1,worldpos_vertex:H1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:j1,cube_frag:Z1,depth_vert:J1,depth_frag:$1,distance_vert:K1,distance_frag:Q1,equirect_vert:t2,equirect_frag:e2,linedashed_vert:n2,linedashed_frag:i2,meshbasic_vert:s2,meshbasic_frag:r2,meshlambert_vert:a2,meshlambert_frag:o2,meshmatcap_vert:c2,meshmatcap_frag:l2,meshnormal_vert:h2,meshnormal_frag:u2,meshphong_vert:f2,meshphong_frag:d2,meshphysical_vert:p2,meshphysical_frag:m2,meshtoon_vert:g2,meshtoon_frag:x2,points_vert:v2,points_frag:_2,shadow_vert:y2,shadow_frag:M2,sprite_vert:b2,sprite_frag:S2},Et={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Di={basic:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:wn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:wn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new kt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:wn([Et.points,Et.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:wn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:wn([Et.common,Et.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:wn([Et.sprite,Et.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:wn([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:wn([Et.lights,Et.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var nl={r:0,b:0,g:0},T2=new le,Sd=new ie;Sd.set(-1,0,0,0,1,0,0,0,1);function w2(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,c,l,h=null,d=0,f=null;function u(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function m(v){let b=!1,_=u(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){let _=u(b);_&&(_.isCubeTexture||_.mapping===Ra)?(l===void 0&&(l=new Zt(new an(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Vs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sd),l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ee,(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new qe(2,2),new Ce({name:"BackgroundMaterial",uniforms:Vs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(nl,Dh(i)),e.buffers.color.setClear(nl.r,nl.g,nl.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function A2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,R,F,D,U){let k=!1,O=d(C,D,F,R);r!==O&&(r=O,l(r.object)),k=u(C,D,F,U),k&&m(C,D,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(C,R,F,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,R,F,D){let U=D.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let O=C.isInstancedMesh===!0?C.id:0,L=k[O];L===void 0&&(L={},k[O]=L);let H=L[F.id];H===void 0&&(H={},L[F.id]=H);let q=H[U];return q===void 0&&(q=f(c()),H[U]=q),q}function f(C){let R=[],F=[],D=[];for(let U=0;U<e;U++)R[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:D,object:C,attributes:{},index:null}}function u(C,R,F,D){let U=r.attributes,k=R.attributes,O=0,L=F.getAttributes();for(let H in L)if(L[H].location>=0){let $=U[H],_t=k[H];if(_t===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),$===void 0||$.attribute!==_t||_t&&$.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function m(C,R,F,D){let U={},k=R.attributes,O=0,L=F.getAttributes();for(let H in L)if(L[H].location>=0){let $=k[H];$===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let _t={};_t.attribute=$,$&&$.data&&(_t.data=$.data),U[H]=_t,O++}r.attributes=U,r.attributesNum=O,r.index=D}function x(){let C=r.newAttributes;for(let R=0,F=C.length;R<F;R++)C[R]=0}function g(C){p(C,0)}function p(C,R){let F=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;F[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),U[C]!==R&&(i.vertexAttribDivisor(C,R),U[C]=R)}function v(){let C=r.newAttributes,R=r.enabledAttributes;for(let F=0,D=R.length;F<D;F++)R[F]!==C[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function b(C,R,F,D,U,k,O){O===!0?i.vertexAttribIPointer(C,R,F,U,k):i.vertexAttribPointer(C,R,F,D,U,k)}function _(C,R,F,D){x();let U=D.attributes,k=F.getAttributes(),O=R.defaultAttributeValues;for(let L in k){let H=k[L];if(H.location>=0){let q=U[L];if(q===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let $=q.normalized,_t=q.itemSize,Mt=t.get(q);if(Mt===void 0)continue;let Xt=Mt.buffer,Kt=Mt.type,re=Mt.bytesPerElement,tt=Kt===i.INT||Kt===i.UNSIGNED_INT||q.gpuType===xc;if(q.isInterleavedBufferAttribute){let st=q.data,mt=st.stride,Bt=q.offset;if(st.isInstancedInterleavedBuffer){for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt,st.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let xt=0;xt<H.locationSize;xt++)g(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let xt=0;xt<H.locationSize;xt++)b(H.location+xt,_t/H.locationSize,Kt,$,mt*re,(Bt+_t/H.locationSize*xt)*re,tt)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,q.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<H.locationSize;st++)g(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let st=0;st<H.locationSize;st++)b(H.location+st,_t/H.locationSize,Kt,$,_t*re,_t/H.locationSize*st*re,tt)}}else if(O!==void 0){let $=O[L];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(H.location,$);break;case 3:i.vertexAttrib3fv(H.location,$);break;case 4:i.vertexAttrib4fv(H.location,$);break;default:i.vertexAttrib1fv(H.location,$)}}}}v()}function M(){w();for(let C in n){let R=n[C];for(let F in R){let D=R[F];for(let U in D){let k=D[U];for(let O in k)h(k[O].object),delete k[O];delete D[U]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let R=n[C.id];for(let F in R){let D=R[F];for(let U in D){let k=D[U];for(let O in k)h(k[O].object),delete k[O];delete D[U]}}delete n[C.id]}function T(C){for(let R in n){let F=n[R];for(let D in F){let U=F[D];if(U[C.id]===void 0)continue;let k=U[C.id];for(let O in k)h(k[O].object),delete k[O];delete U[C.id]}}}function y(C){for(let R in n){let F=n[R],D=C.isInstancedMesh===!0?C.id:0,U=F[D];if(U!==void 0){for(let k in U){let O=U[k];for(let L in O)h(O[L].object),delete O[L];delete U[k]}delete F[D],Object.keys(F).length===0&&delete n[R]}}}function w(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function E2(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let y=T===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Un&&T!==ni&&!y&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:S}}function C2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,b=v*4,_=p.clippingState||null;c.value=_,_=h(m,f,b,u);for(let M=0;M!==b;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=u;b!==x;++b,_+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ur=4,R2=6,D2=20,P2=256,ka=new ps,ed=new kt,kh=null,Gh=0,Vh=0,Hh=!1,L2=new N,Hs=new N,sl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=L2}=r;kh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(kh,Gh,Vh),this._renderer.xr.enabled=Hh,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:In,format:Fn,colorSpace:ra,depthBuffer:!1},s=nd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=N2(r)),this._blurMaterial=F2(r,t,e),this._ggxMaterial=U2(r,t,e)}return s}_compileMaterial(t){let e=new Zt(new ge,t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,s,r){let c=new xn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(ed),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new an,new Je({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(ed),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let M=this._cubeSize;Nr(s,_*M,b>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(x,c),d.render(t,c)}d.toneMapping=u,d.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Nr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),f=l*1.25,u=d*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Ur?n-m+Ur:0),p=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=m-e,Nr(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,ka),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Nr(t,g,p,3*x,2*x),s.setRenderTarget(t),s.render(o,ka)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Ur?s-this._lodMax+Ur:0),f=4*(this._cubeSize-h);Nr(e,d,f,3*h,2*h),a.setRenderTarget(e),a.render(c,ka)}};function N2(i){let t=[],e=[],n=i,s=i-Ur+1+R2;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,f=6,u=3,m=new Float32Array(u*f*d),x=new Float32Array(u*f*d);for(let p=0;p<d;p++){let v=p%3*2/3-1,b=p>2?0:-1,_=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];m.set(_,u*f*p);for(let M=0;M<f;M++){let S=h[M*2]*2-1,T=h[M*2+1]*2-1;p===0?Hs.set(1,T,S):p===1?Hs.set(-S,1,-T):p===2?Hs.set(-S,T,1):p===3?Hs.set(-1,T,-S):p===4?Hs.set(-S,-1,T):Hs.set(S,T,-1),Hs.toArray(x,(p*f+M)*u)}}let g=new ge;g.setAttribute("position",new ve(m,u)),g.setAttribute("outputDirection",new ve(x,u)),e.push(new Zt(g,null)),n>Ur&&n--}return{lodMeshes:e,sizeLods:t}}function nd(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U2(i,t,e){return new Ce({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function F2(i,t,e){return new Ce({name:"SphericalGaussianBlur",defines:{SAMPLES:D2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function id(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function sd(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var rl=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ii});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=rn),new hc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function O2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===pc||u===mc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new rl(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let u=f.mapping,m=u===pc||u===mc,x=u===gs||u===Gs;if(m||x){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new sl(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new sl(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===pc?f.mapping=gs:u===mc&&(f.mapping=Gs),f}function c(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function l(f){let u=f.target;u.removeEventListener("dispose",l);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function B2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function z2(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(u!==null){let v=u.array;x=u.version;for(let b=0,_=v.length;b<_;b+=3){let M=v[b+0],S=v[b+1],T=v[b+2];f.push(M,S,S,T,T,M)}}else{let v=m.array;x=m.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let M=b+0,S=b+1,T=b+2;f.push(M,S,S,T,T,M)}}let g=new(m.count>=65535?ha:la)(f,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function k2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function G2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V2(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*d),T=new oa(S,_,M,d);T.type=ni,T.needsUpdate=!0;let y=b*4;for(let E=0;E<d;E++){let C=g[E],R=p[E],F=v[E],D=_*M*4*E;for(let U=0;U<C.count;U++){let k=U*y;u===!0&&(s.fromBufferAttribute(C,U),S[D+k+0]=s.x,S[D+k+1]=s.y,S[D+k+2]=s.z,S[D+k+3]=0),m===!0&&(s.fromBufferAttribute(R,U),S[D+k+4]=s.x,S[D+k+5]=s.y,S[D+k+6]=s.z,S[D+k+7]=0),x===!0&&(s.fromBufferAttribute(F,U),S[D+k+8]=s.x,S[D+k+9]=s.y,S[D+k+10]=s.z,S[D+k+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new ut(_,M)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H2(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var W2={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function X2(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new ge;l.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let h=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zt(l,h),f=new ps(-1,1,1,-1,0,1),u=null,m=null,x=!1,g,p=null,v=[],b=!1;this.setSize=function(_,M){a.setSize(_,M),o!==null&&o.setSize(_,M),c!==null&&c.setSize(_,M);for(let S=0;S<v.length;S++){let T=v[S];T.setSize&&T.setSize(_,M)}},this.setEffects=function(_){v=_,b=v.length>0&&v[0].isRenderPass===!0;let M=a.width,S=a.height;v.length>0&&o===null&&(o=new ln(M,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new ln(M,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<v.length;T++){let y=v[T];y.setSize&&y.setSize(M,S)}},this.begin=function(_,M){if(x||_.toneMapping===qn&&v.length===0)return!1;if(p=M,M!==null){let S=M.width,T=M.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return b===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=qn,!0},this.hasRenderPass=function(){return b},this.end=function(_,M){_.toneMapping=g,x=!0;let S=a,T=o;for(let y=0;y<v.length;y++){let w=v[y];w.enabled!==!1&&(w.render(_,T,S,M),w.needsSwap!==!1&&(S=T,T=T===o?c:o))}if(u!==_.outputColorSpace||m!==_.toneMapping){u=_.outputColorSpace,m=_.toneMapping,h.defines={},xe.getTransfer(u)===Ee&&(h.defines.SRGB_TRANSFER="");let y=W2[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(p),_.render(d,f),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Td=new mn,qh=new os(1,1),wd=new oa,Ad=new Wo,Ed=new ua,rd=[],ad=[],od=new Float32Array(16),cd=new Float32Array(9),ld=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function Z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function J2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),un(e,n)}}function $2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),un(e,n)}}function K2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),un(e,n)}}function Q2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=e.isReversedDepthBuffer()?el:tl,r=qh):r=Td,e.setTexture2D(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ad,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function ug(i){switch(i){case 5126:return q2;case 35664:return Y2;case 35665:return j2;case 35666:return Z2;case 35674:return J2;case 35675:return $2;case 35676:return K2;case 5124:case 35670:return Q2;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _g(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function Tg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qh:a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ig(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ad,r[a])}function Cg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ed,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wd,r[a])}function Dg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Sg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function Pg(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hd(e,l===void 0?new Yh(o,i,t):new jh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Zh(o),hd(e,d)),e=d}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Pg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lg=37297,Ng=0;function Ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fd=new ie;function Fg(i){xe._getMatrix(fd,xe.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(t),o)}else return r}function Og(i,t){let e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Bg={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[xh]:"ACESFilmic",[_h]:"AgX",[yh]:"Neutral",[vh]:"Custom"};function zg(i,t){let e=Bg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new N;function kg(){xe.getLuminanceCoefficients(il);let i=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(Wg,qg)}var Xg=new Map;function qg(i,t){let e=ue[t];if(e===void 0){let n=Xg.get(t);if(n!==void 0)e=ue[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Jh(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(Yg,jg)}function jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Zg={[zs]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[gs]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[Ra]:"ENVMAP_TYPE_CUBE_UV"};function Kg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$g[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Qg={[Gs]:"ENVMAP_MODE_REFRACTION"};function tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ex={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ex[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Jg(e),l=Kg(e),h=tx(e),d=nx(e),f=ix(e),u=Gg(e),m=Vg(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(g=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?ue.tonemapping_pars_fragment:"",e.toneMapping!==qn?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=Jh(a),a=pd(a,e),a=md(a,e),o=Jh(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+a,_=v+p+o,M=ud(s,s.VERTEX_SHADER,b),S=ud(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(S)||"",U=R.trim(),k=F.trim(),O=D.trim(),L=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let q=dd(s,M,"vertex"),$=dd(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+q+`
`+$)}else U!==""?Qt("WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(H=!1);H&&(C.diagnostics={runnable:L,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(S),y=new Fr(s,x),w=Hg(s,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Lg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var rx=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}};function ax(i){return i===_s||i===Fa||i===Oa}function ox(i,t,e,n,s,r){let a=new ca,o=new $h,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,w,E,C,R,F){let D=C.fog,U=R.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,L=t.get(y.envMap||k,O),H=L&&L.mapping===Ra?L.image.height:null,q=u[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_t=$!==void 0?$.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Xt,Kt,re,tt;if(q){let Fe=Di[q];Xt=Fe.vertexShader,Kt=Fe.fragmentShader}else{Xt=y.vertexShader,Kt=y.fragmentShader;let Fe=o.getVertexShaderStage(y),we=o.getFragmentShaderStage(y);o.update(y,Fe,we),re=Fe.id,tt=we.id}let st=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Bt=R.isInstancedMesh===!0,xt=R.isBatchedMesh===!0,Gt=!!y.map,Ie=!!y.matcap,ot=!!L,ft=!!y.aoMap,dt=!!y.lightMap,pt=!!y.bumpMap&&y.wireframe===!1,yt=!!y.normalMap,Jt=!!y.displacementMap,jt=!!y.emissiveMap,ee=!!y.metalnessMap,se=!!y.roughnessMap,B=y.anisotropy>0,Te=y.clearcoat>0,de=y.dispersion>0,P=y.retroreflectivity>0,A=y.iridescence>0,X=y.sheen>0,J=y.transmission>0,et=B&&!!y.anisotropyMap,gt=Te&&!!y.clearcoatMap,vt=Te&&!!y.clearcoatNormalMap,it=Te&&!!y.clearcoatRoughnessMap,at=A&&!!y.iridescenceMap,bt=A&&!!y.iridescenceThicknessMap,Ht=X&&!!y.sheenColorMap,At=X&&!!y.sheenRoughnessMap,St=!!y.specularMap,Wt=!!y.specularColorMap,$t=!!y.specularIntensityMap,ce=J&&!!y.transmissionMap,W=J&&!!y.thicknessMap,Tt=!!y.gradientMap,rt=!!y.alphaMap,wt=y.alphaTest>0,Rt=!!y.alphaHash,ht=!!y.extensions,qt=qn;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(qt=i.toneMapping);let zt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:Xt,fragmentShader:Kt,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:xt,batchingColor:xt&&R._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&R.instanceColor!==null,instancingMorph:Bt&&R.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:Ie,envMap:ot,envMapMode:ot&&L.mapping,envMapCubeUVHeight:H,aoMap:ft,lightMap:dt,bumpMap:pt,normalMap:yt,displacementMap:Jt,emissiveMap:jt,normalMapObjectSpace:yt&&y.normalMapType===Nf,normalMapTangentSpace:yt&&y.normalMapType===za,packedNormalMap:yt&&y.normalMapType===za&&ax(y.normalMap.format),metalnessMap:ee,roughnessMap:se,anisotropy:B,anisotropyMap:et,clearcoat:Te,clearcoatMap:gt,clearcoatNormalMap:vt,clearcoatRoughnessMap:it,dispersion:de,retroreflection:P,iridescence:A,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:X,sheenColorMap:Ht,sheenRoughnessMap:At,specularMap:St,specularColorMap:Wt,specularIntensityMap:$t,transmission:J,transmissionMap:ce,thicknessMap:W,gradientMap:Tt,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:wt,alphaHash:Rt,combine:y.combine,mapUv:Gt&&m(y.map.channel),aoMapUv:ft&&m(y.aoMap.channel),lightMapUv:dt&&m(y.lightMap.channel),bumpMapUv:pt&&m(y.bumpMap.channel),normalMapUv:yt&&m(y.normalMap.channel),displacementMapUv:Jt&&m(y.displacementMap.channel),emissiveMapUv:jt&&m(y.emissiveMap.channel),metalnessMapUv:ee&&m(y.metalnessMap.channel),roughnessMapUv:se&&m(y.roughnessMap.channel),anisotropyMapUv:et&&m(y.anisotropyMap.channel),clearcoatMapUv:gt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:vt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&m(y.sheenRoughnessMap.channel),specularMapUv:St&&m(y.specularMap.channel),specularColorMapUv:Wt&&m(y.specularColorMap.channel),specularIntensityMapUv:$t&&m(y.specularIntensityMap.channel),transmissionMapUv:ce&&m(y.transmissionMap.channel),thicknessMapUv:W&&m(y.thicknessMap.channel),alphaMapUv:rt&&m(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||B),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Gt||rt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&xe.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:jt&&y.emissiveMap.isVideoTexture===!0&&xe.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Se,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function g(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(p(w,y),v(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function p(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function v(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let w=u[y.type],E;if(w){let C=Di[w];E=Kf.clone(C.uniforms)}else E=y.uniforms;return E}function _(y,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new sx(i,w,y,s),l.push(E),h.set(w,E)),E}function M(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:T}}function cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,m,x,g,p){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},i[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=m,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=p),t++,v}function c(f,u,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let b=o(f,u,m,x,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function l(f,u,m,x,g,p){let v=o(f,u,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||lx),n.length>1&&n.sort(u||vd),s.length>1&&s.sort(u||vd)}function d(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function hx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _d,i.set(n,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new kt};break;case"SpotLight":e={position:new N,direction:new N,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dx=0;function px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mx(i){let t=new ux,e=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new le,a=new le;function o(l){let h=0,d=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,b=0,_=0,M=0,S=0,T=0,y=0,w=0,E=0;l.sort(px);for(let R=0,F=l.length;R<F;R++){let D=l[R],U=D.color,k=D.intensity,O=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_s?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*k,d+=U.g*k,f+=U.b*k;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],k);E++}else if(D.isSunLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=L;let _t=q.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),n.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=_t,m++}n.sun[u]=H,u++}else if(D.isDirectionalLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=D.shadow.matrix,M++}n.directional[g]=H,g++}else if(D.isSpotLight){let H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(U).multiplyScalar(k),H.distance=O,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;let q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=q.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=L,T++}v++}else if(D.isRectAreaLight){let H=t.get(D);H.color.copy(U).multiplyScalar(k),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=H,b++}else if(D.isPointLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=H,p++}else if(D.isHemisphereLight){let H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(k),H.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=H,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==T||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.sunLength=u,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=T,C.numSpotMaps=y,C.numLightProbes=E,n.version=dx++)}function c(l,h){let d=0,f=0,u=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let _=l[v];if(_.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(_.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function yd(i){let t=new mx(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function gx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yd(i),t.set(s,[o])):r>=a.length?(o=new yd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,_x=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Md=new le,Ga=new N,Xh=new N;function Mx(i,t,e){let n=new Tr,s=new ut,r=new ut,a=new ae,o=new hs,c=new Qo,l={},h=e.maxTextureSize,d={[ms]:_n,[_n]:ms,[Se]:Se},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:xx,fragmentShader:vx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let p=this.type;this.render=function(S,T,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===df&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ii),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=p!==this.type;F&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=S.length;D<U;D++){let k=S[D],O=k.shadow;if(O===void 0){Qt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let L=O.getFrameExtents();s.multiply(L),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Cr){if(k.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ln(s.x,s.y,{format:_s,type:In,minFilter:rn,magFilter:rn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new os(s.x,s.y,ni),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=bi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze}else k.isPointLight?(O.map=new rl(s.x),O.map.depthTexture=new qo(s.x,hi)):(O.map=new ln(s.x,s.y),O.map.depthTexture=new os(s.x,s.y,hi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=bi,this.type===zs?(O.map.depthTexture.compareFunction=H?el:tl,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,y);for(let $=0;$<q;$++){let _t=O.getCamera($);if(k.isPointLight){let Mt=O.camera,Xt=O.matrix,Kt=k.distance||Mt.far;Kt!==Mt.far&&(Mt.far=Kt,Mt.updateProjectionMatrix()),Ga.setFromMatrixPosition(k.matrixWorld),Mt.position.copy(Ga),Xh.copy(Mt.position),Xh.add(_x[$]),Mt.up.copy(yx[$]),Mt.lookAt(Xh),Mt.updateMatrixWorld(),Xt.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Md.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Md,Mt.coordinateSystem,Mt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,$),i.clear();else{$===0&&(i.setRenderTarget(O.map),i.clear());let Mt=O.getViewport($);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),R.viewport(a)}n=O.getFrustum($),_(T,y,_t,k,this.type)}O.isPointLightShadow!==!0&&this.type===Cr&&v(O,y),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,C)};function v(S,T){let y=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(s.x,s.y,{format:_s,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,y,f,x,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,y,u,x,null)}function b(S,T,y,w){let E=null,C=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=y.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=E.uuid,F=T.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let U=D[F];U===void 0&&(U=E.clone(),D[F]=U,T.addEventListener("dispose",M)),E=U}if(E.visible=T.visible,E.wireframe=T.wireframe,w===Cr?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:d[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=y}return E}function _(S,T,y,w,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Cr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=t.update(S),D=S.material;if(Array.isArray(D)){let U=F.groups;for(let k=0,O=U.length;k<O;k++){let L=U[k],H=D[L.materialIndex];if(H&&H.visible){let q=b(S,H,w,E);S.onBeforeShadow(i,S,T,y,F,q,L),i.renderBufferDirect(y,null,F,q,S,L),S.onAfterShadow(i,S,T,y,F,q,L)}}}else if(D.visible){let U=b(S,D,w,E);S.onBeforeShadow(i,S,T,y,F,U,null),i.renderBufferDirect(y,null,F,U,S,null),S.onAfterShadow(i,S,T,y,F,U,null)}}let R=S.children;for(let F=0,D=R.length;F<D;F++)_(R[F],T,y,w,E)}function M(S){S.target.removeEventListener("dispose",M);for(let y in l){let w=l[y],E=S.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function bx(i,t){function e(){let W=!1,Tt=new ae,rt=null,wt=new ae(0,0,0,0);return{setMask:function(Rt){rt!==Rt&&!W&&(i.colorMask(Rt,Rt,Rt,Rt),rt=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,ht,qt,zt,Fe){Fe===!0&&(Rt*=zt,ht*=zt,qt*=zt),Tt.set(Rt,ht,qt,zt),wt.equals(Tt)===!1&&(i.clearColor(Rt,ht,qt,zt),wt.copy(Tt))},reset:function(){W=!1,rt=null,wt.set(-1,0,0,0)}}}function n(){let W=!1,Tt=!1,rt=null,wt=null,Rt=null;return{setReversed:function(ht){if(Tt!==ht){let qt=t.get("EXT_clip_control");ht?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Tt=ht;let zt=Rt;Rt=null,this.setClear(zt)}},getReversed:function(){return Tt},setTest:function(ht){ht?st(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(ht){rt!==ht&&!W&&(i.depthMask(ht),rt=ht)},setFunc:function(ht){if(Tt&&(ht=qf[ht]),wt!==ht){switch(ht){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=ht}},setLocked:function(ht){W=ht},setClear:function(ht){Rt!==ht&&(Rt=ht,Tt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){W=!1,rt=null,wt=null,Rt=null,Tt=!1}}}function s(){let W=!1,Tt=null,rt=null,wt=null,Rt=null,ht=null,qt=null,zt=null,Fe=null;return{setTest:function(we){W||(we?st(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(we){Tt!==we&&!W&&(i.stencilMask(we),Tt=we)},setFunc:function(we,ii,xi){(rt!==we||wt!==ii||Rt!==xi)&&(i.stencilFunc(we,ii,xi),rt=we,wt=ii,Rt=xi)},setOp:function(we,ii,xi){(ht!==we||qt!==ii||zt!==xi)&&(i.stencilOp(we,ii,xi),ht=we,qt=ii,zt=xi)},setLocked:function(we){W=we},setClear:function(we){Fe!==we&&(i.clearStencil(we),Fe=we)},reset:function(){W=!1,Tt=null,rt=null,wt=null,Rt=null,ht=null,qt=null,zt=null,Fe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,b=null,_=null,M=null,S=null,T=null,y=new kt(0,0,0),w=0,E=!1,C=null,R=null,F=null,D=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,L=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=L>=1):H.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=L>=2);let q=null,$={},_t=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),Xt=new ae().fromArray(_t),Kt=new ae().fromArray(Mt);function re(W,Tt,rt,wt){let Rt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(W,ht),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<rt;qt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Tt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ht}let tt={};tt[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(xr),pt(!1),yt(lh),st(i.CULL_FACE),ft(Ii);function st(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function mt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Bt(W,Tt){return f[W]!==Tt?(i.bindFramebuffer(W,Tt),f[W]=Tt,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function xt(W,Tt){let rt=m,wt=!1;if(W){rt=u.get(Tt),rt===void 0&&(rt=[],u.set(Tt,rt));let Rt=W.textures;if(rt.length!==Rt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,qt=Rt.length;ht<qt;ht++)rt[ht]=i.COLOR_ATTACHMENT0+ht;rt.length=Rt.length,wt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(rt)}function Gt(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let Ie={[ks]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};Ie[gf]=i.MIN,Ie[xf]=i.MAX;let ot={[vf]:i.ZERO,[ei]:i.ONE,[_f]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Wi]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(W,Tt,rt,wt,Rt,ht,qt,zt,Fe,we){if(W===Ii){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(st(i.BLEND),g=!0),W!==Ci){if(W!==p||we!==E){if((v!==ks||M!==ks)&&(i.blendEquation(i.FUNC_ADD),v=ks,M=ks),we)switch(W){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",W);break}else switch(W){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",W);break}b=null,_=null,S=null,T=null,y.set(0,0,0),w=0,p=W,E=we}return}Rt=Rt||Tt,ht=ht||rt,qt=qt||wt,(Tt!==v||Rt!==M)&&(i.blendEquationSeparate(Ie[Tt],Ie[Rt]),v=Tt,M=Rt),(rt!==b||wt!==_||ht!==S||qt!==T)&&(i.blendFuncSeparate(ot[rt],ot[wt],ot[ht],ot[qt]),b=rt,_=wt,S=ht,T=qt),(zt.equals(y)===!1||Fe!==w)&&(i.blendColor(zt.r,zt.g,zt.b,Fe),y.copy(zt),w=Fe),p=W,E=!1}function dt(W,Tt){W.side===Se?mt(i.CULL_FACE):st(i.CULL_FACE);let rt=W.side===_n;Tt&&(rt=!rt),pt(rt),W.blending===Rr&&W.transparent===!1?ft(Ii):ft(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let wt=W.stencilWrite;o.setTest(wt),wt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),jt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){C!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),C=W)}function yt(W){W!==uf?(st(i.CULL_FACE),W!==R&&(W===lh?i.cullFace(i.BACK):W===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=W}function Jt(W){W!==F&&(O&&i.lineWidth(W),F=W)}function jt(W,Tt,rt){W?(st(i.POLYGON_OFFSET_FILL),(D!==Tt||U!==rt)&&(D=Tt,U=rt,a.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,rt))):mt(i.POLYGON_OFFSET_FILL)}function ee(W){W?st(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function se(W){W===void 0&&(W=i.TEXTURE0+k-1),q!==W&&(i.activeTexture(W),q=W)}function B(W,Tt,rt){rt===void 0&&(q===null?rt=i.TEXTURE0+k-1:rt=q);let wt=$[rt];wt===void 0&&(wt={type:void 0,texture:void 0},$[rt]=wt),(wt.type!==W||wt.texture!==Tt)&&(q!==rt&&(i.activeTexture(rt),q=rt),i.bindTexture(W,Tt||tt[W]),wt.type=W,wt.texture=Tt)}function Te(){let W=$[q];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function A(){try{i.texSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function X(){try{i.texSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function gt(){try{i.texStorage2D(...arguments)}catch(W){te("WebGLState:",W)}}function vt(){try{i.texStorage3D(...arguments)}catch(W){te("WebGLState:",W)}}function it(){try{i.texImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function at(){try{i.texImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function bt(W){return d[W]!==void 0?d[W]:i.getParameter(W)}function Ht(W,Tt){d[W]!==Tt&&(i.pixelStorei(W,Tt),d[W]=Tt)}function At(W){Xt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Xt.copy(W))}function St(W){Kt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Kt.copy(W))}function Wt(W,Tt){let rt=l.get(Tt);rt===void 0&&(rt=new WeakMap,l.set(Tt,rt));let wt=rt.get(W);wt===void 0&&(wt=i.getUniformBlockIndex(Tt,W.name),rt.set(W,wt))}function $t(W,Tt){let wt=l.get(Tt).get(W);c.get(Tt)!==wt&&(i.uniformBlockBinding(Tt,wt,W.__bindingPointIndex),c.set(Tt,wt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,$={},f={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,b=null,_=null,M=null,S=null,T=null,y=new kt(0,0,0),w=0,E=!1,C=null,R=null,F=null,D=null,U=null,Xt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:mt,bindFramebuffer:Bt,drawBuffers:xt,useProgram:Gt,setBlending:ft,setMaterial:dt,setFlipSided:pt,setCullFace:yt,setLineWidth:Jt,setPolygonOffset:jt,setScissorTest:ee,activeTexture:se,bindTexture:B,unbindTexture:Te,compressedTexImage2D:de,compressedTexImage3D:P,texImage2D:it,texImage3D:at,pixelStorei:Ht,getParameter:bt,updateUBOMapping:Wt,uniformBlockBinding:$t,texStorage2D:gt,texStorage3D:vt,texSubImage2D:A,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:et,scissor:At,viewport:St,reset:ce}}function Sx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d=new Set,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return m?new OffscreenCanvas(P,A):yr("canvas")}function g(P,A,X){let J=1,et=de(P);if((et.width>X||et.height>X)&&(J=X/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(J*et.width),vt=Math.floor(J*et.height);f===void 0&&(f=x(gt,vt));let it=A?x(gt,vt):f;return it.width=gt,it.height=vt,it.getContext("2d").drawImage(P,0,0,gt,vt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+vt+")."),it}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function p(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,A,X,J,et,gt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;J&&(vt=t.get("EXT_texture_norm16"),vt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.R16_EXT),X===i.SHORT&&vt&&(it=vt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),A===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.RG16_EXT),X===i.SHORT&&vt&&(it=vt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&vt&&(it=vt.RGB16_EXT),X===i.SHORT&&vt&&(it=vt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),A===i.RGBA){let at=gt?aa:xe.getTransfer(et);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=at===Ee?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.RGBA16_EXT),X===i.SHORT&&vt&&(it=vt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(P,A){let X;return P?A===null||A===hi||A===Pr?X=i.DEPTH24_STENCIL8:A===ni?X=i.DEPTH32F_STENCIL8:A===Dr&&(X=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===Pr?X=i.DEPTH_COMPONENT24:A===ni?X=i.DEPTH_COMPONENT32F:A===Dr&&(X=i.DEPTH_COMPONENT16),X}function S(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ze&&P.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function y(P){let A=P.target;A.removeEventListener("dispose",y),C(A)}function w(P){let A=n.get(P);if(A.__webglInit===void 0)return;let X=P.source,J=u.get(X);if(J){let et=J[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(P),Object.keys(J).length===0&&u.delete(X)}n.remove(P)}function E(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let X=P.source,J=u.get(X);delete J[A.__cacheKey],a.memory.textures--}function C(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let et=0;et<A.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[J][et]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=P.textures;for(let J=0,et=X.length;J<et;J++){let gt=n.get(X[J]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(P)}let R=0;function F(){R=0}function D(){return R}function U(P){R=P}function k(){let P=R;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function L(P,A){let X=n.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let J=P.image;if(J===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(X,P,A);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function H(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){mt(X,P,A);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function q(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){mt(X,P,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function $(P,A){let X=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&X.__version!==P.version){Bt(X,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let _t={[vr]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Mt={[Ze]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},Xt={[Ff]:i.NEVER,[Gf]:i.ALWAYS,[Of]:i.LESS,[tl]:i.LEQUAL,[Bf]:i.EQUAL,[el]:i.GEQUAL,[zf]:i.GREATER,[kf]:i.NOTEQUAL};function Kt(P,A){if(A.type===ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===rn||A.magFilter===gc||A.magFilter===Da||A.magFilter===xs||A.minFilter===rn||A.minFilter===gc||A.minFilter===Da||A.minFilter===xs)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,_t[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,_t[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,_t[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Mt[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Mt[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ze||A.minFilter!==Da&&A.minFilter!==xs||A.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function re(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let J=A.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let gt=O(A);if(gt!==P.__cacheKey){et[gt]===void 0&&(et[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[gt].usedTimes++;let vt=et[P.__cacheKey];vt!==void 0&&(et[P.__cacheKey].usedTimes--,vt.usedTimes===0&&E(A)),P.__cacheKey=gt,P.__webglTexture=et[gt].texture}return X}function tt(P,A,X){return Math.floor(Math.floor(P/X)/A)}function st(P,A,X,J){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,J,A.data);else{gt.sort((Ht,At)=>Ht.start-At.start);let vt=0;for(let Ht=1;Ht<gt.length;Ht++){let At=gt[vt],St=gt[Ht],Wt=At.start+At.count,$t=tt(St.start,A.width,4),ce=tt(At.start,A.width,4);St.start<=Wt+1&&$t===ce&&tt(St.start+St.count-1,A.width,4)===$t?At.count=Math.max(At.count,St.start+St.count-At.start):(++vt,gt[vt]=St)}gt.length=vt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ht=0,At=gt.length;Ht<At;Ht++){let St=gt[Ht],Wt=Math.floor(St.start/4),$t=Math.ceil(St.count/4),ce=Wt%A.width,W=Math.floor(Wt/A.width),Tt=$t,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,ce,W,Tt,rt,X,J,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function mt(P,A,X){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let et=re(P,A),gt=A.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+X);let vt=n.get(gt);if(gt.version!==vt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let rt=xe.getPrimaries(xe.workingColorSpace),wt=A.colorSpace===Yn?null:xe.getPrimaries(A.colorSpace),Rt=A.colorSpace===Yn||rt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=g(A.image,!1,s.maxTextureSize);at=Te(A,at);let bt=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),At=_(A.internalFormat,bt,Ht,A.normalized,A.colorSpace,A.isVideoTexture);Kt(J,A);let St,Wt=A.mipmaps,$t=A.isVideoTexture!==!0,ce=vt.__version===void 0||et===!0,W=gt.dataReady,Tt=S(A,at);if(A.isDepthTexture)At=M(A.format===vs,A.type),ce&&($t?e.texStorage2D(i.TEXTURE_2D,1,At,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,bt,Ht,null));else if(A.isDataTexture)if(Wt.length>0){$t&&ce&&e.texStorage2D(i.TEXTURE_2D,Tt,At,Wt[0].width,Wt[0].height);for(let rt=0,wt=Wt.length;rt<wt;rt++)St=Wt[rt],$t?W&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,bt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,rt,At,St.width,St.height,0,bt,Ht,St.data);A.generateMipmaps=!1}else $t?(ce&&e.texStorage2D(i.TEXTURE_2D,Tt,At,at.width,at.height),W&&st(A,at,bt,Ht)):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,bt,Ht,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$t&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,At,Wt[0].width,Wt[0].height,at.depth);for(let rt=0,wt=Wt.length;rt<wt;rt++)if(St=Wt[rt],A.format!==Fn)if(bt!==null)if($t){if(W)if(A.layerUpdates.size>0){let Rt=Nh(St.width,St.height,A.format,A.type);for(let ht of A.layerUpdates){let qt=St.data.subarray(ht*Rt/St.data.BYTES_PER_ELEMENT,(ht+1)*Rt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,ht,St.width,St.height,1,bt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,St.width,St.height,at.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,At,St.width,St.height,at.depth,0,St.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,St.width,St.height,at.depth,bt,Ht,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,At,St.width,St.height,at.depth,0,bt,Ht,St.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{$t&&ce&&e.texStorage2D(i.TEXTURE_2D,Tt,At,Wt[0].width,Wt[0].height);for(let rt=0,wt=Wt.length;rt<wt;rt++)St=Wt[rt],A.format!==Fn?bt!==null?$t?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,At,St.width,St.height,0,St.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?W&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,bt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,rt,At,St.width,St.height,0,bt,Ht,St.data)}else if(A.isDataArrayTexture)if($t){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,At,at.width,at.height,at.depth),W)if(A.layerUpdates.size>0){let rt=Nh(at.width,at.height,A.format,A.type);for(let wt of A.layerUpdates){let Rt=at.data.subarray(wt*rt/at.data.BYTES_PER_ELEMENT,(wt+1)*rt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,at.width,at.height,1,bt,Ht,Rt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Ht,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,at.width,at.height,at.depth,0,bt,Ht,at.data);else if(A.isData3DTexture)$t?(ce&&e.texStorage3D(i.TEXTURE_3D,Tt,At,at.width,at.height,at.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Ht,at.data)):e.texImage3D(i.TEXTURE_3D,0,At,at.width,at.height,at.depth,0,bt,Ht,at.data);else if(A.isFramebufferTexture){if(ce)if($t)e.texStorage2D(i.TEXTURE_2D,Tt,At,at.width,at.height);else{let rt=at.width,wt=at.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,At,rt,wt,0,bt,Ht,null),rt>>=1,wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),at.parentNode!==rt){rt.appendChild(at),d.add(A),rt.onpaint=wt=>{let Rt=wt.changedElements;for(let ht of d)Rt.includes(ht.image)&&(ht.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Rt=i.RGBA,ht=i.RGBA,qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,ht,qt,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if($t&&ce){let rt=de(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,At,rt.width,rt.height)}for(let rt=0,wt=Wt.length;rt<wt;rt++)St=Wt[rt],$t?W&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,bt,Ht,St):e.texImage2D(i.TEXTURE_2D,rt,At,bt,Ht,St);A.generateMipmaps=!1}else if($t){if(ce){let rt=de(at);e.texStorage2D(i.TEXTURE_2D,Tt,At,rt.width,rt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ht,at)}else e.texImage2D(i.TEXTURE_2D,0,At,bt,Ht,at);p(A)&&v(J),vt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Bt(P,A,X){if(A.image.length!==6)return;let J=re(P,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let gt=n.get(et);if(et.version!==gt.__version||J===!0){e.activeTexture(i.TEXTURE0+X);let vt=xe.getPrimaries(xe.workingColorSpace),it=A.colorSpace===Yn?null:xe.getPrimaries(A.colorSpace),at=A.colorSpace===Yn||vt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let bt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ht=A.image[0]&&A.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!bt&&!Ht?At[ht]=g(A.image[ht],!0,s.maxCubemapSize):At[ht]=Ht?A.image[ht].image:A.image[ht],At[ht]=Te(A,At[ht]);let St=At[0],Wt=r.convert(A.format,A.colorSpace),$t=r.convert(A.type),ce=_(A.internalFormat,Wt,$t,A.normalized,A.colorSpace),W=A.isVideoTexture!==!0,Tt=gt.__version===void 0||J===!0,rt=et.dataReady,wt=S(A,St);Kt(i.TEXTURE_CUBE_MAP,A);let Rt;if(bt){W&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ce,St.width,St.height);for(let ht=0;ht<6;ht++){Rt=At[ht].mipmaps;for(let qt=0;qt<Rt.length;qt++){let zt=Rt[qt];A.format!==Fn?Wt!==null?W?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt,0,0,zt.width,zt.height,Wt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt,ce,zt.width,zt.height,0,zt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt,0,0,zt.width,zt.height,Wt,$t,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt,ce,zt.width,zt.height,0,Wt,$t,zt.data)}}}else{if(Rt=A.mipmaps,W&&Tt){Rt.length>0&&wt++;let ht=de(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ce,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Ht){W?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Wt,$t,At[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,At[ht].width,At[ht].height,0,Wt,$t,At[ht].data);for(let qt=0;qt<Rt.length;qt++){let Fe=Rt[qt].image[ht].image;W?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt+1,0,0,Fe.width,Fe.height,Wt,$t,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt+1,ce,Fe.width,Fe.height,0,Wt,$t,Fe.data)}}else{W?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Wt,$t,At[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Wt,$t,At[ht]);for(let qt=0;qt<Rt.length;qt++){let zt=Rt[qt];W?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt+1,0,0,Wt,$t,zt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt+1,ce,Wt,$t,zt.image[ht])}}}p(A)&&v(i.TEXTURE_CUBE_MAP),gt.__version=et.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function xt(P,A,X,J,et,gt){let vt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),at=_(X.internalFormat,vt,it,X.normalized,X.colorSpace),bt=n.get(A),Ht=n.get(X);if(Ht.__renderTarget=A,!bt.__hasExternalTextures){let At=Math.max(1,A.width>>gt),St=Math.max(1,A.height>>gt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,at,At,St,A.depth,0,vt,it,null):e.texImage2D(et,gt,at,At,St,0,vt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,Ht.__webglTexture,0,ee(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,Ht.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(P,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let J=A.depthTexture,et=J&&J.isDepthTexture?J.type:null,gt=M(A.stencilBuffer,et),vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(A),gt,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(A),gt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,gt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,P)}else{let J=A.textures;for(let et=0;et<J.length;et++){let gt=J[et],vt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),at=_(gt.internalFormat,vt,it,gt.normalized,gt.colorSpace);se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(A),at,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(P,A,X){let J=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(A.depthTexture);if(et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J){if(et.__webglInit===void 0&&(et.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,A.depthTexture);let bt=r.convert(A.depthTexture.format),Ht=r.convert(A.depthTexture.type),At;A.depthTexture.format===bi?At=i.DEPTH_COMPONENT24:A.depthTexture.format===vs&&(At=i.DEPTH24_STENCIL8);for(let St=0;St<6;St++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,At,A.width,A.height,0,bt,Ht,null)}}else L(A.depthTexture,0);let gt=et.__webglTexture,vt=ee(A),it=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,at=A.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===bi)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,at,it,gt,0);else if(A.depthTexture.format===vs)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,at,it,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(P){let A=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=J}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let J=0;J<6;J++)Ie(A.__webglFramebuffer[J],P,J);else{let J=P.texture.mipmaps;J&&J.length>0?Ie(A.__webglFramebuffer[0],P,0):Ie(A.__webglFramebuffer,P,0)}else if(X){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),Gt(A.__webglDepthbuffer[J],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Gt(A.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,A,X){let J=n.get(P);A!==void 0&&xt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ot(P)}function dt(P){let A=P.texture,X=n.get(P),J=n.get(A);P.addEventListener("dispose",y);let et=P.textures,gt=P.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,a.memory.textures++),gt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let at=0;at<A.mipmaps.length;at++)X.__webglFramebuffer[it][at]=i.createFramebuffer()}else X.__webglFramebuffer[it]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)X.__webglFramebuffer[it]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(vt)for(let it=0,at=et.length;it<at;it++){let bt=n.get(et[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&se(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<et.length;it++){let at=et[it];X.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let bt=r.convert(at.format,at.colorSpace),Ht=r.convert(at.type),At=_(at.internalFormat,bt,Ht,at.normalized,at.colorSpace,P.isXRRenderTarget===!0),St=ee(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)xt(X.__webglFramebuffer[it][at],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,at);else xt(X.__webglFramebuffer[it],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(A)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let it=0,at=et.length;it<at;it++){let bt=et[it],Ht=n.get(bt),At=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Ht.__webglTexture),Kt(At,bt),xt(X.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+it,At,0),p(bt)&&v(At)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,J.__webglTexture),Kt(it,A),A.mipmaps&&A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)xt(X.__webglFramebuffer[at],P,A,i.COLOR_ATTACHMENT0,it,at);else xt(X.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,it,0);p(A)&&v(it),e.unbindTexture()}P.depthBuffer&&ot(P)}function pt(P){let A=P.textures;for(let X=0,J=A.length;X<J;X++){let et=A[X];if(p(et)){let gt=b(P),vt=n.get(et).__webglTexture;e.bindTexture(gt,vt),v(gt),e.unbindTexture()}}}let yt=[],Jt=[];function jt(P){if(P.samples>0){if(se(P)===!1){let A=P.textures,X=P.width,J=P.height,et=i.COLOR_BUFFER_BIT,gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(P),it=A.length>1;if(it)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let at=P.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);let Ht=n.get(A[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,X,J,0,0,X,J,et,i.NEAREST),c===!0&&(yt.length=0,Jt.length=0,yt.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(yt.push(gt),Jt.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);let Ht=n.get(A[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ee(P){return Math.min(s.maxSamples,P.samples)}function se(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function B(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Te(P,A){let X=P.colorSpace,J=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==ra&&X!==Yn&&(xe.getTransfer(X)===Ee?(J!==Fn||et!==Un)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),A}function de(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=ft,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=se,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Tx(i,t){function e(n,s=Yn){let r,a=xe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Fn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Na||n===Ua)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===wc||n===Ac||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Cc||n===Rc||n===Dc||n===Pc||n===Fa||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Cc)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Kc||n===Oa||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:wx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new Qh,p={},v=e.getContextAttributes(),b=null,_=null,M=[],S=[],T=new ut,y=null,w=null,E=new xn;E.viewport=new ae;let C=new xn;C.viewport=new ae;let R=[E,C],F=new uc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=M[tt];return st===void 0&&(st=new Sr,M[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=M[tt];return st===void 0&&(st=new Sr,M[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=M[tt];return st===void 0&&(st=new Sr,M[tt]=st),st.getHandSpace()};function k(tt){let st=S.indexOf(tt.inputSource);if(st===-1)return;let mt=M[st];mt!==void 0&&(mt.update(tt.inputSource,tt.frame,l||a),mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let tt=0;tt<M.length;tt++){let st=S[tt];st!==null&&(S[tt]=null,M[tt].disconnect(st))}D=null,U=null,g.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(b),u=null,f=null,d=null,s=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(T.width,T.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Bt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?vs:bi,Bt=v.stencil?Pr:hi);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ln(f.textureWidth,f.textureHeight,{format:Fn,type:Un,depthTexture:new os(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ln(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(tt){for(let st=0;st<tt.removed.length;st++){let mt=tt.removed[st],Bt=S.indexOf(mt);Bt>=0&&(S[Bt]=null,M[Bt].disconnect(mt))}for(let st=0;st<tt.added.length;st++){let mt=tt.added[st],Bt=S.indexOf(mt);if(Bt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=S.length){S.push(mt),Bt=Gt;break}else if(S[Gt]===null){S[Gt]=mt,Bt=Gt;break}if(Bt===-1)break}let xt=M[Bt];xt&&xt.connect(mt)}}let H=new N,q=new N;function $(tt,st,mt){H.setFromMatrixPosition(st.matrixWorld),q.setFromMatrixPosition(mt.matrixWorld);let Bt=H.distanceTo(q),xt=st.projectionMatrix.elements,Gt=mt.projectionMatrix.elements,Ie=xt[14]/(xt[10]-1),ot=xt[14]/(xt[10]+1),ft=(xt[9]+1)/xt[5],dt=(xt[9]-1)/xt[5],pt=(xt[8]-1)/xt[0],yt=(Gt[8]+1)/Gt[0],Jt=Ie*pt,jt=Ie*yt,ee=Bt/(-pt+yt),se=ee*-pt;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(se),tt.translateZ(ee),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),xt[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let B=Ie+ee,Te=ot+ee,de=Jt-se,P=jt+(Bt-se),A=ft*ot/Te*B,X=dt*ot/Te*B;tt.projectionMatrix.makePerspective(de,P,A,X,B,Te),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function _t(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let st=tt.near,mt=tt.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),F.near=C.near=E.near=st,F.far=C.far=E.far=mt,(D!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,U=F.far),F.layers.mask=tt.layers.mask|6,E.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let Bt=tt.parent,xt=F.cameras;_t(F,Bt);for(let Gt=0;Gt<xt.length;Gt++)_t(xt[Gt],Bt);xt.length===2?$(F,E,C):F.projectionMatrix.copy(E.projectionMatrix),w===null&&tt.isPerspectiveCamera&&(w={camera:tt,fov:tt.fov,zoom:tt.zoom}),Mt(tt,F,Bt)};function Mt(tt,st,mt){mt===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Go*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(tt){return p[tt]};let Xt=null;function Kt(tt,st){if(h=st.getViewerPose(l||a),m=st,h!==null){let mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Bt=!1;mt.length!==F.cameras.length&&(F.cameras.length=0,Bt=!0);for(let ot=0;ot<mt.length;ot++){let ft=mt[ot],dt=null;if(u!==null)dt=u.getViewport(ft);else{let yt=d.getViewSubImage(f,ft);dt=yt.viewport,ot===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let pt=R[ot];pt===void 0&&(pt=new xn,pt.layers.enable(ot),pt.viewport=new ae,R[ot]=pt),pt.matrix.fromArray(ft.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ft.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),ot===0&&(F.matrix.copy(pt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Bt===!0&&F.cameras.push(pt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let ot=d.getDepthInformation(mt[0]);ot&&ot.isValid&&ot.texture&&g.init(ot,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let ot=0;ot<mt.length;ot++){let ft=mt[ot].camera;if(ft){let dt=p[ft];dt||(dt=new fa,p[ft]=dt);let pt=d.getCameraImage(ft);dt.sourceTexture=pt}}}}for(let mt=0;mt<M.length;mt++){let Bt=S[mt],xt=M[mt];Bt!==null&&xt!==void 0&&xt.update(Bt,st,l||a)}Xt&&Xt(tt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let re=new bd;re.setAnimationLoop(Kt),this.setAnimationLoop=function(tt){Xt=tt},this.dispose=function(){}}},Ex=new le,Id=new ie;Id.set(-1,0,0,0,1,0,0,0,1);function Ix(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let S=M.program;n.uniformBlockBinding(_,S)}function l(_,M){let S=s[_.id];S===void 0&&(g(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",v));let T=M.program;n.updateUBOMapping(_,T);let y=t.render.frame;r[_.id]!==y&&(f(_),r[_.id]=y)}function h(_){let M=d();_.__bindingPointIndex=M;let S=i.createBuffer(),T=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],S=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,w=S.length;y<w;y++){let E=S[y];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)u(E[C],y,C,T);else u(E,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,S,T){if(x(_,M,S,T)===!0){let y=_.__offset,w=_.value;if(Array.isArray(w)){let E=0;for(let C=0;C<w.length;C++){let R=w[C],F=p(R);m(R,_.__data,E),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(E+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function m(_,M,S){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,S)}function x(_,M,S,T){let y=_.value,w=M+"_"+S;if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let E=T[w];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(_){let M=_.uniforms,S=0,T=16;for(let w=0,E=M.length;w<E;w++){let C=Array.isArray(M[w])?M[w]:[M[w]];for(let R=0,F=C.length;R<F;R++){let D=C[R],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,O=U.length;k<O;k++){let L=U[k],H=p(L),q=S%T,$=q%H.boundary,_t=q+$;S+=$,_t!==0&&T-_t<H.storage&&(S+=T-_t),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=H.storage}}}let y=S%T;return y>0&&(S+=T-y),_.__size=S,_.__cache={},this}function p(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function b(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:b}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Dx(){return Ri===null&&(Ri=new Ns(Rx,16,16,_s,In),Ri.name="DFG_LUT",Ri.minFilter=rn,Ri.magFilter=rn,Ri.wrapS=yi,Ri.wrapT=yi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var al=class{constructor(t={}){let{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=u,g=new Set([Sc,bc,Mc]),p=new Set([Un,hi,Dr,Pr,vc,_c]),v=new Uint32Array(4),b=new Int32Array(4),_=new N,M=null,S=null,T=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,R=null,F=null,D=null,U=null;this._outputColorSpace=en;let k=0,O=0,L=null,H=-1,q=null,$=new ae,_t=new ae,Mt=null,Xt=new kt(0),Kt=0,re=e.width,tt=e.height,st=1,mt=null,Bt=null,xt=new ae(0,0,re,tt),Gt=new ae(0,0,re,tt),Ie=!1,ot=new Tr,ft=!1,dt=!1,pt=new le,yt=new N,Jt=new ae,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function se(){return L===null?st:1}let B=n;function Te(I,V){return e.getContext(I,V)}let de,P,A,X,J,et,gt,vt,it,at,bt,Ht,At,St,Wt,$t,ce,W,Tt,rt,wt,Rt,ht;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Fe,!1),e.addEventListener("webglcontextrestored",we,!1),e.addEventListener("webglcontextcreationerror",ii,!1),B===null){let V="webgl2";if(B=Te(V,I),B===null)throw Te(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(I){throw e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",ii,!1),te("WebGLRenderer: "+I.message),I}function qt(){de=new B2(B),de.init(),wt=new Tx(B,de),P=new I2(B,de,t,wt),A=new bx(B,de),P.reversedDepthBuffer&&f&&A.buffers.depth.setReversed(!0),F=B.createFramebuffer(),D=B.createFramebuffer(),U=B.createFramebuffer(),X=new G2(B),J=new cx,et=new Sx(B,de,A,J,P,wt,X),gt=new O2(E),vt=new Hp(B),Rt=new A2(B,vt),it=new z2(B,vt,X,Rt),at=new H2(B,it,vt,Rt,X),W=new V2(B,P,et),Wt=new C2(J),bt=new ox(E,gt,de,P,Rt,Wt),Ht=new Ix(E,J),At=new hx,St=new gx(de),ce=new w2(E,gt,A,at,m,c),$t=new Mx(E,at,P),ht=new Cx(B,X,P,A),Tt=new E2(B,de,X),rt=new k2(B,de,X),X.programs=bt.programs,E.capabilities=P,E.extensions=de,E.properties=J,E.renderLists=At,E.shadowMap=$t,E.state=A,E.info=X}x!==Un&&(w=new X2(x,e.width,e.height,o,s,r));let zt=new tu(E,B);this.xr=zt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=de.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=de.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(I){I!==void 0&&(st=I,this.setSize(re,tt,!1))},this.getSize=function(I){return I.set(re,tt)},this.setSize=function(I,V,Q=!0){if(zt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=I,tt=V,e.width=Math.floor(I*st),e.height=Math.floor(V*st),Q===!0&&(e.style.width=I+"px",e.style.height=V+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(re*st,tt*st).floor()},this.setDrawingBufferSize=function(I,V,Q){re=I,tt=V,st=Q,e.width=Math.floor(I*Q),e.height=Math.floor(V*Q),this.setViewport(0,0,I,V)},this.setEffects=function(I){if(x===Un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let V=0;V<I.length;V++)if(I[V].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(xt)},this.setViewport=function(I,V,Q,Y){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,V,Q,Y),A.viewport($.copy(xt).multiplyScalar(st).round())},this.getScissor=function(I){return I.copy(Gt)},this.setScissor=function(I,V,Q,Y){I.isVector4?Gt.set(I.x,I.y,I.z,I.w):Gt.set(I,V,Q,Y),A.scissor(_t.copy(Gt).multiplyScalar(st).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(I){A.setScissorTest(Ie=I)},this.setOpaqueSort=function(I){mt=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,Q=!0){let Y=0;if(I){let j=!1;if(L!==null){let Ct=L.texture.format;j=g.has(Ct)}if(j){let Ct=L.texture.type,Ut=p.has(Ct),It=ce.getClearColor(),Ft=ce.getClearAlpha(),Vt=It.r,he=It.g,pe=It.b;Ut?(v[0]=Vt,v[1]=he,v[2]=pe,v[3]=Ft,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Vt,b[1]=he,b[2]=pe,b[3]=Ft,B.clearBufferiv(B.COLOR,0,b))}else Y|=B.COLOR_BUFFER_BIT}V&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",ii,!1),ce.dispose(),At.dispose(),St.dispose(),J.dispose(),gt.dispose(),at.dispose(),Rt.dispose(),ht.dispose(),bt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",wu),zt.removeEventListener("sessionend",Au),Es.stop()};function Fe(I){I.preventDefault(),Ch("WebGLRenderer: Context Lost."),C=!0}function we(){Ch("WebGLRenderer: Context Restored."),C=!1;let I=X.autoReset,V=$t.enabled,Q=$t.autoUpdate,Y=$t.needsUpdate,j=$t.type;qt(),X.autoReset=I,$t.enabled=V,$t.autoUpdate=Q,$t.needsUpdate=Y,$t.type=j}function ii(I){te("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xi(I){let V=I.target;V.removeEventListener("dispose",xi),M0(V)}function M0(I){b0(I),J.remove(I)}function b0(I){let V=J.get(I).programs;V!==void 0&&(V.forEach(function(Q){bt.releaseProgram(Q)}),I.isShaderMaterial&&bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,Q,Y,j,Ct){V===null&&(V=jt);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,It=w0(I,V,Q,Y,j);A.setMaterial(Y,Ut);let Ft=Q.index,Vt=1;if(Y.wireframe===!0){if(Ft=it.getWireframeAttribute(Q),Ft===void 0)return;Vt=2}let he=Q.drawRange,pe=Q.attributes.position,Ot=he.start*Vt,Ae=(he.start+he.count)*Vt;Ct!==null&&(Ot=Math.max(Ot,Ct.start*Vt),Ae=Math.min(Ae,(Ct.start+Ct.count)*Vt)),Ft!==null?(Ot=Math.max(Ot,0),Ae=Math.min(Ae,Ft.count)):pe!=null&&(Ot=Math.max(Ot,0),Ae=Math.min(Ae,pe.count));let nn=Ae-Ot;if(nn<0||nn===1/0)return;Rt.setup(j,Y,It,Q,Ft);let ke,Ne=Tt;if(Ft!==null&&(ke=vt.get(Ft),Ne=rt,Ne.setIndex(ke)),j.isMesh)Y.wireframe===!0?(A.setLineWidth(Y.wireframeLinewidth*se()),Ne.setMode(B.LINES)):Ne.setMode(B.TRIANGLES);else if(j.isLine){let yn=Y.linewidth;yn===void 0&&(yn=1),A.setLineWidth(yn*se()),j.isLineSegments?Ne.setMode(B.LINES):j.isLineLoop?Ne.setMode(B.LINE_LOOP):Ne.setMode(B.LINE_STRIP)}else j.isPoints?Ne.setMode(B.POINTS):j.isSprite&&Ne.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ne.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let yn=j._multiDrawStarts,Lt=j._multiDrawCounts,En=j._multiDrawCount,ye=Ft?vt.get(Ft).bytesPerElement:1,Qn=J.get(Y).currentProgram.getUniforms();for(let vi=0;vi<En;vi++)Qn.setValue(B,"_gl_DrawID",vi),Ne.render(yn[vi]/ye,Lt[vi])}else if(j.isInstancedMesh)Ne.renderInstances(Ot,nn,j.count);else if(Q.isInstancedBufferGeometry){let yn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Lt=Math.min(Q.instanceCount,yn);Ne.renderInstances(Ot,nn,Lt)}else Ne.render(Ot,nn)};function Tu(I,V,Q,Y){R!==null&&I.isNodeMaterial&&R.setObject(Y,I),ft===!0&&Wt.setState(I,Q,!1),I.transparent===!0&&I.side===Se&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,ro(I,V,Y),I.side=ms,I.needsUpdate=!0,ro(I,V,Y),I.side=Se):ro(I,V,Y)}this.compile=function(I,V,Q=null){Q===null&&(Q=I),R!==null&&R.renderStart(I,V,Q),S=St.get(Q),S.init(V),y.push(S),Q.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),I!==Q&&I.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,ft=Wt.init(this.clippingPlanes,dt),ft===!0&&Wt.setGlobalState(this.clippingPlanes,V),R!==null&&$t.render(S.state.shadowsArray,Q,V);let Y=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Ut=0;Ut<Ct.length;Ut++){let It=Ct[Ut];Tu(It,Q,V,j),Y.add(It)}else Tu(Ct,Q,V,j),Y.add(Ct)}),S=y.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(I,V,Q=null){let Y=this.compile(I,V,Q);return new Promise(j=>{function Ct(){if(Y.forEach(function(Ut){let Ft=J.get(Ut).currentProgram;(Ft===void 0||Ft.isReady())&&Y.delete(Ut)}),Y.size===0){j(I);return}setTimeout(Ct,10)}de.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Tl=null;function S0(I){Tl&&Tl(I)}function wu(){Es.stop()}function Au(){Es.start()}let Es=new bd;Es.setAnimationLoop(S0),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(I){Tl=I,zt.setAnimationLoop(I),I===null?Es.stop():Es.start()},zt.addEventListener("sessionstart",wu),zt.addEventListener("sessionend",Au),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,V);let Q=zt.enabled===!0&&zt.isPresenting===!0,Y=w!==null&&(L===null||Q)&&w.begin(E,L);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(V),V=zt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,V,L),S=St.get(I,y.length),S.init(V),S.state.textureUnits=et.getTextureUnits(),y.push(S),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ot.setFromProjectionMatrix(pt,ci,V.reversedDepth),dt=this.localClippingEnabled,ft=Wt.init(this.clippingPlanes,dt),M=At.get(I,T.length),M.init(),T.push(M),zt.enabled===!0&&zt.isPresenting===!0){let Ut=E.xr.getDepthSensingMesh();Ut!==null&&wl(Ut,V,-1/0,E.sortObjects)}wl(I,V,0,E.sortObjects),M.finish(),R!==null&&R.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(mt,Bt),ee=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,ee&&ce.addToRenderList(M,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ft===!0&&Wt.beginShadows();let j=S.state.shadowsArray;if($t.render(j,I,V),ft===!0&&Wt.endShadows(),(Y&&w.hasRenderPass())===!1){let Ut=M.opaque,It=M.transmissive;if(S.setupLights(),V.isArrayCamera){let Ft=V.cameras;if(It.length>0)for(let Vt=0,he=Ft.length;Vt<he;Vt++){let pe=Ft[Vt];Iu(Ut,It,I,pe)}ee&&ce.render(I);for(let Vt=0,he=Ft.length;Vt<he;Vt++){let pe=Ft[Vt];Eu(M,I,pe,pe.viewport)}}else It.length>0&&Iu(Ut,It,I,V),ee&&ce.render(I),Eu(M,I,V)}L!==null&&O===0&&(et.updateMultisampleRenderTarget(L),et.updateRenderTargetMipmap(L)),Y&&w.end(E),I.isScene===!0&&I.onAfterRender(E,I,V),Rt.resetDefaultState(),H=-1,q=null,y.pop(),y.length>0?(S=y[y.length-1],et.setTextureUnits(S.state.textureUnits),ft===!0&&Wt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?M=T[T.length-1]:M=null,R!==null&&R.renderEnd()};function wl(I,V,Q,Y){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLightProbeGrid)S.pushLightProbeGrid(I);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(ot)){Y&&Jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);let Ut=at.update(I),It=I.material;It.visible&&M.push(I,Ut,It,Q,Jt.z,null,V)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(ot))){let Ut=at.update(I),It=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Jt.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Jt.copy(Ut.boundingSphere.center)),Jt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let Ft=Ut.groups;for(let Vt=0,he=Ft.length;Vt<he;Vt++){let pe=Ft[Vt],Ot=It[pe.materialIndex];Ot&&Ot.visible&&M.push(I,Ut,Ot,Q,Jt.z,pe,V)}}else It.visible&&M.push(I,Ut,It,Q,Jt.z,null,V)}}let Ct=I.children;for(let Ut=0,It=Ct.length;Ut<It;Ut++)wl(Ct[Ut],V,Q,Y)}function Eu(I,V,Q,Y){let{opaque:j,transmissive:Ct,transparent:Ut}=I;S.setupLightsView(Q),ft===!0&&Wt.setGlobalState(E.clippingPlanes,Q),Y&&A.viewport($.copy(Y)),j.length>0&&so(j,V,Q),Ct.length>0&&so(Ct,V,Q),Ut.length>0&&so(Ut,V,Q),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Iu(I,V,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Ot=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new ln(1,1,{generateMipmaps:!0,type:Ot?In:Un,minFilter:xs,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||$;Ct.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);let It=E.getRenderTarget(),Ft=E.getActiveCubeFace(),Vt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(Xt),Kt=E.getClearAlpha(),Kt<1&&E.setClearColor(16777215,.5),E.clear(),ee&&ce.render(Q);let he=E.toneMapping;E.toneMapping=qn;let pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),ft===!0&&Wt.setGlobalState(E.clippingPlanes,Y),so(I,Q,Y),et.updateMultisampleRenderTarget(Ct),et.updateRenderTargetMipmap(Ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Ae=0,nn=V.length;Ae<nn;Ae++){let ke=V[Ae],{object:Ne,geometry:yn,material:Lt,group:En}=ke;if(Lt.side===Se&&Ne.layers.test(Y.layers)){let ye=Lt.side;Lt.side=_n,Lt.needsUpdate=!0,Cu(Ne,Q,Y,yn,Lt,En),Lt.side=ye,Lt.needsUpdate=!0,Ot=!0}}Ot===!0&&(et.updateMultisampleRenderTarget(Ct),et.updateRenderTargetMipmap(Ct))}E.setRenderTarget(It,Ft,Vt),E.setClearColor(Xt,Kt),pe!==void 0&&(Y.viewport=pe),E.toneMapping=he}function so(I,V,Q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Ct=I.length;j<Ct;j++){let Ut=I[j],{object:It,geometry:Ft,group:Vt}=Ut,he=Ut.material;he.allowOverride===!0&&Y!==null&&(he=Y),It.layers.test(Q.layers)&&Cu(It,V,Q,Ft,he,Vt)}}function Cu(I,V,Q,Y,j,Ct){R!==null&&j.isNodeMaterial&&R.setObject(I,j),I.onBeforeRender(E,V,Q,Y,j,Ct),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(E,V,Q,Y,I,Ct),j.transparent===!0&&j.side===Se&&j.forceSinglePass===!1?(j.side=_n,j.needsUpdate=!0,E.renderBufferDirect(Q,V,Y,j,I,Ct),j.side=ms,j.needsUpdate=!0,E.renderBufferDirect(Q,V,Y,j,I,Ct),j.side=Se):E.renderBufferDirect(Q,V,Y,j,I,Ct),I.onAfterRender(E,V,Q,Y,j,Ct)}function ro(I,V,Q){V.isScene!==!0&&(V=jt);let Y=J.get(I),j=S.state.lights,Ct=S.state.shadowsArray,Ut=j.state.version,It=bt.getParameters(I,j.state,Ct,V,Q,S.state.lightProbeGridArray),Ft=bt.getProgramCacheKey(It),Vt=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let he=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=gt.get(I.envMap||Y.environment,he),Y.envMapRotation=Y.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Vt===void 0&&(I.addEventListener("dispose",xi),Vt=new Map,Y.programs=Vt);let pe=Vt.get(Ft);if(pe!==void 0){if(Y.currentProgram===pe&&Y.lightsStateVersion===Ut)return Du(I,It),pe}else It.uniforms=bt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,Q,It),I.onBeforeCompile(It,E),pe=bt.acquireProgram(It,Ft),Vt.set(Ft,pe),Y.uniforms=It.uniforms;let Ot=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=Wt.uniform),Du(I,It),Y.needsLights=E0(I),Y.lightsStateVersion=Ut,Y.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.lightProbe.value=j.state.probe,Ot.sunLights.value=j.state.sun,Ot.sunLightShadows.value=j.state.sunShadow,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.sunShadowMatrix.value=j.state.sunShadowMatrix,Ot.sunShadowCascade.value=j.state.sunShadowCascade,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.lightProbeGrid=S.state.lightProbeGridArray.length>0,Y.currentProgram=pe,Y.uniformsList=null,pe}function Ru(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=Fr.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Du(I,V){let Q=J.get(I);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function T0(I,V){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let Q=0,Y=I.length;Q<Y;Q++){let j=I[Q];if(j.texture!==null&&j.boundingBox.containsPoint(_))return j}return null}function w0(I,V,Q,Y,j){V.isScene!==!0&&(V=jt),et.resetTextureUnits();let Ct=V.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,It=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xe.workingColorSpace,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=gt.get(Y.envMap||Ut,Ft),he=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pe=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!Q.morphAttributes.position,Ae=!!Q.morphAttributes.normal,nn=!!Q.morphAttributes.color,ke=qn;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ke=E.toneMapping);let Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yn=Ne!==void 0?Ne.length:0,Lt=J.get(Y),En=S.state.lights;if(ft===!0&&(dt===!0||I!==q)){let Oe=I===q&&Y.id===H;Wt.setState(Y,I,Oe)}let ye=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==En.state.version||Lt.outputColorSpace!==It||j.isBatchedMesh&&Lt.batching===!1||!j.isBatchedMesh&&Lt.batching===!0||j.isBatchedMesh&&Lt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Lt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Lt.instancing===!1||!j.isInstancedMesh&&Lt.instancing===!0||j.isSkinnedMesh&&Lt.skinning===!1||!j.isSkinnedMesh&&Lt.skinning===!0||j.isInstancedMesh&&Lt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Lt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Lt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Lt.instancingMorph===!1&&j.morphTexture!==null||Lt.envMap!==Vt||Y.fog===!0&&Lt.fog!==Ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Wt.numPlanes||Lt.numIntersection!==Wt.numIntersection)||Lt.vertexAlphas!==he||Lt.vertexTangents!==pe||Lt.morphTargets!==Ot||Lt.morphNormals!==Ae||Lt.morphColors!==nn||Lt.toneMapping!==ke||Lt.morphTargetsCount!==yn||!!Lt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ye=!0):(ye=!0,Lt.__version=Y.version);let Qn=Lt.currentProgram;ye===!0&&(Qn=ro(Y,V,j),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Qn,Lt));let vi=!1,$i=!1,Qs=!1,De=Qn.getUniforms(),tn=Lt.uniforms;if(A.useProgram(Qn.program)&&(vi=!0,$i=!0,Qs=!0),Y.id!==H&&(H=Y.id,$i=!0),Lt.needsLights){let Oe=T0(S.state.lightProbeGridArray,j);Lt.lightProbeGrid!==Oe&&(Lt.lightProbeGrid=Oe,$i=!0)}if(vi||q!==I){A.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),De.setValue(B,"projectionMatrix",I.projectionMatrix),De.setValue(B,"viewMatrix",I.matrixWorldInverse);let Qi=De.map.cameraPosition;Qi!==void 0&&Qi.setValue(B,yt.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&De.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&De.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),q!==I&&(q=I,$i=!0,Qs=!0)}if(Lt.needsLights&&(En.state.sunShadowMap.length>0&&De.setValue(B,"sunShadowMap",En.state.sunShadowMap,et),En.state.directionalShadowMap.length>0&&De.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,et),En.state.spotShadowMap.length>0&&De.setValue(B,"spotShadowMap",En.state.spotShadowMap,et),En.state.pointShadowMap.length>0&&De.setValue(B,"pointShadowMap",En.state.pointShadowMap,et)),j.isSkinnedMesh){De.setOptional(B,j,"bindMatrix"),De.setOptional(B,j,"bindMatrixInverse");let Oe=j.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),De.setValue(B,"boneTexture",Oe.boneTexture,et))}j.isBatchedMesh&&(De.setOptional(B,j,"batchingTexture"),De.setValue(B,"batchingTexture",j._matricesTexture,et),De.setOptional(B,j,"batchingIdTexture"),De.setValue(B,"batchingIdTexture",j._indirectTexture,et),De.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&De.setValue(B,"batchingColorTexture",j._colorsTexture,et));let Ki=Q.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&W.update(j,Q,Qn),($i||Lt.receiveShadow!==j.receiveShadow)&&(Lt.receiveShadow=j.receiveShadow,De.setValue(B,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Dx()),$i){if(De.setValue(B,"toneMappingExposure",E.toneMappingExposure),Lt.needsLights&&A0(tn,Qs),Ct&&Y.fog===!0&&Ht.refreshFogUniforms(tn,Ct),Ht.refreshMaterialUniforms(tn,Y,st,tt,S.state.transmissionRenderTarget[I.id]),Lt.needsLights&&Lt.lightProbeGrid){let Oe=Lt.lightProbeGrid;tn.probesSH.value=Oe.texture,tn.probesMin.value.copy(Oe.boundingBox.min),tn.probesMax.value.copy(Oe.boundingBox.max),tn.probesResolution.value.copy(Oe.resolution)}Fr.upload(B,Ru(Lt),tn,et)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fr.upload(B,Ru(Lt),tn,et),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&De.setValue(B,"center",j.center),De.setValue(B,"modelViewMatrix",j.modelViewMatrix),De.setValue(B,"normalMatrix",j.normalMatrix),De.setValue(B,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Oe=Y.uniformsGroups;for(let Qi=0,tr=Oe.length;Qi<tr;Qi++){let Lu=Oe[Qi];ht.update(Lu,Qn),ht.bind(Lu,Qn)}}return Qn}function A0(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.sunLights.needsUpdate=V,I.sunLightShadows.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function E0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,V,Q){let Y=J.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),J.get(I.texture).__webglTexture=V,J.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){let Q=J.get(I);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,Q=0){L=I,k=V,O=Q;let Y=null,j=!1,Ct=!1;if(I){let It=J.get(I);if(It.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(B.FRAMEBUFFER,It.__webglFramebuffer),$.copy(I.viewport),_t.copy(I.scissor),Mt=I.scissorTest,A.viewport($),A.scissor(_t),A.setScissorTest(Mt),H=-1;return}else if(It.__webglFramebuffer===void 0)et.setupRenderTarget(I);else if(It.__hasExternalTextures)et.rebindTextures(I,J.get(I.texture).__webglTexture,J.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let he=I.depthTexture;if(It.__boundDepthTexture!==he){if(he!==null&&J.has(he)&&(I.width!==he.image.width||I.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(I)}}let Ft=I.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Vt=J.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?Y=Vt[V][Q]:Y=Vt[V],j=!0):I.samples>0&&et.useMultisampledRTT(I)===!1?Y=J.get(I).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[Q]:Y=Vt,$.copy(I.viewport),_t.copy(I.scissor),Mt=I.scissorTest}else $.copy(xt).multiplyScalar(st).floor(),_t.copy(Gt).multiplyScalar(st).floor(),Mt=Ie;if(Q!==0&&(Y=F),A.bindFramebuffer(B.FRAMEBUFFER,Y)&&A.drawBuffers(I,Y),A.viewport($),A.scissor(_t),A.setScissorTest(Mt),j){let It=J.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,It.__webglTexture,Q)}else if(Ct){let It=V;for(let Ft=0;Ft<I.textures.length;Ft++){let Vt=J.get(I.textures[Ft]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ft,Vt.__webglTexture,Q,It)}}else if(I!==null&&Q!==0){let It=J.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,Q)}H=-1};function Pu(I){let V=J.get(I);return(V.__readFormat!==I.format||V.__readType!==I.type)&&(V.__readFormat=I.format,V.__readType=I.type,V.__formatReadable=P.textureFormatReadable(I.format),V.__typeReadable=P.textureTypeReadable(I.type)),V}this.readRenderTargetPixels=function(I,V,Q,Y,j,Ct,Ut,It=0){if(!(I&&I.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft){A.bindFramebuffer(B.FRAMEBUFFER,Ft);try{let Vt=I.textures[It],he=Vt.format,pe=Vt.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ot=Pu(Vt);if(Ot.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-Y&&Q>=0&&Q<=I.height-j&&B.readPixels(V,Q,Y,j,wt.convert(he),wt.convert(pe),Ct)}finally{let Vt=L!==null?J.get(L).__webglFramebuffer:null;A.bindFramebuffer(B.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,V,Q,Y,j,Ct,Ut,It=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft)if(V>=0&&V<=I.width-Y&&Q>=0&&Q<=I.height-j){A.bindFramebuffer(B.FRAMEBUFFER,Ft);let Vt=I.textures[It],he=Vt.format,pe=Vt.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ot=Pu(Vt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(V,Q,Y,j,wt.convert(he),wt.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let nn=L!==null?J.get(L).__webglFramebuffer:null;A.bindFramebuffer(B.FRAMEBUFFER,nn);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xf(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ae),B.deleteSync(ke),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,Q=0){let Y=Math.pow(2,-Q),j=Math.floor(I.image.width*Y),Ct=Math.floor(I.image.height*Y),Ut=V!==null?V.x:0,It=V!==null?V.y:0;et.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ut,It,j,Ct),A.unbindTexture()},this.copyTextureToTexture=function(I,V,Q=null,Y=null,j=0,Ct=0){let Ut,It,Ft,Vt,he,pe,Ot,Ae,nn,ke=I.isCompressedTexture?I.mipmaps[Ct]:I.image;if(Q!==null)Ut=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Ft=Q.isBox3?Q.max.z-Q.min.z:1,Vt=Q.min.x,he=Q.min.y,pe=Q.isBox3?Q.min.z:0;else{let tn=Math.pow(2,-j);Ut=Math.floor(ke.width*tn),It=Math.floor(ke.height*tn),I.isDataArrayTexture?Ft=ke.depth:I.isData3DTexture?Ft=Math.floor(ke.depth*tn):Ft=1,Vt=0,he=0,pe=0}Y!==null?(Ot=Y.x,Ae=Y.y,nn=Y.z):(Ot=0,Ae=0,nn=0);let Ne=wt.convert(V.format),yn=wt.convert(V.type),Lt;V.isData3DTexture?(et.setTexture3D(V,0),Lt=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(et.setTexture2DArray(V,0),Lt=B.TEXTURE_2D_ARRAY):(et.setTexture2D(V,0),Lt=B.TEXTURE_2D),A.activeTexture(B.TEXTURE0),A.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let En=A.getParameter(B.UNPACK_ROW_LENGTH),ye=A.getParameter(B.UNPACK_IMAGE_HEIGHT),Qn=A.getParameter(B.UNPACK_SKIP_PIXELS),vi=A.getParameter(B.UNPACK_SKIP_ROWS),$i=A.getParameter(B.UNPACK_SKIP_IMAGES);A.pixelStorei(B.UNPACK_ROW_LENGTH,ke.width),A.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ke.height),A.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(B.UNPACK_SKIP_ROWS,he),A.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let Qs=I.isDataArrayTexture||I.isData3DTexture,De=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){let tn=J.get(I),Ki=J.get(V),Oe=J.get(tn.__renderTarget),Qi=J.get(Ki.__renderTarget);A.bindFramebuffer(B.READ_FRAMEBUFFER,Oe.__webglFramebuffer),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let tr=0;tr<Ft;tr++)Qs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(I).__webglTexture,j,pe+tr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(V).__webglTexture,Ct,nn+tr)),B.blitFramebuffer(Vt,he,Ut,It,Ot,Ae,Ut,It,B.DEPTH_BUFFER_BIT,B.NEAREST);A.bindFramebuffer(B.READ_FRAMEBUFFER,null),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||J.has(I)){let tn=J.get(I),Ki=J.get(V);A.bindFramebuffer(B.READ_FRAMEBUFFER,D),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Oe=0;Oe<Ft;Oe++)Qs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,j,pe+Oe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,j),De?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ki.__webglTexture,Ct,nn+Oe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ki.__webglTexture,Ct),j!==0?B.blitFramebuffer(Vt,he,Ut,It,Ot,Ae,Ut,It,B.COLOR_BUFFER_BIT,B.NEAREST):De?B.copyTexSubImage3D(Lt,Ct,Ot,Ae,nn+Oe,Vt,he,Ut,It):B.copyTexSubImage2D(Lt,Ct,Ot,Ae,Vt,he,Ut,It);A.bindFramebuffer(B.READ_FRAMEBUFFER,null),A.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else De?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Lt,Ct,Ot,Ae,nn,Ut,It,Ft,Ne,yn,ke.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,Ct,Ot,Ae,nn,Ut,It,Ft,Ne,ke.data):B.texSubImage3D(Lt,Ct,Ot,Ae,nn,Ut,It,Ft,Ne,yn,ke):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,Ot,Ae,Ut,It,Ne,yn,ke.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,Ot,Ae,ke.width,ke.height,Ne,ke.data):B.texSubImage2D(B.TEXTURE_2D,Ct,Ot,Ae,Ut,It,Ne,yn,ke);A.pixelStorei(B.UNPACK_ROW_LENGTH,En),A.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ye),A.pixelStorei(B.UNPACK_SKIP_PIXELS,Qn),A.pixelStorei(B.UNPACK_SKIP_ROWS,vi),A.pixelStorei(B.UNPACK_SKIP_IMAGES,$i),Ct===0&&V.generateMipmaps&&B.generateMipmap(Lt),A.unbindTexture()},this.initRenderTarget=function(I){J.get(I).__webglFramebuffer===void 0&&et.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?et.setTextureCube(I,0):I.isData3DTexture?et.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?et.setTexture2DArray(I,0):et.setTexture2D(I,0),A.unbindTexture()},this.resetState=function(){k=0,O=0,L=null,A.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var eu=new N(.085,.3,-1).normalize(),fi=new N(-.8,.42,.62).normalize(),Cn=()=>({value:new N}),oe={LUNA:{value:eu},t:{value:0},mar:{value:-210},playa:{value:-9999},dim:{value:1},viento:{value:1},luces:{value:[]},luzC:{value:[]},foco:{value:new ae(0,0,0,0)},h0:Cn(),h1:Cn(),h2:Cn(),h3:Cn(),lat:Cn(),as0:Cn(),as1:Cn(),ast:Cn(),hal:Cn(),nu0:Cn(),nu1:Cn(),ma0:Cn(),ma1:Cn(),esp:Cn(),kk:{value:new ae(1,.088,0,1)},modo:{value:0},RI:Cn()},nu=i=>{for(let t in i)if(oe[t]){let e=oe[t].value;Array.isArray(i[t])?e.set(...i[t]):oe[t].value=i[t]}},Ws=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`,Cd=Ws+`
uniform vec3 LUNA,h0,h1,h2,h3,lat,as0,as1,ast,hal,nu0,nu1,ma0,ma1,esp;uniform vec4 kk;uniform float modo;
vec3 cielo(vec3 d){float h=max(d.y,0.);
 vec3 c=mix(h0,h1,smoothstep(0.,.13,h));c=mix(c,h2,smoothstep(.09,.36,h));c=mix(c,h3,smoothstep(.3,.95,h));
 vec2 f=normalize(d.xz+1e-4);float s=max(dot(f,normalize(vec2(-.92,-.40))),0.);
 c+=lat*pow(s,5.)*exp(-h*6.)*.95;return c*.60;}
vec3 halo(vec3 d){float a=max(dot(d,LUNA),0.);return hal*(pow(a,900.)*.34+pow(a,90.)*.16+pow(a,14.)*.07);}
vec3 luna(vec3 d,float tam,float b){float a=acos(clamp(dot(d,LUNA),-1.,1.));return ast*(1.-smoothstep(tam-b,tam+b,a));}`;function Rd(){let i=new Ce({depthWrite:!1,depthTest:!1,uniforms:{...oe,ip:{value:new le},ojo:{value:new N}},vertexShader:"uniform mat4 ip;uniform vec3 ojo;varying vec3 vd;void main(){vec4 w=ip*vec4(position.xy,1.,1.);vd=w.xyz/w.w-ojo;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Cd+`uniform float t,dim;varying vec3 vd;
void main(){vec3 d=normalize(vd);vec3 c=cielo(d);
 float a=acos(clamp(dot(d,LUNA),-1.,1.));float R=max(kk.y,1e-4);
 if(d.y>.14&&kk.x>0.){vec2 q=d.xy/abs(d.z)*62.;vec2 i=floor(q);float r=h21(i);vec2 o=vec2(h21(i+3.),h21(i+7.))-.5;float e=smoothstep(.16,.0,length(fract(q)-.5-o*.6));c+=vec3(1.,.92,.85)*e*step(.80,r)*(.35+.65*sin(t*(1.+r*3.)+r*40.)*.5+.3)*smoothstep(.16,.5,d.y)*1.3*kk.x;}
 if(kk.y>0.&&kk.z>.5){c=mix(c,mix(as0,as1,smoothstep(R,-R,(d.y-LUNA.y)*1.4)),smoothstep(R*1.02,R*.97,a));}else if(kk.y>0.&&a<R*1.03){vec3 x=normalize(cross(LUNA,vec3(0,1,0))),y=cross(x,LUNA);vec2 p=vec2(dot(d,x),dot(d,y))/R;float z=sqrt(max(0.,1.-dot(p,p)));
  float m=fbm(p*2.1+4.)*.65+fbm(p*5.+9.)*.35;float cr=0.;for(int i=0;i<7;i++){vec2 k=vec2(h21(vec2(float(i),2.)),h21(vec2(float(i),5.)))*1.5-.75;float w=.10+.13*h21(vec2(float(i),9.));float q=length(p-k)/w;cr+=smoothstep(1.,.7,q)*.16-smoothstep(.16,.0,abs(q-1.05))*.10;}
  vec3 l=mix(as0,as1,smoothstep(.36,.66,m))*(1.-cr)*(.62+.5*z);c=mix(c,l*.95,smoothstep(R*1.01,R*.985,a));}
 c+=halo(d);
 if(d.y>0.&&kk.w>0.){vec2 q=d.xz/(d.y+.10);float n=fbm(vec2(q.x*.55+t*.006,q.y*1.5));float k=smoothstep(.62-.12*kk.w,.80,n)*smoothstep(.015,.10,d.y)*smoothstep(.62,.22,d.y);float n2=fbm(vec2(q.x*.55+.10+t*.006,q.y*1.5-.22));
  vec3 nc=mix(nu0,nu1,clamp((n-n2)*3.4+.42,0.,1.));nc=mix(nc,hal,.4*pow(max(dot(d,LUNA),0.),40.));c=mix(c,nc,k*.86*min(1.,kk.w));}
 gl_FragColor=vec4(c*dim,1.);}`}),t=new Zt(new qe(2,2),i);return t.frustumCulled=!1,t.renderOrder=-100,t}function Dd(){let i=new qe(1,1,1,1);i.rotateX(-Math.PI/2);let t=new Ce({uniforms:oe,vertexShader:"uniform float mar;varying vec3 w;void main(){w=vec3(position.x*16000.,mar,position.z*9000.-4100.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Cd+`uniform float t,playa,dim,mar;uniform vec4 luces[6];uniform vec3 luzC[6];uniform vec4 foco;varying vec3 w;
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
 gl_FragColor=vec4(c*dim,1.);}`}),e=new Zt(i,t);return e.frustumCulled=!1,e.renderOrder=-50,e}function Ld(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ge,l=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Pd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);let m=Pd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Pd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ve(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);o.setComponent(f+d,m,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ll=7,Xs=i=>{ll=i},We=()=>(ll=ll*16807%2147483647,ll/2147483647),Z=(i,t)=>i+We()*(t-i),jn=i=>new kt(i),Be=class{constructor(){this.g={}}mete(t,e,n,s=.72){e=e.index?e.toNonIndexed():e;let r=e.attributes.position.count,a=new Float32Array(r*3),o=jn(n);e.computeBoundingBox();let c=e.boundingBox,l=Math.max(1,c.max.y-c.min.y),h=e.attributes.position;for(let d=0;d<r;d+=3){let f=.93+We()*.12;for(let u=d;u<d+3&&u<r;u++){let m=s+(1-s)*Math.min(1,(h.getY(u)-c.min.y)/l*1.6);a[u*3]=o.r*f*m,a[u*3+1]=o.g*f*m,a[u*3+2]=o.b*f*m}}e.setAttribute("color",new ve(a,3));for(let d of Object.keys(e.attributes))["position","normal","uv","color"].includes(d)||e.deleteAttribute(d);return e.attributes.uv||e.setAttribute("uv",new ve(new Float32Array(r*2),2)),(this.g[t]=this.g[t]||[]).push(e),e}caja(t,e,n,s,r,a,o,c,l={}){let h=new an(n,s,r,1,1,1);if(l.punta){let d=h.attributes.position;for(let f=0;f<d.count;f++)d.getY(f)>0&&(d.setX(f,d.getX(f)*l.punta),d.setZ(f,d.getZ(f)*l.punta));h.computeVertexNormals()}return l.rx&&h.rotateX(l.rx),l.rz&&h.rotateZ(l.rz),l.ry&&h.rotateY(l.ry),h.translate(a,o,c),this.mete(t,h,e,l.osc)}palo(t,e,n,s,r,a,o,c,l={}){let h=new Ve(s,n,r,l.n||8,1);return l.rx&&h.rotateX(l.rx),l.rz&&h.rotateZ(l.rz),h.translate(a,o,c),this.mete(t,h,e,l.osc)}bola(t,e,n,s,r,a,o={}){let c=new Ye(n,o.n||14,o.m||10);return c.scale(o.sx||1,o.sy||1,o.sz||1),c.translate(s,r,a),this.mete(t,c,e,o.osc===void 0?.6:o.osc)}cierra(t,e,n,s){for(let r in this.g){let a=Ld(this.g[r]),o=new Zt(a,t[r]);o.castShadow=r!=="luz"&&r!=="agua"&&r!=="neon",o.receiveShadow=r!=="luz"&&r!=="neon",o.layers.set(e),n.add(o)}}};function qs(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Gi(s);return r.colorSpace=n.lineal?Yn:en,r.anisotropy=4,n.rep&&(r.wrapS=r.wrapT=vr),n.px&&(r.magFilter=Ze),r}var Nd=(i,t,e,n,s,r)=>{i.font=s+'px "Jersey 10",sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(t,e,n)};function on(i,t,e,n,s,r={}){return qs(t*4,e*4,(a,o,c)=>{a.fillStyle=n,a.fillRect(0,0,o,c),a.fillStyle="rgba(0,0,0,.14)";for(let h=0;h<60;h++)a.fillRect(h*137%o,h*71%c,14+h*13%40,2);r.borde&&(a.strokeStyle=r.borde,a.lineWidth=8,a.strokeRect(6,6,o-12,c-12));let l=Array.isArray(i)?i:[i];l.forEach((h,d)=>{let f=c/l.length*(l.length>1?.92:.86);a.font=f+'px "Jersey 10"';let u=a.measureText(h).width;u>o*.9&&(f*=o*.9/u),Nd(a,h,o/2+(r.dx||0),c*(d+.5)/l.length,f,Array.isArray(s)?s[d]:s)}),r.mas&&r.mas(a,o,c)},{})}function Px(){let i=qs(256,256,(e,n,s)=>{e.fillStyle="#fff",e.fillRect(0,0,n,s);for(let r=0;r<s;r+=32){e.fillStyle="rgba(60,30,30,.55)",e.fillRect(0,r,n,3),e.fillStyle="rgba(255,255,255,.5)",e.fillRect(0,r+3,n,2);for(let a=0;a<9;a++)e.fillStyle="rgba(70,40,30,"+Z(.05,.16)+")",e.fillRect(Z(0,n),r+Z(6,28),Z(20,90),Z(1,3))}},{rep:1}),t={vertexColors:!0,roughness:.86,metalness:0};return{liso:new be(t),chato:new be({...t,flatShading:!0,roughness:.95}),tabla:new be({...t,map:i}),brillo:new be({...t,roughness:.28}),luz:new Je({vertexColors:!0,toneMapped:!1}),neon:new Je({vertexColors:!0,toneMapped:!1,color:new kt(3,3,3)}),doble:new be({vertexColors:!0,side:Se,roughness:.85})}}function Lx(i={}){let t=new be({color:"#ffffff",vertexColors:!0,roughness:.96});return t.onBeforeCompile=e=>{e.uniforms.uPlaya=oe.playa,e.uniforms.uT=oe.t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uPlaya,uT;`+Ws+`
float alt(vec2 p){float r=sin(p.x*.16+p.y*.34+vn(p*.03)*7.)*.5+.5;return r*.55+vn(p*.32)*.5+vn(p*.9)*.22;}`).replace("#include <color_fragment>",`#include <color_fragment>
 float gr=vn(vW.xz*1.7),mz=fbm(vW.xz*.022);diffuseColor.rgb*=.80+.22*mz+.16*gr;
 float cq=step(.972,h21(floor(vW.xz*.33)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.86,.78),cq*.55);
 float mj=uPlaya>-9000.?smoothstep(uPlaya+64.,uPlaya+4.,vW.z+(vn(vec2(vW.x*.012,uT*.12))-.5)*30.):0.;diffuseColor.rgb*=1.-.52*mj;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,mj);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 p=vW.xz;float e=.9,a=alt(p);vec3 b=vec3(a-alt(p+vec2(e,0.)),0.,a-alt(p+vec2(0.,e)))*(1.-mj)*.85;normal=normalize(normal+(viewMatrix*vec4(b,0.)).xyz);}`)},t}function ys(i,t,e,n=1,s){let r=new ge,a=[],o=[];for(let u=0;u<3;u++){let m=u*1.05,x=Math.cos(m),g=Math.sin(m),p=(u-1)*2.2;for(let[v,b]of[[-1,0],[1,0],[0,1]])a.push(p+v*1.1*x+(b?(u-1)*4:0),b*22,v*1.1*g),o.push(b)}r.setAttribute("position",new Nt(a,3)),r.setAttribute("k",new Nt(o,1)),r.computeVertexNormals();let c=new Sa({color:"#fff",side:Se});c.onBeforeCompile=u=>{u.uniforms.uT=oe.t,u.uniforms.uV=oe.viento,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float k;uniform float uT,uV;varying float vk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vk=k;vec3 o=instanceMatrix[3].xyz;transformed.x+=k*(sin(uT*1.9+o.x*.03+o.z*.02)*4.+5.+sin(uT*5.+o.x*.2)*1.4)*uV;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vk;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.42+.9*vk;`)};let l=new Vn(r,c,i),h=new le,d=new vn,f=new N(0,1,0);for(let u=0;u<i;u++){let[m,x,g,p]=t(u);d.setFromAxisAngle(f,Z(0,6.3));let v=(p||1)*Z(.6,1.25)*n;h.compose(new N(m,x,g),d,new N(v,v*Z(.8,1.3),v)),l.setMatrixAt(u,h),l.setColorAt(u,jn((s||["#7f9a48","#a5a552","#5f8240","#c4b465"])[u%4]))}return l.layers.set(e),l.receiveShadow=!0,l.frustumCulled=!1,l}function hl(i,t,e){let n=new Be,s=[["#fff1d8","#e2604f","#2f8fae"],["#ffd76a","#2b2a4e","#e2604f"],["#6fe0c4","#fff1d8","#c0398a"],["#ffe45a","#1f9a5a","#2f6ae0"],["#1f9a5a","#ffe45a","#fff3dc"],["#fff3dc","#1f9a5a","#ffe45a"]][e%6],r=new Wn,a=t/2+3,o=15;r.moveTo(-a,0),r.bezierCurveTo(-a*.92,o*.75,-a*.45,o,0,o),r.bezierCurveTo(a*.55,o,a*.96,o*.62,a,0),r.bezierCurveTo(a*.96,-o*.62,a*.55,-o,0,-o),r.bezierCurveTo(-a*.45,-o,-a*.92,-o*.75,-a,0);let c=new Ei(r,{depth:4,bevelEnabled:!0,bevelSize:1.6,bevelThickness:1.6,bevelSegments:2,curveSegments:14});c.rotateX(-Math.PI/2),c.translate(0,-5.6,0),n.mete("brillo",c,s[0],.9);for(let[h,d]of[[-7,s[1]],[0,s[2]],[7,s[1]]])n.caja("brillo",d,t*(h?.86:.97),.5,h?2.4:4.4,0,.1,h,{osc:1});for(let h of[-1,1])n.caja("brillo",s[1],9,.6,26*.72,h*t*.27,.15,0,{osc:1});n.mete("brillo",(()=>{let h=new Wn;h.moveTo(0,0),h.quadraticCurveTo(-3,-10,-12,-14),h.quadraticCurveTo(-13,-5,-11,0);let d=new Ei(h,{depth:1.6,bevelEnabled:!1});return d.translate(t*.42,-6,-.8),d})(),s[1]);let l=new me;n.cierra(i,0,l);for(let h of[-t*.34,t*.34])for(let d of[0]){let f=new Zt(new Ve(.55,.55,900,4),i.liso),u=new Float32Array(f.geometry.attributes.position.count*3).fill(.1);f.geometry.setAttribute("color",new ve(u,3)),f.position.set(h,450,d),f.castShadow=!1,l.add(f)}return l}function Ud(i,t){let e=Px();e.arena=Lx();let n=[],s={M:e,luces:n},r=new Aa("#a9a4ea","#6a3f34",1.25),a=new Os("#ffbd84",2.9),o=new Os("#ff5a3c",.9);a.position.copy(fi).multiplyScalar(900),o.position.copy(eu).multiplyScalar(900),a.castShadow=!0,a.shadow.mapSize.set(t.sm,t.sm),Object.assign(a.shadow.camera,{left:-560,right:560,top:430,bottom:-330,near:100,far:2200}),a.shadow.bias=-6e-4,a.shadow.normalBias=1.2,a.shadow.radius=3;for(let M of[r,o])M.layers.enable(1),i.add(M);a.layers.set(1),a.target.position.set(0,0,-330),a.position.z-=330,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,Object.assign(a.shadow.camera,{left:-820,right:820,top:470,bottom:-380});let c=new Os("#ffbd84",2.9);c.position.copy(fi).multiplyScalar(900),c.castShadow=!0,c.shadow.mapSize.set(t.sm,t.sm),Object.assign(c.shadow.camera,{left:-470,right:470,top:470,bottom:-300,near:100,far:2e3}),c.shadow.bias=-8e-4,c.shadow.normalBias=1,c.layers.set(0),c.shadow.radius=2.5,i.add(a,a.target,c,c.target),s.sol=a,s.sol0=c,s.amb=r,s.con=o,s.pt=[0,1,2].map(()=>{let M=new Ca("#fff",0,460,1.6);return M.layers.enable(1),i.add(M),M});let l=new me;i.add(l),s.fondo=l;let h=new Be,d=[],f=(M,S,T,y,w,E,C,R={})=>{let F=new an(S,T,y),D=new be({color:R.canto||"#2a1a20",roughness:.8}),U=new Zt(F,[D,D,D,D,new be({map:M,roughness:.7,emissive:"#fff",emissiveMap:M,emissiveIntensity:R.e===void 0?.55:R.e}),D]);return U.position.set(w,E,C),R.ry&&(U.rotation.y=R.ry),R.rz&&(U.rotation.z=R.rz),U.castShadow=!0,U.layers.set(1),l.add(U),U},u=(M,S,T,y,w)=>{n.push({p:new ae(M,S,T,w),c:jn(y)})},m=(M,S,T,y,w,E)=>{h.caja("liso","#fff0d6",y+7,w+7,4,M,S,T),h.caja(E?"luz":"brillo",E||"#27486a",y,w,3,M,S,T+2.4,{osc:1}),h.caja("liso","#fff0d6",2.4,w,2,M,S,T+4.4),h.caja("liso","#fff0d6",y,2.4,2,M,S,T+4.4)},x=(M,S,T,y,w)=>{let E=Math.round(T/13);for(let C=0;C<E;C++)h.caja("liso",["#a77448","#8f5f3a","#b98452"][C%3],T/E-1.1,5,y,M-T/2+(C+.5)*T/E,w-2.5+Z(-.5,.5),S);h.caja("liso","#6d452b",T,7,5,M,w-8,S+y/2-4),h.caja("liso","#6d452b",T,7,5,M,w-8,S-y/2+4);for(let C=0;C<4;C++)for(let R of[-1,1])h.palo("liso","#5b3a27",4.2,3.6,330,M-T/2+10+(T-20)*C/3,w-168,S+R*(y/2-9));for(let C=0;C<=5;C++)h.palo("liso","#7a5033",2,2,26,M-T/2+4+(T-8)*C/5,w+13,S+y/2-3);h.caja("liso","#8f5f3a",T-6,2.6,3.4,M,w+25,S+y/2-3)},g=(M,S,T,y,w,E,C)=>{h.caja("tabla",E,T,y,w,M,C+y/2,S);let R=h.g.tabla[h.g.tabla.length-1],F=R.attributes.uv,D=R.attributes.position,U=R.attributes.normal;for(let k=0;k<F.count;k++)F.setXY(k,(Math.abs(U.getX(k))>.5?D.getZ(k):D.getX(k))/110,D.getY(k)/110);for(let k of[-1,1])h.caja("liso","#5b3a2c",5,y+2,5,M+k*(T/2-1),C+y/2,S+w/2-1)},p=-6;{let T=p+36,y=new Ye(300,40,16,0,6.3,0,1.57);y.scale(1.15,.3,.62),y.translate(-630,p-48,-490);let w=y.attributes.position;for(let R=0;R<w.count;R++)w.setY(R,w.getY(R)+Math.sin(w.getX(R)*.03)*5+Math.cos(w.getZ(R)*.05)*4);y.computeVertexNormals(),h.mete("arena",y,"#93924e",.6);let E=new Ve(345,320,330,30,5);E.scale(1,1,.62),E.translate(-630,p-212,-490);let C=E.attributes.position;for(let R=0;R<C.count;R++){let F=1+.06*Math.sin(C.getX(R)*.05+C.getY(R)*.04);C.setX(R,-630+(C.getX(R)- -590+40)*F)}E.computeVertexNormals(),h.mete("arena",E,"#c39a72",.55),g(-590,-470,150,78,96,"#b5683a",T);for(let R of[-1,1])h.caja("liso",R<0?"#4a3228":"#5d4032",96,6,118,-590+R*40,T+98,-470,{rz:-R*.56});{let R=new Wn;R.moveTo(-74,0),R.lineTo(74,0),R.lineTo(0,46);let F=new Ei(R,{depth:94,bevelEnabled:!1});F.translate(-590,T+77,-517),h.mete("tabla",F,"#a45c33")}h.caja("liso","#8a4632",16,52,16,-548,T+122,-480),h.caja("liso","#4a2a20",20,5,20,-548,T+148,-480),s.humo=[-548,T+154,-480],m(-634,T+42,-421,34,30,"#ffb04a"),m(-544,T+42,-421,34,30,"#ffb04a"),h.caja("liso","#4a2718",30,56,4,-588,T+28,-421),h.bola("luz","#ffe09a",2.4,-578,T+28,-417,{osc:1}),u(-610,T+45,-410,"#ff9a40",.9),f(on("LA ESCONDIDA",104,22,"#3a2016","#ffd98a",{borde:"#7a4a2a"}),104,22,5,-590,T+86,-418,{e:.7}),f(on(["TORNI","AFUERA"],44,26,"#fff3dc",["#2a1a20","#d8382a"]),44,26,3,-682,T+4,-386,{e:.25,rz:-.06}),h.palo("liso","#6d452b",2,2,30,-682,T-16,-388);for(let R=0;R<26;R++){let F=Z(-2.9,.1),D=Z(170,310),U=-610+Math.cos(F)*D*1.15,k=-480+Math.sin(F)*D*.55-R%3*10;if(Math.abs(U- -590)<104&&k>-540)continue;let O=Z(120,215),L=T-14-Math.abs(U- -590)*.07;h.palo("liso","#5b3a27",5,3,40,U,L+14,k);for(let H=0;H<5;H++){let q=new Nn((36-H*6)*O/170,O*.34,9,1);q.rotateY(Z(0,6)),q.translate(U+Z(-1.5,1.5),L+O*(.24+H*.165),k),h.mete("chato",q,["#28583c","#1f4a38","#33694a"][R%3],.45)}}}{let T=p;x(-232,-337,196,150,T),g(-232,-359,146,78,84,"#7d4a30",T),m(-278,T+42,-316,32,28,"#ff9a4a"),m(-186,T+42,-316,32,28,"#ff9a4a"),h.caja("luz","#ffb45a",30,54,3,-232,T+27,-316,{osc:1}),h.caja("liso","#f4dcc0",37,4,8,-232,T+57,-315);for(let w=0;w<12;w++)h.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,3,44,-315+(w+.5)*166/12,T+80,-301,{rx:.34}),h.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,9,2,-315+(w+.5)*166/12,T+68,-280);h.caja("liso","#4a2c22",158,7,96,-232,T+82,-359),f(on("LUNA ROJA",112,26,"#24121f","#ff8a5a",{borde:"#ff5a3a"}),112,26,8,-232,T+99,-315,{e:1.1});let y=new Zt(new Ye(36,28,20),new be({color:"#d8321f",roughness:.45,emissive:"#ff3a1c",emissiveIntensity:.75}));y.position.set(-232,T+146,-351),y.castShadow=!0,y.layers.set(1),l.add(y),s.bola=y;for(let[w,E,C]of[[.4,.5,9],[-.6,.1,12],[.1,-.5,8],[.75,-.1,6]])h.bola("liso","#a3200f",C,-232+Math.sin(w)*34*Math.cos(E),T+146+Math.sin(E)*34,-351+Math.cos(w)*34*Math.cos(E),{sz:.25});u(-232,T+120,-305,"#ff4a24",1.5),u(-232,T+34,-295,"#ff9a48",1);for(let w of[-1,1])h.palo("liso","#8f5f3a",12,12,3,-232+w*68,T+24,-287,{n:14}),h.palo("liso","#5b3a27",2,2,24,-232+w*68,T+12,-287),h.palo("luz","#ffc23a",2.6,3,9,-232+w*68-4,T+30,-287,{osc:1}),h.palo("luz","#ffc23a",2.6,3,9,-232+w*68+4,T+30,-285,{osc:1}),h.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68-4,T+35.4,-287,{osc:1}),h.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68+4,T+35.4,-285,{osc:1})}{let T=p;x(236,-337,206,150,T),g(236,-359,150,76,84,"#2c86a8",T),m(190,T+42,-316,32,28,"#ffd06a"),m(282,T+42,-316,32,28,"#ffd06a"),h.caja("brillo","#17384a",32,54,3,236,T+27,-316),h.caja("liso","#1f5f78",166,10,98,236,T+80,-359),f(on("EL CALAMAR LOCO",136,24,"#fbe6c4","#7a1f5a",{borde:"#e0588f"}),136,24,7,236,T+94,-311,{e:.6}),u(236,T+44,-295,"#ffc05a",1.1),u(236,T+150,-345,"#ff5aa8",.7);for(let E=0;E<4;E++)h.palo("liso","#e8d0a8",13,13,3,154+E*14,T+3+E*0,-275-E%2*6,{n:12});s.cal=[236,T+86,-355];let y=354,w=-279;h.palo("liso","#6d452b",2.6,2.2,122,y,T+56,w),[["BAI BAI","#f0b43a",1,102],["S. CHAPA","#8fce5a",-1,84],["VENECIA","#e2604f",1,66]].forEach(([E,C,R,F],D)=>f(on(E,50,14,C,"#2a1a20"),50,14,3,y+R*13,T+F,w+3,{e:.35,rz:[.05,-.04,.07][D]})),f(on(["GALAXIA","DE","CAMAR\xD3N"],54,44,"#1f3a34",["#ffd98a","#fff3dc","#ff8a6a"],{borde:"#6d452b"}),54,44,4,110,T+30,-273,{e:.4,ry:.25})}{let T=p+14,y=new Ve(330,350,320,30,4);y.scale(1.1,1,.6),y.translate(660,T-162,-450);let w=y.attributes.position;for(let E=0;E<w.count;E++)w.setX(E,w.getX(E)+Math.sin(w.getY(E)*.05+w.getZ(E)*.03)*14);y.computeVertexNormals(),h.mete("arena",y,"#d6b78c",.62),g(600,-440,158,74,90,"#f0e2c6",T),h.caja("liso","#2a62a8",162,10,94,600,T+70,-440),h.caja("liso","#2a62a8",162,8,94,600,T+8,-440),m(552,T+38,-394,32,28,"#ffd98a"),m(648,T+38,-394,32,28,"#ffd98a"),h.caja("liso","#1c3560",30,54,4,600,T+27,-394),u(600,T+44,-380,"#ffd08a",.8),f(on("CRUZ DEL SUR",164,38,"#142a5c","#fff6e0",{dx:70,mas:(E,C,R)=>{E.fillStyle="#ffe08a";for(let[F,D,U]of[[.1,.22,9],[.05,.52,8],[.155,.5,8],[.105,.84,11],[.13,.62,5]]){E.save(),E.translate(C*F,R*D);for(let k=0;k<4;k++)E.rotate(1.5708),E.beginPath(),E.moveTo(-U*.3,0),E.lineTo(0,-U*2),E.lineTo(U*.3,0),E.fill();E.restore()}}}),164,38,8,600,T+98,-404,{e:.8});for(let E=0;E<5;E++){let C=728+E*50,R=-410-E%2*16,F=E%2?"#e2604f":"#2f8fae";for(let D=0;D<6;D++)h.caja("liso",D%2?"#fff3dc":F,42/6,50,40,C-21+(D+.5)*7,T+25,R);for(let D=0;D<4;D++){let U=new ge,k=D*1.5708,O=k+1.5708,L=33;U.setAttribute("position",new Nt([Math.sin(k+.785)*L,0,Math.cos(k+.785)*L,Math.sin(O+.785)*L,0,Math.cos(O+.785)*L,0,30,0],3)),U.computeVertexNormals(),U.translate(C,T+50,R),h.mete("liso",U,D%2?"#fff3dc":F)}h.palo("liso","#6d452b",1,1,16,C,T+86,R),h.caja("liso","#f0b43a",11,6,1,C+6,T+91,R)}}let v=(M,S,T)=>{let y=new li(M.map(q=>new N(q[0],0,q[1]))),w=120,E=16,C=new qe(1,1,w,E+3),R=C.attributes.position,F=[],D=["#b98f66","#9c7452","#cfa67a","#86624c","#bf9468"].map(jn),U=jn("#6f7440"),k=jn("#4f5a34"),O=new N;for(let q=0;q<=E+3;q++)for(let $=0;$<=w;$++){let _t=$/w;y.getPoint(_t,O);let Mt=y.getTangent(_t),Xt=Mt.z,Kt=-Mt.x,re=q*(w+1)+$,tt=S(_t),st,mt=0,Bt,xt=Math.sin(_t*97)*.5+Math.sin(_t*41+1)*.7+Math.sin(_t*211)*.25;if(q>=3){let Gt=1-(q-3)/E;st=-260+(tt+260)*Gt,mt=-(1-Gt)*(60+30*xt)+xt*26*(1-Gt*.3)+Math.sin(Gt*26+_t*30)*5,Bt=D[Math.floor(Math.abs(Gt*9+Math.sin(_t*9)*.6+xt*.3))%5].clone().multiplyScalar(.55+.5*Gt)}else st=tt+(3-q)*10+Z(-3,3),mt=(3-q)*(q?120:600),Bt=($%3?U:k).clone().multiplyScalar(Z(.85,1.1));R.setXYZ(re,O.x+Xt*mt,st,O.z+Kt*mt),F.push(Bt.r,Bt.g,Bt.b)}C.setAttribute("color",new Nt(F,3));let L=C.toNonIndexed();L.computeVertexNormals();let H=new Zt(L,new be({vertexColors:!0,flatShading:!0,roughness:1,side:Se}));H.layers.set(T),l.add(H)};v([[-1350,-300],[-1050,-900],[-980,-1700],[-760,-2700],[-520,-4200],[-420,-5600]],M=>520-140*M+Math.sin(M*14)*26,1),v([[620,-5200],[980,-4e3],[1500,-2900],[2300,-2100],[3200,-1500]],M=>300+160*M+Math.sin(M*17)*24,1);{for(let w=0;w<6;w++)h.palo("liso",w%2?"#e8dcc8":"#c23a30",34-w*2.6,31.6-w*2.6,56,1230,388+w*56,-3300,{n:16,osc:.95});h.palo("liso","#2a1a20",26,26,8,1230,700,-3300,{n:16}),h.palo("luz","#fff0b0",14,14,30,1230,719,-3300,{n:12,osc:1});let y=new Nn(24,26,14);y.translate(1230,747,-3300),h.mete("liso",y,"#c23a30"),s.faro=[1230,719,-3300]}let b=[],_=(M,S,T,y,w)=>{let E=[];for(let C=0;C<=y;C++){let R=C/y;E.push(new N(M[0]+(S[0]-M[0])*R,M[1]+(S[1]-M[1])*R-T*4*R*(1-R),M[2]+(S[2]-M[2])*R))}h.mete("liso",new Hi(new li(E),y*2,.7,4),"#2a1a20");for(let C=1;C<y;C++)b.push([E[C],w?w[C%w.length]:"#ffb95a"])};for(let[M,S]of[[-128,196],[128,196]])h.palo("liso","#6d452b",3.4,2.6,S+40,M,p+S/2-20,-262);_([-128,190,-262],[128,190,-262],34,13),_([-128,190,-262],[-330,150,-262],20,10),_([128,190,-262],[340,150,-262],20,10),_([-330,150,-262],[-520,130,-380],22,8),_([340,150,-262],[540,130,-370],22,8);{let M=new Ye(2.9,8,6),S=new Je({color:"#fff",toneMapped:!1}),T=new Vn(M,S,b.length),y=new le;b.forEach(([w,E],C)=>{y.setPosition(w.x,w.y-4,w.z),T.setMatrixAt(C,y),T.setColorAt(C,jn(E).multiplyScalar(3.4))}),T.layers.set(1),T.frustumCulled=!1,l.add(T),s.focos=T}h.cierra(e,1,l),l.add(ys(300,()=>{let M=We()<.4,S=Z(0,6.28),T=Math.sqrt(We());return M?[-630+Math.cos(S)*T*300,p-46+82*Math.sqrt(Math.max(0,1-T*T))*1.02,-490+Math.sin(S)*T*165,1.3]:[660+Math.cos(S)*T*340,p+12,-450+Math.sin(S)*T*185,1.2]},1));{let M=new me;M.position.set(...s.cal),l.add(M);let S=new Be,T="#e0569a",y="#a8306e",w=[];for(let D=0;D<=12;D++){let U=D/12;w.push(new ut(Math.max(.1,26*Math.sin(Math.min(1,U*1.15)*2.2+.55)*(1-U*U*.55)),U*74))}let E=new Fs(w,18);E.translate(0,24,0),S.mete("brillo",E,T,.8);let C=new Nn(38,34,4);C.scale(1,1,.22),C.translate(0,90,-2),S.mete("brillo",C,y,.9);for(let D of[-1,1])S.bola("brillo","#fff",10.5,D*11.5,44,19,{osc:1}),S.bola("brillo","#1a1020",4.8,D*11.5+(D<0?-2:3),45+(D<0?-2:3),28,{osc:1});S.caja("liso","#3a1028",17,8,4,0,26,23),S.caja("liso","#fff",4,4,2,-5,28,25.4,{osc:1}),S.caja("liso","#fff",4,4,2,3,28,25.4,{osc:1}),S.caja("brillo","#ff5a6a",6,12,3,4,19,25,{osc:1});for(let D=0;D<7;D++)S.bola("brillo",y,Z(2,4.5),Z(-16,16),Z(62,86),17,{sz:.4});S.cierra(e,1,M);let R=80,F=new Vn(new Ye(1,8,6),new be({roughness:.35,color:"#fff"}),R);for(let D=0;D<R;D++)F.setColorAt(D,jn(D%10%2?T:y));F.layers.set(1),F.castShadow=!0,F.frustumCulled=!1,M.add(F),s.calG=M,s.ten=F}{let M=new ge;M.setAttribute("position",new Nt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2],3)),M.computeVertexNormals();let S=new Je({color:"#3a2038",side:Se});S.onBeforeCompile=E=>{E.uniforms.uT=oe.t,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.6*sin(uT*7.+instanceMatrix[3].x*.02);`)};let T=new Vn(M,S,9);T.layers.set(1),T.frustumCulled=!1,l.add(T),s.gav=T;let y=new Be;y.mete("liso",(()=>{let E=new Wn;return E.moveTo(-60,0),E.lineTo(64,0),E.lineTo(46,-20),E.lineTo(-48,-20),new Ei(E,{depth:22,bevelEnabled:!1})})(),"#3a2434");for(let E of[[[0,8],[0,150],[56,14]],[[-6,8],[-6,130],[-44,16]]]){let C=new ge;C.setAttribute("position",new Nt(E.flatMap(R=>[R[0],R[1],10]),3)),C.computeVertexNormals(),y.mete("chato2",C,"#ffd9b8",1)}e.chato2=new be({vertexColors:!0,side:Se,roughness:.9});let w=new me;y.cierra(e,1,w),w.position.set(-420,0,-2600),w.scale.setScalar(1.5),l.add(w),s.velero=w}{s.playa=new me;let M=(T,y,w,E)=>{let C=new qe(2600,y-T,130,w);C.rotateX(-Math.PI/2),C.translate(0,0,(T+y)/2);let R=C.attributes.position,F=[],D=jn("#e8cfa6"),U=jn("#cfae84");for(let O=0;O<R.count;O++){let L=R.getX(O),H=R.getZ(O);R.setY(O,s.suelo(L,H));let q=D.clone().lerp(U,.5+.5*Math.sin(L*.013+H*.02));F.push(q.r,q.g,q.b)}C.setAttribute("color",new Nt(F,3)),C.computeVertexNormals();let k=new Zt(C,e.arena);k.receiveShadow=!0,k.layers.set(E),s.playa.add(k)};s.suelo=(T,y)=>{let w=0;y<-150&&(w=-Math.pow((-150-y)/300,1.4)*62);let E=Math.max(0,Math.abs(T)-300);return w+=Math.min(70,E*E*9e-4)*(y<-20?1:.35)*(y>-230?1:Math.max(0,1-(-230-y)/120)),y>60&&(w-=(y-60)*.06),w},M(-150,720,40,0),M(-560,-150,26,1),s.playa.add(ys(620,()=>{let T=We()<.5?-1:1,y=T*Z(330,620),w=Z(-146,-40);return[y,s.suelo(y,w)-1,w,1.25]},0));let S=new Be;Fd(S,e,1),S.cierra(e,0,s.playa),i.add(s.playa)}return s.islas={},s.isla=M=>{if(s.islas[M])return s.islas[M];let S=Ms(e,M);return i.add(S),s.islas[M]=S},s.pasto=ys,s}function Fd(i,t,e){let n=(c,l,h)=>{i.palo("liso","#e8dcc8",1.6,1.6,92,c,44,l,{rz:.1});for(let d=0;d<8;d++){let f=d*.7854,u=f+.7854,m=new ge,x=46;m.setAttribute("position",new Nt([Math.cos(u)*x,0,Math.sin(u)*x,Math.cos(f)*x,0,Math.sin(f)*x,0,22,0],3)),m.computeVertexNormals(),m.rotateZ(.1),m.translate(c-5,84,l),i.mete("liso2",m,d%2?"#fff3dc":h,.95)}};t.liso2=t.liso2||new be({vertexColors:!0,side:Se,roughness:.85});let s=e?-112:-58,r=e?[[-250,"#e2604f"],[262,"#2f8fae"]]:[[-150,"#e2604f"]];for(let[c,l]of r)n(c,s,l);let a=e?-205:-104;for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff3dc":"#2f8fae",5,2,26,a-14+c*5.4,12+Math.max(0,3-c)*4.4,s+4,{rz:c<3?-.7:0});i.caja("liso","#8f5f3a",34,2,2,a,8,s+16,{rz:.12}),i.caja("liso","#8f5f3a",34,2,2,a,8,s-8,{rz:.12});let o=e?206:112;i.caja("brillo","#d8463a",26,17,17,o,8.5,s+4,{osc:.9}),i.caja("brillo","#fff3dc",27,4,18,o,18.6,s+4,{osc:1}),i.palo("brillo","#4aa06a",4.4,3.8,20,o+24,10,s+8),i.palo("liso","#2a1a20",3,3,4,o+24,21.4,s+8),i.bola("liso","#7a4a2a",5.4,o+36,5,s+12),i.palo("liso","#d8d0c0",.6,.6,11,o+38.6,11,s+12,{rz:-.35});for(let[c,l,h,d]of e?[[-320,.1,"#ffd76a","#e2604f"],[-302,-.06,"#6fe0c4","#2b2a4e"],[330,.08,"#fff1d8","#e2604f"]]:[[162,.09,"#ffd76a","#e2604f"],[178,-.05,"#6fe0c4","#2b2a4e"]]){let f=new Ye(1,16,12);f.scale(11,56,2.4),f.rotateZ(l),f.translate(c,46,s-8),i.mete("brillo",f,h,.9);let u=new Ye(1,8,10);u.scale(2,54,2.9),u.rotateZ(l),u.translate(c,46,s-8),i.mete("brillo",u,d,1)}}function Od(i,t,e,n,s){i.computeVertexNormals();let r=i.attributes.position,a=i.attributes.color;for(let o=0;o<r.count;o+=3){let c=(r.getX(o)+r.getX(o+1)+r.getX(o+2))/3,l=(r.getY(o)+r.getY(o+1)+r.getY(o+2))/3,h=Math.floor((l+s(c,l))/e),d=t[(h*7%t.length+t.length)%t.length],f=n(l)*(.93+.14*We());for(let u=0;u<3;u++)a.setXYZ(o+u,d.r*f,d.g*f,d.b*f)}return i}function Ms(i,t,e={}){let n=new me,s=new Be,r=30,a=-92;{let o=new qe(t*2,r-a,60,18);o.rotateX(-Math.PI/2),o.translate(0,0,(r+a)/2);let c=o.attributes.position,l=[],h=jn((e.ca||["#ecd2a8","#d2b088"])[0]),d=jn((e.ca||["#ecd2a8","#d2b088"])[1]);for(let u=0;u<c.count;u++){let m=c.getX(u),x=c.getZ(u),g=e.liso?0:Math.max(0,(-40-x)/52);c.setY(u,-.2+g*g*7+(g>0?Math.sin(m*.05)*1.6*g:0));let p=h.clone().lerp(d,.5+.5*Math.sin(m*.03+x*.05));l.push(p.r,p.g,p.b)}if(o.setAttribute("color",new Nt(l,3)),o.computeVertexNormals(),e.uv){let u=o.attributes.uv;for(let m=0;m<c.count;m++)u.setXY(m,c.getX(m)/e.uv,c.getZ(m)/e.uv)}let f=new Zt(o,e.tapa||i.arena);f.receiveShadow=!0,n.add(f)}{let l=new qe(1,1,112,22),h=l.attributes.position,d=Array.from({length:2576},()=>We()-.5),f=[],u=(e.es||["#c99f74","#a37a58","#dbb488","#86604a","#b98a62","#6b4a3e"]).map(jn),m=2*(2*t+r-a);for(let p=0;p<=22;p++)for(let v=0;v<=112;v++){let b=p*113+v,_=p/22,M=v%112/112*m,S,T,y=2*t,w=r-a;M<y?(S=-t+M,T=r):M<y+w?(S=t,T=r-(M-y)):M<2*y+w?(S=t-(M-y-w),T=a):(S=-t,T=a+(M-2*y-w));let E=Math.pow(1-_,.55),C=d[v%112*23+p],R=-_*(118+t*.24)*(1+.12*Math.sin(S*.03)),F=_===0?1:E*(1+.07*C)+.035,D=u[(Math.floor(_*13+Math.sin(S*.02)*.9)+6)%6].clone().multiplyScalar(1-.45*_+.1*C);h.setXYZ(b,S*F+(_?C*5*_:0),R-(_?0:.2),(T-(r+a)/2)*F+(r+a)/2+(_&&_<1?C*5:0)),f.push(D.r,D.g,D.b)}l.setAttribute("color",new Nt(f,3));let x=Od(l.toNonIndexed(),u,16,p=>1-.5*Math.min(1,-p/(118+t*.24)),(p,v)=>Math.sin(p*.019)*3+Math.sin(p*.05+2)*1.5),g=new Zt(x,new be({vertexColors:!0,flatShading:!0,roughness:1,side:Se}));g.castShadow=g.receiveShadow=!0,n.add(g)}if(!e.sinraiz)for(let o=0;o<Math.round(t/5);o++){let c=Z(-t+6,t-6),l=Z(14,44);s.palo("liso",(e.ra||["#6d452b","#5b3a27"])[o%2],1.3,.3,l,c,-l/2-2,r+Z(0,2),{rz:Z(-.25,.25),n:5})}for(let o=0;o<9;o++){let c=Z(-1,1);s.mete("chato",(()=>{let l=new Ai(Z(7,17),0);return l.rotateX(Z(0,3)),l.translate(c*t*.86,-Z(18,70),r+Z(-3,4)-Math.abs(c)*6),l})(),(e.ro||["#9a7658","#7d5b48","#b08a64"])[o%3],.6)}return e.props?e.props(s,i,0,t,r,a,n):Fd(s,i,0),s.cierra(i,0,n),e.pasto!==0&&n.add(ys(Math.round(t*1.1*(e.pasto||1)),o=>{let c=o%5;return c<3?[Z(-t+3,t-3),-1.5,r-Z(-1,2.5),.42]:c===3?[(We()<.5?-1:1)*(t-Z(1,9)),-1,Z(a,r-6),.6]:[Z(-t+6,t-6),4,Z(a+2,a+22),1.05]},0,e.alto||1,e.pc)),n}var Bd=i=>new kt(i),iu=null;function Nx(){if(iu)return iu;let i=8,t=16,e=256,n=512,s=[],r=[];for(let o=0;o<i*t;o++){let c=We();s.push(c)}let a=o=>qs(e,n,c=>{c.fillStyle=o?"#000":"#c9c4d2",c.fillRect(0,0,e,n);for(let l=0;l<t;l++)for(let h=0;h<i;h++){let d=s[l*i+h],f=h*32,u=l*32;o||(c.fillStyle="rgba(0,0,0,.16)",c.fillRect(f,u+28,32,4),c.fillStyle="rgba(255,255,255,.18)",c.fillRect(f,u,32,2)),d<.32?(c.fillStyle=o?["#ffd28a","#ffb75a","#ffe6b8","#ff9d5a"][(d*97|0)%4]:"#ffe2a8",c.fillRect(f+6,u+7,20,18),d<.14&&(c.fillStyle="rgba(40,20,30,.55)",c.fillRect(f+6,u+7,20,6))):(c.fillStyle=o?"#04060c":d<.66?"#2c3a5a":"#3f5278",c.fillRect(f+6,u+7,20,18),o||(c.fillStyle="rgba(190,215,255,.22)",c.beginPath(),c.moveTo(f+6,u+25),c.lineTo(f+16,u+7),c.lineTo(f+22,u+7),c.lineTo(f+12,u+25),c.fill()))}},{rep:1});return iu=[a(0),a(1)]}var qi=class{constructor(t){this.M=t,this.F=new me,this.A=new Be,this.luces=[],this.mov=[]}torres(t,e){let[n,s]=Nx();return this.M[t]||(this.M[t]=new be({vertexColors:!0,map:n,emissive:"#fff",emissiveMap:s,emissiveIntensity:e,roughness:.55})),t}letrero(t,e,n,s,r,a,o,c={}){let l=new an(e,n,s),h=new be({color:c.canto||"#2a1a20",roughness:.8}),d=new Zt(l,[h,h,h,h,new be({map:t,roughness:.7,emissive:"#fff",emissiveMap:t,emissiveIntensity:c.e===void 0?.55:c.e}),h]);return d.position.set(r,a,o),c.ry&&(d.rotation.y=c.ry),c.rz&&(d.rotation.z=c.rz),d.castShadow=!0,d.layers.set(c.cap===void 0?1:c.cap),(c.en||this.F).add(d),d}foco(t,e,n,s,r){this.luces.push({p:new ae(t,e,n,r),c:Bd(s)})}ventana(t,e,n,s,r,a,o="#fff0d6"){let c=this.A;c.caja("liso",o,s+7,r+7,4,t,e,n),c.caja(a?"luz":"brillo",a||"#27486a",s,r,3,t,e,n+2.4,{osc:1}),c.caja("liso",o,2.4,r,2,t,e,n+4.4),c.caja("liso",o,s,2.4,2,t,e,n+4.4)}muelle(t,e,n,s,r,a=["#a77448","#8f5f3a","#b98452"]){let o=this.A,c=Math.round(n/13);for(let l=0;l<c;l++)o.caja("liso",a[l%3],n/c-1.1,5,s,t-n/2+(l+.5)*n/c,r-2.5+Z(-.5,.5),e);o.caja("liso","#6d452b",n,7,5,t,r-8,e+s/2-4),o.caja("liso","#6d452b",n,7,5,t,r-8,e-s/2+4);for(let l=0;l<4;l++)for(let h of[-1,1])o.palo("liso","#5b3a27",4.2,3.6,330,t-n/2+10+(n-20)*l/3,r-168,e+h*(s/2-9));for(let l=0;l<=5;l++)o.palo("liso","#7a5033",2,2,26,t-n/2+4+(n-8)*l/5,r+13,e+s/2-3);o.caja("liso","#8f5f3a",n-6,2.6,3.4,t,r+25,e+s/2-3)}tablado(t,e,n,s,r,a,o,c){let l=this.A;l.caja("tabla",a,n,s,r,t,o+s/2,e);let h=l.g.tabla[l.g.tabla.length-1],d=h.attributes.uv,f=h.attributes.position,u=h.attributes.normal;for(let m=0;m<d.count;m++)d.setXY(m,(Math.abs(u.getX(m))>.5?f.getZ(m):f.getX(m))/110,f.getY(m)/110);for(let m of[-1,1])l.caja("liso",c||"#5b3a2c",5,s+2,5,t+m*(n/2-1),o+s/2,e+r/2-1)}torre(t,e,n,s,r,a,o,c,l=11){let h=this.A,d=h.caja(t,e,n,s,r,a,o+s/2,c,{osc:.8}),f=d.attributes.uv,u=d.attributes.position,m=d.attributes.normal,x=(We()*8|0)/8,g=(We()*16|0)/16,p=Math.max(1,Math.round(n/l)),v=Math.max(1,Math.round(r/l)),b=Math.max(1,Math.round(s/l));for(let _=0;_<f.count;_++){if(Math.abs(m.getY(_))>.5){f.setXY(_,.004,.004);continue}let M=Math.abs(m.getX(_))>.5;f.setXY(_,x+(M?((u.getZ(_)-c)/r+.5)*v:((u.getX(_)-a)/n+.5)*p)/8,g+(u.getY(_)-o)/s*b/16)}return d}palmera(t,e,n,s,r={}){let a=this.A,o=r.cu===void 0?Z(-.28,.28):r.cu,c=8,l=t,h=e;for(let m=0;m<c;m++){let x=o*(m+.5)/c*1.6,g=s/c,p=new Ve(5.6-m*.32,6.6-m*.32,g*1.08,7,1);p.rotateZ(-x);let v=l+Math.sin(x)*g,b=h+Math.cos(x)*g;p.translate((l+v)/2,(h+b)/2,n),a.mete("chato",p,m%2?r.tr||"#8a6248":r.tr2||"#74503c",.85),l=v,h=b}let d=11,f=(r.s||1)*s/150,u=r.ve||["#2f7a4a","#3f9455","#256640"];for(let m=0;m<d;m++){let x=m/d*6.283+Z(-.15,.15),g=Z(72,92)*f,p=Z(.25,.75),v=[],b=6,_=(S,T)=>{let y=g*S,w=p*y*.9-S*S*g*.92,E=11*f*Math.sin(Math.min(1,S*1.05+.08)*3),C=Math.cos(x),R=Math.sin(x);return[l+C*y-R*E*T,h+w-Math.abs(T)*E*.55,n+R*y+C*E*T]};for(let S=0;S<b;S++){let T=S/b,y=(S+1)/b;for(let w of[-1,1])v.push(..._(T,0),..._(y,0),..._(y,w),..._(T,0),..._(y,w),..._(T,w))}let M=new ge;M.setAttribute("position",new Nt(v,3)),M.computeVertexNormals(),a.mete("doble",M,u[m%3],.75)}for(let m=0;m<4;m++)a.bola("liso",r.co||"#6a4428",4.6*f,l+Math.cos(m*1.6)*6*f,h-5*f,n+Math.sin(m*1.6)*6*f,{n:8,m:6});return[l,h]}arbol(t,e,n,s,r,a={}){let o=this.A;o.palo("chato",a.tr||"#6a4a3a",5.4*s/120,3.2*s/120,s*.62,t,e+s*.31,n,{n:7});for(let l of[-1,1]){let h=new Ve(1.6*s/120,2.6*s/120,s*.34,6);h.rotateZ(-l*.62),h.translate(t+l*s*.1,e+s*.62,n),o.mete("chato",h,a.tr||"#6a4a3a")}let c=a.n||9;for(let l=0;l<c;l++){let h=l/c*6.283+Z(0,.6),d=(l%3?.27:.1)*s*(a.an||1),f=new cs(s*Z(.13,.21),1),u=f.attributes.position;for(let m=0;m<u.count;m++){let x=1+Math.sin(u.getX(m)*1.7+u.getY(m)*2.1+l)*.09;u.setXYZ(m,u.getX(m)*x,u.getY(m)*x*.8,u.getZ(m)*x)}f.computeVertexNormals(),f.translate(t+Math.cos(h)*d,e+s*(.76+Z(-.08,.16)),n+Math.sin(h)*d*.8),o.mete("chato",f,r[l%r.length],.55)}}sierra(t,e,n,s,r={}){let a=r.nx||110,o=r.ny||12,c=new qe(1,1,a,o),l=c.attributes.position,h=[],d=[];for(let v=0;v<l.count;v++)d.push(We()-.5);for(let v=0;v<=o;v++)for(let b=0;b<=a;b++){let _=v*(a+1)+b,M=b/a,S=1-v/o,T=s(M),y=d[_];l.setXYZ(_,e+(n-e)*M+y*(n-e)/a*.9*(S<1?1:.3),(r.y||-260)+(T-(r.y||-260))*Math.pow(S,r.po||1.25)+(S>0&&S<1?y*T*.1:0),t+(1-S)*(r.fo||700)+(S<1?y*(r.fo||700)*.12:0)),h.push(1,1,1)}c.setAttribute("color",new Nt(h,3));let f=c.toNonIndexed();f.computeVertexNormals();let u=f.attributes.position,m=f.attributes.color,x=f.attributes.normal,g=new kt;for(let v=0;v<u.count;v+=3){let b=(u.getY(v)+u.getY(v+1)+u.getY(v+2))/3,_=(u.getX(v)+u.getX(v+1)+u.getX(v+2))/3;r.col(g,b,_,x.getY(v),s((_-e)/(n-e)),x.getX(v));for(let M=0;M<3;M++)m.setXYZ(v+M,g.r,g.g,g.b)}let p=new Zt(f,this.M.cerro=this.M.cerro||new be({vertexColors:!0,flatShading:!0,roughness:1,side:Se}));return p.layers.set(1),this.F.add(p),p}hilo(t,e,n,s,r,a){let o=[];for(let c=0;c<=s;c++){let l=c/s;o.push(new N(t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l-n*4*l*(1-l),t[2]+(e[2]-t[2])*l))}if(this.A.mete("liso",new Hi(new li(o),s*2,.7,4),a||"#2a1a20"),r)for(let c=1;c<s;c++)(this.fo=this.fo||[]).push([o[c],r[c%r.length]]);return o}suelta(t,e=1){let n=new Be,s=new me;return t(n,s),n.cierra(this.M,e,s),this.F.add(s),s}cierra(){if(this.fo){let t=new Ye(2.9,8,6),e=new Je({color:"#fff",toneMapped:!1}),n=new Vn(t,e,this.fo.length),s=new le;this.fo.forEach(([r,a],o)=>{s.setPosition(r.x,r.y-4,r.z),n.setMatrixAt(o,s),n.setColorAt(o,Bd(a).multiplyScalar(3.2))}),n.layers.set(1),n.frustumCulled=!1,this.F.add(n)}this.A.cierra(this.M,1,this.F)}};function Ys(i,t={}){let e=new me,n=t.suelo||(()=>0),s=t.uv||120,r=(a,o,c,l)=>{let h=new qe(2600,o-a,t.suelo?110:4,c);h.rotateX(-Math.PI/2),h.translate(0,0,(a+o)/2);let d=h.attributes.position,f=h.attributes.uv,u=[];for(let x=0;x<d.count;x++){let g=d.getX(x),p=d.getZ(x);d.setY(x,n(g,p)),f.setXY(x,g/s,p/s);let v=t.col?t.col(g,p):[1,1,1];u.push(v[0],v[1],v[2])}h.setAttribute("color",new Nt(u,3)),h.computeVertexNormals();let m=new Zt(h,i);m.receiveShadow=!0,m.layers.set(l),e.add(m)};return r(-150,720,t.suelo?40:4,0),r(t.z0||-560,-150,t.suelo?26:3,1),e}var Ha=(i,t,e,n={})=>new be({map:qs(i,t,e,{rep:1}),roughness:n.r===void 0?.9:n.r,metalness:n.m||0,vertexColors:!!n.vc});function Rn(i){let t=new Wn;return i.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function fn(i,t,e){let n=new Wn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}var Ue=(i,t,e={})=>new Ei(i,{depth:t,bevelEnabled:!!e.b,bevelSize:e.b||0,bevelThickness:e.b||0,bevelSegments:e.bs||2,curveSegments:e.cs||6});function Br(i,t,e,n=.1){for(let s of[-e*.36,e*.36]){let r=new Zt(new Ve(.55,.55,900,4),i.liso),a=new Float32Array(r.geometry.attributes.position.count*3).fill(n);r.geometry.setAttribute("color",new ve(a,3)),r.position.set(s,450,0),r.castShadow=!1,t.add(r)}}var Zn=i=>new kt(i),Pe=Math.PI,qd=new le,Yd=new vn,zd=new Sn,jd=new N,Zd=new N,zr={chapa:{h0:[.98,.4,.2],h1:[.7,.2,.26],h2:[.27,.11,.32],h3:[.055,.045,.19],lat:[1,.4,.1],as0:[1.12,.185,.075],as1:[.46,.055,.035],ast:[1.5,.3,.14],hal:[1,.17,.09],nu0:[.17,.06,.17],nu1:[.78,.26,.17],ma0:[.022,.045,.085],ma1:[.02,.055,.06],esp:[.7,.5,.52],kk:[1,.088,0,1],modo:0,RI:[1.45,.4,.22],amb:["#a9a4ea","#6a3f34",1.25],sol:["#ffbd84",2.9],con:["#ff5a3c",.9],to:[1,1,1],pol:null,ex:1.05,br:.55,mi:-225,mp:-14,gota:[1,1,1]},cala:{h0:[.92,1.08,1.18],h1:[.46,.84,1.22],h2:[.15,.45,1.02],h3:[.04,.17,.62],lat:[.35,.28,.12],as0:[2.6,2.4,2],as1:[2.6,2.4,2],ast:[1.6,1.5,1.3],hal:[.7,.62,.45],nu0:[.62,.74,.92],nu1:[1.45,1.45,1.42],ma0:[.035,.2,.24],ma1:[.05,.2,.2],esp:[1,1.1,1.12],kk:[0,.04,1,1.2],modo:0,RI:[.75,.85,1],amb:["#cfe4ff","#8a8f80",1.75],sol:["#fff0d2",3.3],con:["#bfe0ff",.9],to:[1.02,1.06,1.12],pol:[.92,1.28,1.75],ex:.92,br:.3,mi:-225,mp:-14,gota:[.9,1.35,1.5]},miami:{h0:[1.3,.42,.42],h1:[.95,.2,.52],h2:[.32,.09,.5],h3:[.045,.03,.2],lat:[1,.32,.4],as0:[1.45,.62,.2],as1:[1.25,.16,.36],ast:[1.5,.5,.36],hal:[.62,.2,.26],nu0:[.2,.05,.3],nu1:[.98,.24,.46],ma0:[.018,.03,.1],ma1:[.02,.05,.09],esp:[.8,.5,.7],kk:[.7,.094,1,.9],modo:0,RI:[1.35,.35,.95],amb:["#b79cff","#7a3a62",1.35],sol:["#ffb0a0",2.6],con:["#ff4fb8",1.1],to:[1.03,.96,1.08],pol:[1.05,1.1,1.6],ex:1.05,br:.62,mi:-225,mp:-14,gota:[1,.9,1.5]},micro:{h0:[1.42,.82,.42],h1:[1.02,.58,.46],h2:[.42,.38,.58],h3:[.11,.14,.36],lat:[.9,.45,.12],as0:[1.7,1.15,.5],as1:[1.6,.7,.22],ast:[1.6,.95,.42],hal:[.7,.38,.16],nu0:[.3,.24,.34],nu1:[1.15,.66,.42],ma0:[.03,.032,.045],ma1:[.62,.6,.52],esp:[.6,.6,.65],kk:[0,.066,1,1.1],modo:2,RI:[1.35,.62,.28],amb:["#aab4dc","#5c5058",1.35],sol:["#ffd09a",2.8],con:["#ff8a48",1],to:[1,1,1.02],pol:[.86,1.15,1.6],ex:1,br:.45,mi:-300,mp:-14,gota:[.6,.8,1]},origen:{h0:[1.05,1,.92],h1:[.46,.84,1.16],h2:[.17,.5,1.05],h3:[.05,.22,.72],lat:[.5,.32,.1],as0:[2.8,2.5,1.9],as1:[2.8,2.3,1.6],ast:[1.6,1.4,1],hal:[.8,.62,.36],nu0:[.7,.72,.88],nu1:[1.45,1.36,1.24],ma0:[.13,.25,.56],ma1:[1,.93,.86],esp:[1.1,1.05,1],kk:[0,.045,1,1.1],modo:1,RI:[1,.78,.5],amb:["#d6e2ff","#a08468",1.7],sol:["#ffe6bc",3.2],con:["#ffd0a0",.8],to:[1.05,1.03,1.02],pol:[1.05,1.35,1.75],ex:.94,br:.3,mi:-245,mp:-34,gota:[1.1,1.4,1.6]},grupo:{h0:[.03,.3,.25],h1:[.018,.155,.145],h2:[.008,.065,.075],h3:[.006,.035,.045],lat:[.02,.16,.14],as0:[0,0,0],as1:[0,0,0],ast:[0,0,0],hal:[.03,.22,.18],nu0:[.01,.08,.08],nu1:[.04,.3,.25],ma0:[.004,.03,.03],ma1:[.05,.62,.48],esp:[.3,1,.85],kk:[.5,0,0,.35],modo:3,RI:[.3,1.35,1.05],amb:["#a8e8dc","#1d4a48",1.45],sol:["#e6fff4",2.5],con:["#38ffc4",1.1],to:[.95,1.06,1.03],pol:[.55,1.45,1.9],ex:1.04,br:.62,mi:-225,mp:-14,gota:[.4,1.6,1.7]},brasil:{h0:[1.3,.88,.5],h1:[1.02,.62,.58],h2:[.26,.48,.86],h3:[.05,.2,.62],lat:[1,.5,.12],as0:[1.75,1.25,.48],as1:[1.7,.72,.2],ast:[1.8,1.1,.42],hal:[.72,.4,.14],nu0:[.52,.3,.4],nu1:[1.45,.86,.46],ma0:[.01,.16,.2],ma1:[.02,.42,.38],esp:[1.25,1,.8],kk:[0,.092,1,1.1],modo:0,RI:[1.55,.78,.3],amb:["#c4c6ff","#8a6a48",1.5],sol:["#ffd9a0",3.1],con:["#ffa24a",1.1],to:[1.03,1,1],pol:null,ex:1,br:.42,mi:-225,mp:-14,gota:[1,1.3,1.3]}},Dt=-6,cn=(i,t)=>i[t%i.length];function ul(i,t,e,n,s,r=0,a=1){i.palo("liso","#e8dcc8",1.6*a,1.6*a,92*a,t,r+44*a,e,{rz:.1});for(let o=0;o<8;o++){let c=o*.7854,l=c+.7854,h=new ge,d=46*a;h.setAttribute("position",new Nt([Math.cos(l)*d,0,Math.sin(l)*d,Math.cos(c)*d,0,Math.sin(c)*d,0,22*a,0],3)),h.computeVertexNormals(),h.rotateZ(.1),h.translate(t-5*a,r+84*a,e),i.mete("doble",h,o%2?n:s,.95)}}function Ux(i,t,e,n="#3a7a5a"){i.palo("liso","#2a2430",1.6,1.6,30,t,15,e),i.palo("brillo","#f4ead8",17,17,2.4,t,31,e,{n:18}),i.palo("liso","#2a2430",9,9,1.6,t,1,e,{n:12}),i.palo("brillo","#fff",3.2,2.6,5,t-5,35,e+3),i.palo("liso","#4a2a1a",2.6,2.6,.6,t-5,37.6,e+3),i.palo("brillo","#fff",3.2,2.6,5,t+6,35,e-3);for(let s of[-1,1]){i.caja("liso",n,18,2.4,17,t+s*31,17,e),i.caja("liso",n,2.4,22,17,t+s*39,29,e,{rz:-s*.1});for(let r of[-7,7])for(let a of[-6,6])i.palo("liso","#2a2430",.9,.9,17,t+s*31+r,8.5,e+a)}}function Wa(i,t,e,n,s,r,a="#b8623e"){i.palo("liso",a,6*s,8*s,13*s,t,e+6.5*s,n,{n:12});for(let o=0;o<7;o++){let c=new cs(Z(5,8.5)*s,0);c.translate(t+Z(-7,7)*s,e+Z(15,27)*s,n+Z(-5,5)*s),i.mete("chato",c,cn(r,o),.6)}}function Fx(i){Xs(71);let t=new qi(i),e=t.A,n={K:t},s=["#e9f8ff","#cfeeff","#a9dcf6","#86c8ee","#f6fcff"];i.hielo=i.hielo||new be({vertexColors:!0,flatShading:!0,roughness:.32,emissive:"#2a78b0",emissiveIntensity:.16});for(let u=0;u<3;u++)for(let m=0;m<74;m++){let x=m/73,g=-2300+4600*x+Z(-26,26),p=-1420-u*110-Math.abs(x-.5)*500+Z(-24,24),v=(62+u*36)*(1+.22*Math.sin(x*23+u)+.14*Math.sin(x*61+u*2))*(1.15-.3*Math.abs(x-.5))+Z(0,26),b=new Ve(Z(18,36),Z(38,56),v+240,5,1);b.rotateY(Z(0,3));let _=b.attributes.position;for(let M=0;M<_.count;M++)_.getY(M)>0&&_.setY(M,_.getY(M)+Z(-26,22));b.translate(g,v/2-120,p),e.mete("hielo",b,cn(s,m+u*2),.42)}let r=(u,m,x,g)=>x*Math.max(0,1-Math.abs(u-m)/g),a=u=>430+150*Math.sin(u*11)+70*Math.sin(u*37+1)+Math.max(r(u,.44,1150,.055),r(u,.5,820,.045),r(u,.385,760,.05),r(u,.56,520,.05),r(u,.72,420,.09),r(u,.22,560,.08),r(u,.12,380,.07),r(u,.88,520,.08)),o=Zn("#7f93b4"),c=Zn("#5c7198"),l=Zn("#ffffff"),h=Zn("#b79a8e");t.sierra(-4700,-6200,6200,a,{nx:190,ny:16,po:1.1,fo:1300,col:(u,m,x,g,p,v)=>{u.copy(v>0?c:o),p>1050&&u.lerp(h,.55);let b=m>p*.62?g*1.9-.35+(m-p*.62)/p*1.2:g*1.7-.75;u.lerp(l,Math.max(0,Math.min(1,b+.25*We()))),u.lerp(Zn("#a9c6e4"),.22)}}),t.sierra(-2900,-5200,-900,u=>420*(1-u*.8)+60*Math.sin(u*21)+30*Math.sin(u*57),{nx:70,fo:700,col:(u,m,x,g,p)=>{u.set(g>.75?"#6f7d58":"#6a6f7c").lerp(Zn("#9fbcd6"),.18),m>p*.72&&u.lerp(l,.6)}}),t.sierra(-2900,900,5200,u=>90+380*u+60*Math.sin(u*19+2)+30*Math.sin(u*53),{nx:70,fo:700,col:(u,m,x,g,p)=>{u.set(g>.75?"#6f7d58":"#6a6f7c").lerp(Zn("#9fbcd6"),.18),m>p*.72&&u.lerp(l,.6)}});let d=(u,m,x)=>{let p=Dt;t.muelle(u,-337,206,150,p),t.tablado(u,-359,152,76,84,x,p,"#4a2c1e");for(let v=0;v<6;v++)e.palo("liso",v%2?"#8a5a38":"#7a4c2e",5,5,160,u,p+8+v*13,-316,{rz:Pe/2,n:8});t.ventana(u-48,p+42,-313,34,30,"#ffc25a","#4a2c1e"),t.ventana(u+50,p+42,-313,34,30,"#ffc25a","#4a2c1e"),e.caja("liso","#3a2018",32,56,5,u+2,p+28,-312),e.bola("luz","#ffe09a",2.4,u+12,p+28,-308,{osc:1});{let v=Ue(Rn([[-76,0],[76,0],[0,58]]),90);v.translate(u,p+75,-403),e.mete("tabla",v,x)}for(let v of[-1,1])e.caja("liso","#4a2c1e",108,6,112,u+v*42,p+101,-357,{rz:-v*.66}),e.caja("liso","#ffffff",112,9,116,u+v*43,p+109,-357,{rz:-v*.66,osc:.95});for(let v=0;v<9;v++){let b=new Nn(2.2,Z(8,17),5);b.rotateX(Pe),b.translate(u-84+v*21,p+66+Math.max(0,28-Math.abs(v-4)*6)*1.2,-300),v!==4&&e.mete("hielo",b,"#e9f8ff")}return e.caja("liso","#7a6a62",18,58,18,u+44,p+126,-365),e.caja("liso","#fff",22,7,22,u+44,p+157,-365,{osc:.95}),t.letrero(on(m,104,40,"#e8c98a",["#3a2016","#3a2016"],{borde:"#7a4a2a"}),104,40,6,u,p+104,-299,{e:.18}),t.foco(u,p+44,-290,"#ffb050",.8),[u+44,p+164,-365]};n.humos=[d(-236,["CAF\xC9","CON VISTA"],"#8f5a34"),d(236,["HUANACO","INN"],"#7e4a2c")];let f=(u,m,x,g)=>{let p=new Ye(x,36,12,0,6.3,0,1.57);p.scale(1.2,g/x,.6),p.translate(u,Dt-46,m);let v=p.attributes.position;for(let _=0;_<v.count;_++)v.setY(_,v.getY(_)+Math.sin(v.getX(_)*.05)*3);p.computeVertexNormals(),e.mete("chato",p,"#a99a5a",.6);let b=new Ve(x*1.2,x*1.05,300,26,4);b.scale(1,1,.6),b.translate(u,Dt-196,m),e.mete("chato",b,"#8a8478",.5)};f(-600,-470,270,58),f(610,-460,270,50);{let x=Dt+2;for(let g of[-70,70])e.palo("liso","#5b3a27",4,4,96,-600+g,x+30,-400);t.letrero(on(["HUANACOS CRUZANDO","SIN AVISAR"],190,54,"#d98a3e",["#2a1a12","#2a1a12"],{borde:"#7a4422"}),190,54,6,-600,x+72,-397,{e:.14})}{let x=Dt,g=new Ai(44,1);g.scale(1.25,.8,.7),g.translate(596,x+22,-400),e.mete("chato",g,"#6c7f9e",.6),t.letrero(on("NORTE",58,24,"#e2604f","#fff"),58,24,4,596,x+76,-396,{e:.2,rz:.05}),e.palo("liso","#5b3a27",2.4,2.4,40,596,x+54,-400)}for(let[u,m,x]of[[-770,-520,150],[-470,-560,120],[470,-560,130],[720,-520,165],[800,-430,120],[-850,-430,130]])t.arbol(u,Dt+(Math.abs(u)>560?-6:-22),m,x,["#c8542e","#e07a34","#b5402a","#e8a03e"],{n:10});return n.hua=[[-690,Dt+8,-420],[-520,Dt+4,-470],[-740,Dt-2,-360],[540,Dt+2,-430]].map((u,m)=>{let x=t.suelta(g=>{let p=m%2?"#c58a52":"#b97a46",v="#f3e2c8";g.bola("chato",p,13,0,34,0,{sx:1.55,sz:.85}),g.bola("chato",v,10,1,28,0,{sx:1.6,sz:.8});for(let _ of[-13,13])for(let M of[-5,5])g.palo("chato",p,2.2,2,28,_,12,M);let b=new Ve(3.4,5.4,34,7);b.rotateZ(-.28),b.translate(20,56,0),g.mete("chato",b,p),g.bola("chato","#6a5a50",5.6,27,74,0,{sx:1.5});for(let _ of[-2.6,2.6])g.palo("chato","#4a3a34",1.1,.5,9,23,82,_);g.bola("chato",p,4,-22,40,0)});return x.position.set(...u),x.rotation.y=[.3,-2.6,.9,-2.8][m],x}),n.tem=[[-300,-900,1.5],[210,-1050,1.9],[620,-820,1.2],[-820,-1e3,1.6],[20,-760,.7]].map(([u,m,x],g)=>{let p=t.suelta(v=>{for(let b=0;b<5;b++){let _=new Ve(Z(4,15),Z(24,38),Z(36,84),5);_.rotateY(Z(0,3)),_.rotateZ(Z(-.2,.2)),_.translate(Z(-34,34),Z(2,14),Z(-14,14)),v.mete("hielo",_,cn(s,g+b),.5)}});return p.position.set(u,0,m),p.scale.setScalar(x),p}),n.troz=t.suelta(u=>{let m=new Ve(16,30,120,5);u.mete("hielo",m,"#cfeeff",.5)}),t.cierra(),t.F.add(ys(420,()=>{let u=We()<.5?-1:1,m=Z(0,6.28),x=Math.sqrt(We());return[u*604+Math.cos(m)*x*300,Dt-46+(u<0?58:50)*Math.sqrt(Math.max(0,1-x*x))-2,-465+Math.sin(m)*x*150,1.2]},1,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"])),n.anima=(u,m,x,g,p)=>{n.hua.forEach((S,T)=>{S.rotation.z=Math.sin(u*.5+T*2)*.03,S.position.y=[Dt+8,Dt+4,Dt-2,Dt+2][T]+(x.fiesta>.5?Math.abs(Math.sin(u*9+T))*12:0)}),n.tem.forEach((S,T)=>{S.position.y=oe.mar.value-p+Math.sin(u*.7+T*1.7)*5,S.rotation.z=Math.sin(u*.5+T)*.05,S.rotation.x=Math.cos(u*.4+T)*.04});let v=u%17-1,b=v<0?0:v,_=130-b*b*150,M=oe.mar.value-p;if(n.troz.visible=_>M-90,n.troz.position.set(160,_,-1330+b*40),n.troz.rotation.z=b*.9,!n.pl&&_<M+20&&b>0){n.pl=1;for(let S=0;S<26;S++)g.nace({k:"humo",no:1,x:160+Z(-60,60),y:M+p,z:-1320,sx:Z(30,60),cr:2.2,vx:Z(-60,60),vy:Z(40,240),ro:.95,g:160,d:1.8,c:[.95,.85,.62],a:.8})}if(b===0&&(n.pl=0),Math.random()<m*2.2){let S=n.humos[Math.random()*2|0];g.nace({k:"humo",no:1,x:S[0],y:S[1]+p,z:S[2],sx:9,cr:3.4,vx:14,vy:26,d:3.6,c:[.9,.68,.52],a:.4})}Math.random()<m*12&&g.nace({k:"brillo",x:Z(-520,520),y:Z(150,420),z:Z(-260,90),sx:Z(1.4,2.6),vx:Z(8,34),vy:Z(-60,-30),d:5,c:[1.3,1.4,1.5],a:.85})},n.isla=u=>Ms(i,u,{ca:["#cdbf9e","#a99a80"],es:["#8d94a4","#767e90","#a3a9b6","#646b7d","#98a0ae","#565c6e"],ra:["#6d5a45","#5b4a38"],ro:["#8a90a0","#747a8c","#a8adb8"],pc:["#c9b45a","#b89a44","#d8c878","#a48a3e"],pasto:1.4,props:(m,x,g,p)=>{kd(m,-p*.62,p*.62)}}),n.playa=()=>{let u=(g,p)=>{let v=0;p<-150&&(v=-Math.pow((-150-p)/300,1.4)*62);let b=Math.max(0,Math.abs(g)-300);return v+Math.min(60,b*b*8e-4)*(p<-20?1:.35)*(p>-230?1:Math.max(0,1-(-230-p)/120))+(Math.abs(g)>300?Math.sin(g*.11)*2+Math.cos(p*.13)*2:0)-(p>60?(p-60)*.06:0)},m=Ys(i.arena,{suelo:u,col:(g,p)=>{let v=.5+.5*Math.sin(g*.013+p*.02),b=Zn("#cdbf9e").lerp(Zn("#a5967c"),v);return[b.r,b.g,b.b]}});m.add(ys(700,()=>{let g=We()<.5?-1:1,p=g*Z(300,640),v=Z(-146,-30);return[p,u(p,v)-1,v,1.2]},0,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"]));let x=new Be;kd(x,-300,300,-105);for(let g=0;g<9;g++){let p=new Ai(Z(9,24),0);p.translate((g%2?1:-1)*Z(310,520),Z(0,6),Z(-130,-60)),x.mete("chato",p,"#8a90a0",.6)}return x.cierra(i,0,m),m},n.tabla=(u,m)=>{let x=new me,g=new Be,p=9,v=[];for(let M=0;M<=p;M++)v.push([-u/2-3+(u+6)*M/p,(M%2?14:17)*(M===0||M===p?.55:1)]);for(let M=p;M>=0;M--)v.push([-u/2-3+(u+6)*M/p,-(M%2?16:13)*(M===0||M===p?.55:1)]);let b=Ue(Rn(v),12,{b:1.4,bs:1});b.rotateX(-Pe/2),b.translate(0,-13.5,0),g.mete("hielo",b,"#a9e0fa",.55);let _=Ue(Rn(v.map(M=>[M[0]*.985,M[1]*.94])),2.2,{b:.6,bs:1});_.rotateX(-Pe/2),_.translate(0,-2.6,0),g.mete("liso",_,"#ffffff",1);for(let M=0;M<8;M++){let S=new Nn(Z(1.8,3.4),Z(9,22),5);S.rotateX(Pe),S.translate(-u*.42+u*.84*M/7,-20,8+Z(-3,5)),g.mete("hielo",S,"#d8f3ff")}return g.cierra(i,0,x),Br(i,x,u,.22),x},n}function kd(i,t,e,n=-58){i.caja("liso","#d2533a",22,28,13,t,14,n),i.caja("liso","#8a2f22",18,11,15,t,9,n+1),i.palo("liso","#5a8a5a",5,5,25,t,31,n,{rz:Pe/2,n:10});for(let r of[-1,1])i.palo("brillo","#cfd6e0",.9,.9,56,t+24+r*4,27,n-3,{rz:r*.13});let s=e;for(let r=0;r<4;r++)i.palo("liso","#6a4a34",1.8,1.8,30,s-42+r*28,14,n-8);for(let r of[10,20])i.palo("liso","#5a4a40",.5,.5,86,s,r,n-8,{rz:Pe/2});i.caja("liso","#e2604f",30,13,3,s-6,33,n-6,{rz:.06}),i.palo("liso","#5b3a27",1.6,1.6,34,s-6,16,n-9);for(let r=0;r<4;r++){let a=new Ye(Z(10,18),10,6,0,6.3,0,1.57);a.scale(1.6,.28,.8),a.translate(t+(e-t)*Z(.25,.75),0,n-6+Z(-6,6)),i.mete("liso",a,"#ffffff",.95)}}function Ox(i){Xs(173);let t=new qi(i),e=t.A,n={K:t},s=t.torres("torreN",1.5);for(let o=0;o<70;o++){let c=o/69,l=-3300+6600*c+Z(-20,20),h=o%3,d=(150+h*70)*(1+.7*Math.pow(Math.abs(Math.sin(c*9+1)),2))+Z(0,210)*(Math.abs(c-.5)>.07?1:.35),f=Z(60,120);t.torre(s,cn(["#5b4a9a","#6a3f8a","#43407e","#7a4a92"],o),f,d+260,60,l,-260,-2600-h*170,18),o%4===1&&e.palo("neon",o%8===1?"#ff3a9a":"#38d8ff",1.6,1.2,46,l,d+22,-2600-h*170)}let r=(o,c,l,h,d,f,u,m,x)=>{let g=Dt,p=86;t.muelle(o,c+18,l+34,150,g,["#e8a8b4","#d892a2","#f2bcc4"]);let v=c+p/2;e.caja("liso",d,l,h,p,o,g+h/2,c,{osc:.8});for(let M of[-1,1])e.palo("liso",d,15,15,h-8,o+M*(l/2-4),g+(h-8)/2,v-10,{n:16,osc:.8}),e.palo("neon",u,1.3,1.3,h-14,o+M*(l/2+9),g+h/2,v-2);let b=26;e.caja("liso",f,b,h+44,16,o,g+(h+44)/2,v+3,{osc:.9});for(let M=0;M<3;M++)e.caja("liso",f,b-6-M*6,9,14-M*3,o,g+h+48+M*9,v+3);e.caja("neon",u,3,h+30,2,o-8,g+(h+30)/2+16,v+12),e.caja("neon",u,3,h+30,2,o+8,g+(h+30)/2+16,v+12);let _=Math.floor((h-62)/34);for(let M=0;M<_;M++){let S=g+66+M*34;for(let T of[-1,1]){let y=We()<.62,w=o+T*(l/4+5);e.caja(y?"luz":"brillo",y?cn(["#ffcf70","#ffb04a","#ffe2a0"],M+T+1):"#31407e",l*.26,17,3,w,S,v+.6,{osc:1}),e.caja("liso",f,2,17,3,w,S,v+2),e.caja("liso",f,l*.4,3.4,13,w-T*2,S+13,v+5)}}e.caja("liso",f,l+10,7,16,o,g+h,v-4),e.caja("luz","#ff9ec4",l-22,34,3,o,g+19,v+1,{osc:1});for(let M=0;M<5;M++)e.caja("liso",f,3,36,4,o-l/2+16+(l-32)*M/4,g+19,v+3);e.caja("neon",u,l+4,2.6,3,o,g+42,v+20),e.caja("liso",d,l+2,6,24,o,g+45.5,v+9),t.letrero(on(m,l*.96,24,"#160f30",x,{borde:x}),l*.96,24,6,o,g+h-18,v+16,{e:1.5}),t.foco(o,g+h-14,v+30,x,1.5),t.foco(o,g+22,v+20,"#ff7ab0",.9)};r(-238,-372,150,176,"#f5a3b8","#ffe3e6","#38e8ff","MOTEL BUFFER","#5af0ff"),r(238,-372,150,196,"#ffd49a","#fff3da","#ff3aa0","RECONECTANDO","#ff6ac0"),r(-560,-430,136,140,"#96e6d6","#eafff8","#ff3aa0","SIN SE\xD1AL","#ff5ab8"),r(566,-430,136,158,"#c3b0f5","#f1eaff","#ffd23a","EL PIXEL","#ffe04a");for(let[o,c,l,h]of[[-128,-300,168,.24],[128,-296,182,-.22],[-372,-330,190,-.2],[374,-330,176,.2],[-690,-380,200,.2],[700,-380,190,-.2],[-455,-300,150,.3],[462,-300,158,-.3]])t.palmera(o,Dt-(Math.abs(o)<140?90:10),c,l+(Math.abs(o)<140?70:0),{cu:h,ve:["#1f6a5a","#2f8a6a","#174f4c"],tr:"#7a5068",tr2:"#603c54"});n.auto=t.suelta(o=>{o.caja("brillo","#f4f6ff",76,15,30,0,14,0,{punta:.97,osc:.9}),o.caja("brillo","#1c2440",46,14,27,-3,27,0,{punta:.8}),o.caja("brillo","#f4f6ff",36,2.4,23,-3,34.6,0),o.palo("brillo","#20243a",5,6,6,-3,39,0),o.palo("neon","#38e8ff",5.4,5.4,1.4,-3,40,0,{osc:1});for(let c of[-24,24])for(let l of[-14,14])o.palo("liso","#15131f",7.4,7.4,5,c,7.4,l,{rx:Pe/2,n:14});for(let c of[-9,9])o.caja("neon","#fff0c8",2,4,6,38,15,c,{osc:1}),o.caja("neon","#ff2a3a",2,4,6,-38,15,c,{osc:1})}),t.muelle(0,-470,1500,60,Dt-26,["#5a4a7a","#4e4070","#665488"]),t.letrero(on("JACOB ONLY",74,20,"#1d2742","#ffe04a",{borde:"#ffe04a"}),74,20,4,0,Dt+34,-440,{e:1}),e.palo("liso","#3a3050",2.4,2.4,60,0,Dt+4,-442);for(let o=0;o<=8;o++){let c=-720+o*180;e.palo("liso","#4a4070",2.6,2,118,c,Dt+32,-505),e.bola("neon","#ffb0d8",6.5,c,Dt+94,-505,{osc:1})}for(let o of[-1,1])t.hilo([o*128,Dt+150,-292],[o*330,Dt+140,-300],18,9,["#ff6ac0","#5af0ff","#ffd23a"]);t.hilo([-128,Dt+150,-292],[128,Dt+158,-292],26,11,["#ff6ac0","#5af0ff","#ffd23a"]),t.cierra(),n.anima=(o,c,l,h,d)=>{let f=o*70%2100-1050;n.auto.position.set(f,Dt-25,-468),Math.random()<c*1.5&&h.nace({k:"pedazo",x:Z(-600,600),y:Z(60,300),z:-380,sx:Z(6,16),sy:2,vx:0,d:.12,c:Math.random()<.5?[.4,1.8,2.2]:[2.2,.4,1.4],a:.7})};let a=()=>i.tablaR=i.tablaR||Ha(256,256,(o,c,l)=>{o.fillStyle="#f0b4bc",o.fillRect(0,0,c,l);for(let h=0;h<l;h+=32){o.fillStyle=h/32%3===1?"#e29aa8":h/32%3===2?"#f6c6c8":"#ecabb5",o.fillRect(0,h,c,32),o.fillStyle="rgba(90,30,60,.55)",o.fillRect(0,h,c,3),o.fillStyle="rgba(255,255,255,.35)",o.fillRect(0,h+3,c,2);let d=h*53%c;o.fillStyle="rgba(90,30,60,.5)",o.fillRect(d,h,3,32),o.fillRect((d+130)%c,h,3,32);for(let f=0;f<6;f++)o.fillStyle="rgba(120,40,80,.10)",o.fillRect(Z(0,c),h+Z(6,28),Z(20,80),2)}},{r:.85});return n.isla=o=>Ms(i,o,{tapa:a(),uv:96,ca:["#fff","#fff"],liso:1,es:["#7a4a86","#5c3a78","#8e5a92","#4a2f68","#6a4282","#3a2658"],ro:["#6a4282","#5c3a78","#8e5a92"],ra:["#3a7a6a","#2c5a58"],pasto:0,props:(c,l,h,d,f,u)=>{c.caja("liso","#c97a90",d*2+4,9,4,0,-5,f+1.5),c.caja("neon","#ff3aa0",d*2+4,2,2,0,-11,f+2.5);for(let m of[-1,1])c.caja("liso","#c97a90",4,9,f-u,m*(d+1),-5,(f+u)/2),c.caja("neon","#38e8ff",2,2,f-u,m*(d+2.6),-11,(f+u)/2);Gd(c,-d*.6,d*.62)}}),n.playa=()=>{let o=Ys(a(),{uv:96,z0:-250}),c=new Be;Gd(c,-290,290,-110);for(let l=0;l<14;l++){let h=-650+l*100;c.palo("liso","#fff",2.2,2.2,30,h,15,-146),c.palo("neon",l%2?"#ff3aa0":"#38e8ff",2.6,2.6,2,h,31,-146,{osc:1})}return c.caja("liso","#fff",1320,3,4,0,27,-146),c.caja("liso","#fff",1320,2,3,0,15,-146),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new me,h=new Be,d=["#38e8ff","#ff3aa0","#ffd23a"][c%3],f=Ue(fn(o+4,28,10),7,{b:1.2});f.rotateX(-Pe/2),f.translate(0,-8.4,0),h.mete("brillo",f,"#2a1c50",.9);let u=Ue(fn(o,24,8),1,{});u.rotateX(-Pe/2),u.translate(0,-1.2,0),h.mete("brillo",u,["#ffc6d6","#bff3ea","#dccfff"][c%3],1),h.caja("neon",d,o-8,2.4,1.6,0,-4.4,16.2,{osc:1});for(let m=0;m<5;m++)h.caja("liso","#ffffff",o*.1,.6,22,-o*.36+m*o*.18,.05,0,{osc:1});return h.cierra(i,0,l),Br(i,l,o,.16),l},n}function Gd(i,t,e,n=-60){ul(i,t-20,n,"#fff3ee","#ff5a9e");for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff":"#38c8e0",5,2,26,t+30+c*5.4,12+Math.max(0,3-c)*4.4,n+4,{rz:c<3?-.7:0});i.caja("liso","#d8b0b8",34,2,2,t+44,8,n+16),i.caja("liso","#d8b0b8",34,2,2,t+44,8,n-8);let s=e,r="#ff6aa8",a=new ls(19,7.5,10,22);a.rotateX(Pe/2),a.translate(s,8,n),i.mete("brillo",a,r,.85);let o=new li([[13,9,0],[23,26,0],[16,42,0],[22,55,0],[31,53,0]].map(c=>new N(s+c[0],c[1],n+c[2])));i.mete("brillo",new Hi(o,18,4.6,8),r,.9),i.bola("brillo",r,6.6,s+29,54,n,{}),i.bola("brillo","#2a1a28",4,s+37,51,n,{sx:1.4,sy:.8}),i.bola("brillo","#fff",1.8,s+31,57,n+5.4,{osc:1}),i.bola("brillo",r,9,s-19,17,n,{sx:.8,sy:1.2}),i.palo("liso","#5a5a72",1.6,1.6,64,s-62,32,n-6);for(let c=0;c<5;c++)i.palo("liso","#8a8aa4",.7,.7,30-c*4,s-62,44+c*5,n-6,{rz:Pe/2});i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:.785}),i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:-.785})}function Bx(i){Xs(311);let t=new qi(i),e=t.A,n={K:t},s=t.torres("torreT",1.05),r=-330;for(let l of[-1,1])for(let h=0;h<13;h++){let d=-900-h*330,f=Z(330,640)+(h%3===1?200:0);t.torre(s,cn(["#a7aec6","#c2ab96","#8d99ba","#b69aa4","#d0c4b0"],h+(l>0?2:0)),Z(210,290),f-r,270,l*(560+Z(0,60)+h%2*30),r,d,17),h%2?e.caja("liso","#7a7f94",60,40,60,l*600,f+20,d):(e.palo("liso","#6a6f84",2.6,1.6,120,l*620,f+60,d),e.bola("neon","#ff3a2a",5,l*620,f+122,d,{osc:1}))}for(let l=0;l<24;l++){let h=(l-11.5)*250;Math.abs(h)<620||t.torre(s,cn(["#8d99ba","#a7aec6","#b69aa4"],l),Z(170,240),Z(420,900),200,h,r,-1700-l%3*260,17)}{let d=new Ve(24,44,690,4,1);d.rotateY(Pe/4),d.translate(0,r+690/2,-1750),e.mete("liso",d,"#fdf6e8",.86);let f=new Nn(24,58,4);f.rotateY(Pe/4),f.translate(0,r+690+29,-1750),e.mete("liso",f,"#fff9ee",.95),e.caja("liso","#d8cbb4",130,16,130,0,r+8,-1750),e.caja("liso","#e8dcc6",100,14,100,0,r+22,-1750);for(let u=0;u<4;u++)e.caja("liso","#3a3448",5,9,3,(u-1.5)*0,r+690-40+u*0,-1730);for(let u=-3;u<=3;u++)u&&t.arbol(u*64,r,-1640,110,["#5a7a44","#6f8a4a","#4a6a3e"],{n:7})}let a=(l,h,d,f,u,m,x)=>{t.torre(s,u,d,f-r,120,l,r,h,15);let g=Dt,p=h+60;e.caja("liso","#2b2c3c",d+8,62,14,l,g+30,p+2);for(let v=0;v<4;v++)e.caja("luz",v===1?"#ffd9a0":"#ffc070",(d-28)/4-5,46,3,l-d/2+14+(v+.5)*(d-28)/4,g+27,p+9.6,{osc:1});e.caja("liso","#c8ccd8",d+20,6,34,l,g+62,p+14);for(let v of[-1,1])e.palo("liso","#c8ccd8",2.2,2.2,64,l+v*(d/2+4),g+30,p+27);e.caja("liso","#8a8c9c",d+44,9,66,l,g-4,p+16),e.caja("liso","#77798a",d+30,330,50,l,g-172,p+6),t.letrero(on([m,x],d*.98,50,"#12131f",["#ffffff","#ffc23a"],{borde:"#3a3c52"}),d*.98,50,8,l,g+94,p+16,{e:1.15}),t.foco(l,g+92,p+30,"#ffc870",1.3)};a(-262,-420,206,330,"#94a2c4","TORRE SINERGIA","ATIENDE LA IA"),a(268,-420,206,390,"#cdb394","SALA DE REUNIONES","POD\xCDA SER UN MAIL"),a(-566,-500,210,470,"#c4a6a8","AFTER OFFICE","DESDE LAS 11 AM"),a(572,-500,210,420,"#a8a4c4","MEN\xDA EJECUTIVO","NO EJECUTA NADA");{e.caja("liso","#1a1b28",150,92,10,-262,214,-352);let f=[0,1].map(u=>on(u?["TU LLAMADO","NOS IMPORTA"].map(m=>m):["ESPERE EN","L\xCDNEA\u2026"],140,82,u?"#1240c8":"#c8205a",["#fff","#ffe45a"]));n.pan=t.letrero(f[0],140,82,3,-262,214,-346,{e:1.5}),n.pc=f,t.foco(-262,214,-322,"#ff7ab0",.9)}for(let l of[-1,1])e.palo("liso","#2c2d3a",3,2.6,330,l*132,Dt-60,-330),e.caja("liso","#2c2d3a",60,4,4,l*106,Dt+104,-330),e.caja("liso","#20212c",13,34,10,l*80,Dt+92,-330),["#ff3a2a","#5a4a1a","#1a4a2a"].forEach((h,d)=>e.bola(d?"brillo":"neon",h,4,l*80,Dt+103-d*10.5,-324,{osc:1}));let o=(l,h)=>t.suelta(d=>{d.caja("brillo",l,60,14,26,0,12,0,{punta:.97}),d.caja("brillo","#1c2030",36,12,23,-2,24,0,{punta:.8}),d.caja("brillo",h?"#f2c230":l,28,2.4,20,-2,31,0),h&&d.caja("luz","#fff2b0",12,4,6,-2,34,0,{osc:1});for(let f of[-19,19])for(let u of[-12,12])d.palo("liso","#15131f",6.4,6.4,4.6,f,6.4,u,{rx:Pe/2,n:12});for(let f of[-8,8])d.caja("neon","#fff0c8",2,3.6,5,30,13,f,{osc:1}),d.caja("neon","#ff2a3a",2,3.6,5,-30,13,f,{osc:1})});n.autos=[["#1a1a22",1],["#d8dae4",0],["#1a1a22",1],["#b8323a",0],["#1a1a22",1],["#3a5a9a",0]].map(([l,h],d)=>({g:o(l,h),c:(d%2?1:-1)*(d<2?60:d<4?115:200),v:d%2?-190:170,f:d*560})),n.bondi=t.suelta(l=>{l.caja("brillo","#e23a34",150,42,38,0,32,0,{osc:.8}),l.caja("brillo","#f4ead8",150,8,38.4,0,46,0),l.caja("brillo","#f4ead8",146,5,36,0,56,0);for(let h=0;h<7;h++)l.caja("luz","#ffe0a0",15,15,39,-60+h*19,37,0,{osc:1});for(let h of[-48,46])for(let d of[-18,18])l.palo("liso","#15131f",9,9,5,h,9,d,{rx:Pe/2,n:14});l.caja("neon","#fff0c8",2,6,8,76,18,-12,{osc:1}),l.caja("neon","#fff0c8",2,6,8,76,18,12,{osc:1}),l.caja("luz","#ffb03a",3,9,28,75,50,0,{osc:1})}),t.cierra(),n.anima=(l,h,d,f,u)=>{let m=oe.mar.value-u;n.autos.forEach(v=>{let b=-420-(l*Math.abs(v.v)+v.f)%3e3;v.g.position.set(v.c,m,v.v>0?b:-3840-b),v.g.rotation.y=v.v>0?Pe/2:-Pe/2});let x=l*95%2600-1300;n.bondi.position.set(x,m,-620);let g=(l/2.6|0)%2,p=n.pan.material[4];n.k!==g&&(n.k=g,p.map=p.emissiveMap=n.pc[g]),p.emissiveIntensity=1.35+.25*Math.sin(l*31)*(Math.sin(l*3)>.8?1:0),Math.random()<h*2.4&&f.nace({k:"pedazo",no:1,x:Z(-500,500),y:Z(220,420),z:Z(-280,40),sx:4.6,sy:6,r:Z(0,6),vr:Z(-3,3),vx:Z(-26,26),vy:Z(-52,-28),d:6,c:[1,.98,.92],a:.95})};let c=()=>i.bald=i.bald||Ha(256,256,(l,h,d)=>{for(let f=0;f<4;f++)for(let u=0;u<4;u++){l.fillStyle=cn(["#b9b8c0","#a9a8b2","#c5c3c8","#b0aeb8"],u*3+f*5+u*f),l.fillRect(u*64,f*64,64,64),l.fillStyle="rgba(40,38,54,.55)",l.fillRect(u*64,f*64,64,3),l.fillRect(u*64,f*64,3,64),l.fillStyle="rgba(60,58,76,.28)";for(let m=1;m<4;m++)l.fillRect(u*64+4,f*64+m*16,58,2),l.fillRect(u*64+m*16,f*64+4,2,58);l.fillStyle="rgba(255,255,255,.22)",l.fillRect(u*64+3,f*64+3,60,2)}for(let f=0;f<26;f++)l.fillStyle="rgba(50,46,66,.14)",l.beginPath(),l.arc(Z(0,h),Z(0,d),Z(2,9),0,7),l.fill()},{r:.8});return n.isla=l=>Ms(i,l,{tapa:c(),uv:128,ca:["#fff","#fff"],liso:1,es:["#7d7a86","#6b6572","#8f8a92","#5a4c4c","#746a70","#4a3e42"],ro:["#8a8690","#6b6572","#9a949c"],ra:["#8a5a3a","#6a6f84"],pasto:0,props:(h,d,f,u,m,x)=>{let g=Math.round(u/14);for(let p=0;p<g;p++)h.caja("liso",p%2?"#f2c230":"#e8e6ea",u*2/g-1,10,5,-u+(p+.5)*u*2/g,-5,m+1);for(let p of[-1,1])h.caja("liso","#d8d6dc",5,10,m-x,p*(u+1),-5,(m+x)/2);for(let p=0;p<3;p++)h.palo("liso",p%2?"#5a7a8a":"#8a5a3a",6,6,u*Z(.3,.6),Z(-u*.4,u*.4),-34-p*17,m-3-p*5,{rz:Pe/2,n:10});Vd(h,-u*.62,u*.62)}}),n.playa=()=>{let l=Ys(c(),{uv:128,z0:-300}),h=new Be;Vd(h,-300,300,-108);for(let d=0;d<27;d++)h.caja("liso",d%2?"#f2c230":"#e8e6ea",50,8,8,-650+d*50,-1,-296);return h.cierra(i,0,l),l},n.tabla=(l,h)=>{let d=new me,f=new Be;f.caja("brillo","#c9ccd8",l+4,3,28,0,-1.5,0,{osc:.95});for(let u=0;u<Math.round(l/9);u++)f.caja("liso",u%2?"#1d1d26":"#f2c230",l/Math.round(l/9),7,3,-l/2+(u+.5)*l/Math.round(l/9),-6,14,{osc:1});f.caja("liso","#5a5e70",l,5,22,0,-6,-1);for(let u of[-l*.36,l*.36])f.caja("liso","#e2604f",10,9,30,u,-7,0),f.palo("liso","#8a8fa4",1.4,1.4,52,u,26,-13);return f.caja("liso","#8a8fa4",l*.72,2,2,0,30,-13),f.caja("liso","#8a8fa4",l*.72,2,2,0,50,-13),f.palo("brillo","#4a90c8",5,6,11,l*.24,5.5,-8),f.cierra(i,0,d),Br(i,d,l,.12),d},n}function Vd(i,t,e,n=-60){i.palo("liso","#22222e",2,2,16,t,12,n);for(let s=0;s<5;s++){let r=s*1.257;i.caja("liso","#22222e",15,2.4,3,t+Math.cos(r)*7,3.4,n+Math.sin(r)*7,{ry:-r}),i.bola("liso","#111",2.4,t+Math.cos(r)*14,2.4,n+Math.sin(r)*14,{n:8,m:6})}i.caja("liso","#3a62c8",25,5,24,t,22,n),i.caja("liso","#3a62c8",4,30,22,t-12,40,n,{rz:.12}),i.palo("liso","#2f6a4a",9,11,26,e,13,n,{n:14}),i.palo("liso","#24543a",12,12,3,e,27,n,{n:14});for(let s=0;s<4;s++)i.caja("liso","#fff",6,7,1,e-6+s*4,31+Z(0,4),n+Z(-3,3),{rz:Z(-.6,.6)});i.palo("liso","#2c2d3a",2.6,2,124,e+34,62,n-10),i.caja("liso","#2c2d3a",26,3,3,e+24,124,n-10),i.caja("luz","#ffe0a0",16,3,7,e+18,121,n-10,{osc:1}),i.caja("liso","#6a3f2a",24,17,8,t+36,8.5,n+6),i.caja("liso","#d8a83a",5,3,9,t+36,14,n+6.4),i.caja("liso","#4a2a1c",9,2.4,3,t+36,19,n+6)}function zx(i,t){Xs(433);let e=new qi(i),n=e.A,s={K:e},r=(f,u,m,x)=>{let g=document.createElement("canvas");g.width=m,g.height=x,g.getContext("2d").drawImage(t,f,u,m,x,0,0,m,x);let p=new Gi(g);return p.colorSpace=en,p.magFilter=Ze,p.anisotropy=4,p},a=(f,u,m,x,g,p,v=.1)=>{let b=new Zt(new qe(u,m),new be({map:f,roughness:.85,alphaTest:.5,emissive:"#fff",emissiveMap:f,emissiveIntensity:v}));return b.position.set(x,g+m/2,p),b.receiveShadow=!0,b.layers.set(1),e.F.add(b),b},o=(f,u,m,x,g="#cbb89a")=>{n.caja("liso",g,m,12,x,f,Dt-6,u),n.caja("liso","#8a7a68",m-6,7,x-6,f,Dt-15,u);for(let p=0;p<5;p++){let v=new Nn(m*(.5-p*.055),70+p*22,7,1);v.rotateX(Pe),v.scale(1,1,x/m),v.translate(f+(p-2)*m*.1,Dt-48-p*9,u),n.mete("chato",v,cn(["#9a7a5e","#b08c6a","#86684f"],p),.5)}for(let p=0;p<12;p++)n.palo("liso","#5a7a3e",1.4,.4,Z(18,54),f+Z(-m/2,m/2),Dt-26,u+x/2-4,{rz:Z(-.2,.2),n:5})},c=.6;s.casa=1;{let x=320*c*1;o(-262,-358,350,190);let g=r(0,80,496,520);a(g,300,314,-262,Dt,-328,.12),n.caja("liso","#1f6fd0",270,236,80,-272,Dt+118,-370),n.caja("liso","#1a5ab8",274,8,86,-272,Dt+240,-370);for(let p of[-34,30])Wa(n,-262+p,Dt,-310,1.4,["#4a8a4a","#6aa85a","#3a7040"],"#e8e4da");e.foco(-262,Dt+60,-312,"#ffc070",.5)}{o(268,-358,300,190);let m=r(655,150,345,450);a(m,240,313,268,Dt,-328,.12),n.caja("liso","#c9714c",226,262,80,268,Dt+131,-370);for(let x=0;x<10;x++)n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,3,40,182+x*19,Dt+112,-310,{rx:.42}),n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,9,2,182+x*19,Dt+99,-292);for(let[x,g]of[[-70,"#e2604f"],[-16,"#f0b43a"]]){n.palo("liso","#2a2430",1.4,1.4,28,268+x,Dt+14,-288),n.palo("brillo","#fff6e4",15,15,2.4,268+x,Dt+29,-288,{n:16});for(let p of[-1,1])n.caja("liso",g,14,18,3,268+x+p*22,Dt+9,-288)}Wa(n,340,Dt,-296,1.5,["#4a8a4a","#6aa85a","#3a7040"]),e.foco(248,Dt+60,-302,"#ffc878",.7),s.vapor=[198,Dt+38,-288]}let l=["#9a7ad8","#b294ea","#8462c4","#c8aef2"];for(let[f,u,m]of[[-92,-420,230],[96,-440,250],[-470,-360,210],[462,-366,220]])Math.abs(f)<100?o(f,u,120,110,"#b8a68a"):o(f,u,150,120,"#b8a68a"),e.arbol(f,Dt,u,m,l,{n:12,an:1.15});for(let f of[-430,-88,84,430])n.palo("liso","#26382e",3,2.2,150,f,Dt+75,-292),n.bola("luz","#fff0c8",8,f,Dt+156,-292,{osc:1,sy:1.2}),n.palo("liso","#26382e",7,3,6,f,Dt+166,-292);e.hilo([-430,Dt+148,-292],[-88,Dt+148,-292],24,14,["#ffd98a"]),e.hilo([-88,Dt+148,-292],[84,Dt+148,-292],16,8,["#ffd98a"]),e.hilo([84,Dt+148,-292],[430,Dt+148,-292],24,14,["#ffd98a"]);let h=["#e8a24e","#d8695a","#6fb3c8","#f0d27a","#a8c878","#c98ab0","#f3ead8"];for(let f=0;f<26;f++){let u=f%3,m=-1900+f*152+Z(-30,30),x=-1100-u*420,g=Z(110,170),p=Z(120,250),v=-60+u*46+Z(-20,20);if(Math.abs(m)<170&&u<1)continue;let b=cn(h,f*3+u);n.caja("liso",b,g,p,90,m,v+p/2,x,{osc:.85});for(let M=0;M<3;M++)for(let S=0;S<Math.floor(p/46);S++)n.caja("liso","#fff",22,28,3,m+(M-1)*g*.29,v+28+S*46,x+45),n.caja("brillo","#4a6a8a",16,22,3,m+(M-1)*g*.29,v+28+S*46,x+46.5,{osc:1});if(n.caja("liso","#fff6e4",g+8,8,96,m,v+p,x),f%2)n.palo("liso","#4a90b8",16,16,30,m+g*.2,v+p+22,x,{n:12});else for(let M=0;M<4;M++)n.bola("chato",cn(["#5a9a4a","#7ab85a"],M),Z(12,20),m-g*.3+M*g*.2,v+p+12,x,{n:7,m:5});let _=new Nn(g*.66,130,7);_.rotateX(Pe),_.scale(1,1,.6),_.translate(m,v-64,x),n.mete("chato",_,"#a08468",.5)}s.globo=e.suelta(f=>{for(let u=0;u<12;u++){let m=new Ye(60,4,14,u*Pe/6,Pe/6);m.scale(1,1.12,1),m.translate(0,120,0),f.mete("liso",m,cn(["#e2604f","#fff3dc","#2f8fae"],u),.85)}f.caja("liso","#8a5a34",26,20,26,0,22,0);for(let u of[-1,1])for(let m of[-1,1])f.palo("liso","#3a2a20",.7,.7,44,u*14,50,m*14)}),e.cierra(),s.anima=(f,u,m,x,g)=>{s.globo.position.set(f*9%1800-900,230+Math.sin(f*.4)*16,-980),s.globo.rotation.y=f*.1,Math.random()<u*5&&x.nace({k:"pedazo",no:1,x:Z(-480,480),y:Z(180,330),z:Z(-330,60),sx:2.6,sy:2,r:Z(0,6),vr:Z(-4,4),vx:Z(6,34),vy:Z(-42,-20),d:6,c:[.42,.28,.82],a:.95}),Math.random()<u*2&&x.nace({k:"humo",no:1,x:s.vapor[0],y:s.vapor[1]+g,z:s.vapor[2],sx:4,cr:2,vy:14,d:1.6,c:[1,.75,.55],a:.35})};let d=()=>i.ado=i.ado||Ha(256,256,(f,u,m)=>{f.fillStyle="#8a7c70",f.fillRect(0,0,u,m);for(let x=0;x<8;x++)for(let g=-1;g<6;g++){let p=g*48+x%2*24;f.fillStyle=cn(["#d9c7a8","#cbb797","#e3d4b8","#c2ad8f","#d2bd9e"],g*3+x*7+8),f.beginPath(),f.roundRect(p+2,x*32+2,44,28,5),f.fill(),f.fillStyle="rgba(255,255,255,.28)",f.fillRect(p+6,x*32+4,34,3),f.fillStyle="rgba(80,54,40,.16)",f.fillRect(p+6,x*32+25,34,4)}},{r:.88});return s.isla=f=>Ms(i,f,{tapa:d(),uv:110,ca:["#fff","#fff"],liso:1,es:["#c08a62","#a87450","#d09a70","#94623f","#b57e58","#7a4e36"],ro:["#c8a078","#b0855f","#d8b48c"],ra:["#6d5a3a","#5a7a3e"],pc:["#6aa84a","#8ac05a","#4f8a3e","#a8c86a"],pasto:.5,props:(u,m,x,g,p,v)=>{let b=Math.round(g/16);for(let _=0;_<b;_++)u.caja("liso",_%3?"#e6d8bc":"#f0c43a",g*2/b-1,9,5,-g+(_+.5)*g*2/b,-4.5,p+1);for(let _ of[-1,1])u.caja("liso","#e6d8bc",5,9,p-v,_*(g+1),-4.5,(p+v)/2);Hd(u,-g*.6,g*.62)}}),s.playa=()=>{let f=Ys(d(),{uv:110,z0:-330}),u=new Be;Hd(u,-300,300,-106);for(let m of[-430,430])Wa(u,m,0,-100,2,["#4a8a4a","#6aa85a","#3a7040"]);return u.cierra(i,0,f),f},s.tabla=(f,u)=>{let m=new me,x=new Be,g=["#ffcf3a","#2f7fd8","#d8785a"][u%3];x.caja("liso","#f7f0e2",f+4,4,28,0,-2,0,{osc:.95}),x.caja("liso",g,f,8,24,0,-8,0);for(let p=0;p<Math.round(f/14);p++){let v=new cs(Z(4.5,7.5),0);if(v.translate(-f*.46+p*14,-9+Z(-6,1),14+Z(0,3)),x.mete("chato",v,cn(["#4a9a4a","#6ab85a","#d86aa8","#3a7a40"],p),.65),p%2){let b=Z(12,30);x.palo("chato","#5aa04a",1.6,.5,b,-f*.46+p*14,-12-b/2,15,{n:5})}}for(let p of[-f*.36,f*.36])x.caja("liso","#f7f0e2",7,12,22,p,-13,-2,{punta:1});return x.cierra(i,0,m),Br(i,m,f,.14),m},s}function Hd(i,t,e,n=-60){Ux(i,t,n,"#d8574a"),ul(i,t-2,n-8,"#fff6e4","#2f7a5a",4,1);let s=e,r=15;for(let o of[-17,17]){let c=new ls(13.5,1.5,6,20);c.translate(s+o,r,n),i.mete("liso",c,"#1d1b26"),i.palo("liso","#c8ccd8",2,2,3,s+o,r,n,{rx:Pe/2})}let a=(o,c,l="#e2604f",h=1.5)=>{let d=c[0]-o[0],f=c[1]-o[1],u=Math.hypot(d,f);i.palo("brillo",l,h,h,u,s+(o[0]+c[0])/2,(o[1]+c[1])/2,n,{rz:-Math.atan2(d,f)})};a([-17,15],[-6,34]),a([-6,34],[12,33]),a([12,33],[-1,14]),a([-1,14],[-6,34]),a([-17,15],[-1,14]),a([12,37],[17,15]),i.caja("liso","#3a2418",13,3,6,s-8,38,n),i.caja("liso","#3a2418",3,2.4,20,s+11,41,n),i.caja("liso","#a87848",15,10,13,s+20,37,n),Wa(i,s-50,0,n-6,1.25,["#4a8a4a","#6aa85a","#d86aa8"]),Wa(i,s+48,0,n-4,1,["#5a9a4a","#7ab85a","#f0c45a"],"#3f7fae")}function kx(i,t,e){let n=t.t,s=t.w||158,r=26+n.length*21+(t.q?14:0),a=new me,o=new Be,c=t.mio?"#178a66":"#25463f",l=fn(s,r,11),h=Ue(l,12,{b:2.2,bs:2});h.translate(0,0,-12),o.mete("brillo",h,c,.8);let d=Rn(t.mio?[[s/2-10,r/2],[s/2+17,r/2+1],[s/2-3,r/2-20]]:[[-s/2+10,r/2],[-s/2-17,r/2+1],[-s/2+3,r/2-20]]),f=Ue(d,10,{b:1});f.translate(0,0,-11),o.mete("brillo",f,c,.9),o.cierra(i.M,t.cap===void 0?1:t.cap,a);let u=qs(s*4,r*4,(x,g,p)=>{x.fillStyle=c,x.fillRect(0,0,g,p),x.textBaseline="middle",x.textAlign="left";let v=30;if(t.q?(x.font='62px "Jersey 10"',x.fillStyle=t.c,x.fillText(t.q,34,v+8),v+=66):v+=16,n.forEach((b,_)=>{let M=84;x.font=M+'px "Jersey 10"';let S=x.measureText(b).width;S>g-68&&(M*=(g-68)/S),x.font=M+'px "Jersey 10"',x.fillStyle="#f4fffa",x.fillText(b,34,v+_*84+20)}),t.mio){x.strokeStyle="#5ad8ff",x.lineWidth=9;for(let b of[0,22])x.beginPath(),x.moveTo(g-104+b,p-40),x.lineTo(g-90+b,p-25),x.lineTo(g-60+b,p-58),x.stroke()}}),m=new Zt(new qe(s-6,r-5),new be({map:u,emissive:"#fff",emissiveMap:u,emissiveIntensity:.62,roughness:.5}));return m.position.z=2.7,m.layers.set(t.cap===void 0?1:t.cap),a.add(m),(e||i.F).add(a),a.userData={h:r},a}function Gx(i){Xs(599);let t=new qi(i),e=t.A,n={K:t,g:[]},s={nacho:"#ff9a4a",agus:"#8fb8ff",benja:"#5ae0a8",alfre:"#ffd23a",juanse:"#ffb86a",mateo:"#8fe0ff"},r=[[-236,112,-330,1,"Nacho","nacho",["CHAPA ES MEJOR","QUE VENECIA"],0],[238,128,-340,1.02,"Alfre","alfre",["AGARR\xC1 LA BICI.","APUNT\xC1 AL NORTE."],0],[0,214,-470,1.12,"Benja","benja",["LA VIDA ES","UNA REUNI\xD3N"],0],[-560,70,-420,1.2,"Mateo","mateo",["\xBFESTAR\xCDAN PARA","IR A RODAR?"],0],[560,84,-420,1.15,"Juanse","juanse",["ALINEANDO MESAS"],1],[-540,240,-520,1.2,"Agus","agus",["RIDERS SIEMPRE","EN EL CORA"],0],[548,246,-520,1.2,"Agus","agus",["BRASIL 2027"],1],[-256,-4,-360,1.05,"Nacho","nacho",["ME BA\xD1O Y VOY"],1],[262,14,-372,1.05,"Benja","benja",["C\xC1GUENSE A PI\xD1AS","DE UNA VEZ"],0]];for(let[o,c,l,h,d,f,u,m]of r){let x=kx(t,{q:d,c:s[f],t:u,mio:m,w:u[0].length>13?172:156});x.position.set(o,c,l),x.scale.setScalar(h),x.rotation.y=-o*55e-5,n.g.push({G:x,y:c,f:We()*6})}for(let o=0;o<54;o++){let c=o%2?1:-1,l=c*Z(260,2300),h=Z(-160,900),d=-Z(900,3200),f=Z(130,330),u=Z(56,110),m=We()<.4,x=Ue(fn(f,u,18),16,{b:2,bs:1});x.translate(l,h,d),e.mete("brillo",x,m?"#14674f":"#1c3a36",.6);for(let g=0;g<2;g++)e.caja("luz",m?"#4fd8a8":"#4a8a80",f*Z(.4,.75),7,2,l-f*.08,h+10-g*22,d+20,{osc:1})}for(let[o,c,l,h]of[[-300,196,-430,"OCT 2022"],[318,206,-440,"2024"],[0,136,-520,"HOY"]]){let d=Ue(fn(92,26,12),8,{b:1.4});d.translate(o,c,l),e.mete("brillo",d,"#0c211e"),t.letrero(on(h,84,20,"#0c211e","#a8f0dc"),84,20,1,o,c,l+9.6,{e:.8,canto:"#0c211e"})}n.esc=t.suelta(o=>{let c=Ue(fn(128,54,24),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#25463f")}),n.esc.position.set(0,52,-430),n.pun=[-28,0,28].map(o=>{let c=new Zt(new Ye(8.5,14,10),new Je({color:new kt(.55,2.2,1.7),toneMapped:!1}));return c.position.set(o,0,6),c.layers.set(1),n.esc.add(c),c}),t.letrero(on("ALGUIEN EST\xC1 ESCRIBIENDO",170,18,"#06201d","#7af0d0"),170,18,1,0,10,-430,{e:1,canto:"#06201d"}),n.aud=t.suelta(o=>{let c=Ue(fn(230,52,16),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#178a66");let l=Ue(Rn([[-96,-12],[-96,12],[-76,0]]),4);o.mete("luz",l,"#eafff6",1)}),n.aud.position.set(0,318,-620);{let c=new Vn(new an(3.6,1,4),new Je({color:new kt(.5,2.1,2.4),toneMapped:!1}),26);c.layers.set(1),c.frustumCulled=!1,n.aud.add(c),n.bar=c}t.foco(-236,112,-300,"#5affc8",.8),t.foco(238,128,-300,"#5affc8",.8),t.foco(0,52,-400,"#9affe0",1),t.cierra(),n.anima=(o,c,l,h,d)=>{let f=l.fiesta||0;for(let u of n.g)u.G.position.y=u.y+Math.sin(o*.8+u.f)*5+Math.abs(Math.sin(o*8+u.f))*10*f,u.G.rotation.z=Math.sin(o*.6+u.f)*.018;n.pun.forEach((u,m)=>{u.position.y=Math.max(0,Math.sin(o*5-m*.9))*11-2}),n.esc.position.y=52+Math.sin(o*.9)*4,n.aud.position.y=318+Math.sin(o*.7)*6;for(let u=0;u<26;u++){let m=6+Math.abs(Math.sin(u*1.7)*Math.cos(u*.6+o*(2+f*6))*28);n.bar.setMatrixAt(u,qd.compose(jd.set(-58+u*6.3,0,5),Yd.identity(),Zd.set(1,m,1)))}n.bar.instanceMatrix.needsUpdate=!0,Math.random()<c*8&&h.nace({k:"pedazo",x:Z(-600,600),y:Z(-120,60),z:Z(-400,40),sx:Z(1.4,3),vy:Z(24,70),d:4,fa:"cola",c:Math.random()<.3?[.4,1.7,2.2]:[.25,1.7,1.2],a:.7})};let a=()=>i.lad=i.lad||Ha(256,256,(o,c,l)=>{o.fillStyle="#0d3f36",o.fillRect(0,0,c,l);for(let h=0;h<4;h++)for(let d=-1;d<3;d++){let f=d*128+h%2*64;o.fillStyle=cn(["#1f7a62","#1a6b57","#24866c","#17604e"],d*2+h*3+4),o.beginPath(),o.roundRect(f+4,h*64+4,120,56,10),o.fill(),o.fillStyle="rgba(255,255,255,.12)",o.fillRect(f+14,h*64+7,100,4),o.strokeStyle="rgba(120,225,255,.75)",o.lineWidth=5;for(let u of[0,11])o.beginPath(),o.moveTo(f+82+u,h*64+38),o.lineTo(f+89+u,h*64+46),o.lineTo(f+104+u,h*64+28),o.stroke()}},{r:.8});return n.isla=o=>Ms(i,o,{tapa:a(),uv:120,ca:["#fff","#fff"],liso:1,es:["#1c5a4c","#144438","#237060","#0f342c","#1a5044","#0a2620"],ro:["#1f7a62","#17604e","#2a9478"],sinraiz:1,pasto:0,props:(c,l,h,d,f,u)=>{c.caja("neon","#2affb8",d*2+4,1.8,2,0,-3,f+2);for(let m of[-1,1])c.caja("neon","#2affb8",2,1.8,f-u,m*(d+2),-3,(f+u)/2);for(let m=0;m<7;m++){let x=Z(-d*.75,d*.75),g=Z(24,46),p=Ue(fn(g,14,5),6,{b:.8,bs:1});p.translate(x,-Z(20,62),f-2-Math.abs(x)*.05),c.mete("brillo",p,m%2?"#1f9a74":"#2c5a50",.8)}Wd(c,-d*.62,d*.62)}}),n.playa=()=>{let o=Ys(a(),{uv:120,z0:-270}),c=new Be;return Wd(c,-300,300,-108),c.caja("neon","#2affb8",2600,2,3,0,0,-268),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new me,h=new Be,d=c%2,f=["#25564c","#178a66","#2c5a78"][c%3],u=Ue(fn(o+2,26,9),9,{b:1.4});u.rotateX(-Pe/2),u.translate(0,-10.5,0),h.mete("brillo",u,f,.95);let m=Ue(Rn(d?[[o/2-16,0],[o/2+8,0],[o/2-6,-20]]:[[-o/2+16,0],[-o/2-8,0],[-o/2+6,-20]]),14,{b:1});m.translate(0,-8,-7),h.mete("brillo",m,f,.95),h.caja("neon","#2affb8",o-14,1.4,1.4,0,-9.4,14.6,{osc:1});for(let x=0;x<3;x++)h.caja("luz","#d8fff0",x===2?o*.2:o*.5,.5,3,x===2?-o*.28:-o*.13,.1,-7+x*7,{osc:1});return h.cierra(i,0,l),Br(i,l,o,.05),l},n}function Wd(i,t,e,n=-58){let s=Ue(fn(44,84,7),7,{b:1.4});s.rotateY(.32),s.translate(t,46,n),i.mete("brillo",s,"#12141c");let r=Ue(fn(38,74,4),1,{});r.rotateY(.32),r.translate(t+3,46,n+8),i.mete("luz",r,"#2fae88",1);for(let a=0;a<4;a++){let o=Ue(fn(a%2?20:25,9,3),1,{});o.translate(a%2?6:-5,26-a*14,0),o.rotateY(.32),o.translate(t+3.6,46,n+9.4),i.mete("luz",o,a%2?"#c8ffe8":"#0f4438",1)}i.caja("brillo","#1b2430",34,48,24,e,24,n);for(let[a,o]of[[33,7],[15,12]])i.palo("brillo","#3affc0",o+1.6,o+1.6,2,e,a,n+12.4,{rx:Pe/2,n:20}),i.palo("liso","#0c1016",o,o*.5,3,e,a,n+13,{rx:Pe/2,n:20});for(let a=0;a<3;a++){let o=Ue(fn(38-a*5,12,5),14,{b:1});o.translate(e+46-a*2,8+a*14,n-6),i.mete("brillo",o,a%2?"#25564c":"#178a66")}}function Xd(i){Xs(727);let t=new qi(i),e=t.A,n={K:t},s=["#3a7a4e","#4c9058","#2f6644","#63a060"],r=(o,c,l,h,d=1)=>{let f=[];for(let M=0;M<=14;M++){let S=M/14;f.push(new ut(l*Math.pow(Math.max(0,Math.cos(S*1.5707)),.62*d)+.1,h*Math.sin(S*1.5708)))}let u=new Fs(f,22),m=u.attributes.position;for(let M=0;M<m.count;M++){let S=1+.09*Math.sin(m.getX(M)*.016+c)+.07*Math.sin(m.getZ(M)*.021+o)+.05*Math.sin(m.getY(M)*.03);m.setX(M,m.getX(M)*S),m.setZ(M,m.getZ(M)*S*.7)}let x=u.toNonIndexed();x.computeVertexNormals();let g=x.attributes.position,p=x.attributes.normal,v=[],b=new kt;for(let M=0;M<g.count;M+=3){let S=p.getY(M),T=g.getY(M),y=Math.sin(g.getX(M)*.021+T*.013)+Math.sin(g.getZ(M)*.03+T*.02);b.set(S<.2&&T>h*.3?y>0?"#8f7d78":"#7c6c6c":y>.7?"#58985a":y<-.6?"#33704a":"#43854f"),b.lerp(Zn("#d8a4a0"),Math.min(.3,-c/13e3));for(let w=0;w<3;w++)v.push(b.r,b.g,b.b)}x.setAttribute("color",new Nt(v,3)),x.translate(o,-60,c);let _=new Zt(x,i.cerro=i.cerro||new be({vertexColors:!0,flatShading:!0,roughness:1,side:Se}));_.layers.set(1),t.F.add(_)};r(-560,-2700,230,640,1.3),r(-930,-2900,420,360),r(-250,-2850,260,250),r(760,-3e3,330,470,1.2),r(1250,-3100,560,620),r(420,-3200,280,240),r(-1600,-2700,620,720),r(1900,-2600,600,560),r(-2500,-3200,700,520);{let o=["#ff8a5a","#ffd23a","#4ac0b0","#ff5a7a","#6a9af0","#f7f0e0","#9ad05a"],c=(l,h)=>{let d=new Ye(330,30,12,0,6.3,0,1.57);d.scale(1.15,.62,.6),d.translate(l,Dt-60,h),e.mete("chato",d,"#4c8a50",.6);let f=new Ve(376,350,300,26,3);f.scale(1,1,.6),f.translate(l,Dt-208,h),e.mete("chato",f,"#a8764a",.55)};c(-720,-620),c(730,-620);for(let l of[-1,1])for(let h=0;h<4;h++)for(let d=0;d<7-h;d++){let f=(d-(6-h)/2)*62,u=l*725+f+Z(-8,8),m=Dt+18+h*44-Math.abs(f)*.18,x=-470-h*52,g=Z(44,58),p=Z(34,46);e.caja("liso",cn(o,d*3+h*2+(l>0?1:0)),g,p,44,u,m+p/2,x),e.caja("liso",cn(["#b5523a","#8a4a3a"],d+h),g+6,4,50,u,m+p+2,x),e.caja(We()<.55?"luz":"brillo",We()<.55?"#ffd27a":"#34507a",11,13,3,u-g*.2,m+p*.5,x+22,{osc:1}),e.caja("liso","#4a2a22",10,22,3,u+g*.22,m+11,x+22)}}{let l=Dt;t.muelle(-240,-337,212,150,l),t.tablado(-240,-363,150,62,70,"#e8b04a",l,"#7a4a2a"),e.caja("liso","#3a2418",120,34,4,-240,l+42,-327),e.caja("tabla","#b5683a",160,8,34,-240,l+27,-313);for(let h=0;h<9;h++)e.palo("brillo",cn(["#4aa06a","#e2604f","#f0c43a","#fff3dc"],h),2.6,2.2,13,-292+h*13,l+38,-323,{n:8});for(let h=0;h<3;h++)e.bola("brillo","#58a840",7,-210+h*14,l+37,-307,{n:10,m:8}),e.palo("liso","#fff",.8,.8,11,-208+h*14,l+47,-307,{rz:-.3});for(let h=0;h<4;h++)for(let d=0;d<20;d++){let f=new Nn(8,30,4);f.translate(-335+d*10+h%2*5,l+73+h*13,-301-h*22),e.mete("chato",f,cn(["#c9a050","#b58a3e","#dcb868"],d+h),.6)}e.caja("liso","#a87a3a",196,6,90,-240,l+84,-345);for(let h of[-1,1])e.palo("liso","#7a4a2a",4,4,76,-240+h*88,l+38,-303);t.letrero(on("LLEGARON LOS SEIS",150,27,"#137a4a","#ffe45a",{borde:"#ffe45a"}),150,27,7,-240,l+116,-309,{e:.6}),t.foco(-240,l+50,-295,"#ffc060",1),n.som=1,ul(e,-112,-293,"#ffe45a","#1f9a5a",l,.9)}{let l=Dt;t.muelle(240,-337,212,150,l);for(let h of[-1,1]){e.palo("liso","#fff3dc",7,6,132,240+h*86,l+66,-325,{n:12});for(let d=0;d<4;d++)e.palo("liso","#1f9a5a",7.4,7.2,14,240+h*86,l+18+d*32,-325,{n:12})}t.letrero(on(["BRASIL","2027"],196,64,"#1f9a5a",["#ffe45a","#ffffff"],{borde:"#ffe45a"}),196,64,10,240,l+134,-323,{e:.75}),t.foco(240,l+132,-305,"#ffe060",1.1),["#e2604f","#2f8fae","#f0b43a","#6a4aa8","#3a9a6a","#e8e0d0"].forEach((h,d)=>{let f=178+d*25,u=30+d%3*8;e.caja("brillo",h,19,u,12,f,l+u/2+3,-301),e.caja("liso","#2a2230",2,14,2,f-5,l+u+9,-303),e.caja("liso","#2a2230",2,14,2,f+5,l+u+9,-303),e.caja("liso","#2a2230",12,2,2,f,l+u+16,-303)})}for(let[o,c,l,h]of[[-116,-312,250,.3],[118,-316,268,-.28],[-392,-340,200,-.3],[388,-340,210,.26],[-500,-400,230,.24],[505,-400,220,-.22],[-880,-440,240,.2],[885,-440,240,-.2]])t.palmera(o,Dt-(Math.abs(o)<130?96:12),c,l,{cu:h});t.hilo([-116,Dt+130,-306],[118,Dt+140,-306],26,12,["#ffe45a","#4affa0","#6ab8ff"]);{let o=["#1f9a5a","#ffe45a","#2f6ae0"];for(let c of[-1,1]){let l=t.hilo([c*118,Dt+124,-306],[c*330,Dt+118,-300],18,16);for(let h=1;h<16;h++){let d=Ue(Rn([[-6,0],[6,0],[0,-13]]),1);d.translate(l[h].x,l[h].y,l[h].z),e.mete("doble",d,o[h%3],1)}}}n.bar=[["#e2604f","#ffe45a"],["#2f8fae","#fff3dc"],["#6a4aa8","#4affa0"]].map((o,c)=>t.suelta(l=>{l.mete("doble",new Vi(Rn([[0,24],[16,4],[0,0]])),o[0],1),l.mete("doble",new Vi(Rn([[0,24],[-16,4],[0,0]])),o[1],1),l.mete("doble",new Vi(Rn([[16,4],[0,-26],[0,0]])),o[1],1),l.mete("doble",new Vi(Rn([[-16,4],[0,-26],[0,0]])),o[0],1);for(let h=0;h<5;h++)l.caja("liso",o[h%2],7,3,1,Math.sin(h)*4,-36-h*12,0,{rz:.4,osc:1})})),n.jan=[[-380,-1300,"#fff3dc"],[340,-1500,"#ffe45a"],[60,-1900,"#e2604f"]].map(([o,c,l])=>{let h=t.suelta(d=>{d.caja("liso","#8a5a34",70,7,20,0,4,0),d.palo("liso","#5b3a27",1.8,1.4,110,-6,58,0),d.mete("doble",new Vi(Rn([[-4,14],[-4,112],[52,22]])),l,1)});return h.position.set(o,0,c),h.scale.setScalar(1.5),h});{let o=new ge;o.setAttribute("position",new Nt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2,0,0,-8,3,0,-24,-3,0,-24],3)),o.computeVertexNormals();let c=new Je({color:"#fff",side:Se});c.onBeforeCompile=h=>{h.uniforms.uT=oe.t,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.7*sin(uT*11.+instanceMatrix[3].x*.02);`)};let l=new Vn(o,c,8);for(let h=0;h<8;h++)l.setColorAt(h,Zn(cn(["#d8322a","#1f9a5a","#2f6ae0","#f0b43a"],h)));l.layers.set(1),l.frustumCulled=!1,t.F.add(l),n.lor=l}t.cierra(),n.anima=(o,c,l,h,d)=>{n.bar.forEach((f,u)=>{f.position.set(-430+u*430+Math.sin(o*.5+u*2)*46,300+Math.sin(o*.8+u)*24-(u===1?-40:0),-640),f.rotation.z=Math.sin(o*1.3+u)*.25,f.scale.setScalar(1.6)}),n.jan.forEach((f,u)=>{f.position.y=oe.mar.value-d+3+Math.sin(o*.9+u*2)*3,f.rotation.z=Math.sin(o*.8+u)*.04,f.position.x=[-380,340,60][u]+Math.sin(o*.05+u)*180});for(let f=0;f<8;f++){let u=o*(.16+.01*f)+f*.8,m=280+f*36;zd.set(0,-u+Pe,.15),n.lor.setMatrixAt(f,qd.compose(jd.set(Math.cos(u)*m*1.5,250+f*15+Math.sin(u*3)*18,-800+Math.sin(u)*m),Yd.setFromEuler(zd),Zd.setScalar(.75)))}n.lor.instanceMatrix.needsUpdate=!0};let a=(o,c,l,h=-58)=>{ul(o,c,h,"#ffe45a","#1f9a5a"),o.bola("brillo","#fff",9,c+46,9,h+10,{osc:.8});for(let d=0;d<6;d++){let f=d*1.05;o.bola("brillo",d%2?"#1f9a5a":"#2f6ae0",2.8,c+46+Math.cos(f)*6.4,9+Math.sin(f)*6.4,h+16.4,{sz:.4,n:6,m:5})}o.caja("brillo","#2f8fae",26,17,17,l,8.5,h+4),o.caja("brillo","#fff",27,4,18,l,18.6,h+4),o.bola("brillo","#58a840",7.4,l-28,7,h+8),o.palo("liso","#fff",.8,.8,12,l-26,17,h+8,{rz:-.3});for(let[d,f,u]of[[l+30,"#ffe45a","#1f9a5a"],[l+48,"#1f9a5a","#ffe45a"]]){let m=new Ye(1,16,12);m.scale(11,56,2.4),m.rotateZ(.08),m.translate(d,46,h-8),o.mete("brillo",m,f,.9);let x=new Ye(1,8,10);x.scale(2,54,2.9),x.rotateZ(.08),x.translate(d,46,h-8),o.mete("brillo",x,u,1)}};return n.isla=o=>Ms(i,o,{ca:["#f6dfb0","#e2c08c"],es:["#c99a62","#a8764a","#dcb07a","#8a5c3a","#b98852","#5f7a44"],pc:["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"],ra:["#5a7a3e","#6d5a3a"],alto:1.15,props:(c,l,h,d)=>a(c,-d*.72,d*.6)}),n.playa=()=>{let o=(h,d)=>{let f=0;d<-150&&(f=-Math.pow((-150-d)/300,1.4)*62);let u=Math.max(0,Math.abs(h)-320);return f+Math.min(40,u*u*6e-4)*(d<-20?1:.35)*(d>-230?1:Math.max(0,1-(-230-d)/120))-(d>60?(d-60)*.06:0)},c=Ys(i.arena,{suelo:o,col:(h,d)=>{let f=Zn("#f6dfb0").lerp(Zn("#dcb884"),.5+.5*Math.sin(h*.013+d*.02));return[f.r,f.g,f.b]}});c.add(ys(420,()=>{let h=We()<.5?-1:1,d=h*Z(360,650),f=Z(-146,-60);return[d,o(d,f)-1,f,1.5]},0,1.2,["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"]));let l=new Be;return a(l,-290,250,-110),l.cierra(i,0,c),c},n.tabla=(o,c)=>hl(i,o,c+3),n}zr.tormenta={...zr.brasil,h0:[.46,.17,.34],h1:[.19,.11,.34],h2:[.07,.06,.21],h3:[.02,.02,.08],lat:[.9,.16,.2],as0:[1,.24,.26],as1:[.6,.08,.18],ast:[1.2,.26,.26],hal:[.62,.12,.16],nu0:[.05,.03,.1],nu1:[.42,.14,.26],ma0:[.012,.035,.07],ma1:[.03,.06,.09],esp:[.62,.5,.7],kk:[0,.092,1,1.9],RI:[1.35,.32,.42],amb:["#9a90d8","#4a3440",1.15],sol:["#ffa0a0",2.2],con:["#ff4a5a",1.2],to:[.94,.9,1.02],pol:[.8,.9,1.2],ex:1.05,br:.55,gota:[.8,.9,1.2]};var su={cala:Fx,miami:Ox,micro:Bx,origen:zx,grupo:Gx,brasil:Xd,tormenta:Xd};var Vx=5,Xa={value:Array.from({length:6},()=>new ae)},kr={value:Array.from({length:6},()=>new N)},Gr={value:new ae(1,1,1,1)},qa={value:1};function Hx(i){let t=i.width,e=i.height,n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,t,e),a=r.data,o=t*e,c=new Float32Array(o),l=new Float32Array(o);for(let p=0;p<o;p++)c[p]=a[p*4+3]>127?1:0,l[p]=(a[p*4]*.3+a[p*4+1]*.59+a[p*4+2]*.11)/255*c[p];let h=9,d=new Float32Array(o),f=c.slice();for(let p=0;p<h;p++){let v=new Float32Array(o);for(let b=1;b<e-1;b++)for(let _=b*t+1,M=_+t-2;_<M;_++)f[_]&&f[_-1]&&f[_+1]&&f[_-t]&&f[_+t]&&(v[_]=1);for(let b=0;b<o;b++)d[b]+=f[b];f=v}let u=new Float32Array(o);for(let p=0;p<o;p++){let v=Math.min(1,d[p]/h);u[p]=Math.sqrt(1-(1-v)*(1-v))*7+l[p]*1.5}let m=new Float32Array(o);for(let p=1;p<e-1;p++)for(let v=p*t+1,b=v+t-2;v<b;v++)m[v]=(u[v]*4+(u[v-1]+u[v+1]+u[v-t]+u[v+t])*2+u[v-t-1]+u[v-t+1]+u[v+t-1]+u[v+t+1])/16;let x=new Uint8Array(o*4);for(let p=1;p<e-1;p++)for(let v=1;v<t-1;v++){let b=p*t+v,_=(m[b-1]-m[b+1])*.62,M=(m[b+t]-m[b-t])*.62,S=1/Math.sqrt(_*_+M*M+1);x[b*4]=(_*S*.5+.5)*255,x[b*4+1]=(M*S*.5+.5)*255,x[b*4+2]=Math.min(1,d[b]/h)*255,x[b*4+3]=255}let g=new Ns(x,t,e,Fn);return g.magFilter=g.minFilter=rn,g.needsUpdate=!0,g}var Jd=`attribute vec4 iR,iP,iQ,iT,iE;attribute float cap;varying vec2 vU;varying vec4 vR;varying vec4 vT;varying vec4 vE;varying float vC;varying vec3 vW;varying vec2 vG;
vec3 ficha(vec2 q){vec2 l=vec2(q.x*iR.z-iQ.x,iQ.y-(1.-q.y)*iR.w);l.y*=iE.y;l.x*=pow(iE.y,-.7);l.x+=iE.z*l.y*sign(iQ.z);l*=iQ.w;l.x*=iQ.z;float c=cos(-iP.w),s=sin(-iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);
 vU=vec2(iR.x+q.x*iR.z,iR.y+(1.-q.y)*iR.w);vR=iR;vT=iT;vE=iE;vC=cap;vG=vec2(sign(iQ.z),-iP.w);vec2 bd=cap<.5?vec2(0.):cap<1.5?vec2(1.,-.4):cap<2.5?vec2(-1.,-.4):cap<3.5?vec2(.3,1.):vec2(-.3,-1.1);vW=vec3(iP.xy+l+bd*1.15,iP.z-cap*1.2*iQ.w);return vW;}`,Wx=`uniform sampler2D at;uniform vec2 tam;
vec4 pix(vec2 u,vec4 r){vec2 f=fwidth(u)*.7+1e-4;vec2 k=floor(u)+.5,o=u-k;vec2 p=k+clamp((abs(o)-.5+f)/f,0.,1.)*sign(o)*.5;p=clamp(p,r.xy+.5,r.xy+r.zw-.5);return texture2D(at,p/tam);}`,fl=class{constructor(t,e,n=96){let s=new mn(t);s.flipY=!1,s.colorSpace=en,s.magFilter=s.minFilter=rn,s.generateMipmaps=!1,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r=Hx(t),a={value:new ut(t.width,t.height)},o={...oe,at:{value:s},nm:{value:r},tam:a,lp:Xa,lc:kr,am:Gr,rl:qa},c=(m,x)=>{let g=new Bs,p=[],v=[],b=[];for(let M=m-1;M>=0;M--){let S=p.length/3;p.push(0,0,0,1,0,0,1,1,0,0,1,0),v.push(M,M,M,M),b.push(S,S+1,S+2,S,S+2,S+3)}g.setAttribute("position",new Nt(p,3)),g.setAttribute("normal",new Nt(p.map((M,S)=>S%3===2?1:0),3)),g.setAttribute("uv",new Nt(new Float32Array(p.length/3*2),2)),g.setAttribute("cap",new Nt(v,1)),g.setIndex(b);let _={};for(let M of["iR","iP","iQ","iT","iE"])_[M]=new wi(new Float32Array(n*4),4),_[M].setUsage(Xi),g.setAttribute(M,_[M]);return g.instanceCount=0,{g,A:_,n:0}},l=m=>Wx+`uniform sampler2D nm;uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am;uniform float mar,rl,t;uniform vec3 RI;varying vec2 vU,vG;varying vec4 vR,vT,vE;varying float vC;varying vec3 vW;
void main(){vec4 q=pix(vU,vR);${m?"":"float al=clamp((q.a-.5)/max(fwidth(q.a),.02)+.5,0.,1.);if(al<.04)discard;"}
 vec3 a=q.rgb/max(q.a,.02);vec4 m=texture2D(nm,vU/tam);vec3 N=vec3(m.xy*2.-1.,0.);N.x*=vG.x;float c=cos(vG.y),s=sin(vG.y);N.xy=vec2(c*N.x-s*N.y,s*N.x+c*N.y);N.z=sqrt(max(.04,1.-dot(N.xy,N.xy)));
 float bo=1.-smoothstep(.0,.42,m.z);
 vec3 L=am.rgb*mix(vec3(.82,.64,.68),vec3(1.10,.98,1.14),N.y*.5+.5);
 L+=vec3(1.55,.93,.55)*max(dot(N,vec3(${fi.x.toFixed(3)},${fi.y.toFixed(3)},${fi.z.toFixed(3)})),0.)*am.w;
 vec3 c0=a*L;
 float rm=bo*max(dot(normalize(N.xy+1e-3),normalize(vec2(.62,.78))),0.);c0+=RI*rm*rm*(.25+a)*rl;
 for(int i=0;i<6;i++){if(lc[i].x+lc[i].y+lc[i].z<.001)continue;vec3 d=lp[i].xyz-vW;float l=length(d);d/=l;float f=1.-clamp(l/lp[i].w,0.,1.);c0+=lc[i]*f*f*(max(dot(N,d),0.)*1.2+.18+bo*.5*max(dot(N.xy,d.xy),0.))*(a+.04);}
 c0=mix(c0,vT.rgb*(.75+.5*a),vT.a);c0*=1.+min(vE.w,0.);c0+=max(vE.w,0.)*vec3(1.4,1.2,1.);
 if(vC>.5)c0=a*vec3(.05,.03,.07)+vec3(.018,.010,.028);{float l=max(c0.r,max(c0.g,c0.b));c0/=1.+max(0.,l-.62)*.75;}
 ${m?"gl_FragColor=vec4(c0*q.a*vE.x,q.a*vE.x*.75);if(q.a<.02)discard;":`if(vW.y<mar){float k=smoothstep(0.,60.,mar-vW.y);c0=mix(c0,vec3(.02,.06,.11),.45+.5*k);if(k>.96)discard;}
 if(vE.x<.99){float b=fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)));if(b>vE.x)discard;}gl_FragColor=vec4(c0,al);`}}`;this.a=c(Vx),this.b=c(1);let h=Jd+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ficha(position.xy),1.);}",d=new Ce({uniforms:o,vertexShader:h,fragmentShader:l(0),side:Se,alphaToCoverage:!0}),f=new Ce({uniforms:o,vertexShader:h,fragmentShader:l(1),side:Se,transparent:!0,depthWrite:!1,blending:Ci,blendSrc:ei,blendDst:Wi});this.ma=new Zt(this.a.g,d),this.mb=new Zt(this.b.g,f),this.ma.frustumCulled=this.mb.frustumCulled=!1,this.ma.castShadow=!0,this.mb.renderOrder=4,this.ma.renderOrder=5;let u=new hs({depthPacking:Ba,side:Se});u.onBeforeCompile=m=>{Object.assign(m.uniforms,{at:o.at,tam:a}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+Jd).replace("#include <begin_vertex>","vec3 transformed=ficha(position.xy);"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;varying vec4 vR;varying float vC;uniform sampler2D at;uniform vec2 tam;`).replace("#include <clipping_planes_fragment>","if(vC>.5||texture2D(at,vU/tam).a<.5)discard;")},this.ma.customDepthMaterial=u,e.add(this.ma,this.mb),this.max=n}limpia(){this.a.n=this.b.n=0}pone(t,e,n,s,r){let a=r.a!==void 0&&r.a<.85,o=a?this.b:this.a;if(o.n>=this.max)return;let c=o.n++*4,l=o.A,h=t[6]||1;l.iR.array.set([t[0],t[1],t[2],t[3]],c),l.iP.array.set([e,n,s,r.r||0],c),l.iQ.array.set([t[4]*h,t[5]*h,r.d===void 0?1:Math.abs(r.d)<.06?.06*(r.d<0?-1:1):r.d,(r.s||1)/h],c);let d=r.t;l.iT.array.set(d?[d.r,d.g,d.b,r.ta||0]:[0,0,0,0],c),l.iE.array.set([r.a===void 0?1:r.a,r.sy||1,r.le||0,r.fl||0],c)}sube(){for(let t of[this.a,this.b]){t.g.instanceCount=t.n;for(let e in t.A)t.A[e].clearUpdateRanges(),t.A[e].addUpdateRange(0,t.n*4),t.A[e].needsUpdate=!0}this.ma.visible=this.a.n>0,this.mb.visible=this.b.n>0}};var $d={chispa:0,humo:1,onda:2,impacto:3,tajo:4,columna:5,brillo:6,pedazo:7,orbe:8,burbuja:9,aura:10,fuego:11,rayo:12},Xx="attribute vec4 iP,iS,iC;attribute vec2 iF;varying vec2 p;varying vec4 vS,vC;varying float se;void main(){p=position.xy;vS=iS;vC=iC;se=iF.y;vec2 l=p*iS.xy;float c=cos(iP.w),s=sin(iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);vec3 w=iF.x>.5?iP.xyz+vec3(l.x,0.,-l.y):iP.xyz+vec3(l,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",qx=Ws+`uniform float t;varying vec2 p;varying vec4 vS,vC;varying float se;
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
 a*=vC.a;if(a<.004)discard;gl_FragColor=vec4(c*a*FZA,ALFA);}`,dl=class{constructor(t,e,n){this.max=n;let s=new Bs;s.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),this.A={};for(let[a,o]of[["iP",4],["iS",4],["iC",4],["iF",2]]){let c=new wi(new Float32Array(n*o),o);c.setUsage(Xi),s.setAttribute(a,c),this.A[a]=c}let r=new Ce({uniforms:oe,vertexShader:Xx,fragmentShader:qx.replace("ALFA",e?"0.":"a").replace("FZA",e?".58":"1."),transparent:!0,depthWrite:!1,side:Se,blending:Ci,blendSrc:ei,blendDst:e?ei:Wi});this.m=new Zt(s,r),this.m.frustumCulled=!1,this.g=s,this.n=0,t.add(this.m)}pone(t,e,n,s,r,a,o,c,l,h,d,f){if(this.n>=this.max)return;let u=this.n++,m=this.A;m.iP.array.set([e,n,s,o],u*4),m.iS.array.set([r,a,t,h],u*4),m.iC.array.set([c[0],c[1],c[2],l],u*4),m.iF.array.set([d,f],u*2)}sube(){this.g.instanceCount=this.n;for(let t in this.A){let e=this.A[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}this.m.visible=this.n>0,this.n=0}},Kd={},Pt=(i,t=1)=>{let e=Kd[i]||(Kd[i]=new kt(i));return[e.r*t,e.g*t,e.b*t]},pl=class{constructor(t){this.no=new dl(t,0,700),this.ad=new dl(t,1,900),this.no.m.renderOrder=8,this.ad.m.renderOrder=9,this.v=[]}ya(t,e,n,s,r,a,o,c=1,l={}){(l.no?this.no:this.ad).pone($d[t],e,n,s,r,a===void 0?r:a,l.r||0,o,c,l.u||0,l.fl?1:0,l.se||0)}nace(t){return this.pol&&t.k==="humo"&&t.c&&(t.c=[t.c[0]*this.pol[0],t.c[1]*this.pol[1],t.c[2]*this.pol[2]]),this.v.length<900&&this.v.push(Object.assign({t:0,vx:0,vy:0,vz:0,g:0,ro:1,se:Math.random(),z:2,a:1,cr:0,sy:t.sx,r:0},t)),t}estalla(t,e,n,s){for(let r=0;r<t;r++)this.nace(s(r/t,Math.random()))}paso(t,e){let n=this.v,s=0;for(let r=0;r<n.length;r++){let a=n[r];if(a.t+=t,a.t>=a.d||(n[s++]=a,a.t<0))continue;let o=a.t/a.d;if(a.ro!==1){let m=Math.pow(a.ro,t*60);a.vx*=m,a.vy*=m,a.vz*=m}if(a.vy-=a.g*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.re&&a.vy<0&&e){let m=e(a.x,a.y);a.y<m+1&&a.y>m-14&&(a.y=m+1,a.vy*=-.42,a.vx*=.7,a.vr=(a.vr||0)*.5)}a.vr&&(a.r+=a.vr*t);let c=a.sal?1-Math.pow(1-o,a.sal):o,l=1+a.cr*c,h=a.sx*l,d=a.sy*l,f=a.r;if(a.k==="chispa"){let m=Math.hypot(a.vx,a.vy);f=Math.atan2(a.vy,a.vx),h=Math.max(a.sy,a.sx*Math.min(2.4,m/260))*(1-o*.5),d=a.sy*(1-o*.6)}let u=a.a*(a.fa==="plano"?1:a.fa==="cola"?Math.min(1,(1-o)*2.4):a.k==="onda"||a.k==="tajo"||a.k==="impacto"?1:Math.min(1,o*8)*(1-o));(a.no?this.no:this.ad).pone($d[a.k],a.x,a.y,a.z,h,d,f,a.c,u,o,a.fl?1:0,a.se)}n.length=s}sube(){this.no.sube(),this.ad.sube()}};var Yx="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ml=(i,t)=>new Ce({vertexShader:Yx,fragmentShader:"varying vec2 v;"+i,uniforms:t,depthTest:!1,depthWrite:!1}),gl=class{constructor(t,e){this.r=t,this.cam=new ps(-1,1,1,-1,0,1),this.q=new Zt(new qe(2,2)),this.q.frustumCulled=!1,this.es=new Ls,this.es.add(this.q),this.cal=e,this.fo=ml("uniform sampler2D a;uniform vec2 px;uniform float b;void main(){vec3 c=texture2D(a,v).rgb;float w=1.;for(int i=0;i<12;i++){float f=float(i),q=f*2.39996,r=sqrt((f+.5)/12.)*b;vec3 s=texture2D(a,v+vec2(cos(q),sin(q))*r*px).rgb;float k=1.+min(3.,dot(s,vec3(.3)));c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{a:{value:null},px:{value:new ut},b:{value:2}}),this.ba=ml("uniform sampler2D a;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture2D(a,v+o*px*.75).rgb,vec3(9.));}c*=.25;if(um>0.){float l=max(c.r,max(c.g,c.b));float k=max(0.,l-um);c*=k*k/(k*k+.35)/1.;}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new ut},um:{value:0}}),this.su=ml("uniform sampler2D a,b;uniform vec2 px;uniform float m;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture2D(a,v+o*px).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+c*.25*m,1.);}",{a:{value:null},b:{value:null},px:{value:new ut},m:{value:1}}),this.fi=ml(Ws+`uniform sampler2D a,b;uniform vec2 re;uniform float t,ex,br,fl,imp,cro,oscu;uniform vec4 on[3];
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v,as=vec2(re.x/re.y,1.);for(int i=0;i<3;i++){if(on[i].w<=0.)continue;vec2 d=(v-on[i].xy)*as;float l=length(d),q=(l-on[i].z)/.055;u-=normalize(d+1e-5)/as*exp(-q*q)*on[i].w;}
 vec3 c;vec2 e=(v-.5)*cro;c.r=texture2D(a,u+e).r;c.g=texture2D(a,u).g;c.b=texture2D(a,u-e).b;c+=texture2D(b,u).rgb*br;
 c*=ex;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.10);c=aces(c);
 c=mix(c,c*c*(3.-2.*c),.22);c=mix(c,vec3(.10,.05,.16)+c*.93,.35*(1.-smoothstep(0.,.35,dot(c,vec3(.333)))));
 vec2 q=(v-.5)*vec2(1.,.9);c*=1.-smoothstep(.30,.86,length(q))*.42;
 if(imp>0.){vec2 z=(v-.5)*as;float an=atan(z.y,z.x),l=length(z);float n=vn(vec2(an*15.,floor(t*22.)*7.)),s=smoothstep(.66,.70,n)*smoothstep(.20,.62,l+(n-.7)*.7);c=mix(c,vec3(.95,.17,.13),s*imp);}
 c=mix(c,vec3(1.,.96,.9),fl);c=pow(max(c,0.),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+fract(t)*61.)-.5)/255.*1.6;gl_FragColor=vec4(c,1.);}`,{a:{value:null},b:{value:null},re:{value:new ut},t:oe.t,ex:{value:1.05},br:{value:.55},fl:{value:0},imp:{value:0},cro:{value:0},oscu:{value:0},on:{value:[new ae,new ae,new ae]}})}mide(t,e){for(let c of["bg","ma"])this[c]&&this[c].dispose();(this.m||[]).forEach(c=>c.dispose()),this.w=t,this.h=e;let n=this.cal,s={type:In,samples:n.ms,depthBuffer:!0},r=n.fo;this.bg=new ln(Math.round(t*r),Math.round(e*r),s),this.ma=new ln(t,e,s),this.m=[];let a=t,o=e;for(let c=0;c<n.mi;c++)a=Math.max(2,a>>1),o=Math.max(2,o>>1),this.m.push(new ln(a,o,{type:In,depthBuffer:!1}));this.n=this.m.map(c=>new ln(c.width,c.height,{type:In,depthBuffer:!1})),this.fi.uniforms.re.value.set(t,e)}pasa(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.es,this.cam)}dibuja(t,e,n){let s=this.r;s.autoClear=!1,e.layers.set(1),s.setRenderTarget(this.bg),s.clear(),s.render(t,e),s.setRenderTarget(this.ma),s.clear();let r=this.fo.uniforms;r.a.value=this.bg.texture,r.px.value.set(1/this.bg.width,1/this.bg.height),r.b.value=n,this.pasa(this.fo,this.ma),e.layers.set(0),s.render(t,e);let a=this.ma,o=this.ba.uniforms;this.m.forEach((h,d)=>{o.a.value=a.texture,o.px.value.set(1/a.width,1/a.height),o.um.value=d?0:.95,this.pasa(this.ba,h),a=h});let c=this.su.uniforms,l=this.m[this.m.length-1];for(let h=this.m.length-2;h>=0;h--)c.a.value=l.texture,c.b.value=this.m[h].texture,c.px.value.set(.6/l.width,.6/l.height),c.m.value=.86,this.pasa(this.su,this.n[h]),l=this.n[h];this.fi.uniforms.a.value=this.ma.texture,this.fi.uniforms.b.value=l.texture,this.pasa(this.fi,null)}};var bs=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ya=class{constructor(t){this.esc=t;let e=this.G=new me,n=(c,l={})=>new be({color:c,roughness:.42,...l});e.visible=!1,t.add(e),this.B=new me,e.add(this.B);let s=(c,l,h,d=!0)=>{let f=new Zt(l,h);return f.castShadow=d,f.receiveShadow=!0,c.add(f),f};this.mc=n("#8c1f3c",{emissive:"#ff2a4a",emissiveIntensity:.1}),this.mo=n("#4a1030");let r=Ue(fn(126,100,22),26,{b:6,bs:3,cs:8});r.translate(0,0,-16),s(this.B,r,this.mc);let a=Ue(fn(134,108,24),14,{b:4,bs:2,cs:8});a.translate(0,0,-30),s(this.B,a,this.mo),this.cv=null,this.tx=null,this.mf=new Je({toneMapped:!1,color:new kt(.92,.92,.92),transparent:!0}),this.ca=new Zt(new qe(122,96),this.mf),this.ca.position.z=17.2,this.B.add(this.ca);let o=Ue(Rn([[-26,8],[20,8],[-10,-46]]),18,{b:4,bs:2});o.translate(0,0,-12),this.co=new me,this.co.position.set(-18,-50,0),s(this.co,o,this.mc),this.B.add(this.co),this.pu=[-1,1].map(c=>{let l=new me,h=Ue(fn(36,32,10),22,{b:4,bs:2});h.translate(0,0,-11),s(l,h,this.mc);let d=new Je({color:new kt(.6,2.4,3),toneMapped:!1});for(let f of[-5,5])for(let[u,m,x,g]of[[-4,-1,8,-.8],[2,2,14,.9]]){let p=s(l,new an(x,2.8,2),d,!1);p.position.set(u+f,m,16),p.rotation.z=g}return l.position.set(c*88,-10,8),this.B.add(l),l});{let c=new me,l=new Ve(13,13,6,24);l.rotateX(Math.PI/2),s(c,l,new Je({color:new kt(1.15,.06,.08),toneMapped:!1}),!1);let h=new Je({color:"#fff",toneMapped:!1}),d=s(c,new an(3.6,10,2),h,!1),f=s(c,new an(3.6,3.6,2),h,!1);d.position.set(0,2.6,3.6),f.position.set(0,-6,3.6),c.position.set(62,48,18),this.B.add(c),this.av=c}this.or=["#25463f","#178a66","#4a2a5a","#25463f","#5a1a34"].map((c,l)=>{let h=new me;s(h,Ue(fn(34,16,6),6,{b:1.4,bs:1}),n(c));let d=new Je({color:"#cfeee2"});for(let f=0;f<2;f++)s(h,new an(f?12:20,2.2,1),d,!1).position.set(f?-5:-1,f?-3:3,8);return e.add(h),h}),this.s={x:0,y:0,r:0,sx:1,sy:1,yaw:0,co:1,al:1,e:0},this.nue=1}lienzo(t){this.cv!==t&&(this.cv=t,this.tx=new Gi(t),this.tx.colorSpace=en,this.tx.anisotropy=4,this.mf.map=this.tx,this.mf.needsUpdate=!0)}saca(){this.G.visible=!1,this.nue=1}pon(t,e,n,s,r){this.lienzo(s),this.ver!==r&&(this.ver=r,this.tx.needsUpdate=!0);let a=this.s;this.G.visible=!0;let o=Math.sin(e*1.7)*.035,c=1+Math.sin(e*2.6)*.012,l=1-Math.sin(e*2.6)*.018,h=(t.d||-1)*.3,d=1,f=[-88,-10,8],u=[88,-10,8],m=t.k===void 0?1:t.k,x=0,g=t.g,p=t.t;if(t.e==="jd"&&(o=Math.sin(e*3)*.1-.16,l=.9,c=1.06,f=[-84,-44,8],u=[84,-44,8]),t.e==="ja"){if(g==="cae"&&(t.vy<-8?(c=.8,l=1.24,d=1.5):(o=Math.sin(e*16)*.05,l=.92,c=1.05,f=[-70,46,8],u=[70,46,8])),g==="emb"&&(o=-(t.d||1)*(Math.abs(t.vx)>8?.3:-.16),f=[-60,0,30],u=[96,4,30],x=Math.abs(t.vx)>8?0:1.6),g==="pun"&&(f=[-64,24,34],u=[64,24,34],h*=1.7),g==="llu"&&(f=[-74,62,8],u=[74,62,8],o=Math.sin(e*9)*.05),g==="gri"){let b=Math.min(1,p/44);c=1+.16*b,l=1+.22*b,f=[-92,20-30*b,8],u=[92,20-30*b,8]}if(g==="lat"&&(d=t.pu?2:1.25,o=(t.d||1)*(t.pu?.5:-.18)),g==="bor"){let b=t.inv?Math.max(0,1-p/16):1;m*=b,c*=1+(1-b)*1.6}}t.hi>0&&(o+=t.hi%2?.07:-.07,c*=1.05,l*=.95),t.e==="jx"&&(x=3+t.u*4,o=Math.sin(e*22)*.1,m*=1+t.u*.18);let v=this.nue?60:14;this.nue=0,a.r=bs(a.r,o,v*1.4,n),a.sx=bs(a.sx,c,v*1.6,n),a.sy=bs(a.sy,l,v*1.6,n),a.yaw=bs(a.yaw,h,6,n),a.co=bs(a.co,d,22,n),this.G.position.set(t.x+(Math.random()-.5)*x,t.y+52+(Math.random()-.5)*x,-48),this.B.rotation.set(0,a.yaw,-a.r),this.B.scale.set(a.sx*m,a.sy*m,m),this.co.scale.set(1,a.co,1),[f,u].forEach((b,_)=>{let M=this.pu[_],S=Math.sin(e*2.3+_*2)*5;M.position.x=bs(M.position.x,b[0],12,n),M.position.y=bs(M.position.y,b[1]+S,12,n),M.position.z=bs(M.position.z,b[2],12,n),M.rotation.z=Math.sin(e*2+_)*.16}),this.av.scale.setScalar(1+.14*Math.sin(e*7)),this.or.forEach((b,_)=>{let M=e*(.7+.05*_)+_*1.257,S=128+_*5;b.position.set(Math.cos(M)*S,Math.sin(M)*(84+_*3)+6,-34),b.rotation.set(0,0,Math.sin(e+_)*.16),b.scale.setScalar(m*(t.e==="jx"?Math.max(0,1-t.u*2):1))}),this.mc.emissiveIntensity=t.hi>0?.85:t.f2?.26+.1*Math.sin(e*6):.1}};var Ts=N,dn=()=>new Ts,ja=(i,t,e)=>Math.max(t,Math.min(e,i)),uu=38,ru={};async function jx(i){let t=Uint8Array.from(atob(i),b=>b.charCodeAt(0)),e=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint8Array(e),s=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(n.subarray(4,4+s))),a=4+s,o=r.nv,c=r.nt*3,l=new ge,h=new Float32Array(o*3),d=new Int8Array(o*3),f=new Uint8Array(o*3);for(let b=0;b<3;b++){let _=0;for(let M=0;M<o;M++)_=_+(n[a+M]|n[a+o+M]<<8)<<16>>16,h[M*3+b]=_/32767*r.q;a+=2*o}for(let b=0;b<3;b++){let _=0;for(let M=0;M<o;M++)_=_+n[a+M]<<24>>24,d[M*3+b]=_;a+=o}for(let b=0;b<3;b++){let _=0;for(let M=0;M<o;M++)_=_+n[a+M]&255,f[M*3+b]=_;a+=o}let u=new Float32Array(n.subarray(a,a+o));a+=o;let m=new Uint8Array(o*4),x=new Uint8Array(o*4);for(let b=0;b<4;b++){for(let _=0;_<o;_++)m[_*4+b]=n[a+_];a+=o}for(let b=0;b<4;b++){for(let _=0;_<o;_++)x[_*4+b]=n[a+_];a+=o}let g=new(o>65535?Uint32Array:Uint16Array)(c),p=-1;for(let b=0;b<c;b++){let _=p+1-(n[a+b]|n[a+c+b]<<8|n[a+2*c+b]<<16);g[b]=_,_>p&&(p=_)}a+=3*c;let v=new Uint16Array(o*2);if(r.uv)for(let b=0;b<2;b++){for(let _=0;_<o;_++)v[_*2+b]=n[a+_]|n[a+o+_]<<8;a+=2*o}return l.setAttribute("uv",new ve(v,2,!0)),l.setAttribute("position",new ve(h,3)),l.setAttribute("normal",new ve(d,3,!0)),l.setAttribute("tinta",new ve(f,3,!0)),l.setAttribute("mt",new ve(u,1)),l.setAttribute("si",new ve(m,4)),l.setAttribute("sw",new ve(x,4,!0)),l.setIndex(new ve(g,1)),{h:r,g:l}}var n0="attribute vec4 si,sw;uniform mat4 hu[16];mat4 piel(){return hu[int(si.x+.5)]*sw.x+hu[int(si.y+.5)]*sw.y+hu[int(si.z+.5)]*sw.z+hu[int(si.w+.5)]*sw.w;}",au=n0+`attribute vec3 tinta;attribute float mt;varying vec3 n,c,w;varying vec2 at;varying float q0;uniform float gro;
void main(){mat4 k=piel();vec4 a=modelMatrix*(k*vec4(position,1.));n=normalize(mat3(modelMatrix)*(mat3(k)*normal));c=pow(tinta,vec3(2.2));q0=mt;at=uv;w=a.xyz;w+=n*gro*(mt>6.5&&uv.y<.5&&uv.x<.625&&abs(uv.x-.272)<.085?-1.:1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Zx=`uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am,tin;uniform float mar,rl,fl,alf;uniform vec3 RI;uniform sampler2D atl;varying vec3 n,c,w;varying vec2 at;varying float q0;
const vec3 S=vec3(${fi.x.toFixed(3)},${fi.y.toFixed(3)},${fi.z.toFixed(3)});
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
 if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(k,1.);}`,Jx="uniform float mar,alf;uniform vec4 am;varying vec3 n,c,w;varying float q0;uniform sampler2D atl;varying vec2 at;void main(){vec3 c=c;if(q0>6.5)c*=pow(texture2D(atl,at).rgb,vec3(2.2));if(w.y<mar-50.)discard;if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(c*.10+vec3(.012,.007,.02),1.);}",$x="uniform vec4 tin;varying vec3 n,c,w;varying float q0;void main(){float f=1.-max(dot(normalize(n),normalize(cameraPosition-w)),0.);gl_FragColor=vec4(tin.rgb*tin.a*(.25+1.3*f*f),0.);}",Ja={p:[0,-.12],r:[0,0,0],t:[.13,-.3,0],c:[.02,.05],D:[.3,1.34,.13],I:[.56,1.42,.1],pD:[-.33,.125,.2,0],pI:[.3,.125,.17,0],eD:[-.35,-.9,.55],eI:[-.2,-1,.5]},ct=(i,t=Ja)=>{let e={};for(let n in Ja)e[n]=i[n]||t[n];return e};var $a=(()=>{let i={};i.gd=[ct({})];let t=ct({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]});return i.pie=[ct({D:[.06,1.02,.36],I:[.06,1.02,.36],eD:[-1,-.2,.4],eI:[-1,-.2,.4]},t)],i.aj=[ct({t:[.12,-.1,0],I:[.24,1.52,.12]}),ct({p:[.1,-.12],t:[.2,-.62,0],I:[.92,1.62,-.1],D:[.2,1.55,.1],pI:[.42,.125,.16,0]}),ct({t:[.14,-.42,0],I:[.62,1.56,.02]})],i.ac=[ct({p:[-.04,-.13],t:[.08,-.62,0],D:[.02,1.46,.3],I:[.42,1.56,.1]}),ct({p:[.18,-.15],t:[.26,.72,0],D:[1.02,1.6,-.16],I:[.12,1.52,.16],pD:[-.4,.17,.18,.55],pI:[.42,.125,.18,0]}),ct({p:[.1,-.12],t:[.2,.35,0],D:[.66,1.5,-.02],I:[.3,1.5,.14]})],i.az=[ct({p:[-.16,-.2],t:[-.02,-1.02,.06],c:[0,.35],D:[-.52,1.58,.42],I:[.62,1.52,.02],eD:[-.7,.5,.5],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.15]}),ct({p:[.34,-.24],t:[.34,.95,0],c:[-.05,-.4],D:[1.1,1.56,-.24],I:[-.18,1.38,.34],pD:[-.52,.2,.18,.7],pI:[.58,.125,.2,0]}),ct({p:[.26,-.18],t:[.36,1.15,-.05],D:[.74,1.16,-.42],I:[-.1,1.4,.3],pD:[-.44,.19,.18,.6],pI:[.5,.125,.2,0]})],i.gz=[ct({p:[0,-.26],t:[.3,-.55,.1],D:[.05,1.05,.26]}),ct({p:[.02,-.38],t:[.42,-.72,.18],D:[-.08,.84,.28],I:[.46,1.4,.08],eD:[-1,-.1,.2]}),ct({p:[.1,-.16],t:[.1,.25,-.05],c:[-.12,0],D:[.66,1.46,0],I:[.18,1.4,.18]}),ct({p:[.14,.03],t:[-.14,.72,-.12],c:[-.42,-.2],D:[.52,2.4,-.02],I:[-.12,1.2,.3],pD:[-.18,.22,.18,.75],pI:[.26,.16,.16,.35],eD:[.4,0,1]}),ct({p:[.12,.02],t:[-.12,.8,-.1],c:[-.36,-.2],D:[.3,2.52,-.02],I:[-.1,1.16,.32],pD:[-.16,.22,.18,.75],pI:[.24,.16,.16,.35],eD:[.4,0,1]}),ct({p:[.04,-.1],t:[.1,.1,0],D:[.42,1.66,.1]})],i.ap=[ct({p:[-.04,-.02],t:[-.02,.25,0],D:[.2,1.5,.2],I:[.42,1.52,.12],pD:[.26,.74,.12,.5],pI:[.02,.125,.14,0]}),ct({p:[.06,0],t:[-.36,.55,.05],c:[.24,-.2],D:[-.18,1.36,.36],I:[.34,1.52,.2],pD:[1.02,1.06,.02,-.35],pI:[-.02,.125,.14,0]}),ct({p:[0,-.03],t:[-.08,.35,0],D:[.1,1.42,.24],I:[.4,1.5,.14],pD:[.36,.72,.1,.4],pI:[0,.125,.14,0]})],i.barr=[ct({p:[-.06,-.42],t:[.4,-.3,0],D:[-.1,1.1,.36],I:[.42,1.22,.16],pD:[.05,.2,.24,.2],pI:[.04,.125,.16,.1]}),ct({p:[-.12,-.52],t:[.14,.65,.12],c:[.05,-.3],D:[-.42,.62,.42],I:[.44,1.12,.22],pD:[.98,.17,.1,-.2],pI:[-.08,.15,.14,.5],eD:[-1,.3,.3]}),ct({p:[0,-.34],t:[.32,.2,0],D:[0,1.16,.3],I:[.44,1.26,.14],pD:[.4,.15,.22,0],pI:[.02,.125,.16,0]})],i.ar1=[ct({p:[-.05,-.06],t:[.02,-.5,0],D:[-.1,1.45,.38],I:[.46,1.52,.1],pD:[.2,.72,.18,.4],pI:[.02,.14,.12,.2]}),ct({p:[.04,.02],t:[-.5,.72,.18],c:[.35,-.35],D:[-.55,1.35,.42],I:[.1,1.55,.42],pD:[.98,1.36,.04,-.5],pI:[-.02,.15,.12,.35]})],i.av=[ct({p:[0,-.24],t:[.34,-.3,0],D:[-.18,1.12,.34],I:[.5,1.4,.12],pD:[-.1,.42,.18,.8],pI:[.2,.34,.16,.1]}),ct({p:[.06,.05],t:[-.22,.45,.06],c:[.12,-.2],D:[-.48,1.4,.36],I:[.48,1.52,.2],pD:[1,.86,.03,-.3],pI:[-.02,.6,.14,.9]}),ct({p:[0,-.12],t:[.16,.1,0],D:[-.02,1.26,.28],I:[.48,1.46,.12],pD:[.3,.36,.16,.4],pI:[-.1,.3,.16,.5]})],i.aba=[ct({p:[0,.05],t:[.45,0,0],c:[.4,0],D:[.1,1.9,.3],I:[.1,1.9,.3],pD:[.1,.75,.12,.3],pI:[.2,.75,.12,.3]}),ct({p:[0,.05],t:[.32,0,0],c:[.4,0],D:[-.35,1.75,.38],I:[-.35,1.75,.38],pD:[.05,.02,.06,.9],pI:[.1,.04,.06,.9]}),ct({p:[0,-.05],t:[.2,0,0],D:[.2,1.4,.3],I:[.3,1.4,.3],pD:[-.05,.25,.14,.4],pI:[.12,.25,.14,.4]})],i.asu=[ct({p:[0,0],t:[.1,-.15,0],D:[.1,1.34,.4],I:[.38,1.48,.3],pD:[-.22,.42,.16,.7],pI:[.28,.52,.14,.3]}),ct({p:[0,.06],t:[-.04,-.15,0],c:[-.18,0],D:[-.1,1.12,.4],I:[.38,2.22,.1],eI:[-.3,0,1],pD:[-.24,.16,.14,1],pI:[.26,.66,.13,.35]}),ct({p:[0,.02],t:[.16,-.1,0],c:[.2,0],D:[-.02,1.92,.44],I:[.26,1.98,.42],eD:[-.4,-.5,1],eI:[-.4,-.5,1],pD:[-.14,.2,.18,.5],pI:[.22,.36,.16,.25]})],i.aw=[ct({D:[.12,2.44,.16],I:[.1,2.4,.2],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.22,0],p:[0,.02]},t),ct({D:[.16,2.16,.3],I:[.14,2.12,.32],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.1,0],p:[0,-.1]},t)],i.al=[ct({p:[0,-.44],t:[.46,-.25,0],c:[-.18,0],D:[.36,1.16,.12],I:[.52,1.2,.12],pD:[-.34,.16,.22,.45],pI:[.26,.125,.2,0]}),ct({p:[0,-.24],t:[.28,-.25,0],D:[.28,1.26,.22],I:[.48,1.34,.16]})],i.cub=[ct({p:[-.05,-.2],t:[.22,-.15,0],c:[.12,0],D:[.38,1.72,.04],I:[.46,1.7,.05],eD:[.1,-1,.35],eI:[.1,-1,.35]})],i.ah=[ct({p:[-.16,-.1],t:[-.52,-.35,.14],c:[-.42,.3],D:[.44,1.3,.34],I:[.62,1.46,.3],pD:[-.36,.125,.2,0],pI:[.2,.2,.18,-.45]}),ct({p:[-.08,-.12],t:[-.2,-.25,.06],c:[-.15,.1],D:[.4,1.28,.26],I:[.56,1.36,.22]})],i.ahb=[ct({p:[-.1,-.22],t:[.72,.15,-.1],c:[.45,0],D:[.34,1.05,.1],I:[.36,1.06,.1],pD:[-.3,.125,.2,0],pI:[.16,.125,.2,0]})],i.hu=[ct({p:[-.06,-.06],t:[-.18,.1,.2],c:[-.1,.2],D:[.18,.98,.34],I:[.3,1.02,.34],eD:[-1,0,.3],eI:[-1,0,.3]},t)],i.at=[ct({p:[0,0],r:[-1.45,0,0],t:[-.1,0,0],c:[.3,0],D:[.3,1.7,.46],I:[.45,1.95,.4],pD:[.16,.28,.18,.2],pI:[.36,.52,.18,.2],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.vue=[ct({r:[-1.05,0,.15],t:[-.38,.2,.1],c:[-.45,.2],D:[.5,1.95,.48],I:[.62,1.66,.46],pD:[.4,.4,.22,.4],pI:[.62,.62,.2,.4],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.am=[ct({p:[-.05,-.12],t:[0,0,0],D:[.1,1.6,.62],I:[.3,1.6,.6]}),ct({p:[.26,-.24],t:[.62,.05,0],c:[-.35,0],D:[.96,1.4,.06],I:[.98,1.42,.06],pD:[-.52,.2,.18,.7],pI:[.46,.125,.2,0]}),ct({p:[.1,-.22],t:[.52,0,0],D:[.62,1.12,.14],I:[.64,1.14,.14]})],i.sup=[ct({p:[0,-.2],t:[.22,0,0],D:[.62,1.46,.08],I:[.66,1.48,.08],eD:[-.2,-1,.3],eI:[-.2,-1,.3]}),ct({p:[.02,.03],t:[-.22,0,0],c:[-.36,0],D:[.42,2.42,.14],I:[.44,2.42,.14],eD:[.2,0,1],eI:[.2,0,1]})],i.car=[ct({p:[-.06,0],t:[-.24,0,0],c:[-.1,0],D:[.02,2.36,.06],I:[.06,2.36,.06],eD:[.3,0,1],eI:[.3,0,1]}),ct({p:[.32,-.28],t:[.72,.05,0],c:[-.3,0],D:[.96,1.1,.03],I:[.98,1.1,.03],pD:[-.5,.19,.18,.6],pI:[.52,.125,.2,0]}),ct({p:[.24,-.22],t:[.58,.05,0],D:[.8,.92,.05],I:[.82,.92,.05],pD:[-.44,.18,.18,.5],pI:[.46,.125,.2,0]})],i.moo=[0,1,2,3].map(e=>ct({p:[0,-.03],t:[.1,-.15,0],c:[.12,0],D:[e%2?.3:-.12,1.18,.3],I:[e%2?-.08:.34,1.2,.28],pD:e<2?[-.36+.36*e,.125,.13,0]:[.28-.36*(e-2),.2,.13,.75],pI:e<2?[.28-.36*e,.2,.13,.75]:[-.36+.36*(e-2),.125,.13,0]},t)),i.sel=[ct({D:[.42,1.42,.12],I:[.4,1.1,.24]},t),ct({p:[.02,0],t:[-.1,.4,.06],c:[-.12,-.35],D:[.7,1.98,.06],I:[.1,1.05,.34],eD:[0,-1,.6]},t)],i.aud=[ct({D:[.3,1.62,.12],I:[.05,1.02,.34],eD:[.2,-1,.7],c:[.08,-.2]},t),ct({D:[.32,1.6,.12],I:[.3,1.3,.3],eD:[.2,-1,.7],c:[-.04,0]},t)],i.sil=[ct({D:[.26,1.76,-.05],I:[.06,1.02,.34],eD:[.2,-1,.8],c:[-.12,0]},t),ct({p:[.06,-.08],t:[.1,.45,0],D:[.98,1.66,-.08],I:[.02,1.04,.32]})],i.duc=[ct({t:[-.1,0,0],c:[-.35,0],D:[.02,2.46,.1],I:[.34,1.6,.12],eD:[.2,0,1]},t),ct({t:[-.02,0,0],c:[-.18,.2],D:[.26,1.62,-.02],I:[-.02,2.42,.12],eI:[.2,0,1]},t)],i.pan=[ct({p:[-.06,-.22],t:[.4,0,0],D:[-.1,1.12,.36],I:[-.06,1.14,.36]}),ct({p:[.44,.02],r:[-.2,0,0],t:[-.62,0,0],c:[.42,0],D:[-.62,1.28,.52],I:[-.6,1.3,.52],eD:[0,-.2,1],eI:[0,-.2,1],pD:[-.26,.22,.18,.9],pI:[.1,.3,.18,.8]}),ct({p:[.12,-.12],t:[-.1,0,0],D:[-.12,1.06,.36],I:[-.1,1.08,.36]})],i.cab=[ct({p:[-.18,-.14],t:[-.46,0,0],c:[-.4,0],D:[.22,1.06,.3],I:[.46,1.26,.26]}),ct({p:[.4,-.24],t:[1.12,0,0],c:[.3,0],D:[-.42,1.1,.4],I:[-.38,1.12,.4],eD:[-.5,.6,.8],eI:[-.5,.6,.8],pD:[-.54,.2,.18,.7],pI:[.44,.125,.2,0]}),ct({p:[.14,-.14],t:[.42,0,0],D:[.1,1.05,.3],I:[.44,1.2,.24]})],i.gol=[ct({p:[0,-.14],t:[.46,.1,0],c:[.22,0],D:[.46,1,.02],I:[.5,1.07,-.02]},t),ct({p:[-.04,-.1],t:[.1,-1.1,.05],c:[0,.7],D:[-.3,1.94,.16],I:[-.18,1.92,-.16],pD:[-.28,.125,.2,0],pI:[.28,.16,.18,.35]}),ct({p:[.04,-.16],t:[.48,.05,0],c:[.22,0],D:[.44,.96,.02],I:[.48,1.02,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]}),ct({p:[.14,-.06],t:[.1,.8,0],D:[.84,1.56,-.12],I:[.74,1.6,.1],pD:[-.3,.19,.2,.6],pI:[.3,.125,.18,0]}),ct({p:[.12,0],t:[-.12,1.25,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],eD:[.3,0,1],eI:[.3,0,1],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0]})],i.cam=[ct({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.88,.2],I:[.52,1.78,.02],eD:[.1,-1,.5]}),ct({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.86,.2],I:[.52,1.76,.02],eD:[.1,-1,.5]})],i.gri=[ct({p:[-.06,-.1],t:[-.3,0,0],c:[-.3,0],D:[-.12,1.34,.62],I:[0,1.36,.62]}),ct({p:[-.04,-.05],t:[-.46,0,0],c:[-.48,0],D:[-.16,1.62,.66],I:[-.1,1.64,.66]})],i.bur=[ct({p:[0,-.52],t:[.95,0,0],c:[-.5,0],D:[.44,.52,.18],I:[.46,.52,.18],pD:[-.3,.17,.2,.5],pI:[-.12,.14,.2,.3]}),ct({p:[0,.05],t:[-.14,0,0],c:[-.25,0],D:[.16,2.48,.12],I:[.14,2.48,.12],eD:[.1,0,1],eI:[.1,0,1],pD:[-.06,.1,.12,1],pI:[.1,.16,.12,.9]},t),ct({p:[0,-.42],t:[.62,0,0],c:[-.25,0],D:[.28,.86,.22],I:[.38,.92,.22]})],i.ket=[ct({p:[-.1,-.44],t:[.8,0,0],c:[-.45,0],D:[.06,1.02,-.06],I:[.06,1.02,-.06],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),ct({p:[.04,-.14],t:[.24,0,0],D:[.7,1.26,-.05],I:[.7,1.26,-.05],pD:[-.1,.125,.3,0],pI:[.14,.125,.3,0]}),ct({p:[.06,.02],t:[-.18,0,0],c:[-.3,0],D:[.4,2.4,-.05],I:[.4,2.4,-.05],eD:[.1,0,1],eI:[.1,0,1],pD:[-.1,.15,.28,.2],pI:[.14,.15,.28,.2]}),ct({p:[.06,-.12],t:[.2,0,0],D:[.8,1.46,-.05],I:[.8,1.46,-.05],pD:[-.16,.125,.28,0],pI:[.2,.125,.28,0]})],i.com=[ct({D:[.36,1.66,.06],I:[.36,1.3,.26],eD:[.2,-1,.8],c:[.1,0]},t),ct({D:[.4,1.58,.08],I:[.36,1.26,.26],eD:[.2,-1,.8],c:[-.04,0]},t)],i.dro=[ct({D:[.46,1.36,.07],I:[.48,1.36,.07],c:[.28,0],t:[.1,0,0]},t),ct({D:[.47,1.38,.07],I:[.47,1.34,.07],c:[.24,.05],t:[.08,0,0]},t)],i.moc=[ct({p:[-.12,-.16],t:[0,-1,0],c:[0,.5],D:[-.62,1.5,.4],I:[.5,1.5,.1],eD:[-.4,-.3,1]}),ct({p:[.3,-.22],t:[.36,.9,0],D:[1.02,1.44,-.18],I:[0,1.32,.32],pD:[-.5,.2,.18,.6],pI:[.52,.125,.2,0]}),ct({p:[.12,-.04],t:[-.05,.9,0],D:[.52,2.3,-.1],I:[-.06,1.24,.32],eD:[.3,0,1],pD:[-.3,.18,.18,.5]})],i.bas=[ct({p:[.1,-.18],t:[.3,.55,0],D:[.82,1.36,0],I:[.2,1.3,.18],pI:[.44,.125,.18,0]}),ct({p:[.1,-.18],t:[.3,-.55,0],D:[.16,1.28,.2],I:[.86,1.38,0],pI:[.44,.125,.18,0]})],i})();var i0=["p","r","t","c","D","I","pD","pI","eD","eI"],Kx=i0.map(i=>Ja[i].length),Ss=Kx.reduce((i,t)=>i+t,0),lu=(i,t)=>{let e=0;for(let n of i0)for(let s of i[n])t[e++]=s;return t},Qx=new Ts(0,1,0),Qd=Math.PI*2,Yi=()=>new le,Hr=Yi(),Za=Yi(),js=new Sn,di=dn(),Vr=dn(),t0=dn(),tv=dn(),ou=dn(),e0=dn();function cu(i,t,e,n){return ou.crossVectors(n,e).normalize(),e0.crossVectors(e,ou),i.makeBasis(e0,e,ou),i.setPosition(t),i}var hu=class{constructor(t){this.h=t;let e=a=>new Ts(a[0],a[1],a[2]);this.HO=e(t.ho),this.CA=e(t.ca),this.la=e(t.co).distanceTo(e(t.ho)),this.lb=e(t.mu).distanceTo(e(t.co)),this.lm=e(t.ma).distanceTo(e(t.mu)),this.pa=e(t.ro).distanceTo(e(t.ca)),this.pb=e(t.to).distanceTo(e(t.ro)),this.re=Array.from({length:16},Yi);let n=(a,o)=>[a[2],a[1],a[0]*o],s={p:[0,0],r:[0,0,0],t:[0,0,0],c:[0,0],D:[t.mu[2],t.mu[1],t.mu[0]],I:[t.mu[2],t.mu[1],t.mu[0]],pD:[t.to[2],t.to[1],t.to[0],0],pI:[t.to[2],t.to[1],t.to[0],0],eD:[-1,0,0],eI:[-1,0,0]},r=Array.from({length:16},Yi);this.arma(lu(s,new Float32Array(Ss)),r,0,0,1),r.forEach((a,o)=>this.re[o].copy(a).invert())}dos(t,e,n,s,r,a,o,c){di.subVectors(e,t);let l=di.length(),h=(n+s)*.999;l>h&&(di.multiplyScalar(h/l),l=h),l<.12&&(di.set(0,-.12,0),l=.12),c.copy(t).add(di),di.divideScalar(l);let d=(n*n-s*s+l*l)/(2*l),f=Math.sqrt(Math.max(0,n*n-d*d));Vr.copy(r).addScaledVector(di,-r.dot(di)),Vr.lengthSq()<1e-5&&Vr.set(0,0,1),Vr.normalize(),t0.copy(t).addScaledVector(di,d).addScaledVector(Vr,f);let u=tv.crossVectors(di,Vr).negate().normalize().clone(),m=t0.clone(),x=m.clone().sub(t).normalize(),g=c.clone().sub(m).normalize();return cu(a,t,x,u),cu(o,m,g,u),{N:u,w:g}}arma(t,e,n,s,r){let a=0,o=C=>{let R=t.subarray(a,a+C);return a+=C,R},c=o(2),l=o(3),h=o(3),d=o(2),f=o(3),u=o(3),m=o(4),x=o(4),g=o(3),p=o(3),v=Hr.clone().makeRotationFromEuler(js.set(l[0],l[1],l[2],"YXZ")),b=dn().set(0,1+c[1],c[0]),_=v.clone().setPosition(b.clone()).multiply(Za.makeTranslation(0,-1,0)),M=e[0];M.makeTranslation(0,1,0).multiply(Za.makeRotationFromEuler(js.set(h[0]*.28,h[1]*.3,h[2]*.3,"YXZ"))),M.premultiply(_);let S=e[1];S.makeTranslation(0,1.18,0).multiply(Za.makeRotationFromEuler(js.set(h[0],h[1],h[2],"YXZ"))),S.premultiply(_);let T=(C,R,F)=>dn().set(C,R-1.18,F).applyMatrix4(S),y=T(0,1.86,-.01),w=e[2];w.makeRotationFromEuler(js.set(h[0]*.3+d[0],h[1]*.18+d[1],h[2]*.35,"YXZ")),w.premultiply(v).setPosition(y);let E=(C,R,F)=>dn().set(F,R+c[1]*0,C).applyMatrix4(_);for(let[C,R,F,D]of[[-1,f,g,3],[1,u,p,6]]){let U=T(this.HO.x*C,this.HO.y,this.HO.z),k=E(R[0],R[1],R[2]*C);if(!r){let q=k.clone().sub(U),$=Math.min(1,q.length()/(this.la+this.lb));q.normalize(),U.addScaledVector(q,.055*$*$),U.y+=.05*Math.max(0,q.y)*$}let O=dn().set(F[2]*C,F[1],F[0]).transformDirection(v),L=dn(),H=this.dos(U,k,this.la,this.lb,O,e[D],e[D+1],L);cu(e[D+2],L,H.w,H.N)}for(let[C,R,F]of[[-1,m,9],[1,x,12]]){let D=dn().set(this.CA.x*C,this.CA.y-1,this.CA.z).applyMatrix4(M),U=dn().set(R[2]*C,R[1],R[0]);{let H=Math.min(1,2.5*(Math.abs(Math.sin(l[0]/2))+Math.abs(Math.sin(l[2]/2))));if(H>0||l[1]){let q=U.clone();q.y-=1,q.applyMatrix4(v).add(b),U.applyAxisAngle(Qx,l[1]),U.lerp(q,H)}}let k=dn().set(.22*C,0,1).transformDirection(v),O=dn(),L=this.dos(D,U,this.pa,this.pb,k,e[F],e[F+1],O);e[F+2].makeRotationFromEuler(js.set(R[3],C*.16*(r?0:1),0,"YXZ")),e[F+2].premultiply(v),e[F+2].setPosition(O)}return this.h.id==="mateo"?e[15].makeTranslation(0,.42,-.2).multiply(Za.makeRotationFromEuler(js.set(n*.5,0,s*.4))).premultiply(S):e[15].makeTranslation(0,.42,-.1).multiply(Za.makeRotationFromEuler(js.set(n,0,s))).premultiply(w),e}salida(t,e){for(let n=0;n<16;n++)e[n].multiplyMatrices(t[n],this.re[n]);return e}};function ev(i){let t={},e=new Ts(...i.ma),n=new Ts(i.ma[0]-i.mu[0],i.ma[1]-i.mu[1],i.ma[2]-i.mu[2]).normalize(),s=new Ts(0,0,1),r=new Ts().crossVectors(n,s),a=f=>{let u=Yi().makeBasis(r,n,s);return u.setPosition(e),f<0&&u.premultiply(Yi().makeScale(-1,1,1)),u},o=(f,u,m)=>{let x=[],g=[],p=[],v=[],b=[],_=a(u===5?-1:1),M=u===5;for(let[y,w,E]of m){let C=y.index?y.toNonIndexed():y;C.applyMatrix4(_);let R=new kt(w).convertLinearToSRGB(),F=C.attributes;for(let D=0;D<F.position.count;D+=3)for(let U of M?[0,2,1]:[0,1,2])x.push(F.position.getX(D+U),F.position.getY(D+U),F.position.getZ(D+U)),g.push(F.normal.getX(D+U),F.normal.getY(D+U),F.normal.getZ(D+U)),p.push(R.r,R.g,R.b),v.push(E),b.push(u,0,0,0)}let S=new ge;S.setAttribute("position",new Nt(x,3)),S.setAttribute("normal",new Nt(g,3)),S.setAttribute("tinta",new Nt(p,3)),S.setAttribute("mt",new Nt(v,1)),S.setAttribute("si",new ve(new Uint8Array(b),4));let T=new Uint8Array(b.length);for(let y=0;y<T.length;y+=4)T[y]=255;S.setAttribute("sw",new ve(T,4,!0)),t[f]=S},c=(f,u,m,x,g,p,v={})=>{let b=new an(f,u,m);return v.rx&&b.rotateX(v.rx),v.rz&&b.rotateZ(v.rz),b.translate(x,g,p),b},l=(f,u,m,x,g,p,v={})=>{let b=new Ve(u,f,m,v.n||14);return v.rx&&b.rotateX(v.rx),v.rz&&b.rotateZ(v.rz),b.translate(x,g,p),b},h=(f,u,m,x,g={})=>{let p=new Ye(f,16,12);return p.scale(g.sx||1,g.sy||1,g.sz||1),p.translate(u,m,x),p};o("tel",5,[[c(.035,.26,.15,-.02,.1,.1),"#1c1f28",3],[c(.012,.22,.125,-.042,.1,.1),"#7fe0b0",5]]),o("carp",5,[[c(.05,.52,.62,0,.2,.05),"#aeb6c4",3],[c(.054,.44,.54,0,.2,.05),"#2b3142",5],[c(.058,.05,.3,0,.32,.05),"#f0b43a",2]]),o("tarj",8,[[c(.012,.13,.2,-.02,.14,.02),"#ff8a1f",3],[c(.016,.03,.2,-.02,.17,.02),"#20222a",3]]);let d=(f,u,m)=>o(f,u,[[l(.27,.27,.022,-.02,.16,.1,{rz:1.57,n:22}),"#17171c",3],[l(.2,.2,.026,-.02,.16,.1,{rz:1.57,n:22}),"#2a2a32",2],[l(.1,.1,.032,-.02,.16,.1,{rz:1.57}),m,3]]);d("vin",5,"#ff4f86"),d("vin2",8,"#38c6f4"),o("almo",5,[[h(.34,0,.4,0,{sx:.48,sy:1.02,sz:.86}),"#f2efe8",0],[c(.1,.62,.52,0,.4,0),"#dfe6f2",0]]),o("hoja",5,[[c(.012,.34,.26,-.02,.18,.06),"#f6f2e6",0],[c(.016,.03,.18,-.02,.26,.06),"#5a6379",0],[c(.016,.03,.18,-.02,.18,.06),"#5a6379",0]]),o("claq",8,[[c(.4,.05,.34,0,.08,.1),"#20222a",0],[c(.42,.054,.07,0,.13,.1),"#f4f1e8",0]]),o("palo",5,[[l(.026,.026,.34,0,.05,.02,{rx:1.57}),"#20222a",2],[l(.013,.016,1.15,0,.05,.7,{rx:1.57}),"#dfe4ec",3],[c(.07,.17,.09,0,.11,1.28),"#c6ccd8",3]]),o("pesa",5,[[(()=>{let f=new ls(.115,.03,8,18);return f.rotateY(1.57),f.translate(0,.08,0),f})(),"#3a3d47",3],[h(.2,0,.32,0),"#2a2d36",3],[l(.115,.115,.402,0,.32,0,{rz:1.57}),"#e2562c",2]]),o("gall",5,[[l(.125,.125,.045,-.04,.06,.13,{rz:1.3}),"#d99a4a",2],...[[.03,.05],[-.05,.02],[0,-.06],[.06,-.03],[-.03,.08]].map(([f,u])=>[h(.02,-.065,.06+f,.13+u),"#4a2a18",2])]),o("ctrl",5,[[c(.1,.13,.36,-.05,.1,-.13),"#22252e",2],[c(.02,.2,.24,-.06,.24,-.13,{rz:.35}),"#58c8f0",5],[l(.008,.008,.24,-.02,.24,0),"#aeb6c4",3],[l(.008,.008,.24,-.02,.24,-.26),"#aeb6c4",3]]),o("camf",5,[[c(.24,.3,.44,-.12,.12,.06),"#22252e",2],[l(.09,.105,.24,-.12,.34,.1),"#14161c",3],[l(.085,.085,.02,-.12,.465,.1),"#7fc8f0",5],[c(.1,.14,.12,-.12,.1,.33),"#3a3f4c",2],[h(.022,-.25,.18,0),"#ff3b30",5]]),o("moch",5,[[h(.27,0,.34,0,{sx:.7,sy:1.05,sz:.95}),"#4e5640",0],[c(.1,.2,.3,-.17,.34,0),"#3a4130",0],[l(.02,.02,.2,0,.04,0,{rx:1.57}),"#14161d",2]]),o("espo",5,[[c(.12,.16,.24,0,.12,.03),"#ffd54a",0],...[[.05,.09],[-.03,0],[.02,-.06]].map(([f,u])=>[h(.05,.02,.2+f,.03+u),"#ffffff",4])]);for(let[f,u]of[["basD",5],["basI",8]])o(f,u,[[l(.024,.03,.22,0,.02,0),"#20222a",2],[l(.014,.016,1.1,0,.66,0),"#e23b34",3],[l(.045,.045,.012,0,1.1,0),"#20222a",2],[l(.012,.004,.1,0,1.25,0),"#cfd6e2",3]]);t.pt={};for(let[f,u,m,x,g]of[["palo",5,0,.11,1.24],["pesa",5,0,.34,0],["basD",5,0,1.1,0],["basI",8,0,1.1,0],["vin",5,0,.34,.14],["vin2",8,0,.34,.14],["almo",5,0,.62,0],["carp",5,0,.44,0],["moch",5,0,.5,0],["camf",5,-.12,.4,.1]])t.pt[f]=[u===5?0:1,new Ts(m,x,g).applyMatrix4(a(u===5?-1:1)),u];return t}var nv={car:["carp"],sel:["tel"],aud:["tel"],gol:["palo"],ket:["pesa"],com:["gall"],dro:["ctrl"],cam:["camf"],moc:["moch"],duc:["espo"],bas:["basD","basI"]},iv=()=>({...oe,lp:Xa,lc:kr,am:Gr,rl:qa}),Ka=class{constructor(t){this.esc=t,this.l={},this.f=[],this.n=0}static async carga(t,e){let n=await fetch(t+"cuerpos.json");if(!n.ok)throw new Error("cuerpos "+n.status);let s=await n.json();await Promise.all(e.map(async r=>{let a=await jx(s[r]);a.h.id=r,a.at=await new wa().loadAsync(t+r+".webp"),a.at.flipY=!1,a.at.colorSpace=Yn,a.at.anisotropy=4,a.hu=new hu(a.h),a.co=ev(a.h),a.pt=a.co.pt,delete a.co.pt,ru[r]=a}))}static hay(t){return!!ru[t]}crea(t,e){let n=ru[t],s=Array.from({length:16},Yi),r={...iv(),hu:{value:s},tin:{value:new ae},fl:{value:0},alf:{value:1},gro:{value:0},atl:{value:n.at}},a={...r,gro:{value:.85}},o=new me;o.matrixAutoUpdate=!1;let c=new Ce({uniforms:r,vertexShader:au,fragmentShader:Zx}),l=new Ce({uniforms:a,vertexShader:au,fragmentShader:Jx,side:_n}),h=new hs({depthPacking:Ba});h.onBeforeCompile=u=>{u.uniforms.hu=r.hu,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+n0).replace("#include <begin_vertex>","vec3 transformed=(piel()*vec4(position,1.)).xyz;")};let d=u=>{let m=new Zt(u,c),x=new Zt(u,l);m.frustumCulled=x.frustumCulled=!1,m.castShadow=!0,m.customDepthMaterial=h,m.renderOrder=5,x.renderOrder=5;let g=new me;return g.add(m,x),g};o.add(d(n.g));let f={};for(let u in n.co)f[u]=d(n.co[u]),f[u].visible=!1,o.add(f[u]);return this.esc.add(o),{id:t,m:n,g:o,u:r,hu:s,co:f,o:Array.from({length:16},Yi),q:lu(ct({}),new Float32Array(Ss)),ob:new Float32Array(Ss),of:new Float32Array(Ss),ov:new Float32Array(Ss),vq:new Float32Array(Ss),pu:[dn(),dn(),dn(),dn()],ex:0,ez:0,vx:0,vz:0,px:0,py:0,uso:0,nue:1}}empieza(){this.n++}pone(t,e,n,s,r,a,o){let c=this.l[t];c&&c.id!==e&&(this.esc.remove(c.g),c=null),c||(c=this.l[t]=this.crea(e)),c.uso=this.n,c.g.visible=!0;let l=a.po,h=Array.isArray(l)?$a[l[0]][Math.min(l[1],$a[l[0]].length-1)]:l;lu(h,c.ob);let d=a.clip||(Array.isArray(l)?l[0]+l[1]:"libre");if(a.k!==0)if(c.nue)c.of.fill(0),c.ov.fill(0),c.q.set(c.ob),c.nue=0,c.cv=d;else{if(c.cv!==d){c.cv=d;for(let w=0;w<Ss;w++){let E=c.q[w]-c.ob[w];w>1&&w<5&&(E-=Math.round(E/Qd)*Qd),c.of[w]=E,c.ov[w]=w>1&&w<5?0:ja(c.vq[w],-9,9)*.6}}let T=(a.k||22)*1.15,y=Math.exp(-T*o);for(let w=0;w<Ss;w++){let E=c.ov[w]+T*c.of[w],C=(c.of[w]+E*o)*y;c.ov[w]=(c.ov[w]-T*E*o)*y,c.of[w]=C;let R=c.ob[w]+C;o>0&&(c.vq[w]=c.vq[w]*.4+.6*(R-c.q[w])/o),c.q[w]=R}}let f=(n-c.px)*Math.sign(a.d||1),u=s-c.py;if(c.px=n,c.py=s,o>0&&Math.abs(f)<60&&Math.abs(u)<60&&c.uso2){o=Math.min(o,1/30);let T=ja(f*.05,-1,.55)-ja(u*.035,-.35,.9);c.vx+=((-T*.9-c.ex)*150-c.vx*11)*o,c.vz+=((Math.sin(oe.t.value*2.1+n)*.05-c.ez)*90-c.vz*8)*o,c.ex=ja(c.ex+c.vx*o,-1.1,.75),c.ez=ja(c.ez+c.vz*o,-.5,.5)}c.uso2=1;let m=a.vivo?Math.sin(oe.t.value*3.2+(a.fa||0)):0,x=c.q[1],g=c.q[9];c.q[1]+=m*.012;{let T=(a.r||a.gira||a.yaw!==void 0&&!a.pe?0:1)*Math.max(0,1-1.6*Math.abs(Math.sin(c.q[3]/2))-1.6*Math.abs(Math.sin(c.q[2]/2)));c.q[9]-=(.3+Math.max(0,(a.yaw||.8)-.8)*.75)*T*Math.sign(a.d||1)}c.m.hu.arma(c.q,c.o,c.ex,c.ez),c.q[1]=x,c.q[9]=g,a.sinm&&c.o[15].scale(di.set(.01,.01,.01)),c.m.hu.salida(c.o,c.hu);let p=uu*(a.s||1),v=a.sy||1,b=(a.yaw===void 0?.8:a.yaw)*(a.d===void 0?1:a.d)+(a.gira||0),_=c.g.matrix;if(_.makeScale(.94*p*Math.pow(v,-.5),1.04*p*v,.94*p*Math.pow(v,-.5)),_.premultiply(Hr.makeRotationY(b)),a.r){let T=(a.y0===void 0?1:a.y0)*p;_.premultiply(Hr.makeTranslation(0,-T,0)).premultiply(Hr.makeRotationZ(-a.r)).premultiply(Hr.makeTranslation(0,T,0))}if(_.premultiply(Hr.makeTranslation(n,s,r)),c.g.matrixWorldNeedsUpdate=!0,[5,8,11,14].forEach((T,y)=>c.pu[y].setFromMatrixPosition(c.o[T]).applyMatrix4(_)),a.lle)for(let T of a.lle){let y=c.m.pt[T];y&&c.pu[y[0]].copy(y[1]).applyMatrix4(c.hu[y[2]]).applyMatrix4(_)}let M=a.t;c.u.tin.value.set(M?M.r:0,M?M.g:0,M?M.b:0,M&&a.ta||0),c.u.fl.value=a.fl||0,c.u.alf.value=a.a===void 0?1:a.a;let S=a.lle||Array.isArray(l)&&nv[l[0]]||[];for(let T in c.co)c.co[T].visible=S.includes(T);return c}estela(t,e,n,s){let r=this.f.find(a=>a.t<=0);if(!r){if(this.f.length>=8)return;let a=Array.from({length:16},Yi),o=new Ce({uniforms:{...oe,hu:{value:a},tin:{value:new ae},gro:{value:.3}},vertexShader:au,fragmentShader:$x,transparent:!0,depthWrite:!1,blending:Ci,blendSrc:ei,blendDst:ei}),c=new Zt(t.m.g,o);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=4,this.esc.add(c),r={q:c,m:o,hu:a,t:0},this.f.push(r)}r.q.geometry=t.m.g,r.q.visible=!0,r.q.matrix.copy(t.g.matrix),r.q.matrix.elements[14]-=6,r.q.matrixWorldNeedsUpdate=!0,t.hu.forEach((a,o)=>r.hu[o].copy(a)),r.t=r.d=s,r.a=n,r.m.uniforms.tin.value.set(e.r,e.g,e.b,n)}termina(t){for(let e in this.l)this.l[e].uso!==this.n&&(this.l[e].g.visible=!1,this.l[e].nue=1);for(let e of this.f)e.t<=0||(e.t-=t,e.m.uniforms.tin.value.w=e.a*Math.max(0,e.t/e.d),e.t<=0&&(e.q.visible=!1))}vacia(){for(let t in this.l)this.l[t].g.visible=!1,this.l[t].nue=1;for(let t of this.f)t.t=0,t.q.visible=!1}};var s0=Math.PI*2,An=Math.sin,sv=Math.cos,Dn={pD:[-.5,.19,.18,.6],pI:[.54,.125,.2,0]},_e={pD:[-.38,.17,.18,.4],pI:[.44,.125,.17,0]},Le={pD:[-.3,.16,.21,.4],pI:[.28,.125,.19,0]},ze={pD:[-.18,.125,.3,0],pI:[.2,.125,.3,0]},$e={pD:[.18,.66,.12,.5],pI:[.26,.7,.12,.4]},Pi={pD:[-.14,.2,.14,.7],pI:[.2,.32,.14,.3]},Jn={pD:[-.06,.1,.1,1],pI:[.04,.13,.1,.95]},ws={pD:[-.08,.2,.18,.6],pI:[.1,.2,.18,.6]},lt=(i,t,e,n={})=>({D:[i,t,e],I:[i,t,e],...n}),z=(...i)=>Object.assign({},...i),rv={juanse:{x:["carp"],s1:["tel"],s4:["tel"],j1:["tarj"]},agus:{t:["vin"],d:["vin"],z:["vin","vin2"],s1:{n:["vin"],h:11}},nacho:{t:["almo"],y:["almo"],s1:{n:["hoja"],h:10},s4:["espo"]},benja:{j1:["palo"],j2:["palo"],j3:["palo"],t:["palo"],u:["palo"],d:["palo"],b:["palo"],x:["palo"],y:["palo"],z:["palo"],s1:["palo"],h:["camf"],n:["camf"],f:["camf"],a:["camf"],v:["camf"],s2:["camf"],s3:["camf"],s4:["claq"]},alfre:{u:["pesa"],v:["pesa"],x:["pesa"],y:["pesa"],z:["pesa"],s4:["pesa"],s1:{n:["gall"],h:26}},mateo:{j1:["basD","basI"],j2:["basD","basI"],j3:["basD","basI"],t:["basD","basI"],u:["basD","basI"],d:["basD","basI"],h:["basD","basI"],n:["basD","basI"],a:["basD","basI"],v:["basD","basI"],z:["basD","basI"],y:["basD","basI"],s2:["basD","basI"],s4:{n:["basD","basI"],h:99},x:["moch"],s1:["ctrl"],U:["ctrl"]}},xl=(i,t,e)=>{let n=(rv[i]||{})[t];return n?Array.isArray(n)?n:e<=n.h?n.n:[]:[]},r0=(i,t)=>{let e={j1:[{p:[-.02,-.14],t:[.08,.32,0],D:[.2,1.4,.16],I:[.34,1.52,-.22]},z({p:[.13,-.14],t:[.2,-.72,0],c:[0,.5],I:[.98,1.58,.02],D:[0,1.34,.3]},_e),z({p:[.12,-.13],t:[.16,-.94,.04],c:[0,.6],I:[.66,1.5,.48],D:[.02,1.34,.3]},_e)],j2:[{p:[0,-.15],t:[.1,-.74,0],c:[0,.4],D:[-.1,1.4,.46],I:[.34,1.44,.2]},z({p:[.19,-.16],t:[.24,.86,0],c:[0,-.5],D:[1.04,1.52,-.08],I:[-.04,1.3,.34]},_e),z({p:[.17,-.15],t:[.22,1.16,-.04],c:[0,-.6],D:[.64,1.3,-.44],I:[-.04,1.32,.32]},_e)],j3:[{p:[-.12,-.1],t:[-.48,0,.1],c:[-.5,0],D:[-.2,1.1,.42],I:[.06,1.12,.42]},z(lt(-.44,1.22,.42),{p:[.28,-.26],t:[1,0,-.1],c:[.42,0]},Dn),z(lt(-.4,1.16,.42),{p:[.26,-.28],t:[1.14,0,-.05],c:[.5,0]},Dn)],t:[{p:[-.06,-.16],t:[.06,1.05,0],c:[0,-.6],D:[.26,1.52,-.46],I:[.1,1.24,.38]},z({p:[.24,-.18],t:[.2,.18,0],c:[0,-.1],D:[1.08,1.5,.12],I:[-.2,1.3,.42]},Dn),z({p:[.22,-.16],t:[.12,-.66,0],c:[0,.4],D:[.34,1.52,.88],I:[-.16,1.34,.4]},Dn)],u:[z({p:[0,-.36],t:[.34,-.46,.08],D:[.06,.96,.28],I:[.34,1.18,.22]},Le),{p:[.04,.05],t:[-.16,.55,-.08],c:[-.42,0],D:[.2,2.58,0],I:[-.1,1.2,.4],pD:[-.12,.14,.14,.95],pI:[.32,.66,.12,.4],y:24},{p:[.03,.05],t:[-.12,.45,-.05],c:[-.36,0],D:[.16,2.44,.1],I:[-.08,1.22,.4],pD:[-.12,.14,.14,.95],pI:[.28,.52,.12,.4],y:26},z({p:[0,-.26],t:[.3,-.1,0],y:0},Le)],d:[z({p:[-.04,-.44],t:[.62,.8,0],c:[-.3,-.4],D:[.16,.66,-.34],I:[.1,1.1,.36]},Le),{p:[.08,-.48],t:[.8,.2,0],c:[-.42,-.1],D:[1.02,.34,.1],I:[-.16,1.1,.42],pD:[-.52,.2,.2,.7],pI:[.42,.125,.22,0]},{p:[.06,-.46],t:[.7,-.5,0],c:[-.35,.3],D:[.48,.36,.78],I:[-.12,1.12,.42],pD:[-.5,.2,.2,.7],pI:[.42,.125,.22,0]}],h:[z({p:[0,-.26],t:[.36,-.1,0],D:[0,1.3,.36],I:[.4,1.5,.2]},_e),z(lt(.14,2.5,.36),{r:[1.2,0,0],p:[0,.02],t:[-.16,0,0],c:[-.7,0],pD:[-.14,.15,.15,1.1],pI:[-.04,.24,.15,1.1],y:4}),z(lt(.1,2.46,.44),{r:[1.32,0,0],p:[0,-.1],t:[-.2,0,0],c:[-.75,0],pD:[-.1,.2,.16,1.1],pI:[-.08,.18,.16,1.1],y:-18}),z({p:[0,-.46],t:[.55,0,0],D:[.3,.8,.28],I:[.4,.9,.24],y:0},Le)],n:[z({r:[-.8,.7,0],p:[0,.02],D:[.1,1.6,.55],I:[.2,1.6,.55]},$e),{r:[-1.5,3,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]},{r:[-1.5,14.2,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]}],f:[z({r:[-.25,0,0],p:[0,.04],t:[.3,0,0],D:[.2,1.4,.36],I:[.3,1.42,.34]},$e),z(lt(-.16,1.72,.6),{r:[-1.18,0,0],p:[.04,.04],t:[.18,0,0],c:[.5,0],pD:[.14,.06,.08,-.3],pI:[.18,.07,.08,-.3]}),z(lt(-.1,1.64,.6),{r:[-1.1,0,0],p:[.04,.04],t:[.16,0,0],c:[.5,0],pD:[.16,.1,.09,-.2],pI:[.2,.11,.09,-.2]})],b:[z({t:[.42,.45,0],c:[.3,-.2],D:[.62,1.44,-.06],I:[.44,1.44,.2]},$e),z({p:[-.12,.02],t:[-.44,-.95,0],c:[-.5,-.75],D:[-.74,1.62,.3],I:[.34,1.34,.2],eD:[-1,.2,.1]},Pi),z({p:[-.12,.02],t:[-.38,-1,0],c:[-.4,-.8],D:[-.7,1.56,.34],I:[.32,1.32,.2],eD:[-1,.2,.1]},Pi)],a:[z(lt(.36,1.2,.2),{t:[.66,0,0],c:[.45,0]},$e),z(lt(.1,2.58,.22),{p:[0,.06],t:[-.34,0,0],c:[-.62,0],eD:[-.2,0,1],eI:[-.2,0,1]},Jn),z(lt(0,2.46,.42),{p:[0,.06],t:[-.26,0,0],c:[-.4,0],eD:[-.2,0,1],eI:[-.2,0,1]},Jn)],v:[z(lt(.06,2.52,.18),{p:[0,.06],t:[-.26,0,0],c:[-.1,0]},$e),z(lt(.38,.5,.12),{p:[0,.02],t:[.82,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]}),z(lt(.38,.48,.12),{p:[0,.02],t:[.84,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]})],x:[{p:[-.2,-.26],t:[-.02,-1.05,.08],c:[0,.7],D:[-.6,1.16,.4],I:[.6,1.52,.06],pD:[-.42,.125,.22,0],pI:[.32,.125,.18,-.1]},{p:[.38,-.26],t:[.38,1,0],c:[-.05,-.5],D:[1.12,1.52,-.24],I:[-.24,1.34,.38],pD:[-.56,.2,.18,.7],pI:[.6,.125,.2,0],pre:{D:[-.1,2.44,.4],t:[-.1,-.1,0],p:[.1,-.1]}},{p:[.34,-.24],t:[.44,1.26,-.05],c:[-.05,-.5],D:[.7,.96,-.44],I:[-.2,1.34,.36],pD:[-.52,.2,.18,.6],pI:[.58,.125,.2,0]}],y:[z({p:[0,-.46],t:[.62,-.2,0],c:[-.3,0],D:[.52,1,.1],I:[.26,1.44,.2]},ze),z(lt(.1,2.56,.3),{p:[0,.06],t:[-.24,0,0],c:[-.5,0],pD:[-.2,.44,.3,.8],pI:[-.1,.46,.3,.8],y:44}),z(lt(.04,2.5,.4),{p:[0,.06],t:[-.2,0,0],c:[-.46,0],pD:[-.2,.4,.3,.8],pI:[-.1,.42,.3,.8],y:56}),z({p:[0,-.3],t:[.34,0,0],y:0},ze)],z:[z({p:[0,-.34],t:[.34,-.8,0],D:[-.24,1.16,.5],I:[.36,1.2,.3]},ze),z(lt(.06,1.16,.96),{r:[0,2.6,0],p:[0,-.24],t:[.16,0,.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},ze),z(lt(.06,1.2,.96),{r:[0,12.2,0],p:[0,-.2],t:[.14,0,-.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},ze)],s1:[{p:[-.1,-.2],t:[.1,1.15,0],c:[0,-.6],D:[.2,1.4,-.5],I:[.1,1.24,.4],...Le},z({p:[.28,-.22],t:[.24,-.1,0],D:[1.06,1.54,.16],I:[-.24,1.3,.44]},Dn),z({p:[.24,-.18],t:[.12,-.86,0],c:[0,.5],D:[.36,1.62,.86],I:[-.18,1.34,.42]},Dn)],s2:[{p:[-.02,-.03],t:[-.1,-.1,0],c:[-.14,0],D:[.26,1.8,-.03],I:[.05,1.02,.34],eD:[.2,-1,.8]},z({p:[.14,-.12],t:[.18,.6,0],c:[0,-.4],D:[1.04,1.52,-.1],I:[0,1.04,.34]},_e),z({p:[.13,-.11],t:[.16,.56,0],c:[0,-.4],D:[1.02,1.58,-.08],I:[0,1.04,.34]},_e)],s3:[z({p:[0,-.4],t:[.5,-.6,0],D:[-.1,1,.5],I:[.34,1.1,.4]},Le),z(lt(0,1.76,.86),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},Jn),z(lt(0,1.66,.9),{r:[0,24.6,0],p:[0,.04],t:[.1,0,-.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},Jn)],s4:[z({p:[.04,-.34],t:[.56,.4,0],c:[-.25,-.3],D:[.56,.92,.04],I:[.1,1.72,.22],eI:[0,-1,.6]},ze),z({p:[0,-.1],t:[-.24,.1,0],c:[-.5,0],D:[.4,2.4,.3],I:[.26,1.8,.18],eI:[0,-1,.6]},ze),z({p:[0,-.2],t:[.2,.1,0],c:[.3,0],D:[.42,2.36,.32],I:[.26,1.76,.18],eI:[0,-1,.6]},ze),z({p:[0,-.1],t:[-.1,.05,0],c:[-.3,0],D:[.36,2.2,.34],I:[.28,1.6,.2]},ze)],U:h=>{let d=h<20?0:Math.abs(An((h-20)*.21));return i(h<18?z({p:[-.04,-.06],t:[-.12,.3,0],c:[-.1,-.3],D:[.4,1.7,.1],I:[.06,1.04,.34],eD:[0,-1,.5]},ws):h<70?z(lt(.16,2.44-.3*d,.4),{p:[0,-.04-.16*d],t:[-.1+.34*d,0,0],c:[-.4+.5*d,0],eD:[0,0,1],eI:[0,0,1]},ze):{})}},n=z(lt(-.42,1.24,.58),{t:[-.62,0,0],c:[.42,0],eD:[0,-.2,1],eI:[0,-.2,1]}),s={j1:[{p:[-.02,-.12],t:[.04,-.8,0],c:[0,.5],D:[-.24,1.66,.62],I:[.36,1.36,.22]},z({p:[.17,-.12],t:[.2,.82,0],c:[0,-.5],D:[1,1.68,-.04],I:[-.02,1.26,.38]},_e),z({p:[.16,-.12],t:[.2,1.14,0],c:[0,-.6],D:[.58,1.54,-.5],I:[-.02,1.26,.38]},_e)],j2:[{p:[.1,-.12],t:[.12,1.1,0],c:[0,-.6],D:[.46,1.56,-.5],I:[0,1.3,.36]},z({p:[.2,-.12],t:[.16,0,0],D:[1.04,1.62,.2],I:[-.1,1.26,.42]},_e),z({p:[.18,-.12],t:[.1,-.62,0],c:[0,.4],D:[.4,1.6,.82],I:[-.06,1.28,.4]},_e)],j3:[z(lt(-.1,1.14,.4),{p:[-.14,-.16],t:[.34,0,0],c:[.05,0]},Le),z(n,{p:[.46,-.02],pD:[-.26,.2,.2,.6],pI:[.24,.125,.2,0]}),z(n,{p:[.4,-.04],t:[-.5,0,0],pD:[-.24,.18,.2,.5],pI:[.26,.125,.2,0]})],t:[{p:[-.12,-.14],t:[0,-1.15,.06],c:[0,.8],D:[-.52,1.7,.3],I:[-.24,1.72,-.1],...Le},z({p:[.26,-.2],t:[.28,.72,0],c:[0,-.4],D:[.98,1.36,-.08],I:[.9,1.4,.14]},Dn),z({p:[.24,-.18],t:[.24,1.32,0],c:[0,-.8],D:[.42,1.12,-.58],I:[.5,1.16,.2]},Dn)],u:[z(lt(.34,1.44,.16),{p:[0,-.24],t:[.34,0,0],c:[.15,0]},ze),z(lt(-.02,2.52,.34),{p:[0,.06],t:[-.4,0,.08],c:[-.5,0],eD:[-.4,0,1],eI:[-.4,0,1]},ws),z(lt(-.12,2.4,.62),{p:[0,.05],t:[-.44,0,-.14],c:[-.54,0],eD:[-.4,0,1],eI:[-.4,0,1]},ws)],d:[z({p:[-.04,-.46],t:[.3,0,0],D:[-.2,.9,.36],I:[.2,1,.34]},Le),{r:[-1.34,0,0],p:[-.24,-.72],t:[.12,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.12,.14,.1,0]},{r:[-1.38,0,0],p:[-.24,-.74],t:[.1,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.1,.12,.1,0]},z({r:[-.3,0,0],p:[-.1,-.5],t:[.5,0,0],D:[-.2,.8,.4],I:[.2,1,.34]},Le)],h:[z(lt(.2,1.2,.36),{p:[0,-.32],t:[.72,0,0],c:[-.4,0]},_e),z(lt(.62,2.02,.34),{r:[.92,0,0],p:[.08,-.2],t:[.1,0,0],c:[-.62,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.3,.18,.16,1],pI:[.06,.28,.16,.9]}),z(lt(.66,1.92,.1),{r:[1.16,0,0],p:[.08,-.44],t:[.1,0,0],c:[-.7,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.26,.2,.18,1.1],pI:[0,.24,.18,1]}),z({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Le)],n:[z(lt(.4,1.24,.2),{t:[.4,0,0]},$e),z(lt(.46,.84,.08),{r:[2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]}),z(lt(.46,.84,.08),{r:[12.2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]})],f:[z(lt(.1,1.9,.5),{r:[.3,0,0],t:[-.2,0,0]},Pi),z(lt(.02,1.96,.86),{r:[1.34,0,0],p:[0,.04],t:[-.2,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),z(lt(-.02,1.9,.88),{r:[1.44,0,0],p:[0,.02],t:[-.24,0,0],c:[-.74,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.42,1.1],pI:[-.06,.14,.42,1.1]})],b:[z(lt(0,1.3,.44),{p:[.1,.04],t:[-.2,0,0]},Pi),z(lt(.62,1.2,.3),{p:[-.3,0],t:[1.06,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]}),z(lt(.6,1.18,.3),{p:[-.3,0],t:[1.04,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]})],a:[z(lt(.1,1.7,.6),{t:[-.52,0,0],c:[-.42,0]},$e),z(lt(-.36,1.16,.5),{p:[.04,.1],t:[.3,0,0],c:[-.3,0],y:8},Jn),z(lt(-.3,1.2,.52),{p:[.04,.08],t:[.44,0,0],c:[-.1,0],y:6},Jn)],v:[z(lt(.2,1.8,.5),{p:[0,.06],t:[.2,0,0]},$e),z(lt(0,2.1,.66),{p:[0,-.08],t:[-.06,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.84,.22,-.2],pI:[.8,.88,.22,-.2]}),z(lt(0,2.16,.62),{p:[0,-.08],t:[-.02,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.8,.22,-.2],pI:[.8,.84,.22,-.2]})],x:[z(lt(-.06,1.14,.5),{p:[-.28,-.16],t:[-.62,0,0],c:[-.46,0],pD:[-.4,.125,.24,0],pI:[.26,.18,.2,-.3]}),z(lt(-.5,1.16,.42),{p:[.48,-.28],t:[1.2,0,0],c:[.34,0],pD:[-.58,.2,.18,.7],pI:[.54,.125,.2,0]}),z(lt(-.46,1.12,.42),{p:[.44,-.3],t:[1.28,0,0],c:[.38,0],pD:[-.54,.2,.18,.7],pI:[.54,.125,.2,0]})],y:[z({p:[-.02,-.48],t:[.8,-.4,0],c:[-.4,.2],D:[-.2,.62,.24],I:[-.02,.64,.06]},ze),z({p:[.06,.04],t:[-.24,.4,0],c:[-.46,-.1],D:[.5,2.36,.02],I:[.42,2.36,.16],y:14},ws),z({p:[.04,.04],t:[-.42,.6,0],c:[-.4,-.2],D:[-.1,2.4,-.04],I:[-.06,2.34,.22],y:10},ws)],z:[{p:[-.1,-.1],t:[.1,0,.42],c:[0,-.1],D:[.24,1.02,.52],I:[.24,1.02,.52],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[-.02,.125,.1,0],pI:[.1,.92,.9,0]},z(lt(.3,.92,.52),{p:[0,-.46],t:[.52,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]}),z(lt(.3,.9,.52),{p:[0,-.48],t:[.54,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]})],s1:[{p:[-.06,-.1],t:[0,-.7,0],c:[0,.4],D:[-.1,1.84,.44],I:[.46,1.4,.16],...Le},z({p:[.2,-.14],t:[.2,.6,0],c:[0,-.3],D:[1.04,1.56,-.04],I:[.1,1.1,.4]},_e),z({p:[.18,-.12],t:[.16,.9,0],c:[0,-.4],D:[.76,1.3,-.26],I:[.1,1.1,.4]},_e)],s2:[z(lt(-.1,1.12,.4),{p:[-.04,-.42],t:[.5,0,0]},Le),z(n,{r:[.2,0,0],p:[.3,.04],pD:[-.3,.24,.2,1],pI:[-.1,.36,.2,.9]}),z(lt(0,1.94,.84),{r:[1.3,0,0],p:[.04,-.1],t:[-.24,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),z({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Le)],s3:[z(lt(-.1,.92,.44),{p:[0,-.46],t:[.56,0,0],c:[-.2,0]},Le),z(lt(0,.96,.24),{r:[0,1.6,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},Jn),z(lt(0,.96,.24),{r:[0,18.4,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},Jn)],s4:h=>{let d=An(h*.42),f=sv(h*.42),u=h<30;return i(z(u?{D:[.1+.1*d,2.36+.1*f,.1],I:[.36+.05*f,1.52+.16*d,-.04],eD:[-.2,0,1],c:[-.28,.12*d]}:{D:[.36+.04*f,1.4+.22*d,-.1],I:[.02+.1*d,2.34+.1*f,.1],eI:[-.2,0,1],c:[-.22,.12*d]},{p:[0,-.05+.02*f],t:[-.04,.14*d,.06*f],pD:[-.06,.125,.17,0],pI:[.08,.125+.03*Math.max(0,d),.17,0]}))},U:h=>{let d=Math.max(0,h-18)/9,f=d%1,u=Math.min(1,f*2.6),m=u*u*(3-2*u);return h<14?i(z({p:[-.02,-.02],t:[-.1,.1,0],c:[-.1,-.2],D:[.34,1.7,.06],I:[.34,1.4,.14],eD:[0,-1,.5]},ws)):h>86?i({}):i(z({p:[.04,-.08],t:[.06,.7-1.1*m*(1-Math.max(0,f-.6)*2.5),0],c:[-.08,-.3],D:[.8,1.86-.2*m,-.4+1.2*m*(1-Math.max(0,f-.6)*2.5)],I:[.14,1.06,.36]},_e))}},r=(h,d=3.6,f=1.62)=>u=>{let m=t(u*f/60,d,0);return{...m,...h(u,m)}},a={j1:[{p:[-.02,-.1],t:[0,-.3,0],D:[.12,2.12,.14],I:[.16,2.02,.06]},z({p:[.15,-.14],t:[.32,.34,0],D:[.78,1.18,0],I:[.74,1.24,.08]},_e),z({p:[.15,-.15],t:[.4,.4,0],D:[.62,.96,0],I:[.6,1.02,.08]},_e)],j2:[{p:[.06,-.18],t:[.44,.3,0],D:[.4,.9,.1],I:[.4,.94,.12]},z({p:[.18,-.12],t:[.1,.62,0],D:[.92,1.52,-.04],I:[.82,1.5,.1]},_e),z({p:[.16,-.08],t:[-.04,.8,0],D:[.66,2,-.1],I:[.56,1.94,.1]},_e)],j3:[{p:[-.05,-.12],t:[.14,-1.05,0],c:[0,.7],D:[-.3,1.84,.2],I:[-.18,1.84,-.12],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.3]},z({p:[.08,-.18],t:[.5,.2,0],c:[.1,-.1],D:[.56,.92,0],I:[.58,.98,0]},_e),z({p:[.16,-.02],t:[-.08,1.1,0],c:[-.05,-.6],D:[.44,2.16,-.2],I:[.3,2.08,.16],pD:[-.3,.21,.2,.8],pI:[.34,.125,.18,0]})],t:[{p:[-.08,-.12],t:[.1,-1.25,.05],c:[0,.9],D:[-.42,1.86,.24],I:[-.28,1.86,-.14],pD:[-.32,.125,.21,0],pI:[.26,.18,.18,.35]},z({p:[.16,-.18],t:[.46,.34,0],c:[.05,-.2],D:[.68,.98,0],I:[.7,1.04,.02]},Dn),z({p:[.22,-.04],t:[-.06,1.34,-.05],c:[-.05,-.9],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.36,.22,.2,.85],pI:[.4,.125,.18,0]})],u:[z({p:[-.02,-.38],t:[.62,-.7,0],c:[-.1,.4],D:[-.22,.8,.18],I:[-.04,.8,.02]},Le),{p:[.1,0],t:[-.1,.5,0],c:[-.4,-.2],D:[.72,1.98,-.04],I:[.66,1.94,.1],pD:[-.28,.2,.19,.7],pI:[.32,.125,.18,0]},{p:[.08,.02],t:[-.3,.9,0],c:[-.44,-.5],D:[.02,2.44,-.1],I:[.04,2.34,.2],pD:[-.26,.21,.19,.8],pI:[.3,.125,.18,0]}],d:[z({p:[-.06,-.42],t:[.74,-.5,0],c:[-.2,.3],D:[-.06,.72,.2],I:[.06,.72,.06]},ze),{p:[.04,-.46],t:[.8,.24,0],c:[-.3,-.1],D:[.66,.58,.02],I:[.64,.64,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]},{p:[.05,-.44],t:[.74,.5,0],c:[-.34,-.2],D:[.86,.78,-.06],I:[.82,.84,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]}],h:r((h,d)=>({p:[.08,d.p[1]-.1],t:[.46,.46,0],c:[-.28,-.3],D:[.74+.05*An(h*.9),1.62,.06],I:[.7,1.44,.12]})),n:[z({r:[0,.6,0],p:[0,.02],D:[.36,1.6,.2],I:[.44,1.5,.14]},$e),z({r:[0,2.6,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},Pi),z({r:[0,12,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},Pi)],f:[z({p:[-.06,.02],t:[-.1,-.5,0],c:[0,.3],D:[-.02,1.6,.34],I:[.2,1.46,.22]},$e),{r:[.34,0,0],p:[.06,.04],t:[.2,.55,0],c:[-.3,-.3],D:[1.02,1.76,-.02],I:[.94,1.66,.1],pD:[-.52,.34,.13,1.1],pI:[-.06,.56,.12,1]},{r:[.36,0,0],p:[.06,.04],t:[.2,.6,0],c:[-.3,-.3],D:[1.06,1.76,-.04],I:[.98,1.66,.08],pD:[-.54,.34,.13,1.1],pI:[-.08,.54,.12,1]}],b:[z({t:[.1,.6,0],c:[0,-.1],D:[.4,1.96,-.1],I:[.42,1.5,.16]},$e),z({p:[-.08,.02],t:[-.1,-1.2,0],c:[0,-.8],D:[-.84,1.42,.36],I:[.3,1.44,.24],eD:[-.2,.4,1]},Pi),z({p:[-.08,.02],t:[-.04,-1.3,0],c:[0,-.8],D:[-.8,1.02,.36],I:[.3,1.42,.24],eD:[-.2,.4,1]},Pi)],a:[z({p:[0,-.02],t:[.36,0,0],D:[.36,1.3,.14],I:[.4,1.24,.16]},$e),z({p:[0,.08],t:[-.18,.1,0],c:[-.5,0],D:[.16,2.56,.05],I:[.2,2.34,.16],eD:[.1,0,1],eI:[.1,0,1]},Jn),z({p:[0,.08],t:[-.2,.1,0],c:[-.5,0],D:[.1,2.54,.06],I:[.14,2.32,.17],eD:[.1,0,1],eI:[.1,0,1]},Jn)],v:[z({p:[0,.08],t:[-.2,0,0],D:[.16,2.4,.08],I:[.2,2.24,.16]},$e),{p:[0,.04],t:[.86,0,0],c:[-.2,0],D:[.34,.52,.06],I:[.4,.66,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]},{p:[0,.04],t:[.88,0,0],c:[-.2,0],D:[.34,.5,.06],I:[.4,.64,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]}],x:[{p:[-.1,-.12],t:[.08,-1.38,.06],c:[0,1],D:[-.46,1.92,.22],I:[-.32,1.92,-.18],pD:[-.32,.125,.22,0],pI:[.26,.2,.18,.5]},z({p:[.2,-.22],t:[.52,.3,0],c:[.05,-.1],D:[.7,.94,0],I:[.72,1,.02]},Dn),{r:[0,1.5,0],p:[.12,-.02],t:[-.06,1.3,-.05],c:[-.05,-.6],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.1,.2,.2,.7],pI:[.24,.125,.18,0]},{r:[0,5.4,0],p:[.02,-.08],t:[0,.5,0],D:[.4,1.9,0],I:[.36,1.8,.1],pD:[-.14,.16,.18,.3],pI:[.18,.125,.18,0]}],y:[z({p:[-.02,-.48],t:[.76,-.8,0],c:[-.1,.5],D:[-.3,.7,.2],I:[-.12,.7,.02]},ze),{r:[0,.8,0],p:[.06,.04],t:[-.1,.5,0],c:[-.46,-.2],D:[.62,2.2,-.04],I:[.56,2.14,.1],pD:[-.14,.18,.14,.9],pI:[.3,.7,.12,.4],y:28},{r:[0,4.6,0],p:[.04,.04],t:[-.26,.7,0],c:[-.44,-.3],D:[.06,2.48,-.1],I:[.08,2.38,.2],pD:[-.14,.18,.14,.9],pI:[.26,.6,.12,.4],y:44},z({r:[0,6.28,0],p:[0,-.28],t:[.3,0,0],D:[.4,1.1,.1],I:[.42,1.14,.12],y:0},Le)],z:[z({p:[-.04,-.44],t:[.6,-.8,0],c:[-.2,.4],D:[-.2,.8,.3],I:[-.02,.8,.1]},ze),{r:[0,2.4,0],p:[0,-.46],t:[.62,.2,0],c:[-.3,0],D:[.76,.8,.02],I:[.74,.86,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]},{r:[0,12,0],p:[0,-.42],t:[.56,.2,0],c:[-.3,0],D:[.78,.86,.02],I:[.76,.92,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]}],s1:[{p:[-.06,-.1],t:[.1,-1.2,.05],c:[0,.8],D:[-.36,1.98,.18],I:[-.22,1.96,-.18],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.4],u:8},{p:[.06,-.17],t:[.5,.1,0],c:[.2,0],D:[.48,.94,.02],I:[.52,1,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]},{p:[.12,0],t:[-.12,1.26,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0],u:20}],s2:r((h,d)=>({p:[.1,d.p[1]-.06],t:[.4,.4+.1*An(h*.5),0],c:[-.22,-.3],D:[.8+.1*Math.max(0,An(h*.9)),1.66,.06],I:[.74+.1*Math.max(0,An(h*.9)),1.46,.12]})),s3:[z({p:[0,-.42],t:[.5,-.4,0],D:[.3,1.1,.2],I:[.4,1.1,.16]},Le),z({r:[0,2.4,0],p:[0,.06],t:[-.06,.3,0],c:[-.2,-.2],D:[.78,2.1,.04],I:[.7,1.94,.14]},Jn),z({r:[0,24,0],p:[0,.06],t:[.1,.3,0],c:[-0,-.2],D:[.88,1.7,.04],I:[.8,1.56,.14]},Jn)],s4:[{p:[-.04,-.06],t:[-.16,.1,0],c:[-.1,-.1],D:[.66,2.16,.16],I:[.62,1.14,.14],eD:[0,-.2,1]},z({p:[.1,-.14],t:[.16,.1,0],c:[-.1,-.1],D:[.8,1.56,.1],I:[.78,1.38,.1]},_e),z({p:[.1,-.13],t:[.1,.1,0],c:[-.24,-.1],D:[.78,1.6,.1],I:[.76,1.4,.1]},_e)],U:h=>{if(h<20){let f=Math.min(1,h/14);return i(z(lt(-.1-.1*f,1.3+.1*f,.5+.1*f),{p:[-.1*f,-.06-.12*f],t:[-.36*f,0,0],c:[-.3*f,0]},Le))}if(h>64)return i({});let d=An(h*2.4)*.02;return i(z(lt(-.22+d,1.36,.72),{p:[.16+d,-.2],t:[.46,d*2,0],c:[-.66,d*3],eD:[-.4,-.2,1],eI:[-.4,-.2,1]},Dn))}},o={j1:[{p:[-.02,-.13],t:[.1,.1,0],D:[.3,1.52,.1],I:[.26,1.5,.12]},z({p:[.14,-.13],t:[.18,-.66,0],c:[0,.5],I:[1,1.66,-.06],D:[.22,1.56,.1]},_e),{p:[.06,-.12],t:[.14,-.42,0],c:[0,.3],I:[.6,1.56,.04],D:[.26,1.54,.1]}],j2:[{p:[-.02,-.16],t:[.12,-.8,0],c:[0,.5],D:[-.1,1.46,.36],I:[.3,1.56,.1]},z({p:[.2,-.16],t:[.26,.92,0],c:[0,-.6],D:[1,1.66,-.22],I:[.2,1.56,.1],eD:[-.2,.3,1]},_e),z({p:[.18,-.15],t:[.22,1.14,0],c:[0,-.6],D:[.74,1.6,-.44],I:[.2,1.54,.1],eD:[-.2,.3,1]},_e)],j3:[{p:[-.04,-.14],t:[.22,-.3,0],D:[.6,1.66,.12],I:[.66,1.66,.12],...Le},{p:[.24,.05],t:[-.26,.34,0],c:[.1,-.3],D:[.26,1.16,.22],I:[.34,1.18,.2],pD:[.5,1.1,.06,1.1],pI:[-.06,.18,.12,.5]},{p:[.22,.04],t:[-.2,.3,0],c:[.1,-.3],D:[.28,1.2,.22],I:[.36,1.22,.2],pD:[.46,1.02,.07,1],pI:[-.05,.17,.12,.45]}],t:[{p:[-.08,-.02],t:[-.04,.3,0],c:[0,-.2],D:[.2,1.4,.26],I:[.4,1.46,.22],pD:[.4,1.14,.08,.2],pI:[-.02,.125,.13,0]},{p:[.16,0],t:[-.42,.24,0],c:[.28,-.1],D:[-.26,1.28,.44],I:[.1,1.4,.42],pD:[1.16,1.18,.02,-.6],pI:[-.1,.16,.13,.35]},{p:[.15,0],t:[-.38,.24,0],c:[.26,-.1],D:[-.24,1.28,.44],I:[.12,1.4,.42],pD:[1.12,1.14,.02,-.55],pI:[-.08,.15,.13,.3]}],u:[{p:[-.06,-.42],t:[.86,-.1,0],c:[-.45,0],D:[.02,.76,0],I:[.3,1.26,.46],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]},z({p:[.04,.02],t:[-.1,.3,0],c:[-.3,0],D:[.54,2.22,.02],I:[-.1,1.24,.52]},ze),z({p:[.02,0],t:[-.14,.2,0],c:[-.3,0],D:[.1,2.52,.06],I:[-.06,1.4,.62]},ze)],d:[z({p:[-.04,-.36],t:[.4,-.8,0],c:[0,.4],D:[-.3,1.1,.36],I:[.46,1.24,.1]},Le),{p:[.32,-.52],t:[.72,.64,0],c:[-.42,-.4],D:[1.06,.52,-.04],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]},{p:[.32,-.52],t:[.72,.72,0],c:[-.42,-.4],D:[1.02,.5,-.08],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]}],h:r((h,d)=>({p:[.12,d.p[1]-.16],t:[.86,d.t[1]*.4,0],c:[-.6,0],D:[1,1.24,.18],I:[1,1.24,.18]}),2.9,1.9),n:[z(lt(.4,1.1,.1),{r:[0,.2,0],p:[0,.02],t:[.6,0,0],c:[.2,0]},$e),{r:[0,.35,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.14,.86],I:[0,2.14,.86],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.34,.92,.2],pI:[.04,.34,.92,.2]},{r:[0,-.25,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.1,.9],I:[0,2.1,.9],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.36,.9,.2],pI:[.04,.36,.9,.2]}],f:[z({p:[-.04,0],t:[.24,-.4,0],D:[.5,1.6,.16],I:[.6,1.64,.12]},$e),{r:[.12,0,0],p:[.12,.06],t:[-.12,.44,0],c:[0,-.3],D:[-.1,1.1,.36],I:[.52,1.76,.12],pD:[.54,1.14,.05,1.1],pI:[-.5,.36,.13,1.2]},{r:[.14,0,0],p:[.12,.06],t:[-.1,.44,0],c:[0,-.3],D:[-.12,1.1,.36],I:[.5,1.74,.12],pD:[.52,1.1,.05,1.1],pI:[-.5,.36,.13,1.2]}],b:[z({r:[.3,0,0],t:[.4,0,0],D:[.4,1.4,.22],I:[.46,1.42,.2]},$e),{r:[.78,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.6,.3],I:[.56,1.7,.24],pD:[-.72,.48,.06,.7],pI:[.24,.56,.13,.9]},{r:[.8,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.58,.3],I:[.54,1.68,.24],pD:[-.7,.46,.06,.7],pI:[.24,.56,.13,.9]}],a:[z(lt(.1,2.5,.26),{p:[0,.04],t:[-.2,0,0],c:[-.2,0],pD:[-.3,.26,.12,1],pI:[-.26,.28,.12,1]}),z(lt(.2,2.5,.26),{r:[-.62,0,0],p:[0,.06],t:[.2,0,0],c:[.1,0],pD:[.86,1.54,.08,-.4],pI:[.88,1.56,.08,-.4]}),z(lt(.2,2.46,.26),{r:[-.7,0,0],p:[0,.06],t:[.24,0,0],c:[.1,0],pD:[.86,1.5,.08,-.4],pI:[.88,1.52,.08,-.4]})],v:[z(lt(.1,2.46,-.04),{p:[0,.08],t:[-.24,0,0],eD:[.1,0,1],eI:[.1,0,1]},$e),z(lt(.34,.56,-.04),{p:[0,.02],t:[.8,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]}),z(lt(.34,.54,-.04),{p:[0,.02],t:[.82,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]})],x:[z(lt(0,.9,-.05),{p:[-.12,-.46],t:[.94,0,0],c:[-.55,0],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),z(lt(1,1.44,-.05),{p:[.14,-.06],t:[0,0,0],c:[-.1,0],pD:[-.2,.14,.3,.2],pI:[.24,.125,.3,0]}),z(lt(.64,2.2,-.05),{p:[.12,.02],t:[-.26,0,0],c:[-.3,0],pD:[-.2,.2,.28,.5],pI:[.24,.125,.28,0]})],y:[z(lt(0,.86,-.05),{p:[-.1,-.52],t:[1,0,0],c:[-.55,0]},ze),z(lt(.42,2.38,-.05),{p:[.02,.06],t:[-.2,0,0],c:[-.42,0],pD:[-.1,.12,.26,.9],pI:[.06,.14,.26,.9],y:20}),z(lt(.14,2.56,-.05),{p:[0,.06],t:[-.24,0,0],c:[-.42,0],pD:[-.1,.14,.34,.8],pI:[.06,.16,.34,.8],y:36}),z(lt(.62,1.1,-.05),{p:[0,-.34],t:[.44,0,0],y:0},ze)],z:[z(lt(-.1,.96,.1),{p:[-.06,-.38],t:[.6,-.8,0],c:[-.2,.4]},ze),z(lt(.96,1.18,-.05),{r:[0,2.2,0],p:[-.14,-.2],t:[-.16,0,0],c:[0,0]},ze),z(lt(.96,1.24,-.05),{r:[0,12.1,0],p:[-.14,-.16],t:[-.18,0,0],c:[0,0]},ze)],s1:h=>{if(h<20){let d=Math.min(1,h/8);return i({p:[0,-.02],t:[-.04,.1,0],c:[.02,-.2],D:[.36,1.5+.22*d,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}if(h<27){let d=An(h*1.5);return i({p:[0,-.03],t:[0,.1,0],c:[.04+.08*d,-.1],D:[.34,1.7,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}return h>38?i({}):i(z(lt(.06,2.04,.44),{p:[0,-.02],t:[-.12,0,0],c:[-.12,-.2],eD:[-.3,.1,1],eI:[-.3,.1,1]},ze))},s2:r((h,d)=>{let f=An(h*.9),u=Math.max(0,f),m=Math.max(0,-f);return{p:[.08,d.p[1]-.05],t:[.36,f*.55,0],c:[-.2,-f*.4],D:[.3+.74*u,1.58+.08*u,.1-.16*u],I:[.3+.74*m,1.58+.08*m,.1-.16*m]}}),s3:[z(lt(.56,1.4,.2),{r:[1,0,0],p:[0,-.56],t:[.1,0,0],c:[-.5,0],pD:[-.1,.16,.18,1],pI:[-.06,.16,.18,1]}),z(lt(.16,2.54,.06),{p:[0,.06],t:[-.16,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1]},Jn),z(lt(.1,2.56,.04),{p:[0,.06],t:[-.18,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.22,.4,.18,1.1],pI:[-.12,.42,.18,1.1]})],s4:[z(lt(.3,2.46,-.05),{p:[0,.03],t:[-.2,0,0],c:[-.3,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.12,.2,.28,.5],pI:[.16,.2,.28,.5],u:10}),z(lt(.62,.66,-.05),{p:[-.06,-.52],t:[.76,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]}),z(lt(.62,.62,-.05),{p:[-.06,-.54],t:[.78,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]})],U:h=>{if(h<16)return i(z({p:[-.03,-.03],t:[-.12,-.1,0],c:[-.16,0],D:[.26,1.8,-.03],I:[.26,1.8,-.03],eD:[.2,-1,.8],eI:[.2,-1,.8]},ws));if(h<21)return i(z({p:[-.1,-.12],t:[-.1,-.9,0],c:[0,.6],D:[-.2,2.3,.4],I:[.4,1.4,.2]},Le));if(h>72)return i({});let d=h>34?An((h-34)*.35)*.16:0;return i(z({p:[.26,-.22],t:[.3,.8,0],c:[-.1,-.5],D:[1.06,1.62+d,-.14],I:[-.06,1.08,.36]},Dn))}},c={p:[0,-.02],t:[0,0,0],c:[0,0],D:[0,1.6,.98],I:[0,1.6,.98],eD:[-.3,0,1],eI:[-.3,0,1],pD:[0,.125,.17,0],pI:[0,.125,.17,0]},l={j1:[{p:[-.02,-.13],t:[.1,-.5,0],c:[0,.3],D:[-.14,1.36,.3],I:[.44,1.3,.2]},z({p:[.16,-.14],t:[.2,.66,0],c:[0,-.4],D:[.86,1.5,-.02],I:[.1,1.26,.34]},_e),z({p:[.1,-.13],t:[.16,.4,0],c:[0,-.3],D:[.52,1.46,.06],I:[.2,1.28,.3]},_e)],j2:[{p:[.04,-.13],t:[.12,.5,0],c:[0,-.3],I:[-.08,1.36,.3],D:[.44,1.34,.16]},z({p:[.2,-.14],t:[.2,-.66,0],c:[0,.4],I:[.88,1.5,-.02],D:[.1,1.26,.34]},_e),z({p:[.14,-.13],t:[.16,-.4,0],c:[0,.3],I:[.54,1.46,.06],D:[.2,1.28,.3]},_e)],j3:[z(lt(.06,2.06,.62),{p:[-.06,-.08],t:[-.2,0,0]},Le),z(lt(.72,1.4,-.18),{p:[.2,-.18],t:[.38,0,0],c:[-.1,0]},_e),z(lt(.34,.98,-.34),{p:[.2,-.2],t:[.5,0,0],c:[-.2,0]},_e)],t:[z(lt(-.16,1.36,.34),{p:[-.14,-.2],t:[.06,0,0]},Le),z(lt(.88,1.48,.08),{p:[.36,-.26],t:[.4,0,0],c:[-.2,0]},Dn),z(lt(.84,1.46,.09),{p:[.35,-.25],t:[.38,0,0],c:[-.2,0]},Dn)],u:[z(lt(.3,1,.3),{p:[0,-.38],t:[.44,0,0]},Le),z(lt(.14,2.52,.24),{p:[.02,.05],t:[-.18,0,0],c:[-.36,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:16}),z(lt(.06,2.44,.44),{p:[.02,.05],t:[-.16,0,0],c:[-.32,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:18}),z({p:[0,-.22],t:[.24,0,0],y:0},Le)],d:[z({p:[-.04,-.46],t:[.52,-.9,0],c:[-.2,.5],D:[-.3,.86,.48],I:[.3,1.16,.3]},Le),{p:[.1,-.48],t:[.72,.36,0],c:[-.35,-.2],D:[.76,.56,.04],I:[-.1,1.2,.44],pD:[-.5,.2,.2,.6],pI:[.4,.125,.22,0]},{p:[.08,-.46],t:[.66,1.1,0],c:[-.3,-.6],D:[.36,.56,-.5],I:[-.1,1.22,.44],pD:[-.48,.2,.2,.6],pI:[.4,.125,.22,0]}],h:h=>i(h>26?{}:z(lt(-.26,1.04+.03*An(h*.5),.34),{p:[-.04,-.44+.02*An(h*.7)],t:[.84,.14*An(h*.22),.1*An(h*.22)],c:[-.62,0],eD:[-1,.4,.4],eI:[-1,.4,.4],pD:[.02,.125,.14,0],pI:[.14,.125,.14,0]})),n:[z(lt(.2,1.6,.4),{r:[0,.6,0],p:[0,.02]},$e),z(lt(.02,1.56,.8),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},Pi),z(lt(.02,1.56,.8),{r:[0,12.1,0],p:[0,.04],t:[.1,0,-.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},Pi)],f:[z(lt(.2,2.4,.12),{r:[.1,0,0],p:[0,.04],t:[.1,0,0]},$e),z(lt(.34,2.5,.1),{r:[-.52,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.8,.82,.1,-.4],pI:[.84,.86,.1,-.4]}),z(lt(.34,2.48,.1),{r:[-.56,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.82,.82,.1,-.4],pI:[.86,.86,.1,-.4]})],b:[z(lt(.34,1.5,.12),{t:[.5,0,0]},$e),z(lt(.26,1.56,.14),{r:[-.62,0,0],p:[-.16,.04],t:[-.4,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]}),z(lt(.26,1.56,.14),{r:[-.66,0,0],p:[-.16,.04],t:[-.42,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]})],a:[z({t:[.24,-.4,0],D:[.1,1.4,.36],I:[.3,1.9,.2]},$e),{p:[.02,.08],t:[-.14,.44,-.1],c:[-.44,-.1],D:[.24,2.56,.02],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.36,.86,.11,.3]},{p:[.02,.08],t:[-.14,.4,-.1],c:[-.44,-.1],D:[.18,2.54,.04],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.34,.8,.11,.3]}],v:[z(lt(.24,2.1,.24),{p:[0,.06],t:[-.16,0,0]},$e),z(lt(.26,.98,.16),{p:[0,.02],t:[.5,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]}),z(lt(.26,.96,.16),{p:[0,.02],t:[.52,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]})],x:[{r:[0,-.55,0],p:[-.18,-.24],t:[.02,-.9,0],c:[0,.9],D:[-.62,1.42,.42],I:[.46,1.44,.14],...Le},{r:[0,s0,0],p:[.34,-.24],t:[.38,.86,0],c:[-.05,-.5],D:[1.06,1.46,-.18],I:[-.06,1.28,.36],pD:[-.52,.2,.18,.6],pI:[.56,.125,.2,0],pre:{r:[0,3.2,0],p:[.06,-.1],D:[.5,1.7,.5],pD:[-.14,.16,.18,.3],pI:[.2,.125,.18,0]}},{r:[0,s0,0],p:[.3,-.16],t:[.12,1.24,0],c:[0,-.6],D:[.5,1.92,-.4],I:[-.06,1.26,.36],pD:[-.48,.2,.18,.6],pI:[.54,.125,.2,0]}],y:[z(lt(.56,.96,.12),{p:[-.04,-.44],t:[.6,0,0],c:[-.3,0]},_e),z(lt(.1,2.46,.16),{r:[-2.35,0,0],p:[0,.04],t:[-.1,0,0],c:[-.3,0],pD:[.34,.16,.08,.6],pI:[.44,.34,.09,.6],y:34}),z(lt(.1,2.44,.16),{r:[-2.9,0,0],p:[0,.04],t:[-.06,0,0],c:[-.3,0],pD:[.1,.08,.08,.7],pI:[.24,.26,.09,.7],y:46}),z(lt(.3,1.6,.4),{r:[-5.6,0,0],p:[0,-.02],t:[.2,0,0],pD:[.1,.24,.16,.2],pI:[.24,.28,.16,.1],y:14})],z:[z(lt(.1,1.1,.34),{p:[0,-.4],t:[.5,-.4,0]},ze),z(lt(.1,.94,.78),{r:[0,2.2,0],p:[0,-.4],t:[.3,0,.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},ze),z(lt(.1,.94,.78),{r:[0,12,0],p:[0,-.4],t:[.3,0,-.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},ze)],s1:[{p:[0,-.04],t:[.16,.05,0],c:[.3,0],D:[.46,1.34,.07],I:[.48,1.34,.07],...ws},{p:[0,-.02],t:[-.08,.05,0],c:[-.2,0],D:[.48,1.56,.07],I:[.5,1.56,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]},{p:[0,-.04],t:[.02,.05,.1],c:[-.1,0],D:[.46,1.46,.07],I:[.5,1.4,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]}],s2:h=>{if(h>36)return i({});let d=An(h*Math.PI/6),f=Math.max(0,d),u=Math.max(0,-d),m=x=>Math.pow(x,.6);return i(z({p:[.16,-.17+.02*Math.abs(d)],t:[.26,d*.6,0],c:[-.1,-d*.4],D:[.14+.76*m(f),1.36+.14*m(f),.26-.28*m(f)],I:[.14+.76*m(u),1.36+.14*m(u),.26-.28*m(u)]},_e))},s3:h=>i(h<24?c:{}),s4:h=>h<17?i(h%6<3?c:{...c,t:[0,.12,0],D:[.04,1.58,.96]}):h<28?i(z(lt(.88,1.5,.06),{p:[.34,-.26],t:[.42,0,0],c:[-.2,0]},Dn)):i({}),U:h=>{if(h<14)return i({p:[0,-.03],t:[.14,.05,0],c:[.28,0],D:[.46,1.36,.07],I:[.48,1.36,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]});if(h<24)return i(z({p:[.04,-.1],t:[.1,.4,0],c:[-.1,-.2],D:[.9,1.64,.02],I:[.86,1.4,.08]},_e));if(h>66)return i({});let d=.04*An(h*.3);return i({p:[-.1,-.04],t:[-.2,.1,0],c:[-.12,-.2],D:[.3,1.3,.22],I:[.6,1.92+d,.2],eI:[0,-1,.4],pD:[-.18,.125,.18,0],pI:[.2,.18,.18,-.3]})}};return{agus:e,nacho:s,benja:a,alfre:o,mateo:l}};var $n=Math.sin,a0=Math.cos,Ke=Math.PI*2,Me=(i,t,e)=>i+(t-i)*e,Wr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),mi=(i,t,e)=>{let n=Wr((e-i)/(t-i));return n*n*(3-2*n)},u0=Object.keys(Ja),Zs=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s of u0)n[s]=i[s].map((r,a)=>Me(r,t[s][a],e));return n},X3=ct({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]}),_l=ct({}),du=i=>mi(1.45,2.75,i),f0=i=>({ap:Me(.6,.31,i),ad:Me(.4,.44,i),at:Me(-.42,-.6,i)}),pu=i=>Me(.8,1.24,mi(.35,2.6,i)),d0=i=>{let t=f0(du(i));return(t.ad-t.at)/t.ap*uu*.94*Math.sin(pu(i))*Me(1.06,1.16,du(i))};function o0(i,t,e){if(i=(i%1+1)%1,i<t.ap){let f=i/t.ap,u=mi(.62,1,f);return[Me(t.ad,t.at,f),.125+u*Me(.07,.12,e),Me(-.26,-.12,e)*(1-mi(0,.16,f))+u*Me(.55,.75,e)]}let n=(i-t.ap)/(1-t.ap),s=t.ad-t.at,r=-s/t.ap*(1-t.ap)*.55,a=n*n*(3-2*n),o=n*(1-n)*(1-n),c=-n*n*(1-n),l=t.at+s*a+r*o+r*c*.8,h=Me(.13,.44,e)*Math.pow($n(Math.PI*Math.pow(n,Me(.8,.72,e))),1.15),d=(1-n)*(1-n)*Me(.07,.12,e);return[l+Me(0,.1,e)*$n(Math.PI*n)*(n>.5?1:.2),.125+h+d,Me(Me(.55,1.25,e)*(1-mi(.1,.62,n)),Me(-.26,-.12,e),mi(.5,1,n))]}function mu(i,t,e){let n=du(t),s=f0(n),r=o0(i,s,n),a=o0(i+.5,s,n),o=a0(Ke*(i-.02)),c=a0(2*Ke*(i-s.ap/2)),l=Me(.55,1,mi(.2,1.2,t)),h=Me(-.055+.028*c,-.125-.062*c,n),d=Me(.145,.105,n),f=u=>n>.999?[.12+.42*u,1.33+.21*u*(u>0?1:.35),.24-.11*Math.max(0,u)]:[Me(.06+.25*u,.12+.42*u,n),Me(1.02+.07*Math.abs(u)+.03*u,1.33+.21*u*(u>0?1:.35),n),Me(.29,.24-.11*Math.max(0,u),n)];return ct({p:[Me(.02,.05,n),h],r:[0,0,0],t:[Me(.05,.27,n)+Wr(e,-.5,.4)*.45,-o*Me(.2,.4,n)*l,$n(Ke*i)*Me(.045,.03,n)],c:[Me(-.03,-.2,n)-Wr(e,-.4,.4)*.2,o*Me(.12,.3,n)*l],pD:[r[0]*l,r[1],d,r[2]],pI:[a[0]*l,a[1],d,a[2]],D:f(-o*l),I:f(o*l),eD:[-1,-.45,.35],eI:[-1,-.45,.35]})}var gu=(i,t,e)=>{let n=$n(i*2.3+t),s=$n(i*.9+t*2),r=e?1:.6;return Zs(_l,ct({p:[.02*s,-.12+.014*n],t:[.13+.015*n,-.3+.05*s,0],c:[.02-.01*n,.05-.04*s],D:[.3+.02*$n(i*2.3+t-.5),1.34+.024*n,.13],I:[.56+.025*$n(i*2.3+t-.9),1.42+.026*n,.1]}),r)},av=ct({p:[.02,.04],t:[.02,-.28,0],c:[-.16,0],D:[-.24,1.3,.38],I:[.36,1.98,.16],eI:[-.3,-.2,1],pD:[-.26,.2,.13,1.05],pI:[.3,.66,.13,.3]}),c0=ct({p:[0,.02],t:[.14,-.1,0],c:[.02,0],D:[.02,1.66,.6],I:[.26,1.72,.54],eD:[-.5,-.5,1],eI:[-.5,-.5,1],pD:[-.1,.44,.15,.7],pI:[.26,.58,.14,.4]}),p0=ct({p:[0,.02],t:[.16,-.04,.02],c:[.2,0],D:[-.08,2.02,.5],I:[.16,2.08,.46],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[-.14,.14,.17,.35],pI:[.24,.24,.16,.12]});function m0(i,t,e){let n=i>1.2?Zs(c0,av,mi(1.2,6.5,i)):Zs(p0,c0,mi(-5.2,.6,i)),s=$n(t*11+e)*mi(-1,-5,i)*.05;return Zs(n,ct({...n,D:[n.D[0],n.D[1]+s,n.D[2]],I:[n.I[0],n.I[1]-s,n.I[2]]}),1)}var nt=(i,t,e={})=>({t:i,q:t?ct(t):_l,...e}),pi={r:[0,Ke,0]},l0={r:[0,-Ke,0]},ov={j1:[nt(0),nt(1.4,{p:[-.03,-.14],t:[.08,.34,0],c:[.02,-.2],D:[.16,1.42,.18],I:[.3,1.56,-.26],pI:[.3,.125,.17,0]}),nt(3.4,{p:[.14,-.14],t:[.2,-.7,.05],c:[0,.5],D:[.02,1.36,.26],I:[1,1.64,.02],pD:[-.38,.18,.18,.4],pI:[.44,.125,.16,0]}),nt(8,{p:[.12,-.13],t:[.16,-.92,.04],c:[0,.6],D:[.06,1.38,.24],I:[.7,1.6,.52],pI:[.42,.125,.16,0]}),nt(15)],j2:[nt(0),nt(1.5,{p:[-.02,-.16],t:[.1,-.72,0],c:[0,.4],D:[-.12,1.4,.44],I:[.4,1.5,.14]}),nt(3.6,{p:[.2,-.16],t:[.26,.86,-.04],c:[0,-.5],D:[1.06,1.74,-.12],I:[-.04,1.3,.34],pD:[-.42,.2,.18,.6],pI:[.46,.125,.18,0]}),nt(8,{p:[.18,-.15],t:[.24,1.16,-.05],c:[0,-.6],D:[.68,1.52,-.44],I:[-.06,1.34,.32],pD:[-.4,.19,.18,.5],pI:[.44,.125,.18,0]}),nt(16)],j3:[nt(0),nt(3,{r:[0,-1.1,0],p:[.02,-.24],t:[.24,-.5,0],D:[.2,1.36,-.05],I:[.24,1.4,-.05],pD:[-.1,.14,.16,.3],pI:[.22,.125,.14,0]}),nt(5.4,{r:[0,-4,0],p:[.06,-.06],t:[-.1,-.3,0],c:[.1,-.5],D:[.1,1.44,.3],I:[.3,1.46,.2],pD:[.36,.86,.2,.4],pI:[.04,.125,.1,0]}),nt(8,{r:[0,-5.9,0],p:[.06,0],t:[-.58,-.34,.12],c:[.36,.2],D:[-.4,1.34,.46],I:[.24,1.56,.34],pD:[1.08,1.34,.1,-.2],pI:[-.04,.15,.12,.35]}),nt(11,{r:[0,-6.6,0],p:[.05,-.02],t:[-.42,-.5,.08],c:[.26,.2],D:[-.3,1.36,.42],I:[.3,1.52,.26],pD:[.84,1.1,.46,0],pI:[-.02,.13,.12,.2]}),nt(17,{...l0,p:[.04,-.12],t:[.05,-.1,0],pD:[.2,.42,.24,.3]}),nt(26,{...l0})],t:[nt(0),nt(3.4,{p:[.02,-.06],t:[-.16,.62,0],c:[.05,-.4],D:[.1,1.4,.24],I:[.42,1.5,.12],pD:[.3,1,.08,.6],pI:[.06,.125,.12,0]}),nt(6.6,{p:[.18,.02],t:[-.7,1.02,.02],c:[.42,-.5],D:[-.42,1.26,.36],I:[.22,1.58,.36],pD:[1.2,1.22,0,-.35],pI:[-.08,.17,.1,.4]}),nt(11,{p:[.17,.01],t:[-.64,1,.02],c:[.38,-.5],D:[-.4,1.24,.36],I:[.22,1.56,.36],pD:[1.14,1.18,0,-.3],pI:[-.06,.16,.1,.3]}),nt(16.5,{p:[.06,-.06],t:[-.14,.5,0],D:[.1,1.36,.24],I:[.44,1.48,.14],pD:[.4,.74,.1,.5]}),nt(26)],u:[nt(0),nt(2,{p:[0,-.36],t:[.34,-.1,0],D:[-.3,1.02,.34],I:[-.24,1.04,.34],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),nt(5,{r:[-.85,0,0],p:[.02,.02],t:[-.3,0,0],c:[-.3,0],D:[-.1,2.2,.34],I:[-.06,2.22,.34],pD:[.96,1.18,.06,-.2],pI:[.12,.34,.12,.5]},{y:14}),nt(8.5,{r:[-2.05,0,0],p:[.02,.04],t:[-.16,0,0],c:[-.35,0],D:[-.16,2.1,.42],I:[-.12,2.12,.42],pD:[1.02,1,.06,-.1],pI:[.42,.52,.12,.4]},{y:36}),nt(13.5,{r:[-3.75,0,0],p:[0,0],t:[.36,0,0],c:[.2,0],D:[.36,1.36,.24],I:[.4,1.38,.24],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]},{y:38}),nt(19,{r:[-5.6,0,0],p:[0,.02],t:[.1,0,0],D:[.1,1.6,.5],I:[.2,1.6,.5],pD:[.04,.2,.16,.3],pI:[.2,.26,.16,.2]},{y:15}),nt(22.5,{r:[-Ke,0,0],p:[0,-.36],t:[.4,-.1,0],D:[.2,1.2,.4],I:[.42,1.26,.36],pD:[-.16,.125,.18,0],pI:[.24,.125,.18,0]}),nt(30,{r:[-Ke,0,0]})],d:[nt(0),nt(3,{p:[-.06,-.5],t:[.62,-.3,0],c:[-.3,0],D:[.16,.52,.34],I:[.4,.98,.2],pD:[-.2,.2,.22,.6],pI:[.14,.125,.14,.1]}),nt(5,{r:[0,.9,0],p:[-.08,-.56],t:[.52,.3,.18],c:[-.3,-.2],D:[-.1,.44,.44],I:[.2,1.02,.34],pD:[.98,.15,.06,-.2],pI:[-.02,.16,.1,.5]}),nt(9.5,{r:[0,3.9,0],p:[-.1,-.56],t:[.5,.2,.18],c:[-.3,0],D:[-.14,.44,.44],I:[.12,1.06,.4],pD:[1.02,.15,.04,-.2],pI:[-.04,.16,.1,.5]}),nt(14,{r:[0,6,0],p:[-.08,-.52],t:[.46,.3,.14],c:[-.3,0],D:[-.04,.56,.42],I:[.2,1.1,.34],pD:[.94,.16,.08,-.1],pI:[-.02,.15,.12,.4]}),nt(19,{...pi,p:[-.02,-.3],t:[.3,0,0],D:[.06,1.14,.3],I:[.46,1.3,.14],pD:[.3,.14,.2,0]}),nt(26,{...pi})],h:[nt(0),nt(3,{p:[0,-.3],t:[.16,-.2,0],D:[-.1,1.3,.34],I:[.4,1.5,.14],pD:[-.4,.3,.16,1],pI:[.3,.125,.14,0]}),nt(7,{p:[.1,-.5],t:[-.52,-.24,.06],c:[-.42,.2],D:[.3,1.02,.02],I:[.24,2.26,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),nt(13,{p:[.12,-.52],t:[-.66,.16,-.06],c:[-.55,-.2],D:[.3,1.14,.08],I:[.18,2.34,.3],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),nt(20,{p:[.1,-.5],t:[-.5,-.1,0],c:[-.45,.1],D:[.3,.98,.02],I:[.28,2.22,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),nt(27,{p:[.02,-.34],t:[.26,-.1,0],D:[.12,1.12,.24],I:[.42,1.3,.16],pD:[-.3,.17,.2,.9],pI:[.26,.125,.16,0]}),nt(34)],n:[nt(0),nt(3,{r:[0,.8,0],p:[0,0],t:[.2,.3,0],D:[.2,1.5,.3],I:[.3,1.5,.3],pD:[.2,.6,.16,.5],pI:[.1,.6,.16,.5]}),nt(6,{r:[0,3.4,0],p:[0,.06],t:[.06,.2,.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.92,1.04,.1,0],pI:[-.8,.9,.14,1]}),nt(12,{r:[0,8.2,0],p:[0,.06],t:[.06,.2,-.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.94,1.06,.1,0],pI:[-.82,.92,.14,1]}),nt(18,{r:[0,12,0],p:[0,.04],t:[.1,.2,0],D:[0,1.66,.56],I:[.2,1.66,.56],pD:[.66,.78,.14,.2],pI:[-.5,.62,.14,.9]}),nt(27,{r:[0,Ke*2,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.3,.16,.5],pI:[.24,.36,.15,.3]})],f:[nt(0),nt(3.4,{r:[.14,0,0],p:[-.02,.02],t:[-.06,-.8,0],c:[0,.5],D:[-.5,1.62,.4],I:[.62,1.58,.06],pD:[-.1,.5,.14,.9],pI:[.36,.66,.12,.4]}),nt(6,{r:[.78,0,0],p:[.06,.04],t:[.18,.92,0],c:[-.55,-.6],D:[.66,2.34,-.1],I:[-.2,1.24,.34],pD:[-.56,.4,.1,1],pI:[-.04,.58,.12,1]}),nt(11,{r:[.86,0,0],p:[.06,.04],t:[.18,.96,0],c:[-.6,-.6],D:[.62,2.36,-.12],I:[-.22,1.22,.34],pD:[-.58,.4,.1,1],pI:[-.02,.56,.12,1]}),nt(19,{r:[.34,0,0],p:[.02,.02],t:[.16,.3,0],D:[.52,1.46,.1],I:[.1,1.42,.32],pD:[-.24,.36,.15,.8],pI:[.14,.44,.14,.5]}),nt(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],b:[nt(0),nt(3.6,{r:[.4,0,0],p:[.02,.02],t:[.5,0,0],c:[-.2,.4],D:[.46,1.3,.2],I:[.5,1.3,.2],pD:[.2,.74,.12,.6],pI:[.24,.76,.12,.6]}),nt(6.2,{r:[.86,0,0],p:[.02,.06],t:[-.22,0,0],c:[-.5,.9],D:[.44,1.86,.4],I:[.48,1.88,.4],pD:[-.7,.44,.07,.7],pI:[-.66,.4,.1,.7]}),nt(11,{r:[.9,0,0],p:[.02,.06],t:[-.24,0,0],c:[-.5,.9],D:[.42,1.84,.42],I:[.46,1.86,.42],pD:[-.7,.45,.07,.7],pI:[-.66,.41,.1,.7]}),nt(19,{r:[.36,0,0],p:[0,.02],t:[.24,0,0],D:[.36,1.46,.36],I:[.42,1.48,.34],pD:[0,.48,.14,.6],pI:[.14,.52,.13,.5]}),nt(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],a:[nt(0),nt(2,{r:[-.45,0,0],p:[0,.02],t:[-.1,0,0],D:[-.2,1.5,.5],I:[-.1,1.52,.5],pD:[.06,.34,.12,.7],pI:[.5,.98,.1,.3]}),nt(5.4,{r:[-1.55,0,0],p:[0,.04],t:[-.14,.2,0],c:[.3,0],D:[-.24,1.8,.62],I:[-.16,1.82,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.06,1.26,.04,-.5],pI:[.3,.44,.14,.7]}),nt(9,{r:[-2.45,0,0],p:[0,.04],t:[-.06,.2,0],c:[.35,0],D:[-.2,1.78,.62],I:[-.12,1.8,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.04,.9,.05,-.2],pI:[.1,.34,.14,.8]}),nt(15,{r:[-4,0,0],t:[.34,0,0],c:[.1,0],D:[.36,1.36,.26],I:[.4,1.38,.26],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]}),nt(24,{r:[-Ke,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.28,.16,.4],pI:[.24,.34,.15,.3]}),nt(30,{r:[-Ke,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.24,.16,.4],pI:[.24,.3,.15,.3]})],v:[nt(0),nt(5,{r:[0,.6,0],p:[0,.1],t:[.3,0,0],c:[.35,0],D:[.24,1.7,-.02],I:[.28,1.66,-.02],pD:[.22,.8,.1,.4],pI:[.26,.8,.1,.4]}),nt(9,{r:[0,4,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),nt(17,{r:[0,16,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),nt(24,{r:[0,Ke*3,0],p:[0,0],t:[.16,0,0],D:[.02,1.7,.54],I:[.2,1.72,.52],pD:[-.06,.16,.14,.5],pI:[.16,.2,.14,.3]}),nt(34,{r:[0,Ke*3,0],p:[0,-.02],t:[.16,0,0],D:[.1,1.6,.46],I:[.3,1.62,.42],pD:[-.1,.2,.16,.4],pI:[.22,.28,.15,.2]})],x:[nt(0),nt(6,{r:[0,-.75,0],p:[-.18,-.3],t:[-.04,-.7,.05],c:[0,.9],D:[-.62,1.62,.34],I:[.44,1.46,.16],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.1]}),nt(9,{r:[0,3.4,0],p:[.1,.02],t:[-.22,.1,0],c:[-.1,0],D:[0,2.36,.1],I:[.06,2.3,.14],pD:[-.1,.4,.14,.8],pI:[.24,.6,.13,.4]},{y:26}),nt(11.4,{...pi,p:[.24,0],t:[.1,.1,0],c:[-.2,0],D:[.52,2.22,.03],I:[.54,2.2,.05],pD:[-.3,.34,.16,.9],pI:[.46,.34,.17,-.1]},{y:16}),nt(13,{...pi,p:[.36,-.38],t:[.86,.05,0],c:[-.4,0],D:[1,.92,.02],I:[1.02,.92,.02],pD:[-.54,.19,.18,.6],pI:[.56,.125,.2,0]}),nt(19,{...pi,p:[.34,-.36],t:[.8,.05,0],c:[-.4,0],D:[.96,.86,.02],I:[.98,.86,.02],pD:[-.52,.19,.18,.6],pI:[.54,.125,.2,0]}),nt(30,{...pi,p:[.14,-.18],t:[.36,-.1,0],D:[.6,1.1,.08],I:[.62,1.12,.08],pD:[-.4,.16,.18,.3],pI:[.4,.125,.18,0]}),nt(44,{...pi})],y:[nt(0),nt(5,{p:[.02,-.44],t:[.46,-.8,.12],c:[-.1,.6],D:[-.22,.78,.32],I:[.46,1.3,.1],pD:[-.24,.14,.18,.2],pI:[.28,.125,.18,0]}),nt(8,{r:[0,.9,0],p:[.06,-.1],t:[.1,.3,0],c:[-.3,0],D:[.5,1.5,.04],I:[.1,1.3,.34],pD:[-.24,.18,.18,.6],pI:[.26,.14,.17,.2]},{y:4}),nt(11,{r:[0,3.6,0],p:[.06,.06],t:[-.16,.7,-.1],c:[-.5,-.2],D:[.24,2.58,0],I:[-.14,1.14,.32],eD:[.4,0,1],pD:[-.2,.18,.12,1.05],pI:[.4,1,.08,.4]},{y:36}),nt(17,{...pi,p:[.04,.06],t:[-.18,.8,-.1],c:[-.52,-.3],D:[.16,2.6,.02],I:[-.14,1.1,.32],eD:[.4,0,1],pD:[-.16,.16,.12,1.05],pI:[.36,.94,.08,.4]},{y:58}),nt(26,{...pi,p:[0,.02],t:[.06,.2,0],D:[.1,1.96,.44],I:[.16,1.6,.5],pD:[-.1,.2,.16,.5],pI:[.22,.34,.15,.3]},{y:26}),nt(32,{...pi,p:[0,-.34],t:[.36,0,0],D:[.2,1.2,.34],I:[.44,1.3,.28],pD:[-.18,.125,.19,0],pI:[.24,.125,.18,0]}),nt(42,{...pi})],z:[nt(0),nt(5,{p:[-.02,-.5],t:[.7,-.4,0],c:[-.3,0],D:[.24,.56,.3],I:[.34,.6,.26],pD:[-.3,.16,.22,.5],pI:[.1,.125,.16,.1]}),nt(8,{r:[-.95,1.6,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.58,-.2],pI:[.86,1.02,.58,-.2]},{y:-4}),nt(14,{r:[-1.05,7.4,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.6,-.2],pI:[.86,1.02,.6,-.2]},{y:-4}),nt(20,{r:[-.9,11.8,0],p:[0,-.44],t:[-.06,0,0],c:[.35,0],D:[-.4,1.1,.44],I:[-.4,1.1,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.8,.92,.44,-.1],pI:[.8,.92,.44,-.1]},{y:-4}),nt(27,{r:[-.2,Ke*2,0],p:[0,-.42],t:[.4,0,0],D:[-.06,.8,.36],I:[.2,.96,.3],pD:[.1,.2,.2,0],pI:[.24,.18,.18,0]}),nt(34,{r:[0,Ke*2,0],p:[0,-.24],t:[.24,-.1,0],D:[.2,1.2,.24],I:[.48,1.34,.14]}),nt(42,{r:[0,Ke*2,0]})],s1:[nt(0),nt(4,{p:[-.02,-.05],t:[-.06,-.24,0],c:[.1,-.3],D:[.27,1.7,.06],I:[.05,1.02,.34],eD:[.2,-1,.7]}),nt(8,{p:[-.02,-.07],t:[-.14,-.28,.05],c:[-.1,-.3],D:[.25,1.76,.07],I:[.05,1.02,.34],eD:[.2,-1,.7]}),nt(11,{p:[-.1,-.14],t:[-.1,-.8,0],c:[0,.3],D:[-.34,1.7,.34],I:[.4,1.4,.16],pI:[.36,.2,.17,-.2]}),nt(14,{p:[.2,-.18],t:[.24,.8,0],c:[0,-.4],D:[1.06,1.72,-.08],I:[-.06,1.12,.36],pD:[-.44,.2,.18,.6],pI:[.48,.125,.18,0]}),nt(22,{p:[.17,-.15],t:[.16,.7,0],c:[-.1,-.4],D:[1,1.74,-.06],I:[-.02,1.08,.36],pD:[-.42,.19,.18,.5],pI:[.46,.125,.18,0]}),nt(40)],s3:[nt(0),nt(2,{p:[.02,-.4],t:[.4,-.6,.1],D:[-.14,.86,.28],I:[.44,1.3,.1]}),nt(5,{r:[0,2.4,0],p:[.04,.04],t:[-.12,.5,-.08],c:[-.5,-.2],D:[.2,2.6,0],I:[-.1,1.14,.32],eD:[.4,0,1],pD:[-.1,.1,.1,1.1],pI:[.4,1.04,.08,.4]}),nt(12,{r:[0,11.5,0],p:[.04,.05],t:[-.1,.5,-.08],c:[-.52,-.2],D:[.12,2.62,.02],I:[-.1,1.12,.32],eD:[.4,0,1],pD:[-.06,.08,.08,1.1],pI:[.38,1.02,.08,.4]}),nt(20,{r:[0,Ke*3,0],p:[.04,.05],t:[-.14,.4,-.05],c:[-.5,-.2],D:[.14,2.6,.04],I:[-.06,1.16,.34],eD:[.4,0,1],pD:[-.08,.14,.1,1],pI:[.32,.84,.1,.4]}),nt(30,{r:[0,Ke*3,0],p:[0,.02],t:[.08,.1,0],D:[.04,2.04,.46],I:[.14,1.8,.52],pD:[-.1,.24,.15,.6],pI:[.24,.42,.14,.3]}),nt(42,{r:[0,Ke*3,0],p:[0,.02],t:[.14,-.05,0],D:[-.02,1.9,.5],I:[.18,1.94,.48],pD:[-.1,.2,.16,.4],pI:[.24,.28,.15,.2]})],s4:[nt(0),nt(6,{r:[0,-.5,0],p:[0,-.1],t:[.06,.3,0],D:[.24,1.3,.22],I:[.3,1.3,.24],pI:[.24,.18,.17,.1]}),nt(12,{p:[-.06,-.05],t:[-.26,.56,.16],c:[-.06,-.62],D:[.7,2.06,.04],I:[.26,1.86,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),nt(20,{p:[-.07,-.05],t:[-.3,.56,.18],c:[-.12,-.62],D:[.7,2.08,.04],I:[.28,1.9,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),nt(32,{p:[-.05,-.05],t:[-.22,.5,.14],c:[-.02,-.6],D:[.66,1.98,.06],I:[.22,1.6,.38],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.28,.17,.19,.4]}),nt(42)],U:[nt(0),nt(5,{p:[0,-.24],t:[.3,0,0],c:[.1,0],D:[-.1,1,.52],I:[-.06,1,.52],pD:[-.18,.125,.2,0],pI:[.2,.125,.2,0]}),nt(12,{p:[0,.02],t:[-.16,0,0],c:[-.34,0],D:[.1,2.36,.44],I:[.12,2.36,.44],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.18,.17,.5],pI:[.16,.18,.17,.5]}),nt(18,{p:[-.02,.05],t:[-.3,0,0],c:[-.42,0],D:[.02,2.5,.3],I:[.04,2.5,.3],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.22,.17,.7],pI:[.16,.22,.17,.7]}),nt(22,{p:[.14,-.4],t:[.72,0,0],c:[-.34,0],D:[.76,.86,.3],I:[.78,.86,.3],pD:[-.4,.18,.2,.5],pI:[.4,.125,.2,0]}),nt(46,{p:[.12,-.36],t:[.62,0,0],c:[-.4,0],D:[.7,.9,.32],I:[.72,.9,.32],pD:[-.38,.17,.2,.4],pI:[.38,.125,.2,0]}),nt(66,{p:[-.02,-.04],t:[-.04,-.2,0],c:[-.04,-.2],D:[.04,1.1,.26],I:[.3,1.44,.02],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),nt(86)]},cv=i=>{let t=i/6.2,e=t*Math.PI,n=(t%2+2)%2,s=n<1?n:2-n,r=s*s*(3-2*s),a=.38,o=d=>$n(Math.PI*d),c=n<1,l=Me(a,-a,r),h=-l;return ct({p:[-.02,-.05-.02*Math.abs($n(e))],t:[.2,$n(e)*.14,0],c:[.14,0],D:[.1+$n(e)*.05,1.06,.24],I:[.33,2.2+$n(e)*.02,.06],eI:[.1,0,1],eD:[-1,-.2,.5],pD:[l,c?.125:.21,.12,c?0:.85*(1-.35*o(s))],pI:[h,c?.21:.125,.12,c?.85*(1-.35*o(s)):0]})},lv=[nt(28,{p:[0,-.06],t:[.1,0,0],c:[.1,0],D:[.12,1.1,.24],I:[.33,2.2,.06],eI:[.1,0,1]}),nt(33,{r:[0,-3.6,0],p:[0,.02],t:[0,0,0],D:[.14,1.44,-.06],I:[.18,1.46,-.06],pD:[-.02,.16,.06,.6],pI:[.05,.2,.06,.6]}),nt(37,{r:[0,-Ke,0],p:[.04,.05],t:[-.3,.3,.08],c:[-.1,-.3],D:[-.24,1.3,.5],I:[.4,2.46,.06],eI:[.1,0,1],pD:[.9,.72,.06,.2],pI:[-.02,.22,.1,.9]}),nt(44,{r:[0,-Ke,0]})];function fu(i,t){let e=0;for(;e<i.length-1&&t>=i[e+1].t;)e++;let n=i[e],s=i[Math.min(e+1,i.length-1)];if(n===s||t<=n.t)return[n.q,n.y||0];let r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s.t-n.t,c=(t-n.t)/o,l=c*c,h=l*c,d=2*h-3*l+1,f=h-2*l+c,u=3*l-2*h,m=h-l,x=(p,v,b,_)=>{let M=(b-p)/Math.max(.01,s.t-r.t)*o*.75,S=(_-v)/Math.max(.01,a.t-n.t)*o*.75,T=(b-v)*(v-p)<=0?0:M,y=(_-b)*(b-v)<=0?0:S;return d*v+f*T+u*b+m*y},g={};for(let p of u0)g[p]=n.q[p].map((v,b)=>x(r.q[p][b],v,s.q[p][b],a.q[p][b]));return[g,x(r.y||0,n.y||0,s.y||0,a.y||0)]}var hv=r0(ct,mu),h0={},uv=i=>Math.round(i/Ke)*Ke;function fv(i,t){let e=t.a,n=t.z,s=t.d,r=[{t:0,q:_l}],[a,o,c,l]=i,h=(m,x)=>r.push({t:x.u||m,q:ct(x),y:x.y||0});a&&h(t.cg||Math.max(1.4,e*.55),a),o.pre&&r.push({t:(r[r.length-1].t+e)/2+.4,q:ct({...o,...o.pre}),y:o.y||0}),h(e+.4,o);let d=c||o;h(Math.max(n,e+1.6),d),l&&h(n+(s-n)*.5,l);let f=l||d,u=(f.r||[0,0,0]).map(uv);return r.push({t:s,q:t.aire||t.sube?{...p0,r:u}:ct({r:u}),y:0}),r}var dv={juanse:ov};function xu(i,t,e,n){let s=hv[i];if(s){let o=s[t];if(!o||!n)return null;if(typeof o=="function"){let c=o(e,n),l=e>(n.d||99)-8?mi(n.d-8,n.d,e):0;return[Zs(c,_l,l),0]}return fu(h0[i+t]||(h0[i+t]=fv(o,n)),e)}let r=dv[i];if(!r)return null;if(i==="juanse"&&t==="s2")return e<28?[cv(e),0,1]:[...fu(lv,e),1];let a=r[t];return a?fu(a,e):null}var vl=class{constructor(t,e=10,n=13,s=3){this.N=n,this.S=s,this.m=e;let r=e*(n*s+1)*2;this.pos=new Float32Array(r*3),this.col=new Float32Array(r*4),this.g=new ge,this.g.setAttribute("position",new ve(this.pos,3).setUsage(Xi)),this.g.setAttribute("col",new ve(this.col,4).setUsage(Xi)),this.ix=new Uint16Array(e*n*s*6),this.g.setIndex(new ve(this.ix,1).setUsage(Xi)),this.q=new Zt(this.g,new Ce({transparent:!0,depthWrite:!1,side:Se,blending:Ci,blendSrc:ei,blendDst:Wi,vertexShader:"attribute vec4 col;varying vec4 k;varying float b;void main(){k=col;b=position.z;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 k;void main(){gl_FragColor=vec4(k.rgb*k.a,k.a*.35);}"})),this.q.frustumCulled=!1,this.q.renderOrder=7,t.add(this.q),this.h=new Map}punto(t,e,n,s,r){let a=this.h.get(t);a||this.h.set(t,a=[]);let o=a[0];o&&Math.hypot(e.x-o.x,e.y-o.y)>140&&(a.length=0),a.unshift({x:e.x,y:e.y,z:e.z,f:n,c:s,w:r,t:0}),a.length>this.N&&(a.length=this.N)}vacia(){this.h.clear()}pasa(t){let e=0,n=0,s=0;for(let[r,a]of this.h){for(let l of a)l.t+=t;for(;a.length&&a[a.length-1].t>.17;)a.pop();if(a.length<3||s>=this.m||!a.some(l=>l.f>.05))continue;s++;let o=(a.length-1)*this.S,c=e;for(let l=0;l<=o;l++){let h=l/this.S,d=Math.min(a.length-2,h|0),f=h-d,u=a[Math.max(0,d-1)],m=a[d],x=a[d+1],g=a[Math.min(a.length-1,d+2)],p=(R,F,D,U)=>.5*(2*F+(D-R)*f+(2*R-5*F+4*D-U)*f*f+(3*F-R-3*D+U)*f*f*f),v=(R,F,D,U)=>.5*(D-R+2*(2*R-5*F+4*D-U)*f+3*(3*F-R-3*D+U)*f*f),b=p(u.x,m.x,x.x,g.x),_=p(u.y,m.y,x.y,g.y),M=Me(m.z,x.z,f),S=v(u.x,m.x,x.x,g.x),T=v(u.y,m.y,x.y,g.y),y=Math.hypot(S,T)||1;S/=y,T/=y;let w=Me(m.t,x.t,f)/.17,E=Me(m.f,x.f,f)*Math.pow(1-Wr(w),1.4)*Wr(l/2.2),C=m.w*(1-Wr(w)*.75);for(let R of[-1,1]){let F=e*3,D=e*4;this.pos[F]=b-T*C*R,this.pos[F+1]=_+S*C*R,this.pos[F+2]=M;let U=m.c,k=R>0?.55:0;this.col[D]=U[0]*(1-k)+2.2*k,this.col[D+1]=U[1]*(1-k)+2.1*k,this.col[D+2]=U[2]*(1-k)+1.9*k,this.col[D+3]=E*(R>0?.85:.12),e++}if(l<o){let R=e-2;this.ix.set([R,R+1,R+2,R+1,R+3,R+2],n),n+=6}}}this.g.setDrawRange(0,n),n&&(this.g.attributes.position.needsUpdate=this.g.attributes.col.needsUpdate=this.g.index.needsUpdate=!0),this.q.visible=n>0}};var pv=[{n:"baja",dpr:1,ms:0,fo:.6,mi:4,sm:1024},{n:"media",dpr:1.5,ms:2,fo:.7,mi:5,sm:1024},{n:"alta",dpr:2,ms:4,fo:.85,mi:6,sm:2048}],Li=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),On=(i,t,e)=>Math.max(t,Math.min(e,i)),G=()=>Math.random(),g0={juanse:"#ff9a3a",agus:"#ff4f9a",nacho:"#ffe2ae",benja:"#a6ff7a",alfre:"#ff6a2a",mateo:"#7fe0ff"},zn=null,je=zr.chapa,He=null,gi={},vu="chapa",x0={},Re=null,Xr=null,Bn,gn,Kn,ne,yl,K,Qa,qr,_u,Js,Ml=1,bl=1,to=1,$s=1,Yt=0,yu="",v0,Sl=[],_0="",mv={},Qe=0,Pn=0,ji=0,Zi=0,gv=null,eo=[],no=[],Ji=0,xv={},Yr=[],Ks={n:0,s:0,q:0},vv=[],Mu=!1,bu=!1,io=new N(.05,.1,-1),Su={listo:()=>Mu&&!bu,async prepara(i,t){_u=t,x0=t.fondos||{},qr=i,v0=_u.atlas;let e=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,n=+new URLSearchParams(location.search).get("q");n>=1&&n<=3||(n=e?2:3),Js={...pv[n-1]},Bn=new al({canvas:qr,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Bn.toneMapping=qn,Bn.shadowMap.enabled=!0,Bn.shadowMap.type=zs,Bn.info.autoReset=!1,qr.addEventListener("webglcontextlost",s=>{s.preventDefault(),bu=!0}),qr.addEventListener("webglcontextrestored",()=>{bu=!1}),gn=new Ls,Kn=new xn(50,1,20,16e3),Kn.matrixAutoUpdate=!0,this.cielo=Rd(),this.cielo.layers.set(1),this.mar=Dd(),this.mar.layers.set(1),gn.add(this.cielo,this.mar),nu(zr.chapa),ne=Ud(gn,Js),yl=new fl(_u.img,gn),K=new pl(gn),Qa=new gl(Bn,Js);try{let s=new Ka(gn);await Ka.carga("mod/",["agus","juanse","nacho","benja","alfre","mateo"]),Re=s,Xr=new vl(gn,14)}catch(s){console.warn("gente",s)}gn.fog=null,this.tema("chapa");{let s=new Be;for(let r=0;r<7;r++){let a=r*.9;s.palo("liso",r%2?"#5b3a27":"#7a5033",4,3,46,Math.cos(a)*8,10,-26+Math.sin(a)*8,{rx:Math.sin(a)*1,rz:-Math.cos(a)*1})}for(let r=0;r<11;r++){let a=r*.571,o=new Ai(6.5,0);o.translate(Math.cos(a)*27,2,-26+Math.sin(a)*20),s.mete("chato",o,["#8a7a72","#6d6068","#a08c7c"][r%3])}ne.fogon=new me,s.cierra(ne.M,0,ne.fogon),gn.add(ne.fogon)}this.mide(),Mu=!0},mide(){if(!Bn)return;let i=innerWidth,t=innerHeight;to=Math.min(Js.dpr,devicePixelRatio||1)*$s,Ml=Math.max(2,Math.round(i*to)),bl=Math.max(2,Math.round(t*to)),Bn.setPixelRatio(1),Bn.setSize(Ml,bl,!1),qr.style.width=i+"px",qr.style.height=t+"px",Qa.mide(Ml,bl)},calidad:()=>Js.n+" "+Math.round($s*100)+"%",info:()=>({...Bn.info.render,prog:Bn.info.programs.length,geo:Bn.info.memory.geometries,tex:Bn.info.memory.textures,fx:K.v.length,w:Ml,h:bl}),reinicia(){K&&(K.v.length=0),Re&&Re.vacia(),Xr&&Xr.vacia(),zn&&zn.saca(),Yr=[],vv=[],Qe=Pn=ji=Zi=0,eo=[],no=[],gv=null,xv={},mv={}},sacude(i){Qe=Math.max(Qe,i)},tema(i){if(vu=i,je=zr[i],nu(je),ne.amb.color.set(je.amb[0]),ne.amb.groundColor.set(je.amb[1]),ne.sol.color.set(je.sol[0]),ne.sol0.color.set(je.sol[0]),ne.con.color.set(je.con[0]),K.pol=je.pol,Qa.fi.uniforms.br.value=je.br,i!=="chapa"&&!gi[i]){for(let n in gi){let s=gi[n];for(let r of[s.K.F,s.pg,...Object.values(s.is)])r&&(gn.remove(r),r.traverse(a=>{a.geometry&&a.geometry.dispose();let o=a.material?Array.isArray(a.material)?a.material:[a.material]:[];for(let c of o)Object.values(ne.M).includes(c)||(c.map&&c.map.dispose(),c.dispose())}));delete gi[n]}let e=gi[i]=su[i](ne.M,x0.origen);e.is={},gn.add(e.K.F)}He=i==="chapa"?null:gi[i],ne.fondo.visible=!He;for(let e in gi)gi[e].K.F.visible=gi[e]===He;let t=He?He.K.luces:ne.luces;for(let e of t)e.y0=e.y0===void 0?e.p.y:e.y0;this.lu=t,oe.luces.value=Array.from({length:6},(e,n)=>t[n]?t[n].p:new ae),oe.luzC.value=Array.from({length:6},(e,n)=>t[n]?new N(t[n].c.r,t[n].c.g,t[n].c.b).multiplyScalar(2.2):new N)},pon(i,t,e="chapa"){e!=="chapa"&&!su[e]&&(e="chapa");let n=e+i+(t?t.m+"/"+(t.pl||[]).length:"");if(yu===n)return;yu=n,vu!==e&&this.tema(e);let s=i==="isla";for(let c in ne.islas)ne.islas[c].visible=!1;ne.playa.visible=!s&&!He,ne.fogon.visible=i==="menu";for(let c in gi){let l=gi[c];for(let h in l.is)l.is[h].visible=!1;l.pg&&(l.pg.visible=!1)}He?(s?(He.is[t.m]||gn.add(He.is[t.m]=He.isla(t.m)),He.is[t.m].visible=!0):He.pg||gn.add(He.pg=He.playa()),He.pg&&(He.pg.visible=!s)):s&&(ne.isla(t.m).visible=!0);let r=He?He.K.F:ne.fondo,a=s?-34:0;oe.mar.value=s?je.mi:je.mp,oe.playa.value=s||je.modo?-9999:-253,r.position.y=a;for(let c of this.lu)c.p.y=c.y0+a;ne.velero.position.y=oe.mar.value-ne.fondo.position.y+4,ne.sol.shadow.needsUpdate=!0;let o=s?e+JSON.stringify(t.pl):"";if(o!==_0){for(let c of Sl)gn.remove(c),c.traverse(l=>l.geometry&&l.geometry.dispose());Sl=s?t.pl.map((c,l)=>{let h=He?He.tabla(c.w,l):hl(ne.M,c.w,l);return h.position.set(c.x,c.y,-15),h.userData=c,gn.add(h),h}):[],_0=o}},lente(i,t,e,n,s,r,a){let o=On((n-r)*.5/a,.062,.185);io.set(.05,Li(io.y/-io.z,o,io.z?3:999,.03),-1),oe.LUNA.value.copy(io).normalize();let c=20,l=16e3,h=c/a;Kn.position.set(s,r,a),Kn.rotation.set(0,0,0),Kn.updateMatrixWorld(!0),Kn.projectionMatrix.makePerspective((i-s)*h,(t-s)*h,(n-r)*h,(e-r)*h,c,l,Kn.coordinateSystem),Kn.projectionMatrixInverse.copy(Kn.projectionMatrix).invert();let d=this.cielo.material.uniforms;d.ip.value.multiplyMatrices(Kn.matrixWorld,Kn.projectionMatrixInverse),d.ojo.value.copy(Kn.position)},luz(i,t,e,n,s,r,a){no.push({x:i,y:t,z:e,c:Pt(n),i:s,r,t:0,d:a||.25})},ficha(i,t,e,n,s,r,a={}){let o=(v0[i]||{})[t];if(!o)return;let c=o[(e%o.length+o.length)%o.length];yl.pone(c,n,s,r,a)},aro(i,t,e){eo.push({x:i,y:t,t:0,f:e})},termina(i,t){let e=t.lento?.35:1;Yt+=i,oe.t.value=Yt,K.paso(i*(t.lento?.45:1),t.suelo),no=no.filter(o=>(o.t+=i)<o.d);let n=[];for(let o of no){let c=Math.pow(1-o.t/o.d,1.6);n.push([o.x,o.y,o.z,o.r,o.c,o.i*c])}for(let o of t.fijas||[])n.push(o);n.sort((o,c)=>c[5]-o[5]);for(let o=0;o<6;o++){let c=n[o];c?(Xa.value[o].set(c[0],c[1],c[2],c[3]),kr.value[o].set(c[4][0]*c[5]*.5,c[4][1]*c[5]*.5,c[4][2]*c[5]*.5)):kr.value[o].set(0,0,0)}ne.pt.forEach((o,c)=>{let l=n[c];l?(o.position.set(l[0],l[1],l[2]+16),o.color.setRGB(l[4][0],l[4][1],l[4][2]),o.distance=l[3]*1.5,o.decay=1.1,o.intensity=l[5]*62):o.intensity=0});let s=ji>0;Zi=s?1:Li(Zi,t.oscu||0,t.oscu?16:5,i);let r=s?.1:1-.74*Zi;if(oe.dim.value=s?.05:1-.8*Zi,ne.amb.intensity=je.amb[2]*r,ne.sol.intensity=ne.sol0.intensity=je.sol[1]*(1-.85*Zi),ne.con.intensity=je.con[1]*r,s?Gr.value.set(1.05,1.05,1.1,1):Gr.value.set(r*je.to[0],r*je.to[1],r*1.04*je.to[2],1-.6*Zi),qa.value=1+Zi,He)He.anima(Yt,i,t,K,He.K.F.position.y);else{ne.bola.rotation.y=Yt*.3,ne.bola.material.emissiveIntensity=.75+.12*Math.sin(Yt*2.2);{let o=new le,c=new vn,l=new N,h=new N;Ji=Li(Ji,t.fiesta||0,3,i);for(let d=0;d<8;d++){let f=d<2,u=d%2?1:-1,m=f?u*18:(d-4.5)*8.5,x=f?30:24,g=f?6:10+d%3*3,p=f?u*(1.15+.5*Ji*-1):0;for(let v=0;v<10;v++){let b=f?6.4-v*.42:6-v*.45;f?(p=u*(1.25-.95*Math.min(1,v*.16)*(1+.35*Ji))+Math.sin(Yt*(1.6+Ji*5)-v*.55+d)*(.35+.35*Ji),m+=Math.sin(p)*8.2,x+=Math.cos(p)*8.2):(m+=Math.sin(Yt*1.7+v*.7+d*1.3)*1.6,x-=6.4,g+=1.1+Math.sin(Yt*1.3+v*.5+d)*.8);let _=f&&v===9?2.1:1;l.setScalar(b*_),o.compose(h.set(m,x,g),c,l),ne.ten.setMatrixAt(d*10+v,o)}}ne.ten.instanceMatrix.needsUpdate=!0,ne.calG.rotation.z=Math.sin(Yt*1.1)*.05+Math.sin(Yt*9)*.05*Ji,ne.calG.position.y=ne.cal[1]+Math.abs(Math.sin(Yt*6))*9*Ji,ne.calG.scale.setScalar(1.12+.08*Ji)}{let o=new le,c=new vn,l=new Sn,h=new N,d=new N;for(let f=0;f<9;f++){let u=Yt*(.1+.01*f)+f*1.7,m=300+f*46;l.set(0,-u+1.57,.2),c.setFromEuler(l);let x=.5+.12*(f%3);ne.gav.setMatrixAt(f,o.compose(h.set(-120+Math.cos(u)*m*1.5,300+f*17+Math.sin(u*2)*24,-900+Math.sin(u)*m),c,d.setScalar(x)))}ne.gav.instanceMatrix.needsUpdate=!0}ne.velero.position.x=-420+Yt*7%1500,ne.velero.rotation.z=Math.sin(Yt*.8)*.03,G()<i*3&&!t.quieto&&K.nace({k:"humo",no:1,x:ne.humo[0],y:ne.humo[1]+ne.fondo.position.y,z:ne.humo[2],sx:10,cr:3.4,vx:12,vy:26,d:4,c:[.32,.22,.3],a:.3})}for(let o of Sl){let c=o.userData;c.h=Li(c.h||0,c.pi?-3.4:0,c.pi?22:7,i),o.position.y=c.y+c.h*0,o.rotation.z=c.gz=Li(c.gz||0,(c.pi||0)*-.02,9,i),c.pi=0}yl.sube(),K.sube(),Xr&&Xr.pasa(i),Re&&Re.termina(i),Pn=Math.max(0,Pn-i*4.5),ji=Math.max(0,ji-i),Qe=Math.max(0,Qe-i*40);let a=Qa.fi.uniforms;eo=eo.filter(o=>(o.t+=i)<.5);for(let o=0;o<3;o++){let c=eo[o],l=a.on.value[o];if(c&&t.aPant){let h=t.aPant(c.x,c.y),d=c.t/.5;l.set(h[0],h[1],d*.62,c.f*(1-d))}else l.w=0}if(a.fl.value=Pn,a.imp.value=ji>0?1:0,a.cro.value=8e-4+Math.min(.012,Qe*6e-4),a.ex.value=t.ex||je.ex,Bn.info.reset(),Qa.dibuja(gn,Kn,(t.bo===void 0?1.15:t.bo)*to+Zi*1.6*to),yl.limpia(),Ks.s+=i,Ks.n++,Ks.s>1.6){let o=Ks.n/Ks.s;document.visibilityState==="visible"&&!this.fija&&(yu!=="chapamenu"&&(this.corto=o<23&&$s<=.56?(this.corto||0)+1:0),o<48&&$s>.55&&($s=Math.max(.55,$s-.12),$s<.8&&Js.ms>2&&(Js.ms=2),this.mide())),Ks.s=Ks.n=0}},cuadro(i,t){let{dt:e,M:n,cam:s}=t;Re&&Re.empieza(),this.pon(i.plano?"plano":"isla",t.mm,t.esc);let r=(m,x)=>{let g=i.plano||Math.abs(m)<t.mm.m?0:-9999;for(let p of t.mm.pl)x>=p.y-16&&Math.abs(m-p.x)<p.w/2&&(g=Math.max(g,p.y));return g};t.sue=r;let a=s.H/s.z,o=s.W/s.z,c=1.42*Math.max(o*.95,a*.62);this.lente(s.x0-s.sx/s.z,s.x0-s.sx/s.z+o,(s.Y0-s.H)/s.z,s.Y0/s.z,s.cx,On(s.cy+66,112,330),c);let l=[],h=i.cong>0,d=0,f=[...i.P].sort((m,x)=>(m.e==="a")-(x.e==="a")||x.i-m.i),u=0;f.forEach((m,x)=>{n.vivo(m)&&(m.jf?(u=1,this.jefe(i,m,t,l)):this.pers(i,m,t,x,l))}),!u&&zn&&zn.saca();for(let m of i.T)this.cosa(i,m,t,l);if(i.or){let m=i.or,x=m.y+Math.sin(Yt*3)*3,g=m.sl>0?1.25:1;K.ya("brillo",m.x,x,4,64*g,64*g,[.9,.35,1.3],.75),K.ya("orbe",m.x,x,5,20*g,20*g,[1,1,1],1,{no:1});for(let p=0;p<3;p++){let v=Yt*2.4+p*2.094;K.ya("brillo",m.x+Math.cos(v)*30,x+Math.sin(v)*13,5+Math.sin(v)*20,7,7,Pt(["#ff7ac0","#ffd44a","#6ef0ff"][p],2.4),1)}G()<e*22&&K.nace({k:"brillo",x:m.x+G()*50-25,y:x+G()*50-25,sx:3,vy:24,d:.7,c:Pt("#e0a8ff",2.6)}),l.push([m.x,x,24,300,Pt("#c98aff"),1.5])}(ji>0||i.fase==="fronda")&&(d=1),h&&(d=.7),je.modo!==3&&G()<e*(je.pol?3:9)&&K.nace({k:"humo",no:1,x:s.x0-40+G()*o*.6,y:(i.plano?4:2)+G()*8,z:-60*G(),sx:16,cr:2,vx:90,vy:5,d:1.6,c:[.85,.58,.42],a:.1}),this.termina(e,{oscu:h||t.cinta?1:0,fijas:l,suelo:r,fiesta:d,lento:t.lento,aPant:(m,x)=>[((m-s.x0)*s.z+s.sx)/s.W,1-(s.Y0-x*s.z)/s.H]})},jefe(i,t,e,n){let{dt:s,M:r}=e;zn=zn||new Ya(gn);let a=Yr[t.i]=Yr[t.i]||{x:t.x,y:t.y,t:-1},o=t.g,c=t.t,l=c!==a.t,h=t.x-a.x,d=t.y-a.y;l&&(a.vx=h,a.vy=d),a.x=t.x,a.y=t.y,a.t=c;let f=0;i.fase==="entra"&&(f=Math.max(0,1-i.tf/118));let u=t.y+Math.pow(f,1.6)*300,m=t.x,x=u+52,g=o==="bor"&&t.e==="ja"&&t.inv>0&&c<60;zn.pon({x:m,y:u,e:t.e,g:t.e==="ja"?o:"",t:c,d:t.d,vx:a.vx||0,vy:a.vy||0,hi:t.hi|0,u:t.e==="jx"?Math.min(1,c/120):0,f2:t.f2,inv:g,pu:o==="lat"&&Math.abs(a.vx||0)+Math.abs(a.vy||0)>5},Yt,s,e.jef.c,e.jef.v);let p=Pt("#ff3a5a",1.6);if(n.push([m,x,46,360,Pt(t.f2?"#ff3a4a":"#ff5a7a"),g?.2:1+.25*Math.sin(Yt*5)]),g||K.ya("brillo",m,x,-44,260,220,[.55,.05,.12],.55+.12*Math.sin(Yt*3)),t.f2&&G()<s*24&&K.nace({k:"humo",no:1,x:m+G()*120-60,y:x+G()*70-20,z:-34,sx:18,cr:1.8,vy:46,d:.9,c:[.42,.12,.22],a:.45}),t.e==="jd")for(let v=0;v<4;v++){let b=Yt*5+v*1.57;K.ya("impacto",m+Math.cos(b)*62,x+66+Math.sin(b)*5,14+Math.sin(b)*24,13,13,Pt("#ffd24a",1.6),1,{u:.2,se:v})}if(t.e==="ja"){if(o==="cae"&&(a.vy||0)>-8){let v=.5+.5*Math.sin(Yt*14);K.ya("onda",m,2,0,96,60,[2.2,.35,.2],.5+.4*v,{fl:1,u:.35}),K.ya("brillo",m,3,2,90,16,[1.8,.3,.15],.6*v)}if(o==="cae"&&(a.vy||0)<-8)for(let v=0;v<3;v++)K.nace({k:"chispa",x:m+G()*110-55,y:x+70,z:0,sx:34,sy:2.4,vy:300,vx:0,d:.25,c:[2,.6,.5]});if(o==="emb")if(Math.abs(a.vx||0)>8){for(let b=0;b<3;b++)K.nace({k:"chispa",x:m-t.d*50,y:x+G()*90-45,z:4,sx:40,sy:2.4,vx:-t.d*260,d:.26,c:b%2?[2.4,.7,.5]:[2.4,2.2,2]});Math.abs(m)<e.mm.m&&l&&K.nace({k:"humo",no:1,x:m-t.d*30,y:5,z:10,sx:18,cr:2,vx:-t.d*70,vy:30,ro:.93,d:.6,c:[.82,.56,.4],a:.7})}else{let b=.5+.5*Math.sin(Yt*16);for(let _=1;_<6;_++)K.ya("brillo",m+t.d*(40+_*62),44,2,34,10,[2,.3,.2],b*(.6-_*.08))}if(o==="gri"){let v=Math.min(1,c/40);if(c<48&&G()<s*60){let b=G()*6.28;K.nace({k:"brillo",x:m+Math.cos(b)*150,y:x+Math.sin(b)*110,z:20,sx:5,vx:-Math.cos(b)*230,vy:-Math.sin(b)*170,d:.55,c:[.9,1.2,2.4]})}}if(o==="bor"&&g){for(let _=0;_<3;_++)K.ya("pedazo",m+G()*130-65,x+G()*100-50,10,4+G()*22,2,G()<.5?[2.2,.4,.5]:[.8,.8,.9],.9);let v=i.P[0],b=v.x-v.d*74;c>14&&K.ya("onda",b,v.y+30,8,60+Math.sin(Yt*20)*8,60,[2,.3,.35],.8,{u:.4})}if(o==="bor"&&!g&&t.t>30){let v=.5+.5*Math.sin(Yt*22);K.ya("onda",m,x-6,10,104,104,[2.2,.35,.25],.35+.4*v,{u:.42})}}if(vu==="tormenta"){if(G()<s*.32){Pn=Math.max(Pn,.16),this.luz((G()-.5)*700,360,-300,"#c8b8ff",5,1400,.35);let v=(G()-.5)*900;for(let b=0;b<5;b++)K.nace({k:"rayo",x:v+G()*30,y:330-b*46,z:-900,sx:70,sy:60,r:1.57+G()*.4,d:.22,c:[2.4,2,3],fa:"plano"})}for(let v=0;v<2;v++)G()<s*46&&K.nace({k:"chispa",x:m+G()*760-380,y:330,z:G()*160-120,sx:15,sy:.9,vx:-60,vy:-620,d:.62,c:[.55,.6,.8],a:.5})}},pers(i,t,e,n,s){let{dt:r,M:a,pose:o,RID:c,LIN:l}=e,[h,d,f]=o(t),u=Yr[t.i]=Yr[t.i]||{sy:1,vy:0,le:0,d:t.d,e:"",g:"",aire:0,y:t.y,pa:0,hv:0},m=Math.hypot(t.vx,t.vy),x=c[t.id].c,g=t.x,p=t.y,v=e.sue(t.x,t.y),b=t.y<=v+1.5;u.aire&&b&&t.e!=="l"&&(u.vy=-On(Math.abs(u.uy||0)*.55,1.4,5.5)),!u.aire&&!b&&t.vy>3&&(u.vy=4.2),t.e==="a"&&(u.e!=="a"||u.g!==t.g||t.t<u.t)&&(u.vy=-2.2),t.sl>0&&t.e==="h"&&(u.vy=Math.min(u.vy,-1.4));let _=t.e==="s"||t.e==="cl"?1+On(Math.abs(t.vy)*.01,0,.09):t.e==="a"&&a.M(t,t.g)&&t.t>=a.M(t,t.g).a-1&&t.t<=a.M(t,t.g).z?1.03:1;u.vy+=((_-u.sy)*190-u.vy*15)*r,u.sy=On(u.sy+u.vy*r,.72,1.26),u.uy=t.vy,u.aire=b?0:1;let M=t.e==="c"?On(t.vx*.028*t.d,-.1,.13):t.e==="s"?On(t.vx*.016*t.d,-.1,.1):t.e==="h"||t.e==="ma"?-.1:0;u.le=Li(u.le,M,14,r),u.d=Math.abs(t.d-u.d)<.03?t.d:Li(u.d,t.d,t.e==="c"||t.e==="q"?15:26,r);let S=u.d,T,y,w=0,E=0,C=g,R=p+(t.e==="p"?-2:0),F=u.sy,D=u.le,U=(f||0)*t.d,k=t.e==="a"?a.M(t,t.g):null;if((t.e==="q"||t.e==="g")&&(F*=1+.011*Math.sin(Yt*3.1+t.i*1.7)),t.e==="q"&&(D+=.012*Math.sin(Yt*1.5+t.i*2)),t.e==="bo"||t.e,t.e==="c"&&b&&m>2.2&&(u.pa+=m*r*60,u.pa>(Re?46:34))){u.pa=0;for(let O=0;O<2;O++)K.nace({k:"humo",no:1,x:g-t.d*12,y:p+3,z:8+G()*8,sx:7+G()*5,cr:1.5,vx:-t.d*(20+G()*40),vy:14+G()*20,ro:.95,d:.5,c:[.82,.56,.4],a:.5})}if(t.e==="a"&&k){if((u.e!=="a"||u.g!==t.g||t.t<u.t)&&(u.taj=0),k.gira&&t.t>k.a&&t.t<k.z){let L=Math.cos(t.t*.55);S=t.d*(Math.abs(L)<.06?.06*(L<0?-1:1):L),t.t%3===0&&K.nace({k:"tajo",x:g,y:p+44+G()*16-8,z:9,sx:56,sy:22,r:G()*.4-.2+(G()<.5?3.14:0),vx:t.vx*30,vy:t.vy*30,d:.22,c:Pt(x,1.6),a:.9})}if(t.g==="b"&&(S=-t.d),k.cg&&t.ca>0&&t.t<=k.cg){let L=t.ca/54;if(y="#ffd9a0",w=(t.ca>>2)%2?.35+L*.3:.12,K.ya("aura",g,p+58,-4,46+L*16,78+L*26,Pt(x,1.1+L*1.6),.85,{se:t.i}),K.ya("brillo",g,p+46,-6,70+L*50,70+L*50,Pt("#ffb04a",.8+L),.6),s.push([g,p+40,40,240,Pt("#ffb04a"),.7+L*1.4]),G()<.5){let H=G()*6.28;K.nace({k:"chispa",x:g+Math.cos(H)*70,y:p+46+Math.sin(H)*70,z:8,sx:9,sy:1.6,vx:-Math.cos(H)*240,vy:-Math.sin(H)*240,d:.24,c:Pt("#ffd9a0",2.4)})}}if(k.lag&&t.t<k.lag+3&&t.t>4){y=t.t%4<2?"#6ef0ff":"#ff4fd8",w=.7,T=.55;for(let L=0;L<2;L++)K.ya("pedazo",g+G()*70-35,p+G()*90,10,3+G()*14,2,Pt(L?"#6ef0ff":"#ff4fd8",2),.9)}if(!u.taj&&t.t>=k.a&&!k.gira&&!k.tira&&!k.lluvia&&!k.agarre&&k.x&&t.sl<=0){u.taj=1;let L=((k.lo||20)+(k.hi||80))/2,H=(k.dm||4)>=10,q=k.an||[1,.2],$=t.g==="b"?-t.d:t.d,_t=q[1]>.92&&q[0]<.3,Mt=q[1]<-.5,Xt=/^j[12]$/.test(t.g),Kt=Xt?30:H?82:58,re=_t?1.35:Mt?-1.5:t.g==="d"?-.35:.25,tt=g+$*(Xt?28:_t?8:H?20:18)+t.vx*2;K.nace({k:"tajo",x:tt,y:p+(_t?70:Mt?18:L),z:11,sx:Kt*$,sy:Kt*(Xt?.42:.72),r:re*$,vx:t.vx*40,vy:t.vy*40,d:Xt?.13:H?.26:.19,c:Pt(x,H?2.2:1.5),a:(Xt?.7:1)*(Re?H?.6:.28:1)}),H&&(K.nace({k:"tajo",x:tt-$*6,y:p+L,z:-6,sx:Kt*1.2*$,sy:Kt*.8,r:re*$+.2,d:.32,c:Pt("#ff7a4a",1.2),a:.7}),this.luz(tt,p+L,30,x,1.4,220,.2),b&&K.estalla(7,0,0,()=>({k:"humo",no:1,x:g-$*10,y:p+4,sx:9,cr:1.6,vx:-$*(40+G()*90),vy:10+G()*30,ro:.93,d:.55,c:[.82,.56,.4],a:.55})))}if("x y z h s2 s3 f a b".split(" ").includes(t.g))if(Re)t.t%3===0&&u.g3&&t.sl<=0&&t.t>2&&Re.estela(u.g3,As(t.t%6?"#ff7a4a":"#5ab4f0"),.34,.2);else for(let L=1;L<3;L++)this.ficha(t.id,h,d,g-(t.vx||t.d*3)*L*2.6,p-(t.vy||0)*L*2.4,-2-L,{d:S,r:U,t:As(L===1?"#ff7a4a":"#5ab4f0"),ta:.8,a:.34-L*.09,sy:F,le:D});if(t.g==="s4"&&t.id==="nacho"&&t.t>6){this.ficha("_","ducha",0,g,p+112,3,{});for(let L=0;L<4;L++)K.nace({k:"chispa",x:g-20+G()*40,y:p+108,z:12,sx:9,sy:1.3,vx:G()*20-10,vy:-260,g:300,d:.4,c:Pt("#a8dcff",1.7),re:1});t.t%6===0&&K.nace({k:"humo",no:1,x:g+G()*50-25,y:p+12,sx:16,cr:1.6,vy:22,d:.8,c:[.62,.62,.72],a:.4})}if(t.g==="s4"&&t.id==="juanse"&&t.t>=14&&t.t<22){let L=(22-t.t)/9;for(let H=0;H<5;H++)K.ya("brillo",g+t.d*(34+H*22),p+62,9,20+H*17,18+H*18,[2.4,2.2,1.7],L*.55);s.push([g+t.d*70,p+60,40,320,[1,.94,.78],2.4*L])}}if(t.id==="juanse"&&t.e==="a"&&k&&t.t!==u.t&&t.sl<=0){let O=t.t,L=t.g,H=t.d;if(L==="h"&&O>5&&O<21&&b&&(K.estalla(3,0,0,()=>({k:"chispa",x:g-H*6,y:p+3,z:10,sx:11,sy:1.6,vx:-H*(90+G()*220),vy:30+G()*150,g:520,d:.3+G()*.2,re:1,fa:"cola",c:G()<.4?[3,2.5,1.6]:Pt("#ffb04a",2.2)})),O%2&&K.nace({k:"humo",no:1,x:g-H*16,y:p+4,z:6,sx:9,cr:1.7,vx:-H*60,vy:18,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),L==="s2"&&b&&O%4===1&&O<36){let q=["#ff5fae","#6ef0ff","#ffd44a","#8fff9a","#b58aff"][(O>>2)%5];K.nace({k:"pedazo",fl:1,x:Math.round(g/22)*22,y:p+1.4,z:4,sx:10,sy:10,d:.55,c:Pt(q,1.7),a:.85,fa:"cola"}),K.nace({k:"brillo",x:g,y:p+4,z:0,sx:34,sy:12,d:.4,c:Pt(q,.9)})}if(L==="s2"&&O===36&&K.nace({k:"impacto",x:g+H*18,y:p+112,z:12,sx:26,d:.22,c:[2.4,2.2,1.6]}),L==="s3"&&O>3&&O<22&&(K.nace({k:"columna",x:g+Math.sin(O*.9)*16,y:p+20,z:Math.cos(O*.9)*16,sx:7,sy:42,d:.26,c:Pt("#ffb83a",1.1),a:.4}),K.estalla(2,0,0,()=>({k:"chispa",x:g+G()*40-20,y:p+G()*40,z:8,sx:12,sy:1.7,vx:0,vy:90+G()*200,d:.4,fa:"cola",c:Pt("#ffd86a",2.4)})),O%5===4&&K.nace({k:"onda",fl:1,x:g,y:p+20,z:0,sx:16,cr:2.6,sal:2,d:.35,c:Pt("#ffd04a",1.5)})),L==="x"&&O===13){for(let q=0;q<16;q++)K.nace({k:"pedazo",no:1,x:g+H*46+G()*20-10,y:p+30+G()*20,z:12,sx:4.2,sy:5.4,r:G()*6,vr:G()*14-7,vx:H*(20+G()*170)-40+G()*60,vy:120+G()*230,g:330,ro:.965,d:.9+G()*.6,c:[1.05,1,.9],fa:"cola"});b&&(K.nace({k:"onda",fl:1,x:g+H*50,y:p+2,z:4,sx:16,cr:4.4,sal:2.4,d:.4,c:Pt("#ffd9a0",1.6)}),Qe=Math.max(Qe,6))}(L==="u"||L==="a"||L==="y")&&O===k.a&&K.nace({k:"onda",x:g+H*8,y:p+(L==="u"?64:86),z:-4,sx:18,cr:2.1,sal:2.2,d:.26,c:Pt("#ffb04a",1)}),L==="v"&&O>7&&O<20&&O%3===0&&K.nace({k:"onda",fl:1,x:g,y:p+18+G()*26,z:0,sx:18,cr:1.4,sal:1.8,d:.26,c:[1.5,1.5,1.7]}),L==="j1"&&O===3&&K.nace({k:"brillo",x:g+H*40,y:p+64,z:14,sx:16,d:.16,c:Pt("#ffb04a",1.6)}),L==="U"&&O===22&&b&&K.nace({k:"onda",fl:1,x:g,y:p+2,z:4,sx:20,cr:7,sal:2.4,d:.5,c:Pt(x,1.8)})}if(t.id!=="juanse"&&t.e==="a"&&k&&t.t!==u.t&&t.sl<=0&&Re){let O=t.t,L=t.g,H=t.d,q=t.id,$=O===k.a+1,_t=O>=k.a&&O<=k.z,Mt=g0[q],Xt=(st,mt,Bt,xt,Gt=1.1)=>K.nace({k:"onda",fl:xt,x:g,y:p+mt,z:xt?2:-4,sx:18,cr:Bt,sal:2.2,d:.32,c:Pt(st,Gt)}),Kt=(st,mt)=>K.estalla(st,0,0,()=>({k:"humo",no:1,x:g+mt+G()*30-15,y:p+4,z:6,sx:9+G()*6,cr:1.8,vx:(G()-.5)*150,vy:20+G()*30,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),re=(st,mt,Bt,xt,Gt={})=>K.estalla(st,0,0,()=>({k:"pedazo",no:1,x:g+H*mt+G()*16-8,y:p+Bt+G()*14,z:10,sx:3+G()*2,sy:3+G()*2,r:G()*6,vr:G()*14-7,vx:H*(30+G()*150),vy:90+G()*190,g:380,ro:.97,d:.6+G()*.4,c:typeof xt=="function"?xt():xt,fa:"cola",...Gt})),tt=(st,mt,Bt,xt)=>K.estalla(st,0,0,()=>({k:"chispa",x:g+H*mt,y:p+Bt,z:10,sx:12,sy:1.7,vx:(G()-.35)*H*320,vy:(G()-.2)*300,g:420,re:1,d:.32+G()*.2,fa:"cola",c:Pt(xt,2.2)}));q==="agus"&&((L==="n"||L==="z"||L==="s3")&&_t&&O%4===0&&Xt(O%8?"#ff4f9a":"#38c6f4",L==="z"?46:40,2,1),$&&(L==="y"||L==="a"||L==="u")&&Xt("#ff4f9a",90,2.2,0),$&&L==="s4"&&(Xt("#38c6f4",4,5,1,1.6),Xt("#ff4f9a",44,3.2,0)),$&&L==="v"&&Xt("#38c6f4",10,2.6,1),$&&(L==="t"||L==="d"||L==="s1")&&tt(8,48,L==="d"?14:58,"#ff4f9a"),L==="U"&&O>=20&&O<70&&O%15===5&&Xt(O%2?"#ff4f9a":"#38c6f4",4,5,1,1.4)),q==="nacho"&&($&&(L==="t"||L==="y")&&re(14,L==="t"?48:10,L==="t"?48:110,[1.05,1.05,1],{sx:4.5,sy:2,g:60,ro:.92,d:1.2+G(),vy:40+G()*120}),$&&L==="z"&&b&&(Xt("#ffd9a0",3,5.2,1,1.6),Kt(9,0),Qe=Math.max(Qe,7)),$&&(L==="d"||L==="j3")&&b&&Kt(4,H*26),(L==="h"||L==="s2")&&_t&&O%3===0&&b&&Kt(1,-H*14),L==="s3"&&_t&&O%4===0&&Xt("#ffe2ae",20,1.6,1),$&&(L==="v"||L==="f")&&Xt("#ffe2ae",20,1.8,0,.9)),q==="benja"&&($&&["j3","t","d","x","z","s1"].includes(L)&&b&&re(L==="x"?14:7,40,6,()=>Pt(G()<.6?"#5fae3a":"#8a5a34",1.1)),$&&["f","n","a","v"].includes(L)&&K.nace({k:"brillo",x:g+H*(L==="f"?60:L==="a"?6:20),y:p+(L==="a"?118:L==="v"?6:66),z:16,sx:40,d:.16,c:[2.2,2.3,2.6]}),$&&L==="s4"&&(K.nace({k:"impacto",x:g+H*46,y:p+64,z:14,sx:40,d:.26,c:[2.4,2.4,2.2]}),Xt("#ffffff",60,3.4,0)),(L==="z"||L==="y")&&_t&&O%4===0&&Xt(Mt,L==="z"?16:70,2,L==="z"?1:0,.9)),q==="alfre"&&($&&["x","y","u","v","z"].includes(L)&&tt(12,L==="x"?56:L==="z"?40:16,L==="v"?8:L==="x"?60:110,Mt),(L==="h"||L==="s2")&&_t&&O%4===0&&b&&Kt(1,-H*16),$&&L==="s4"&&b&&(Xt(Mt,3,5,1,1.6),Kt(9,0),Qe=Math.max(Qe,7)),$&&L==="n"&&Xt("#ffd44a",46,2.4,0),L==="s1"&&O===28&&Xt("#8fff9a",60,2.4,0,1.3),L==="z"&&_t&&O%4===0&&Xt(Mt,44,2,1,.9)),q==="mateo"&&(L==="h"&&_t&&b&&re(2,-20,2,()=>G()<.6?[1.2,1.25,1.35]:Pt("#9fdcff",1.3),{vx:-H*(40+G()*170),vy:50+G()*150}),(L==="n"||L==="z")&&_t&&O%4===0&&Xt(Mt,L==="z"?22:62,2.6,1,.9),$&&(L==="v"||L==="t"||L==="j3")&&tt(7,L==="v"?10:60,L==="v"?4:58,Mt),$&&(L==="u"||L==="a")&&K.nace({k:"impacto",x:g+H*10,y:p+148,z:12,sx:24,d:.2,c:[2,2.3,2.6]}),(L==="s3"&&O<14||L==="s4"&&O<18)&&re(2,0,20+G()*70,()=>Pt(["#ff3a6a","#3affd0","#5a7bff","#ffffff"][G()*4|0],1.5),{sx:3+G()*9,sy:2+G()*3,r:0,vr:0,vx:(G()-.5)*160,vy:0,g:0,d:.22}))}if(t.fu>0&&(K.ya("aura",g,p+58,-4,44,76,Pt("#ffc23a",1.5),.8,{se:3+t.i}),s.push([g,p+40,40,200,Pt("#ffc23a"),.7])),t.m>=100&&(K.ya("aura",g,p+60,-5,42,72,[.62,.2,1.15],.5,{se:7+t.i}),G()<r*26&&K.nace({k:"brillo",x:g+G()*46-23,y:p+G()*50,z:9,sx:2.6,vy:60+G()*50,d:.7,c:Pt("#d79aff",3)}),G()<r*7&&K.nace({k:"rayo",x:g+G()*30-15,y:p+20+G()*70,z:10,sx:26,sy:15,r:G()*6,d:.1,c:Pt("#d9a8ff",1.5),fa:"plano",a:.8}),s.push([g,p+46,36,210,Pt("#b066ff"),.8+.25*Math.sin(Yt*10)])),t.sl>3&&(t.e==="h"||t.e==="l")?(y="#ffffff",w=Re?.38:.8,E=Re?.12:.5):t.inv>0&&(t.inv>>2)%2&&t.e!=="a"?T=.5:i.P.some(O=>O.i<t.i&&O.id===t.id)&&!y&&(y="#4a5cff",w=.3),t.sl>0&&(t.e==="h"||t.e==="ma")&&(U+=t.sl%2?.04:-.04,t.e==="h"&&(C+=t.sl%2?2:-2)),t.e==="l"&&m>7){let O=Math.min(3,1+(m>13)+(m>18));for(let L=0;L<O;L++)K.nace({k:"humo",no:1,x:g+G()*20-10-t.vx*L*.4,y:p+44+G()*22-11-t.vy*L*.4,z:-3,sx:10+G()*9,cr:1.7,vx:-t.vx*8,vy:-t.vy*8+16,ro:.94,d:.6,c:m>13?[.75,.42,.34]:[.72,.6,.62],a:.5});if(m>11){if(K.nace({k:"fuego",x:g,y:p+40,z:-4,sx:18,sy:26,cr:-.5,r:Math.atan2(t.vy,t.vx)+1.57,d:.22,c:[1,1,1],a:.8}),Re)t.t%3===0&&u.g3&&Re.estela(u.g3,As(x),.5,.26);else for(let L=1;L<3;L++)this.ficha(t.id,h,d,g-t.vx*L*1.7,p-t.vy*L*1.7,-3-L,{d:S,r:U,t:As(x),ta:.75,a:.36-L*.1});s.push([g,p+44,30,200,Pt("#ff7a3a"),1])}}if(t.e==="g"||t.e==="eg"){let O=t.es/100,L=O>.35?l[t.i%6]:"#ff6a4a";K.ya("burbuja",g,p+45,14,24+O*28,28+O*32,Pt(L,1.15),1),s.push([g,p+45,40,170,Pt(L),.45])}if(t.e==="re"&&(K.ya("brillo",g,p-4,0,60,16,[2,1.7,1.2],1),K.ya("columna",g,p+90,-6,30,110,[1.6,1.1,.6],.7,{u:.3})),t.e==="ma")for(let O=0;O<4;O++){let L=Yt*5+O*1.57;K.ya("impacto",g+Math.cos(L)*22,p+102+Math.sin(L)*4,8+Math.sin(L)*16,8,8,Pt("#ffd24a",1.6),1,{u:.2,se:O})}(u.y>oe.mar.value&&t.y<=oe.mar.value||u.y<oe.mar.value&&t.y>=oe.mar.value)&&this.splash(g,oe.mar.value,Math.min(1.6,.5+m*.06)),u.y=t.y,u.e=t.e,u.g=t.g,u.t=t.t,Re?t.e!=="bo"&&(u.g3=this.cuerpo(t,u,a,[h,d,f],C,p,n*5-4,r,{suelo:b,ci:x,sy:On(1+(F-1)*(b?.35:.6),.86,1.15),t:y&&As(y),ta:w,fl:E,a:T===void 0?1:Math.max(.86,T)})):t.e!=="bo"&&this.ficha(t.id,h,d,C,R,n*2-2,{d:S,r:U,sy:On(F,.7,1.3),le:D,t:y&&As(y),ta:w,a:T===void 0?void 0:Math.max(.86,T),fl:E})},cuerpo(i,t,e,[n,s,r],a,o,c,l,h){let d=[n,s],f=20,u=0,m=0,x=t.d,g=1.25,p=0,v,b,_,M=0,S=i.e,T=S==="a"?e.M(i,i.g):null,y=Math.hypot(i.vx,i.vy),w=i.sl>0;(t.e3!==S||S==="a"&&t.g3k!==i.g||i.t<t.t3)&&(t.nh=(t.nh||0)+1,t.e3=S,t.g3k=i.g),t.t3=i.t;let E=t.vl=t.vl||{v:0,a:0,f:0,w:0,y:.8,dip:0,dv:0},C=S==="c"||S==="q",R=C?Math.max(0,i.vx*i.d):0,F=E.v;w||(E.v=Li(E.v,R,R>E.v?13:9,l),E.a=Li(E.a,l>0?(E.v-F)/l/60*2.2:0,10,l),C?E.f=(E.f+E.v*60*l/d0(E.v))%1:(S==="s"||S==="cl")&&(E.f=0),E.w=C?On((E.v-.1)/.75,0,1):0),t.pt3&&h.suelo&&(E.dv=-On(Math.abs(t.uy3||0)*.42,.6,3.2)),t.pt3=!h.suelo,t.uy3=i.vy,w||(E.dv+=(-E.dip*230-E.dv*21)*l,E.dip=On(E.dip+E.dv*l,-.34,.06));let D=C?pu(E.v*E.w):.8;if(E.y=Li(E.y,D,9,l),C){let k=gu(Yt,i.i*1.9,1);d=E.w>0?Zs(k,mu(E.f,Math.max(.25,E.v),E.a),E.w*E.w*(3-2*E.w)):k,b="anda",f=t.pr3==="a"?13:18,v=E.y}else if(S==="s"||S==="cl")i.dj&&i.t<20?(d=["aba",0],u=i.t*.33,f=30):(d=m0(i.vy,Yt,i.i),b="aire",f=i.t<5&&!i.dj?26:17);else if(S==="g"||S==="eg")d=["cub",0],f=32;else if(S==="ro")d=["aba",0],u=-i.t*.3,g=.95,f=34,o-=8;else if(S==="ed")d=["aba",0],u=i.t*.27,f=34,g=1;else if(S==="h")d=i.t<6?[t.nh%2?"ah":"ahb",0]:["ah",1],f=i.t<6?60:14;else if(S==="l")y>8?(d=["vue",0],u=-i.t*.42,g=1):i.vy>1.5?(d=["ah",0],u=-.4):d=["at",0],f=24;else if(S==="p")d=["at",0],o-=27,f=26;else if(S==="lv"||S==="at")d=["al",i.t<8?0:1],f=16;else if(S==="ma")d=["hu",0],f=8,u=Math.sin(Yt*3)*.08;else if(S==="re")d=gu(Yt,i.i,1),b="anda",f=15;else if(S==="w")d=["aw",(i.t>>3)%2],f=13,x=t.d*.45;else if(S==="a"&&T){f=38,M=i.t>=(T.a||9)-3&&i.t<=(T.z||12)+3?1:0;let k=xu(i.id,i.g,i.t,T);if(k)d=k[0],o+=k[1],b=i.g+t.nh,f=i.t<3?46:30,_=xl(i.id,i.g,i.t),k[2]&&i.t<28&&(x=-i.d),T.cg&&i.ca>0&&i.t<=T.cg&&(a+=Math.sin(Yt*70)*(i.ca/54)*1.4);else{if(i.g==="d")d=["barr",s];else if(T.an&&T.an[1]<-.5)d=["aba",i.t<T.a-1?0:i.t<=T.z?1:2];else if(T.gira){let O=On((i.t-T.a+3)/(T.z-T.a+4),0,1);m=-(O>=1?0:O*6.283*(T.z-T.a>16?2:1))*Math.sign(i.d),O>0&&O<1&&(d=["ar1",1])}else i.g==="b"?x=-i.d:T.gi&&i.t>=T.a-2&&i.t<=T.z+3&&(u=T.gi);T.cg&&i.ca>0&&i.t<=T.cg?(d=[n,0],a+=Math.sin(Yt*70)*(i.ca/54)*1.4,f=26):i.t>=T.a-3&&i.t<=T.z?f=62:i.t>T.z+3&&(f=14)}}t.pr3=C?t.pr3==="a"&&E.w<1&&i.t<14?"a":"q":S,E.dip&&h.suelo&&(C||S==="a")&&(b=b||n+s,d=Array.isArray(d)?$a[d[0]][Math.min(d[1],$a[d[0]].length-1)]:d,d={...d,p:[d.p[0],d.p[1]+E.dip]}),w&&!(S==="h"||S==="l")&&(f=0);let U=Re.pone("p"+i.i,i.id,a,o,c,{po:d,k:f,d:x,r:u?u*i.d:0,y0:g,gira:m,vivo:p,yaw:v,pe:1,clip:b,lle:_,fa:i.i*1.9,sinm:n==="moc",...h},l);if(!w){let k=Pt(g0[i.id]||h.ci||"#fff",1.4),O=T&&T.dm>=10?8.5:5.5;for(let L=0;L<4;L++){let H=t.pu3&&t.pu3[L],q=U.pu[L],$=H?Math.hypot(q.x-H.x-i.vx,q.y-H.y-i.vy):0;Xr.punto(i.i*4+L,q,M*On(($-2.6)/6,0,1)*.9,k,O),(t.pu3=t.pu3||[])[L]={x:q.x,y:q.y}}}return U},splash(i,t,e){let n=je.gota,s=r=>[r[0]*n[0],r[1]*n[1],r[2]*n[2]];if(je.modo===1){for(let r=0;r<14;r++)K.nace({k:"humo",no:1,x:i+G()*70-35,y:t+G()*20,z:G()*30-10,sx:22,cr:2.4,vx:(G()-.5)*170,vy:90*G()*e,ro:.94,d:1.1,c:[1.2,.95,.72],a:.75});return}K.estalla(Math.round(26*e),0,0,()=>({k:"chispa",x:i+G()*36-18,y:t+2,z:G()*20-6,sx:9,sy:2.2,vx:(G()-.5)*240*e,vy:(150+G()*320)*e,g:760,d:.9,c:s([.95,.68,.62]),fa:"cola"}));for(let r=0;r<8;r++)K.nace({k:"humo",no:1,x:i+G()*60-30,y:t+8,sx:18,cr:2,vx:(G()-.5)*90,vy:60*G()*e,ro:.94,d:.8,c:s([.85,.62,.6]),a:.5});K.nace({k:"onda",fl:1,x:i,y:t+1,z:0,sx:16,cr:7*e,sal:2,d:1,c:s([1,.75,.68]),a:.9})},cosa(i,t,e,n){let s=t.y;switch(t.k){case"vinilo":K.ya("brillo",t.x,s,2,44,44,Pt("#8fc4ff",.8),.7),K.ya("onda",t.x,s,5,32,32,[1.6,1.5,1.3],.8,{u:.55}),t.t%2===0&&K.nace({k:"brillo",x:t.x,y:s,z:-2,sx:20,cr:-.7,d:.24,c:Pt("#8fc4ff",1),a:.8}),this.ficha("_","vinilo",t.t>>1,t.x,s,4,{s:1.45,r:t.t*.3*t.d}),n.push([t.x,s,30,190,Pt("#8fc4ff"),.9]);break;case"perro":t.t%7===0&&K.nace({k:"humo",no:1,x:t.x-t.d*18,y:4,z:8,sx:8,cr:1.6,vx:-t.d*50,vy:16,d:.45,c:[.82,.56,.4],a:.6}),this.ficha("_","drun",t.t>>2,t.x,Math.abs(Math.sin(t.t*.25))*6,6,{d:t.d,s:1.15});break;case"papel":this.ficha("_","papel",0,t.x,s-Math.sin(t.t*.15+t.n)*4,4,{r:Math.sin(t.t*.12+t.n)*.7,d:Math.cos(t.t*.13+t.n)});break;case"golf":K.nace({k:"brillo",x:t.x,y:s,z:2,sx:9,cr:-.8,d:.26,c:[2.2,2,1.6],a:.9}),this.ficha("_","golf",0,t.x,s,5,{}),n.push([t.x,s,20,120,[1,.9,.7],.7]);break;case"audio":{let r=t.t/60;for(let a=0;a<4;a++){let o=(r*2.2+a/4)%1;K.ya("tajo",t.x-t.d*10,s,5,(20+o*34)*t.d,24+o*38,a%2?[1.9,1.1,.3]:[1.7,1.6,1.4],1-o,{u:.42,se:a})}for(let a=0;a<5;a++){let o=3+Math.abs(Math.sin(r*14+a*1.3))*11;K.ya("pedazo",t.x-12+a*6,s,7,2.2,o+1.4,[.02,.02,.04],1,{no:1}),K.ya("pedazo",t.x-12+a*6,s,8,1.7,o,[.5,2.2,.45],1)}n.push([t.x,s,30,170,Pt("#74e06a"),.8]);break}case"punto":{let r=Math.min(1,t.t/8);K.nace({k:"brillo",x:t.x,y:s,z:0,sx:15,cr:-.8,d:.22,c:[1.8,.35,.4],a:.8}),K.ya("orbe",t.x,s,8,17*r,17*r,[1,1,1],1,{no:1}),K.ya("brillo",t.x,s,9,36,36,[2.4,.5,.5],.9),n.push([t.x,s,28,180,Pt("#ff5a5a"),1]);break}case"dron":if(this.ficha("_","dron",t.t>>1,t.x,s-Math.sin(t.t*.08)*3,5,{}),K.ya("brillo",t.x,s-4,6,9,9,(t.t>>3)%2?[2.6,.3,.2]:[.2,1.8,2.4],1),t.ti>0){let r=t.ti/8;K.ya("columna",t.x,s-58,7,13,54,[.5,2.2,2.6],r,{u:.25}),K.ya("brillo",t.x,s-110,8,34,14,[.6,2.4,2.8],r),n.push([t.x,s-60,30,260,Pt("#6ef0ff"),2.2*r])}break;case"huanaco":(t.t+t.n*3)%5===0&&K.nace({k:"humo",no:1,x:t.x-t.d*22,y:t.y-24,z:10,sx:15,cr:1.9,vx:-t.d*40,vy:26,d:.75,c:[.86,.6,.42],a:.7}),this.ficha("_","hcorre",(t.t/5|0)+t.n,t.x,t.y-30,t.n%3*7-7,{d:t.d,s:1.15});break;case"auto":{for(let r of[14,40])K.nace({k:"brillo",x:t.x-t.d*76,y:r,z:-3,sx:30,sy:7,cr:.2,vx:-t.d*40,d:.3,c:r<20?Pt("#ff4fd8",1.6):Pt("#6ef0ff",1.6)});for(let r=0;r<6;r++)K.ya("brillo",t.x+t.d*(96+r*26),30-r*2,8,30+r*12,14+r*6,[1.1,1,.8],.3-r*.045);n.push([t.x+t.d*190,40,50,330,[1,.93,.8],1.5]),t.t%2===0&&K.nace({k:"humo",no:1,x:t.x-t.d*60,y:5,z:12,sx:14,cr:2.4,vx:-t.d*90,vy:22,d:.7,c:[.8,.56,.44],a:.7}),this.ficha("_","jacob",0,t.x,-2,8,{d:t.d,s:1.6,fl:-.3});break}case"cae":if(t.t<22&&t.t>=0){let r=t.t/22;K.ya("onda",t.x,(t.y0||0)+1,0,46*(1.5-.5*r),46*(1.5-.5*r)*.62,[2.2,.35,.2],.5+.5*r,{fl:1,u:.35}),K.ya("brillo",t.x,(t.y0||0)+3,2,40*r+8,12,[1.8,.3,.15],r*.7)}break}},T3:i=>As(i),fichaT(i,t,e,n,s,r){this.ficha(i,t,e,n,-s,r.z===void 0?6:r.z,{d:r.d,s:r.s,r:r.r,a:r.a,t:r.t&&As(r.t),ta:r.ta,fl:-.34})},evento(i,t,e){let[n,s,r,a]=i,o=s>=0?t.P[s]:null,c=o?o.x:r,l=o?o.y:0,h=o?e.RID[o.id].c:"#fff",d=e.calma?.45:1;if(Mu)if(n==="pega"){let f=r/10,u=f>7,m=f>13,x=o.ul!==void 0&&t.P[o.ul]?t.P[o.ul]:null,g=x?Math.sign(c-x.x)||1:-o.d,p=c-g*8,v=l+56,b=Math.round((u?m?46:28:14)*d);K.nace({k:"impacto",x:p,y:v,z:16,sx:u?m?112:74:36,d:u?.18:.11,c:u?[1.7,.7,.24]:[1.1,.85,.5],r:G()*6}),K.nace({k:"brillo",x:p,y:v,z:14,sx:u?110:46,d:.14,c:u?[1.1,.42,.16]:[.55,.4,.25]}),u&&(K.nace({k:"onda",x:p,y:v,z:15,sx:20,cr:m?6:4,sal:3,d:.32,c:[2,1.3,.8]}),this.aro(p,v,m?.034:.022));let _=x&&x.e==="a"?1:0;K.estalla(b,0,0,()=>{let S=(G()-.5)*(u?1.7:2.6)+(o.vy>4?.7:.15),T=(u?300:190)*(.35+G()*1.2);return{k:"chispa",x:p,y:v,z:14+G()*10,sx:u?16:10,sy:u?2.3:1.7,vx:Math.cos(S)*T*g,vy:Math.sin(S)*T+60,g:520,ro:.97,d:.28+G()*.4,re:1,fa:"cola",c:G()<.3?[3,2.6,2]:G()<.5?Pt("#ffb04a",2.2):Pt(h,1.9)}}),u&&K.estalla(Math.round(9*d),0,0,()=>({k:"pedazo",no:1,x:p,y:v,z:12,sx:1.6+G()*2.4,vx:g*(60+G()*260),vy:80+G()*240,g:640,vr:G()*20-10,d:.7+G()*.4,re:1,fa:"cola",c:Pt(h,.9)})),this.luz(p,v,34,u?"#ffb070":"#ffe0b8",u?m?5.5:3.6:1.8,u?330:190,u?.28:.16);let M=Yr[o.i];M&&(M.vy=-2.6),u&&(Qe=Math.max(Qe,m?13:7))}else if(n==="cubre")K.nace({k:"onda",x:r,y:a,z:16,sx:16,cr:2.2,sal:2,d:.22,c:[.8,1.5,2.2]}),K.estalla(10,0,0,()=>({k:"chispa",x:r,y:a,z:14,sx:9,sy:1.5,vx:(G()-.5)*360,vy:(G()-.3)*280,g:300,d:.26,c:[1,1.8,2.5]})),this.luz(r,a,30,"#8fd0ff",1.6,180);else if(n==="super"){Pn=.35,this.luz(c,l+50,50,h,5,420,.7),K.nace({k:"columna",x:c,y:l+190,z:-8,sx:52,sy:260,d:.7,c:Pt(h,1)});for(let f=0;f<2;f++)K.nace({k:"onda",x:c,y:l+48,z:-6,t:-f*.12,sx:24,cr:7,sal:2.2,d:.55,c:Pt(h,.75)});K.estalla(44,0,0,f=>{let u=f*6.28;return{k:"chispa",x:c+Math.cos(u)*190,y:l+50+Math.sin(u)*190,z:6,sx:20,sy:2,vx:-Math.cos(u)*430,vy:-Math.sin(u)*430,d:.42,c:Pt(h,2.6)}}),this.aro(c,l+50,-.05)}else if(n==="lag")K.estalla(30,0,0,()=>({k:"pedazo",x:r+G()*50-25,y:l+G()*90,z:10,sx:2+G()*13,sy:1.6,vx:(G()-.5)*200,d:.3+G()*.2,fa:"cola",c:G()<.5?Pt("#6ef0ff",2):Pt("#ff4fd8",2)}));else if(n==="grito"){for(let f=0;f<4;f++)K.nace({k:"onda",x:c,y:l+60,z:10,t:-f*.1,sx:26,cr:8.5,sal:1.8,d:.6,c:Pt(h,1.9)});this.aro(c,l+60,.06),this.luz(c,l+60,40,h,4,420,.5)}else if(n==="onda"){for(let f=0;f<2;f++)K.nace({k:"onda",fl:1,x:c,y:l+2,z:4,t:-f*.08,sx:20,cr:r/22,sal:2.4,d:.5,c:Pt(h,2)});K.estalla(22,0,0,f=>({k:"humo",no:1,x:c+Math.cos(f*6.28)*20,y:l+5,z:Math.sin(f*6.28)*20,sx:12,cr:1.8,vx:Math.cos(f*6.28)*190,vz:Math.sin(f*6.28)*70,vy:20+G()*30,ro:.92,d:.6,c:[.85,.6,.42],a:.7})),this.aro(c,l+12,.035),this.luz(c,l+20,40,h,3,300,.35)}else if(n==="cayo")K.nace({k:"impacto",x:r,y:10+(a||0),z:16,sx:88,d:.2,c:[2.2,1.3,.6]}),K.nace({k:"onda",fl:1,x:r,y:(a||0)+2,z:4,sx:18,cr:5,sal:2.4,d:.45,c:[1.8,1.2,.8]}),K.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:6+(a||0),z:8,sx:13,cr:1.9,vx:(G()-.5)*320,vy:20+G()*90,ro:.92,d:.65,c:[.86,.62,.44],a:.75})),K.estalla(12,0,0,()=>({k:"pedazo",no:1,x:r,y:10+(a||0),z:10,sx:2+G()*3,vx:(G()-.5)*300,vy:120+G()*220,g:650,vr:12,re:1,d:.9,fa:"cola",c:[.45,.26,.14]})),this.luz(r,24,60,"#ffb070",1.8,280,.3),this.aro(r,10,.03);else if(n==="pisa"||n==="cae"){let f=n==="cae";K.estalla(f?14:7,0,0,u=>({k:"humo",no:1,x:c+(u-.5)*22,y:l+3,z:6+G()*8,sx:f?12:8,cr:1.7,vx:(u-.5)*(f?320:180),vy:10+G()*24,ro:.91,d:.5,c:[.84,.6,.43],a:.62}));for(let u of Sl)Math.abs(u.userData.x-c)<u.userData.w/2&&Math.abs(u.userData.y-l)<3&&(u.userData.gz=(c-u.userData.x)*-.0016)}else if(n==="salta")K.estalla(6,0,0,f=>({k:"humo",no:1,x:c+(f-.5)*16,y:l+3,z:8,sx:8,cr:1.5,vx:(f-.5)*150,vy:6,ro:.92,d:.4,c:[.84,.6,.43],a:.55}));else if(n==="salta2")K.nace({k:"onda",fl:1,x:c,y:l+4,z:0,sx:14,cr:2.4,sal:2,d:.35,c:[1.8,1.7,1.6]}),K.nace({k:"onda",fl:1,x:c,y:l-6,z:0,t:-.05,sx:12,cr:1.8,sal:2,d:.35,c:Pt(h,1.6)});else if(n==="persigue")K.estalla(12,0,0,()=>({k:"chispa",x:c-o.vx*G()*10,y:l+20+G()*60,z:-4,sx:26,sy:2,vx:o.vx*30,vy:o.vy*30,d:.24,c:Pt(h,2)}));else if(n==="fuerte")K.nace({k:"onda",x:c,y:l+54,z:12,sx:24,cr:7,sal:3,d:.4,c:[2.4,1.2,.6]}),this.aro(c,l+54,.036),r>130&&(ji=e.calma?0:.1,this.luz(c,l+54,50,"#ff8a4a",7,520,.4));else if(n==="rompe"||n==="orberompe")K.estalla(34,0,0,()=>({k:"chispa",x:c,y:l+50,z:12,sx:14,sy:2,vx:(G()-.5)*620,vy:(G()-.3)*560,g:420,d:.6,fa:"cola",c:n==="rompe"?Pt("#ff8a5a",2.4):Pt(["#ff7ac0","#ffd44a","#6ef0ff"][G()*3|0],2.2)})),this.aro(c,l+50,.05),this.luz(c,l+50,40,n==="rompe"?"#ff7a4a":"#c98aff",5,420,.45);else if(n==="llena"||n==="perfecto"){let f=n==="llena"?[1.5,.7,2.5]:[1.1,1.9,2.6];for(let u=0;u<2;u++)K.nace({k:"onda",x:c,y:l+46,z:10,t:-u*.1,sx:20,cr:5,sal:2.4,d:.5,c:f});this.luz(c,l+46,36,n==="llena"?"#c98aff":"#bfe6ff",3.4,300,.4),n==="perfecto"&&(Pn=.12)}else if(n==="fuera"||n==="nocaut"){let f=n==="fuera"?r:c,u=n==="fuera"?a:l+50,m=Math.atan2(80-u,-f),x=e.LIN[s%6];for(let g=0;g<9;g++)K.nace({k:"columna",x:f+Math.cos(m+(g-4)*.1)*250,y:u+Math.sin(m+(g-4)*.1)*250,z:14-g,r:m+(g-4)*.1-1.571,sx:20+G()*32,sy:270,d:.5+G()*.3,c:g%3===0?[2.6,2.4,2.2]:g%3===1?Pt(x,2):Pt("#ffb04a",1.8)});K.nace({k:"onda",x:f,y:u,z:14,sx:40,cr:9,sal:2.5,d:.7,c:Pt(x,2)}),K.estalla(60,0,0,()=>{let g=m+(G()-.5)*1.3,p=260+G()*760;return{k:"chispa",x:f,y:u,z:14,sx:26,sy:2.8,vx:Math.cos(g)*p,vy:Math.sin(g)*p,g:260,ro:.98,d:.6+G()*.7,fa:"cola",c:G()<.4?[3,2.7,2.2]:Pt(x,2.4)}}),this.luz(f*.8,u,60,x,8,700,.7),this.aro(f,u,.07),Pn=e.calma?0:.35,Qe=20,n==="nocaut"&&(ji=e.calma?0:.14),!t.plano&&n==="fuera"&&a<0&&this.splash(f,oe.mar.value,2)}else if(n==="pared")K.nace({k:"onda",x:r,y:a+50,z:10,sx:18,cr:5,sal:2.4,d:.4,c:[2,1.6,1.2]}),K.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:a+50+G()*60-30,z:6,sx:13,cr:1.7,vx:-Math.sign(r)*(40+G()*160),vy:(G()-.4)*120,ro:.92,d:.6,c:[.84,.62,.46],a:.7})),this.aro(r,a+50,.035);else if(n==="ko")Pn=e.calma?0:.5;else if(n==="come")K.estalla(12,0,0,()=>({k:"brillo",x:c+G()*50-25,y:l+G()*70,z:12,sx:4,vy:60+G()*40,d:.8,c:Pt("#7fe89a",2.6)}));else if(n==="jgolpe"){let f=a?100:150;K.nace({k:"onda",fl:1,x:r,y:o.y+2,z:4,sx:26,cr:f/17,sal:2.4,d:.5,c:[2.4,.9,.6]}),K.nace({k:"impacto",x:r,y:o.y+(a?50:14),z:18,sx:150,d:.22,c:[2.2,.8,.5]}),K.estalla(26,0,0,u=>({k:"humo",no:1,x:r+(u-.5)*90,y:o.y+6,z:10,sx:18,cr:2,vx:(u-.5)*620,vy:20+G()*70,ro:.92,d:.7,c:[.86,.62,.44],a:.75})),K.estalla(18,0,0,()=>({k:"pedazo",no:1,x:r+G()*80-40,y:o.y+10,z:12,sx:3+G()*4,vx:(G()-.5)*460,vy:150+G()*300,g:700,vr:12,re:1,d:1,fa:"cola",c:[.5,.14,.22]})),this.aro(r,o.y+20,.05),this.luz(r,40,60,"#ff6a5a",4,420,.35),Qe=Math.max(Qe,14)}else if(n==="jonda"){for(let f=0;f<3;f++)K.nace({k:"onda",x:c,y:l+50,z:12,t:-f*.09,sx:20,cr:r/19,sal:1.6,d:r/6.4/60+.1,c:f?[.5,.8,1.7]:[1,1.5,2.8]});this.aro(c,l+50,.05),this.luz(c,l+50,40,"#8fb0ff",3,420,.6)}else if(n==="jfase"){for(let f=0;f<4;f++)K.nace({k:"onda",x:c,y:l+50,z:10,t:-f*.1,sx:30,cr:9,sal:2,d:.6,c:[2.4,.4,.4]});this.aro(c,l+50,.08),this.luz(c,l+50,60,"#ff3a3a",7,700,.8),Pn=e.calma?0:.3,Qe=18}else if(n==="jvuelve")K.estalla(26,0,0,()=>({k:"pedazo",x:c+G()*130-65,y:l+G()*110,z:10,sx:3+G()*18,sy:2,vx:(G()-.5)*240,d:.3+G()*.2,fa:"cola",c:G()<.5?[2.4,.5,.5]:[2,2,2]})),this.luz(c,l+50,40,"#ff5a5a",3,300,.3);else if(n==="jpun"||n==="jtira")this.luz(c,l+40,50,"#ff6a6a",2.4,260,.2);else if(n==="jroto"){let f=c+G()*110-55,u=l+52+G()*80-40;K.nace({k:"impacto",x:f,y:u,z:26,sx:80+a*.4,d:.2,c:[2.2,1.2,.5]}),K.nace({k:"fuego",x:f,y:u,z:22,sx:34,sy:50,cr:.6,d:.4,c:[1,1,1]}),K.estalla(12,0,0,()=>({k:"chispa",x:f,y:u,z:24,sx:16,sy:2,vx:(G()-.5)*560,vy:(G()-.3)*520,g:420,d:.5,fa:"cola",c:[3,1.4,.8]})),this.luz(f,u,50,"#ffb070",3,380,.2),Qe=Math.max(Qe,5+a*.06)}else if(n==="jmuere")ji=e.calma?0:.22,Qe=24,Pn=e.calma?0:.5,this.aro(c,l+50,.09);else if(n==="jfin"){Pn=e.calma?.2:.9,Qe=26;for(let f=0;f<5;f++)K.nace({k:"onda",x:c,y:l+50,z:10,t:-f*.08,sx:40,cr:14,sal:2.2,d:.9,c:f%2?[2.6,2.2,1.4]:[2.4,.7,.5]});K.estalla(110,0,0,()=>{let f=G()*6.28,u=120+G()*760;return{k:G()<.5?"chispa":"pedazo",no:0,x:c,y:l+50,z:14,sx:G()<.5?22:5,sy:3,vx:Math.cos(f)*u,vy:Math.sin(f)*u+80,g:420,ro:.98,r:G()*6,vr:G()*16-8,d:.8+G()*1.1,re:1,fa:"cola",c:[[2.6,.6,.6],[2.6,2.4,2],[.5,2.2,1.6],[2.4,1.7,.4]][G()*4|0]}}),this.luz(c,l+50,80,"#ffd9a0",10,900,1),this.aro(c,l+50,.12)}else n==="manada"&&this.luz(0,60,80,"#ffb070",2,700,1)},menu(i){zn&&zn.saca();let{dt:t,W:e,H:n,ids:s,port:r}=i;Re&&Re.empieza(),this.pon("menu");let a=r?e/400:Math.min(n/330,e/700),o=r?n*.455:n*.7,c=Math.sin(Yt*.13)*(r?16:46),l=-e/2/a+c*.3,h=e/a,d=n/a,f=1.3*Math.max(h*.95,d*.62);this.lente(l,l+h,(o-n)/a,o/a,c,112+Math.sin(Yt*.2)*6,f);let u=[-158,-104,-58,60,108,160],m=[-14,-46,-64,-60,-40,-8];s.forEach((g,p)=>{let v=p<3?1:-1,b=(Yt*.23+p*.37)%3<.34;Re?Re.pone("m"+p,g,u[p],0,m[p],{po:b?["aw",(Yt*5|0)%2]:g==="benja"&&(Yt*.2|0)%3===0?["gri",(Yt*3|0)%2]:g==="alfre"&&(Yt*.17|0)%3===1?["com",(Yt*2|0)%2]:g==="juanse"&&(Yt*.15|0)%3===2?["sel",1]:g==="nacho"?["hu",0]:["pie",0],d:v,yaw:[.95,.75,.55,.55,.75,.95][p],k:9,vivo:1,fa:p*1.7,s:1},t):this.ficha(g,b?"aw":"gd",b?Yt*7|0:Yt*3.4+p*1.3|0,u[p],0,m[p],{d:v,sy:1+.012*Math.sin(Yt*3+p*1.9)})}),G()<t*30&&K.nace({k:"fuego",x:G()*16-8,y:26,z:-26+G()*8,sx:15,sy:30,cr:-.25,vy:26,d:.6,c:[1,1,1],a:.85}),G()<t*16&&K.nace({k:"chispa",x:G()*24-12,y:40,z:-20,sx:4,sy:1.3,vx:(G()-.4)*40,vy:60+G()*90,d:1.6,ro:.99,c:[2.8,1.1,.3],fa:"cola"}),G()<t*4&&K.nace({k:"humo",no:1,x:0,y:70,z:-30,sx:16,cr:2.6,vx:14,vy:44,d:2.6,c:[.3,.2,.26],a:.22});let x=.85+.2*Math.sin(Yt*13)+.12*Math.sin(Yt*29);K.ya("brillo",0,30,-20,110,96,[1.1,.42,.12],.6*x),this.termina(t,{fijas:[[0,34,10,330,[1,.48,.16],2.5*x]],suelo:()=>0,ex:i.ex||.94,bo:1.4,fiesta:.15})}};Su.vista=function(i,t){let{dt:e}=t;Re&&Re.empieza(),this.pon("isla",t.mm,i);let n=t.l.length,s=t.H>t.W*1.05,r=n<=2?s?172:300:s?272:380,a=(s?t.H*.56:t.H*.6)/(n<=2?150:t.jefe?250:175),o=Math.min(t.W/r,a),c=s?t.H*.56:t.H*.66,l=Math.sin(Yt*.22)*(n<=2?9:14),h=t.W/o,d=t.H/o,f=-h/2+l*.35,u=1.42*Math.max(h*.95,d*.62);if(this.lente(f,f+h,(c-t.H)/o,c/o,l,(t.jefe?120:96)+Math.sin(Yt*.3)*3,Math.max(330,u)),t.l.forEach((x,g)=>{let p=x.habla?Math.max(0,Math.sin(Yt*8.5))*1.6:0,v=x.p?["aw","gri","com"].includes(x.p)?[x.p,(Yt*(x.p==="aw"?5:3)|0)%2]:[x.p,x.p==="sel"?1:0]:["pie",0];Re&&Re.pone("e"+g,x.id,x.x,p,x.z||0,{po:v,d:x.d,yaw:x.yaw,k:11,vivo:1,fa:g*1.7,clip:(x.p||"q")+(x.p==="aw"||x.p==="gri"?(Yt*(x.p==="aw"?5:3)|0)%2:""),s:1},e)}),t.jefe){zn=zn||new Ya(gn);let x=Math.min(1,t.jefe.u),g=1-Math.pow(1-x,3);zn.pon({x:0,y:(s?122:108)+(1-g)*260+Math.sin(Yt*1.3)*6,e:"jq",g:"",t:0,d:Math.sin(Yt*.4)>0?1:-1,k:.92,hi:0,f2:t.jefe.en},Yt,e,t.jefe.c,t.jefe.v),K.ya("brillo",0,170,-60,300,240,[.55,.05,.12],.6*g)}else zn&&zn.saca();i==="tormenta"&&(G()<e*.4&&(Pn=Math.max(Pn,.18),this.luz((G()-.5)*700,360,-300,"#c8b8ff",5,1400,.35)),G()<e*70&&K.nace({k:"chispa",x:G()*760-380,y:330,z:G()*160-120,sx:15,sy:.9,vx:-60,vy:-620,d:.62,c:[.55,.6,.8],a:.5})),t.fin&&G()<e*16&&K.nace({k:"pedazo",x:G()*360-180,y:250,z:G()*80-40,sx:3,sy:4.5,r:G()*6,vr:G()*10-5,vx:G()*30-15,vy:-70-G()*40,d:3.4,c:[[2,1.6,.3],[.3,1.8,.9],[.4,.9,2.4],[2.4,.6,.5]][G()*4|0],a:.95}),t.estalla&&K.estalla(40,0,0,()=>({k:"chispa",x:0,y:170,z:20,sx:18,sy:2,vx:(G()-.5)*700,vy:(G()-.4)*560,g:300,d:.6,fa:"cola",c:[2.6,.7,.6]}));let m=He?He.K.F.position.y:ne.fondo.position.y;this.termina(e,{suelo:()=>0,fiesta:t.fin?.6:0,bo:1.35})};var y0={},As=i=>y0[i]||(y0[i]=new kt(i));Su.foto=function(i,t){Re&&Re.empieza(),this.pon(t.pl?"plano":"isla",t.mm,i);let e=t.z,n=innerWidth/e,s=innerHeight/e,r=-n/2+(t.x||0),a=t.Y;this.lente(r,r+n,a/e-s,a/e,t.ex||0,t.ey||150,1.42*Math.max(n*.95,s*.62)),(t.g||[]).forEach((o,c)=>{if(o.a){let l=Motor.M({id:o.id},o.a[0]),h=xu(o.id,o.a[0],o.a[1],l);h&&(o.po=h[0],o.y=(o.y0||0)+h[1],o.lle=xl(o.id,o.a[0],o.a[1]),o.pe=1)}Re.pone("f"+c,o.id,o.x,o.y||0,o.z||0,{po:o.po,d:o.d,r:o.r||0,yaw:o.yaw===void 0?.8:o.yaw,k:0,sinm:o.sinm,pe:o.pe,lle:o.lle,gira:o.gira||0,suelo:o.su,s:1},1/60)}),t.imp&&K.ya("impacto",t.imp[0],t.imp[1],16,t.imp[2],t.imp[2],[2,1,.4],1,{u:.15,se:.3}),this.termina(t.dt===void 0?1/60:t.dt,{suelo:()=>0})};window.Escena3D=Su;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
