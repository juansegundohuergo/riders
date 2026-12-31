(()=>{var mu=0,dh=1,gu=2;var ks=1,xu=2,Dr=3,xs=0,bn=1,Te=2,Di=0,Rr=1,ph=2,mh=3,gh=4,Ri=5;var Gs=100,vu=101,yu=102,_u=103,bu=104,Mu=200,ni=201,Su=202,Tu=203,xh=204,Yi=205,wu=206,Au=207,Eu=208,Iu=209,Cu=210,Du=211,Ru=212,Pu=213,Lu=214,Uo=0,Fo=1,zo=2,vr=3,Oo=4,Bo=5,ko=6,Go=7,gc=0,Nu=1,Uu=2,qn=0,vh=1,yh=2,_h=3,bh=4,Mh=5,Sh=6,Th=7;var wh=300,vs=301,Vs=302,xc=303,vc=304,La=306,yr=1e3,Mi=1001,Vo=1002,Ke=1003,Fu=1004;var Na=1005;var an=1006,yc=1007;var ys=1008;var Fn=1009,Ah=1010,Eh=1011,Pr=1012,_c=1013,fi=1014,ii=1015,Rn=1016,bc=1017,Mc=1018,Lr=1020,Ih=35902,Ch=35899,Dh=1021,Rh=1022,zn=1023,Ti=1026,_s=1027,Sc=1028,Tc=1029,bs=1030,wc=1031;var Ac=1033,Ua=33776,Fa=33777,za=33778,Oa=33779,Ec=35840,Ic=35841,Cc=35842,Dc=35843,Rc=36196,Pc=37492,Lc=37496,Nc=37488,Uc=37489,Ba=37490,Fc=37491,zc=37808,Oc=37809,Bc=37810,kc=37811,Gc=37812,Vc=37813,Hc=37814,Wc=37815,Xc=37816,Yc=37817,jc=37818,qc=37819,Zc=37820,Jc=37821,$c=36492,Kc=36494,Qc=36495,tl=36283,el=36284,ka=36285,nl=36286;var aa=2300,Ho=2301,Po=2302,nh=2303,ih=2400,sh=2401,rh=2402;var zu=3200,Ga=3201;var Va=0,Ou=1,Zn="",nn="srgb",oa="srgb-linear",ca="linear",Ce="srgb";var Lo=7680;var Bu=519,ku=512,Gu=513,Vu=514,il=515,Hu=516,Wu=517,sl=518,Xu=519,Yu=35044,ji=35048;var Ph="300 es",li=2e3,_r=2001;function Ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=br("canvas");return i.style.display="block",i}var Bf={},Mr=null;function Lh(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function qu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=qu(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=qu(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ls(...i){let t=i.join(" ");t in Bf||(Bf[t]=!0,te(...i))}function Zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ju={[Uo]:Fo,[zo]:ko,[Oo]:Go,[vr]:Bo,[Fo]:Uo,[ko]:zo,[Go]:Oo,[Bo]:vr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Wo=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function zd(i,t){return(i%t+t)%t}function Rl(i,t,e){return(1-e)*i+e*t}function Jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var pt=Bh,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],u=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==h||f!==m){let g=c*u+l*h+f*m+d*x;g<0&&(u=-u,h=-h,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,c=c*p+u*o,l=l*p+h*o,f=f*p+m*o,d=d*p+x*o}else{c=c*p+u*o,l=l*p+h*o,f=f*p+m*o,d=d*p+x*o;let v=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=v,l*=v,f*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[a],u=r[a+1],h=r[a+2],m=r[a+3];return t[e]=o*m+f*d+c*h-l*u,t[e+1]=c*m+f*u+l*d-o*h,t[e+2]=l*m+f*h+o*u-c*d,t[e+3]=f*m-o*d-c*u-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),d=o(r/2),u=c(n/2),h=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*h*m,this._y=l*h*d-u*f*m,this._z=l*f*m+u*h*d,this._w=l*f*d-u*h*m;break;case"YXZ":this._x=u*f*d+l*h*m,this._y=l*h*d-u*f*m,this._z=l*f*m-u*h*d,this._w=l*f*d+u*h*m;break;case"ZXY":this._x=u*f*d-l*h*m,this._y=l*h*d+u*f*m,this._z=l*f*m+u*h*d,this._w=l*f*d-u*h*m;break;case"ZYX":this._x=u*f*d-l*h*m,this._y=l*h*d+u*f*m,this._z=l*f*m-u*h*d,this._w=l*f*d+u*h*m;break;case"YZX":this._x=u*f*d+l*h*m,this._y=l*h*d+u*f*m,this._z=l*f*m-u*h*d,this._w=l*f*d-u*h*m;break;case"XZY":this._x=u*f*d-l*h*m,this._y=l*h*d-u*f*m,this._z=l*f*m+u*h*d,this._w=l*f*d+u*h*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],d=e[10],u=n+o+d;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(f-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*f,this.y=n+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var z=kh,Pl=new z,kf=new _n,Gh=class Gh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],d=n[7],u=n[2],h=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],b=s[4],y=s[7],_=s[2],S=s[5],T=s[8];return r[0]=a*x+o*v+c*_,r[3]=a*g+o*b+c*S,r[6]=a*p+o*y+c*T,r[1]=l*x+f*v+d*_,r[4]=l*g+f*b+d*S,r[7]=l*p+f*y+d*T,r[2]=u*x+h*v+m*_,r[5]=u*g+h*b+m*S,r[8]=u*p+h*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=f*a-o*l,u=o*c-f*r,h=l*r-a*c,m=e*d+n*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var se=Gh,Ll=new se,Gf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oa]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var xe=Od();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=br("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bd=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var kd=0,Ul=new z,gn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=an,a=ys,o=zn,c=Fn,l=i.DEFAULT_ANISOTROPY,f=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Nr(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=wh;gn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],u=c[1],h=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(h+1)/2,_=(p+1)/2,S=(f+u)/4,T=(d+x)/4,M=(m+g)/4;return b>y&&b>_?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=T/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=T/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-f)/v,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var ae=Vh,Yo=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new gn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mc=class mc{constructor(t,e,n,s,r,a,o,c,l,f,d,u,h,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,d,u,h,m,x,g)}set(t,e,n,s,r,a,o,c,l,f,d,u,h,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=d,p[14]=u,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*f,h=a*d,m=o*f,x=o*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=h+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+h*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,h=c*d,m=l*f,x=l*d;e[0]=u+x*o,e[4]=m*o-h,e[8]=a*l,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=h*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,h=c*d,m=l*f,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+h*o,e[1]=h+m*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,h=a*d,m=o*f,x=o*d;e[0]=c*f,e[4]=m*l-h,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=h*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,h=a*l,m=o*c,x=o*l;e[0]=c*f,e[4]=x-u*d,e[8]=m*d+h,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=h*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,h=a*l,m=o*c,x=o*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=u*d+x,e[5]=a*f,e[9]=h*d-m,e[2]=m*d-h,e[6]=o*f,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Vd)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ns.crossVectors(n,Vn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ns.crossVectors(n,Vn)),ns.normalize(),lo.crossVectors(Vn,ns),s[0]=ns.x,s[4]=lo.x,s[8]=Vn.x,s[1]=ns.y,s[5]=lo.y,s[9]=Vn.y,s[2]=ns.z,s[6]=lo.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],d=n[5],u=n[9],h=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],b=n[7],y=n[11],_=n[15],S=s[0],T=s[4],M=s[8],w=s[12],E=s[1],D=s[5],R=s[9],O=s[13],L=s[2],k=s[6],G=s[10],P=s[14],C=s[3],F=s[7],j=s[11],q=s[15];return r[0]=a*S+o*E+c*L+l*C,r[4]=a*T+o*D+c*k+l*F,r[8]=a*M+o*R+c*G+l*j,r[12]=a*w+o*O+c*P+l*q,r[1]=f*S+d*E+u*L+h*C,r[5]=f*T+d*D+u*k+h*F,r[9]=f*M+d*R+u*G+h*j,r[13]=f*w+d*O+u*P+h*q,r[2]=m*S+x*E+g*L+p*C,r[6]=m*T+x*D+g*k+p*F,r[10]=m*M+x*R+g*G+p*j,r[14]=m*w+x*O+g*P+p*q,r[3]=v*S+b*E+y*L+_*C,r[7]=v*T+b*D+y*k+_*F,r[11]=v*M+b*R+y*G+_*j,r[15]=v*w+b*O+y*P+_*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],d=t[6],u=t[10],h=t[14],m=t[3],x=t[7],g=t[11],p=t[15],v=c*h-l*u,b=o*h-l*d,y=o*u-c*d,_=a*h-l*f,S=a*u-c*f,T=a*d-o*f;return e*(x*v-g*b+p*y)-n*(m*v-g*_+p*S)+s*(m*b-x*_+p*T)-r*(m*y-x*S+g*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=t[9],u=t[10],h=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=e*o-n*a,b=e*c-s*a,y=e*l-r*a,_=n*c-s*o,S=n*l-r*o,T=s*l-r*c,M=f*x-d*m,w=f*g-u*m,E=f*p-h*m,D=d*g-u*x,R=d*p-h*x,O=u*p-h*g,L=v*O-b*R+y*D+_*E-S*w+T*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(o*O-c*R+l*D)*k,t[1]=(s*R-n*O-r*D)*k,t[2]=(x*T-g*S+p*_)*k,t[3]=(u*S-d*T-h*_)*k,t[4]=(c*E-a*O-l*w)*k,t[5]=(e*O-s*E+r*w)*k,t[6]=(g*y-m*T-p*b)*k,t[7]=(f*T-u*y+h*b)*k,t[8]=(a*R-o*E+l*M)*k,t[9]=(n*E-e*R-r*M)*k,t[10]=(m*S-x*y+p*v)*k,t[11]=(d*y-f*S-h*v)*k,t[12]=(o*w-a*D-c*M)*k,t[13]=(e*D-n*w+s*M)*k,t[14]=(x*b-m*_-g*v)*k,t[15]=(f*_-d*b+u*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,d=o+o,u=r*l,h=r*f,m=r*d,x=a*f,g=a*d,p=o*d,v=c*l,b=c*f,y=c*d,_=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*_,s[1]=(h+y)*_,s[2]=(m-b)*_,s[3]=0,s[4]=(h-y)*S,s[5]=(1-(u+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+b)*T,s[9]=(g-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),c=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,f=1/o,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=f,ri.elements[5]*=f,ri.elements[6]*=f,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=li,c=!1){let l=this.elements,f=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===li)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=li,c=!1){let l=this.elements,f=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),h=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===li)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mc.prototype.isMatrix4=!0;var le=mc,ir=new z,ri=new le,Gd=new z(0,0,0),Vd=new z(1,1,1),ns=new z,lo=new z,Vn=new z,Hf=new le,Wf=new _n,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hd=0,Xf=new z,sr=new _n,Fi=new le,ho=new z,$r=new z,Wd=new z,Xd=new _n,Yf=new z(1,0,0),jf=new z(0,1,0),qf=new z(0,0,1),Zf={type:"added"},Yd={type:"removed"},rr={type:"childadded",child:null},Fl={type:"childremoved",child:null},An=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new wn,n=new _n,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt($r,ho,this.up):Fi.lookAt(ho,$r,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Fi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),rr.child=t,this.dispatchEvent(rr),rr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),d=a(t.shapes),u=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new z(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ge=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},fo={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=zd(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return xe.workingToColorSpace(Tn.copy(this),t),Math.round(ue(Tn.r*255,0,255))*65536+Math.round(ue(Tn.g*255,0,255))*256+Math.round(ue(Tn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=nn){xe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(fo);let n=Rl(is.h,fo.h,e),s=Rl(is.s,fo.s,e),r=Rl(is.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Vt;Vt.NAMES=$u;var Ns=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new z,zi=new z,Ol=new z,Oi=new z,ar=new z,or=new z,Jf=new z,Bl=new z,kl=new z,Gl=new z,Vl=new ae,Hl=new ae,Wl=new ae,os=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),zi.subVectors(n,e),Ol.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(zi),c=ai.dot(Ol),l=zi.dot(zi),f=zi.dot(Ol),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,h=(l*c-o*f)*u,m=(a*f-o*c)*u;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vl.setScalar(0),Hl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),zi.subVectors(t,e),ai.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),Bl.subVectors(t,n);let c=ar.dot(Bl),l=or.dot(Bl);if(c<=0&&l<=0)return e.copy(n);kl.subVectors(t,s);let f=ar.dot(kl),d=or.dot(kl);if(f>=0&&d<=f)return e.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(ar,a);Gl.subVectors(t,r);let h=ar.dot(Gl),m=or.dot(Gl);if(m>=0&&h<=m)return e.copy(r);let x=h*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(or,o);let g=f*m-h*d;if(g<=0&&d-f>=0&&h-m>=0)return Jf.subVectors(r,s),o=(d-f)/(d-f+(h-m)),e.copy(s).addScaledVector(Jf,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),po.subVectors(this.max,Kr),cr.subVectors(t.a,Kr),lr.subVectors(t.b,Kr),hr.subVectors(t.c,Kr),ss.subVectors(lr,cr),rs.subVectors(hr,lr),Cs.subVectors(cr,hr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Cs.z,Cs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Cs.z,0,-Cs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Cs.y,Cs.x,0];return!Xl(e,cr,lr,hr,po)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,cr,lr,hr,po))?!1:(mo.crossVectors(ss,rs),e=[mo.x,mo.y,mo.z],Xl(e,cr,lr,hr,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,uo=new Ai,cr=new z,lr=new z,hr=new z,ss=new z,rs=new z,Cs=new z,Kr=new z,po=new z,mo=new z,Ds=new z;function Xl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),f=n.dot(Ds);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var rn=new z,go=new pt,qd=0,ve=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fa=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zd=new Ai,Qr=new z,Yl=new z,cs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Yl)),this.expandByPoint(Qr.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jd=0,ei=new le,jl=new An,fr=new z,Hn=new Ai,ta=new Ai,mn=new z,de=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?ua:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Hn.min,ta.min),Hn.expandByPoint(mn),mn.addVectors(Hn.max,ta.max),Hn.expandByPoint(mn)):(Hn.expandByPoint(ta.min),Hn.expandByPoint(ta.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)mn.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(t,l),mn.add(fr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new z,c[M]=new z;let l=new z,f=new z,d=new z,u=new pt,h=new pt,m=new pt,x=new z,g=new z;function p(M,w,E){l.fromBufferAttribute(n,M),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,M),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),f.sub(l),d.sub(l),h.sub(u),m.sub(u);let D=1/(h.x*m.y-m.x*h.y);isFinite(D)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(D),g.copy(d).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(D),o[M].add(x),o[w].add(x),o[E].add(x),c[M].add(g),c[w].add(g),c[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,w=v.length;M<w;++M){let E=v[M],D=E.start,R=E.count;for(let O=D,L=D+R;O<L;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new z,y=new z,_=new z,S=new z;function T(M){_.fromBufferAttribute(s,M),S.copy(_);let w=o[M];b.copy(w),b.sub(_.multiplyScalar(_.dot(w))).normalize(),y.crossVectors(S,w);let D=y.dot(c[M])<0?-1:1;a.setXYZW(M,b.x,b.y,b.z,D)}for(let M=0,w=v.length;M<w;++M){let E=v[M],D=E.start,R=E.count;for(let O=D,L=D+R;O<L;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,f=new z,d=new z;if(t)for(let u=0,h=t.count;u<h;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(f),c.add(f),l.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),h=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*f;for(let p=0;p<f;p++)u[m++]=l[h++]}return new ve(u,f,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],h=t(u,n);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let h=l[d];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ql=new z,$d=new z,Kd=new se,ci=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ql.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,Vi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Rr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=Yi,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new z,Zl=new z,xo=new z,vo=new z,qo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zl.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xo),o=vo.dot(this.direction),c=-vo.dot(xo),l=vo.lengthSq(),f=Math.abs(1-a*a),d,u,h,m;if(f>0)if(d=a*c-o,u=a*o-c,m=r*f,d>=0)if(u>=-m)if(u<=m){let x=1/f;d*=x,u*=x,h=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zl).addScaledVector(xo,u),h}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=t.x-a.x,u=t.y-a.y,h=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,b=n.z-a.z,y=Math.abs(c),_=Math.abs(l),S=Math.abs(f),T,M,w,E,D,R,O,L,k,G,P,C;if(y>=_&&y>=S?(w=c,R=d,k=m,C=p,c>=0?(T=l,M=f,E=u,D=h,O=x,L=g,G=v,P=b):(T=f,M=l,E=h,D=u,O=g,L=x,G=b,P=v)):_>=S?(w=l,R=u,k=x,C=v,l>=0?(T=f,M=c,E=h,D=d,O=g,L=m,G=b,P=p):(T=c,M=f,E=d,D=h,O=m,L=g,G=p,P=b)):(w=f,R=h,k=g,C=b,f>=0?(T=c,M=l,E=d,D=u,O=m,L=x,G=p,P=v):(T=l,M=c,E=u,D=d,O=x,L=m,G=v,P=p)),w===0)return null;let F=T/w,j=M/w,q=1/w,V=E-F*R,J=D-j*R,mt=O-F*k,zt=L-j*k,qt=G-F*C,nt=P-j*C,at=qt*zt-nt*mt,yt=V*nt-J*qt,kt=mt*J-zt*V;if(s){if(at<0||yt<0||kt<0)return null}else if((at<0||yt<0||kt<0)&&(at>0||yt>0||kt>0))return null;let bt=at+yt+kt;if(bt===0)return null;let Ht=q*(at*R+yt*k+kt*C);return(bt>0?Ht<0:Ht>0)?null:this.at(Ht/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new le,Rs=new qo,yo=new cs,Kf=new z,_o=new z,bo=new z,Mo=new z,Jl=new z,So=new z,Qf=new z,To=new z,$t=class extends An{constructor(t=new de,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Jl.fromBufferAttribute(d,t),a?So.addScaledVector(Jl,f):So.addScaledVector(Jl.sub(e),f))}e.add(So)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(yo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(yo,Kf)===null||Rs.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&($f.copy(r).invert(),Rs.copy(t.ray).applyMatrix4($f),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),b=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,_=b;y<_;y+=3){let S=o.getX(y),T=o.getX(y+1),M=o.getX(y+2);s=wo(this,p,t,n,l,f,d,S,T,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=wo(this,a,t,n,l,f,d,v,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,h.start),b=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,_=b;y<_;y+=3){let S=y,T=y+1,M=y+2;s=wo(this,p,t,n,l,f,d,S,T,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let v=g,b=g+1,y=g+2;s=wo(this,a,t,n,l,f,d,v,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function tp(i,t,e,n,s,r,a,o){let c;if(t.side===bn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===xs,o),c===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(To);return l<e.near||l>e.far?null:{distance:l,point:To.clone(),object:i}}function wo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,_o),i.getVertexPosition(c,bo),i.getVertexPosition(l,Mo);let f=tp(i,t,e,n,_o,bo,Mo,Qf);if(f){let d=new z;os.getBarycoord(Qf,_o,bo,Mo,d),s&&(f.uv=os.getInterpolatedAttribute(s,o,c,l,d,new pt)),r&&(f.uv1=os.getInterpolatedAttribute(r,o,c,l,d,new pt)),a&&(f.normal=os.getInterpolatedAttribute(a,o,c,l,d,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new z,materialIndex:0};os.getNormal(_o,bo,Mo,u.normal),f.face=u,f.barycoord=d}return f}var Us=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ke,f=Ke,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new le,tu=new le,Ao=[],eu=new Ai,ep=new le,ea=new $t,na=new cs,Wn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),eu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),na.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),tu.multiplyMatrices(n,ur),ea.matrixWorld=tu,ea.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let c=Ao[a];c.instanceId=r,c.object=this,e.push(c)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Sc,ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new cs,np=new pt(.5,.5),Eo=new z,wr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],h=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],b=r[13],y=r[14],_=r[15];if(s[0].setComponents(l-a,h-f,p-m,_-v).normalize(),s[1].setComponents(l+a,h+f,p+m,_+v).normalize(),s[2].setComponents(l+o,h+d,p+x,_+b).normalize(),s[3].setComponents(l-o,h-d,p-x,_-b).normalize(),n)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,h-u,p-g,_-y).normalize();else if(s[4].setComponents(l-c,h-u,p-g,_-y).normalize(),e===li)s[5].setComponents(l+c,h+u,p+g,_+y).normalize();else if(e===_r)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=np.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends gn{constructor(t=[],e=vs,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hi=class extends gn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends gn{constructor(t,e,n=fi,s,r,a,o=Ke,c=Ke,l,f=Ti,d=1){if(f!==Ti&&f!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends ls{constructor(t,e=fi,n=vs,s,r,a=Ke,o=Ke,c,l=Ti){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,h=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function m(x,g,p,v,b,y,_,S,T,M,w){let E=y/T,D=_/M,R=y/2,O=_/2,L=S/2,k=T+1,G=M+1,P=0,C=0,F=new z;for(let j=0;j<G;j++){let q=j*D-O;for(let V=0;V<k;V++){let J=V*E-R;F[x]=J*v,F[g]=q*b,F[p]=L,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[p]=S>0?1:-1,f.push(F.x,F.y,F.z),d.push(V/T),d.push(1-j/M),P+=1}}for(let j=0;j<M;j++)for(let q=0;q<T;q++){let V=u+q+k*j,J=u+q+k*(j+1),mt=u+(q+1)+k*(j+1),zt=u+(q+1)+k*j;c.push(V,J,zt),c.push(J,mt,zt),C+=6}o.addGroup(h,C,w),h+=C,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ma=class i extends de{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],f=e/2,d=Math.PI/2*t,u=e,h=2*d+u,m=n*2+r,x=s+1,g=new z,p=new z;for(let v=0;v<=m;v++){let b=0,y=0,_=0,S=0;if(v<=n){let w=v/n,E=w*Math.PI/2;y=-f-t*Math.cos(E),_=t*Math.sin(E),S=-t*Math.cos(E),b=w*d}else if(v<=n+r){let w=(v-n)/r;y=-f+w*e,_=t,S=0,b=d+w*u}else{let w=(v-n-r)/n,E=w*Math.PI/2;y=f+t*Math.sin(E),_=t*Math.cos(E),S=t*Math.sin(E),b=d+u+w*d}let T=Math.max(0,Math.min(1,b/h)),M=0;v===0?M=.5/s:v===m&&(M=-.5/s);for(let w=0;w<=s;w++){let E=w/s,D=E*Math.PI*2,R=Math.sin(D),O=Math.cos(D);p.x=-_*O,p.y=y,p.z=_*R,o.push(p.x,p.y,p.z),g.set(-_*O,S,_*R),g.normalize(),c.push(g.x,g.y,g.z),l.push(E+M,T)}if(v>0){let w=(v-1)*x;for(let E=0;E<s;E++){let D=w+E,R=w+E+1,O=v*x+E,L=v*x+E+1;a.push(D,R,O),a.push(R,L,O)}}}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var We=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],h=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function v(){let y=new z,_=new z,S=0,T=(e-t)/n;for(let M=0;M<=r;M++){let w=[],E=M/r,D=E*(e-t)+t;for(let R=0;R<=s;R++){let O=R/s,L=O*c+o,k=Math.sin(L),G=Math.cos(L);_.x=D*k,_.y=-E*n+g,_.z=D*G,d.push(_.x,_.y,_.z),y.set(k,T,G).normalize(),u.push(y.x,y.y,y.z),h.push(O,1-E),w.push(m++)}x.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let E=x[w][M],D=x[w+1][M],R=x[w+1][M+1],O=x[w][M+1];(t>0||w!==0)&&(f.push(E,D,O),S+=3),(e>0||w!==r-1)&&(f.push(D,R,O),S+=3)}l.addGroup(p,S,0),p+=S}function b(y){let _=m,S=new pt,T=new z,M=0,w=y===!0?t:e,E=y===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*E,0),u.push(0,E,0),h.push(.5,.5),m++;let D=m;for(let R=0;R<=s;R++){let L=R/s*c+o,k=Math.cos(L),G=Math.sin(L);T.x=w*G,T.y=g*E,T.z=w*k,d.push(T.x,T.y,T.z),u.push(0,E,0),S.x=k*.5+.5,S.y=G*.5*E+.5,h.push(S.x,S.y),m++}for(let R=0;R<s;R++){let O=_+R,L=D+R;y===!0?f.push(L,L+1,O):f.push(L+1,L,O),M+=3}l.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class i extends We{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),f(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new z,y=new z,_=new z;for(let S=0;S<e.length;S+=3)h(e[S+0],b),h(e[S+1],y),h(e[S+2],_),c(b,y,_,v)}function c(v,b,y,_){let S=_+1,T=[];for(let M=0;M<=S;M++){T[M]=[];let w=v.clone().lerp(y,M/S),E=b.clone().lerp(y,M/S),D=S-M;for(let R=0;R<=D;R++)R===0&&M===S?T[M][R]=w:T[M][R]=w.clone().lerp(E,R/D)}for(let M=0;M<S;M++)for(let w=0;w<2*(S-M)-1;w++){let E=Math.floor(w/2);w%2===0?(u(T[M][E+1]),u(T[M+1][E]),u(T[M][E])):(u(T[M][E+1]),u(T[M+1][E+1]),u(T[M+1][E]))}}function l(v){let b=new z;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function f(){let v=new z;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=g(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;a.push(y,1-_)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],_=a[v+4],S=Math.max(b,y,_),T=Math.min(b,y,_);S>.9&&T<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),_<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function h(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let v=new z,b=new z,y=new z,_=new z,S=new pt,T=new pt,M=new pt;for(let w=0,E=0;w<r.length;w+=9,E+=6){v.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),_.copy(v).add(b).add(y).divideScalar(3);let D=g(_);x(S,E+0,v,D),x(T,E+2,b,D),x(M,E+4,y,D)}}function x(v,b,y,_){_<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=_/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ii=class i extends ga{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,h=(a-f)/u;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new pt:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,c=new le;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(ue(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ar=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,h=l-this.aY;c=u*f-h*d+this.aX,l=u*d+h*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jo=class extends Ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,d){let u=(a-r)/l-(o-r)/(l+f)+(o-a)/f,h=(o-a)/f-(c-a)/(f+d)+(c-o)/d;u*=f,h*=f,s(a,o,u,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nu=new z,iu=new z,$l=new Nh,Kl=new Nh,Ql=new Nh,hi=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(iu.subVectors(s[0],s[1]).add(s[0]),l=iu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(f),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$l.initNonuniformCatmullRom(l.x,d.x,u.x,f.x,m,x,g),Kl.initNonuniformCatmullRom(l.y,d.y,u.y,f.y,m,x,g),Ql.initNonuniformCatmullRom(l.z,d.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&($l.initCatmullRom(l.x,d.x,u.x,f.x,this.tension),Kl.initCatmullRom(l.y,d.y,u.y,f.y,this.tension),Ql.initCatmullRom(l.z,d.z,u.z,f.z,this.tension));return n.set($l.calc(c),Kl.calc(c),Ql.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function su(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ip(i,t){let e=1-i;return e*e*t}function sp(i,t){return 2*(1-i)*i*t}function rp(i,t){return i*i*t}function sa(i,t,e,n){return ip(i,t)+sp(i,e)+rp(i,n)}function ap(i,t){let e=1-i;return e*e*e*t}function op(i,t){let e=1-i;return 3*e*e*i*t}function cp(i,t){return 3*(1-i)*i*i*t}function lp(i,t){return i*i*i*t}function ra(i,t,e,n,s){return ap(i,t)+op(i,e)+cp(i,n)+lp(i,s)}var xa=class extends Xn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Xn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y),ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Xn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Xn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Xn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y),sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(su(o,c.x,l.x,f.x,d.x),su(o,c.y,l.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:hi,CubicBezierCurve:xa,CubicBezierCurve3:$o,EllipseCurve:Ar,LineCurve:va,LineCurve3:Ko,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:ba}),tc=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}},Ma=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new va(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ya(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xa(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ar(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yn=class extends Ma{constructor(t){super(t),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function hp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ku(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=mp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let f=o,d=c;for(let u=e;u<s;u+=e){let h=i[u],m=i[u+1];h<o&&(o=h),m<c&&(c=m),h>f&&(f=h),m>d&&(d=m)}l=Math.max(f-o,d-c),l=l!==0?32767/l:0}return Sa(r,a,e,o,c,l,0),a}function Ku(i,t,e,n,s){let r;if(s===Ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ru(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ru(a/n|0,i[a],i[a+1],r);return r&&Er(r,r.next)&&(wa(r),r=r.next),r}function Fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Er(e,e.next)||qe(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_p(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?up(i,n,s,r):fp(i)){t.push(c.i,i.i,l.i),wa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=dp(Fs(i),t),Sa(i,t,e,n,s,r,2)):a===2&&pp(i,t,e,n,s,r):Sa(Fs(i),t,e,n,s,r,1);break}}}function fp(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,f=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),h=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=h&&ia(s,o,r,c,a,l,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function up(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,f=s.y,d=r.y,u=a.y,h=Math.min(o,c,l),m=Math.min(f,d,u),x=Math.max(o,c,l),g=Math.max(f,d,u),p=ah(h,m,t,e,n),v=ah(x,g,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=h&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ia(o,f,c,d,l,u,b.x,b.y)&&qe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ia(o,f,c,d,l,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=h&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ia(o,f,c,d,l,u,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ia(o,f,c,d,l,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Er(n,s)&&t0(n,e,e.next,s)&&Ta(n,s)&&Ta(s,n)&&(t.push(n.i,e.i,s.i),wa(e),wa(e.next),e=i=s),e=e.next}while(e!==i);return Fs(e)}function pp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let c=e0(a,o);a=Fs(a,a.next),c=Fs(c,c.next),Sa(a,t,e,n,s,r,0),Sa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Ku(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Mp(l))}s.sort(gp);for(let r=0;r<s.length;r++)e=xp(s[r],e);return e}function gp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xp(i,t){let e=vp(i,t);if(!e)return t;let n=e0(e,i);return Fs(n,n.next),Fs(e,e.next)}function vp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Er(i,e))return e;do{if(Er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Qu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ta(e,i)&&(d<f||d===f&&(e.x>a.x||e.x===a.x&&yp(a,e)))&&(a=e,f=d)}e=e.next}while(e!==o);return a}function yp(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function _p(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bp(s)}function bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ia(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qu(i,t,e,n,s,r,a,o)}function Sp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tp(i,t)&&(Ta(i,t)&&Ta(t,i)&&wp(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Er(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Er(i,t){return i.x===t.x&&i.y===t.y}function t0(i,t,e,n){let s=Co(qe(i,t,e)),r=Co(qe(i,t,n)),a=Co(qe(e,n,i)),o=Co(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||a===0&&Io(e,i,n)||o===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function Tp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&t0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ta(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function e0(i,t){let e=oh(i.i,i.x,i.y),n=oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ru(i,t,e,n){let s=oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ch=class{static triangulate(t,e,n=2){return hp(t,e,n)}},Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];au(t),ou(n,t);let a=t.length;e.forEach(au);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,ou(n,e[c]);let o=ch.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ou(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ci=class i extends de{constructor(t=new Yn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ep,b,y=!1,_,S,T,M;if(p){b=p.getSpacedPoints(f),y=!0,u=!1;let ht=p.isCatmullRomCurve3?p.closed:!1;_=p.computeFrenetFrames(f,ht),S=new z,T=new z,M=new z}u||(g=0,h=0,m=0,x=0);let w=o.extractPoints(l),E=w.shape,D=w.holes;if(!Si.isClockWise(E)){E=E.reverse();for(let ht=0,gt=D.length;ht<gt;ht++){let xt=D[ht];Si.isClockWise(xt)&&(D[ht]=xt.reverse())}}function O(ht){let xt=10000000000000001e-36,vt=ht[0];for(let St=1;St<=ht.length;St++){let Kt=St%ht.length,Jt=ht[Kt],ne=Jt.x-vt.x,re=Jt.y-vt.y,H=ne*ne+re*re,Ae=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(vt.x),Math.abs(vt.y)),pe=xt*Ae*Ae;if(H<=pe){ht.splice(Kt,1),St--;continue}vt=Jt}}O(E),D.forEach(O);let L=D.length,k=E;for(let ht=0;ht<L;ht++){let gt=D[ht];E=E.concat(gt)}function G(ht,gt,xt){return gt||ee("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(gt,xt)}let P=E.length;function C(ht,gt,xt){let vt,St,Kt,Jt=ht.x-gt.x,ne=ht.y-gt.y,re=xt.x-ht.x,H=xt.y-ht.y,Ae=Jt*Jt+ne*ne,pe=Jt*H-ne*re;if(Math.abs(pe)>Number.EPSILON){let N=Math.sqrt(Ae),A=Math.sqrt(re*re+H*H),Z=gt.x-ne/N,tt=gt.y+Jt/N,it=xt.x-H/A,_t=xt.y+re/A,Mt=((it-Z)*H-(_t-tt)*re)/(Jt*H-ne*re);vt=Z+Jt*Mt-ht.x,St=tt+ne*Mt-ht.y;let ot=vt*vt+St*St;if(ot<=2)return new pt(vt,St);Kt=Math.sqrt(ot/2)}else{let N=!1;Jt>Number.EPSILON?re>Number.EPSILON&&(N=!0):Jt<-Number.EPSILON?re<-Number.EPSILON&&(N=!0):Math.sign(ne)===Math.sign(H)&&(N=!0),N?(vt=-ne,St=Jt,Kt=Math.sqrt(Ae)):(vt=Jt,St=ne,Kt=Math.sqrt(Ae/2))}return new pt(vt/Kt,St/Kt)}let F=[];for(let ht=0,gt=k.length,xt=gt-1,vt=ht+1;ht<gt;ht++,xt++,vt++)xt===gt&&(xt=0),vt===gt&&(vt=0),F[ht]=C(k[ht],k[xt],k[vt]);let j=[],q,V=F.concat();for(let ht=0,gt=L;ht<gt;ht++){let xt=D[ht];q=[];for(let vt=0,St=xt.length,Kt=St-1,Jt=vt+1;vt<St;vt++,Kt++,Jt++)Kt===St&&(Kt=0),Jt===St&&(Jt=0),q[vt]=C(xt[vt],xt[Kt],xt[Jt]);j.push(q),V=V.concat(q)}let J;if(g===0)J=Si.triangulateShape(k,D);else{let ht=[],gt=[];for(let xt=0;xt<g;xt++){let vt=xt/g,St=h*Math.cos(vt*Math.PI/2),Kt=m*Math.sin(vt*Math.PI/2)+x;for(let Jt=0,ne=k.length;Jt<ne;Jt++){let re=G(k[Jt],F[Jt],Kt);yt(re.x,re.y,-St),vt===0&&ht.push(re)}for(let Jt=0,ne=L;Jt<ne;Jt++){let re=D[Jt];q=j[Jt];let H=[];for(let Ae=0,pe=re.length;Ae<pe;Ae++){let N=G(re[Ae],q[Ae],Kt);yt(N.x,N.y,-St),vt===0&&H.push(N)}vt===0&&gt.push(H)}}J=Si.triangulateShape(ht,gt)}let mt=J.length,zt=m+x;for(let ht=0;ht<P;ht++){let gt=u?G(E[ht],V[ht],zt):E[ht];y?(T.copy(_.normals[0]).multiplyScalar(gt.x),S.copy(_.binormals[0]).multiplyScalar(gt.y),M.copy(b[0]).add(T).add(S),yt(M.x,M.y,M.z)):yt(gt.x,gt.y,0)}for(let ht=1;ht<=f;ht++)for(let gt=0;gt<P;gt++){let xt=u?G(E[gt],V[gt],zt):E[gt];y?(T.copy(_.normals[ht]).multiplyScalar(xt.x),S.copy(_.binormals[ht]).multiplyScalar(xt.y),M.copy(b[ht]).add(T).add(S),yt(M.x,M.y,M.z)):yt(xt.x,xt.y,d/f*ht)}for(let ht=g-1;ht>=0;ht--){let gt=ht/g,xt=h*Math.cos(gt*Math.PI/2),vt=m*Math.sin(gt*Math.PI/2)+x;for(let St=0,Kt=k.length;St<Kt;St++){let Jt=G(k[St],F[St],vt);yt(Jt.x,Jt.y,d+xt)}for(let St=0,Kt=D.length;St<Kt;St++){let Jt=D[St];q=j[St];for(let ne=0,re=Jt.length;ne<re;ne++){let H=G(Jt[ne],q[ne],vt);y?yt(H.x,H.y+b[f-1].y,b[f-1].x+xt):yt(H.x,H.y,d+xt)}}}qt(),nt();function qt(){let ht=s.length/3;if(u){let gt=0,xt=P*gt;for(let vt=0;vt<mt;vt++){let St=J[vt];kt(St[2]+xt,St[1]+xt,St[0]+xt)}gt=f+g*2,xt=P*gt;for(let vt=0;vt<mt;vt++){let St=J[vt];kt(St[0]+xt,St[1]+xt,St[2]+xt)}}else{for(let gt=0;gt<mt;gt++){let xt=J[gt];kt(xt[2],xt[1],xt[0])}for(let gt=0;gt<mt;gt++){let xt=J[gt];kt(xt[0]+P*f,xt[1]+P*f,xt[2]+P*f)}}n.addGroup(ht,s.length/3-ht,0)}function nt(){let ht=s.length/3,gt=0;at(k,gt),gt+=k.length;for(let xt=0,vt=D.length;xt<vt;xt++){let St=D[xt];at(St,gt),gt+=St.length}n.addGroup(ht,s.length/3-ht,1)}function at(ht,gt){let xt=ht.length;for(;--xt>=0;){let vt=xt,St=xt-1;St<0&&(St=ht.length-1);for(let Kt=0,Jt=f+g*2;Kt<Jt;Kt++){let ne=P*Kt,re=P*(Kt+1),H=gt+vt+ne,Ae=gt+St+ne,pe=gt+St+re,N=gt+vt+re;bt(H,Ae,pe,N)}}}function yt(ht,gt,xt){c.push(ht),c.push(gt),c.push(xt)}function kt(ht,gt,xt){Ht(ht),Ht(gt),Ht(xt);let vt=s.length/3,St=v.generateTopUV(n,s,vt-3,vt-2,vt-1);De(St[0]),De(St[1]),De(St[2])}function bt(ht,gt,xt,vt){Ht(ht),Ht(gt),Ht(vt),Ht(gt),Ht(xt),Ht(vt);let St=s.length/3,Kt=v.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);De(Kt[0]),De(Kt[1]),De(Kt[3]),De(Kt[1]),De(Kt[2]),De(Kt[3])}function Ht(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function De(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ip(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qo[s.type]().fromJSON(s)),new i(n,t.options)}},Ep={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new pt(r,a),new pt(o,c),new pt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],d=t[n*3+2],u=t[s*3],h=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new pt(a,1-c),new pt(l,1-d),new pt(u,1-m),new pt(x,1-p)]:[new pt(o,1-c),new pt(f,1-d),new pt(h,1-m),new pt(g,1-p)]}};function Ip(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hs=class i extends ga{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zs=class i extends de{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],f=1/e,d=new z,u=new pt,h=new z,m=new z,x=new z,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-g,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-g,h.z=p*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(m)}for(let v=0;v<=e;v++){let b=n+v*f*s,y=Math.sin(b),_=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*_,a.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let T=c[3*S+0]*y,M=c[3*S+1],w=c[3*S+0]*_;l.push(T,M,w)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,_=y,S=y+t.length,T=y+t.length+1,M=y+1;r.push(_,S,M),r.push(T,M,S)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ze=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,d=t/o,u=e/c,h=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let v=p*u-a;for(let b=0;b<l;b++){let y=b*d-r;m.push(y,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let b=v+l*p,y=v+l*(p+1),_=v+1+l*(p+1),S=v+1+l*p;h.push(b,y,S),h.push(y,_,S)}this.setIndex(h),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class i extends de{constructor(t=new Yn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(a,2));function l(f){let d=s.length/3,u=f.extractPoints(e),h=u.shape,m=u.holes;Si.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];Si.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=Si.triangulateShape(h,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];h=h.concat(v)}for(let g=0,p=h.length;g<p;g++){let v=h[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],b=v[0]+d,y=v[1]+d,_=v[2]+d;n.push(b,y,_),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Cp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ye=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new z,u=new z,h=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=a+b*o,_=t*Math.cos(y),S=Math.sqrt(t*t-_*_),T=0;p===0&&a===0?T=.5/e:p===n&&c===Math.PI&&(T=-.5/e);for(let M=0;M<=e;M++){let w=M/e,E=s+w*r;d.x=-S*Math.cos(E),d.y=_,d.z=S*Math.sin(E),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(w+T,1-b),v.push(l++)}f.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=f[p][v+1],y=f[p][v],_=f[p+1][v],S=f[p+1][v+1];(p!==0||a>0)&&h.push(b,y,S),(p!==n-1||c<Math.PI)&&h.push(y,_,S)}this.setIndex(h),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],f=[],d=[],u=new z,h=new z,m=new z;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),l.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(h,u).normalize(),f.push(m.x,m.y,m.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,y=(s+1)*x+g;c.push(p,v,y),c.push(v,b,y)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xi=class i extends de{constructor(t=new _a(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,c=new z,l=new pt,f=new z,d=[],u=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),p()}function g(b){f=t.getPointAt(b/e,f);let y=a.normals[b],_=a.binormals[b];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,M=Math.sin(T),w=-Math.cos(T);c.x=w*y.x+M*_.x,c.y=w*y.y+M*_.y,c.z=w*y.z+M*_.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let _=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),T=(s+1)*b+y,M=(s+1)*(b-1)+y;m.push(_,S,M),m.push(S,T,M)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)l.x=b/e,l.y=y/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cu(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var n0={clone:Hs,merge:En},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},us=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function th(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,c=2*n-e;break;case rh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-h)*g+(1.5+h)*x+.5*m,y=h*g-h*x;for(let _=0;_!==o;++_)r[_]=p*a[f+_]+v*a[l+_]+b*a[c+_]+y*a[d+_];return r}},sc=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},rc=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let u=o*2,h=t-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],p=h*u+m*2,v=d[p],b=d[p+1],y=t*u+m*2,_=f[y],S=f[y+1],T=Np(n,e,v,_,s);r[m]=i0(T,x,b,S,g)}return r}};function i0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Np(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=i0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Lp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),th(t.settings)&&(n.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;th(this.settings)&&(lu(this.settings.inTangents,t),lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Fd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,h=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[h+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let h=0;h!==n;++h)e[u+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,th(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ho;var ps=class extends jn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=aa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="color";var cc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";var lc=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)_n.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ea=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends jn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=aa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="vector";var No={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new fc,Ir=class{constructor(t){this.manager=t!==void 0?t:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,uc=class extends Ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=No.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=pr.get(a);d===void 0&&(d=[],pr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=br("img");function c(){f(),e&&e(this);let d=pr.get(this)||[];for(let u=0;u<d.length;u++){let h=d[u];h.onLoad&&h.onLoad(this)}pr.delete(this),r.manager.itemEnd(t)}function l(d){f(),s&&s(d),No.remove(`image:${t}`);let u=pr.get(this)||[];for(let h=0;h<u.length;h++){let m=u[h];m.onError&&m.onError(d)}pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),No.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Ia=class extends Ir{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new uc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Cr=class extends An{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new le,fu=new z,uu=new z,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Do=new z,Ro=new _n,bi=new z,Ra=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,Ro,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Ro,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Do,Ro,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Ro,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new z,du=new pt,pu=new pt,yn=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,du,pu),e.subVectors(pu,du)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lh=class extends Da{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends Cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gs=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends Da{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mr=-90,gr=1,dc=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new yn(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new yn(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new yn(mr,gr,t,e);o.layers=this.layers,this.add(o);let c=new yn(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new yn(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,u,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fh="\\[\\]\\.:\\/",Up=new RegExp("["+Fh+"]","g"),zh="[^"+Fh+"]",Fp="[^"+Fh.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",zh),Op=/(WCOD+)?/.source.replace("WCOD",Fp),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Gp=new RegExp("^"+zp+Op+Bp+kp+"$"),Vp=["material","materials","bones","map"],fh=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(t){let e=Gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=fh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var Hh=class Hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Hh.prototype.isMatrix2=!0;var uh=Hh;function Oh(i,t,e,n){let s=Hp(n);switch(e){case Dh:return i*t;case Sc:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Ac:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Dc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Pc:case Nc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Ba:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hp(i){switch(i){case Fn:case Ah:return{byteLength:1,components:1};case Pr:case Eh:case Rn:return{byteLength:2,components:1};case bc:case Mc:return{byteLength:2,components:4};case fi:case _c:case ii:return{byteLength:4,components:1};case Ih:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function A0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,f);else{d.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<d.length;h++){let m=d[u],x=d[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let h=0,m=d.length;h<m;h++){let x=d[h];i.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,s1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,a1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,f1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,b1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,Z1=`uniform sampler2D dfgLUT;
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
}`,J1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,r2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,u2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,x2=`#define NORMAL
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
}`,v2=`#define NORMAL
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
}`,y2=`#define PHONG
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
}`,_2=`#define PHONG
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
}`,b2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
}`,S2=`#define TOON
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
}`,T2=`#define TOON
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
}`,w2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,I2=`uniform vec3 color;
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
}`,C2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Qp,alphamap_pars_fragment:t1,alphatest_fragment:e1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:s1,batching_pars_vertex:r1,batching_vertex:a1,begin_vertex:o1,beginnormal_vertex:c1,bsdfs:l1,iridescence_fragment:h1,bumpmap_pars_fragment:f1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:v1,color_vertex:y1,common:_1,cube_uv_reflection_fragment:b1,defaultnormal_vertex:M1,displacementmap_pars_vertex:S1,displacementmap_vertex:T1,emissivemap_fragment:w1,emissivemap_pars_fragment:A1,colorspace_fragment:E1,colorspace_pars_fragment:I1,envmap_fragment:C1,envmap_common_pars_fragment:D1,envmap_pars_fragment:R1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:L1,fog_vertex:N1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:z1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:G1,lights_pars_begin:V1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:Y1,lights_phong_pars_fragment:j1,lights_physical_fragment:q1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:$1,lights_fragment_end:K1,lightprobes_pars_fragment:Q1,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:hm,morphcolor_vertex:fm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:vm,normal_vertex:ym,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Tm,opaque_fragment:wm,packing:Am,premultiplied_alpha_fragment:Em,project_vertex:Im,dithering_fragment:Cm,dithering_pars_fragment:Dm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:zm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:Ym,uv_pars_fragment:jm,uv_pars_vertex:qm,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:$m,background_frag:Km,backgroundCube_vert:Qm,backgroundCube_frag:t2,cube_vert:e2,cube_frag:n2,depth_vert:i2,depth_frag:s2,distance_vert:r2,distance_frag:a2,equirect_vert:o2,equirect_frag:c2,linedashed_vert:l2,linedashed_frag:h2,meshbasic_vert:f2,meshbasic_frag:u2,meshlambert_vert:d2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:x2,meshnormal_frag:v2,meshphong_vert:y2,meshphong_frag:_2,meshphysical_vert:b2,meshphysical_frag:M2,meshtoon_vert:S2,meshtoon_frag:T2,points_vert:w2,points_frag:A2,shadow_vert:E2,shadow_frag:I2,sprite_vert:C2,sprite_frag:D2},Ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Li={basic:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:En([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:En([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:En([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:En([Ct.points,Ct.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:En([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:En([Ct.common,Ct.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:En([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:En([Ct.sprite,Ct.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:En([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:En([Ct.lights,Ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Li.physical={uniforms:En([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var rl={r:0,b:0,g:0},R2=new le,E0=new se;E0.set(-1,0,0,0,1,0,0,0,1);function P2(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function h(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(v){let b=!1,y=h(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){let y=h(b);y&&(y.isCubeTexture||y.mapping===La)?(l===void 0&&(l=new $t(new on(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Hs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(E0),l.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ce,(f!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new Ze(2,2),new Re({name:"BackgroundMaterial",uniforms:Hs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(rl,Uh(i)),e.buffers.color.setClear(rl.r,rl.g,rl.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function L2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,R,O,L,k){let G=!1,P=d(D,L,O,R);r!==P&&(r=P,l(r.object)),G=h(D,L,O,k),G&&m(D,L,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(D,R,O,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function d(D,R,O,L){let k=L.wireframe===!0,G=n[R.id];G===void 0&&(G={},n[R.id]=G);let P=D.isInstancedMesh===!0?D.id:0,C=G[P];C===void 0&&(C={},G[P]=C);let F=C[O.id];F===void 0&&(F={},C[O.id]=F);let j=F[k];return j===void 0&&(j=u(c()),F[k]=j),j}function u(D){let R=[],O=[],L=[];for(let k=0;k<e;k++)R[k]=0,O[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:L,object:D,attributes:{},index:null}}function h(D,R,O,L){let k=r.attributes,G=R.attributes,P=0,C=O.getAttributes();for(let F in C)if(C[F].location>=0){let q=k[F],V=G[F];if(V===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),q===void 0||q.attribute!==V||V&&q.data!==V.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function m(D,R,O,L){let k={},G=R.attributes,P=0,C=O.getAttributes();for(let F in C)if(C[F].location>=0){let q=G[F];q===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let V={};V.attribute=q,q&&q.data&&(V.data=q.data),k[F]=V,P++}r.attributes=k,r.attributesNum=P,r.index=L}function x(){let D=r.newAttributes;for(let R=0,O=D.length;R<O;R++)D[R]=0}function g(D){p(D,0)}function p(D,R){let O=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;O[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),k[D]!==R&&(i.vertexAttribDivisor(D,R),k[D]=R)}function v(){let D=r.newAttributes,R=r.enabledAttributes;for(let O=0,L=R.length;O<L;O++)R[O]!==D[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function b(D,R,O,L,k,G,P){P===!0?i.vertexAttribIPointer(D,R,O,k,G):i.vertexAttribPointer(D,R,O,L,k,G)}function y(D,R,O,L){x();let k=L.attributes,G=O.getAttributes(),P=R.defaultAttributeValues;for(let C in G){let F=G[C];if(F.location>=0){let j=k[C];if(j===void 0&&(C==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),C==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let q=j.normalized,V=j.itemSize,J=t.get(j);if(J===void 0)continue;let mt=J.buffer,zt=J.type,qt=J.bytesPerElement,nt=zt===i.INT||zt===i.UNSIGNED_INT||j.gpuType===_c;if(j.isInterleavedBufferAttribute){let at=j.data,yt=at.stride,kt=j.offset;if(at.isInstancedInterleavedBuffer){for(let bt=0;bt<F.locationSize;bt++)p(F.location+bt,at.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let bt=0;bt<F.locationSize;bt++)g(F.location+bt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let bt=0;bt<F.locationSize;bt++)b(F.location+bt,V/F.locationSize,zt,q,yt*qt,(kt+V/F.locationSize*bt)*qt,nt)}else{if(j.isInstancedBufferAttribute){for(let at=0;at<F.locationSize;at++)p(F.location+at,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let at=0;at<F.locationSize;at++)g(F.location+at);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let at=0;at<F.locationSize;at++)b(F.location+at,V/F.locationSize,zt,q,V*qt,V/F.locationSize*at*qt,nt)}}else if(P!==void 0){let q=P[C];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(F.location,q);break;case 3:i.vertexAttrib3fv(F.location,q);break;case 4:i.vertexAttrib4fv(F.location,q);break;default:i.vertexAttrib1fv(F.location,q)}}}}v()}function _(){w();for(let D in n){let R=n[D];for(let O in R){let L=R[O];for(let k in L){let G=L[k];for(let P in G)f(G[P].object),delete G[P];delete L[k]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let O in R){let L=R[O];for(let k in L){let G=L[k];for(let P in G)f(G[P].object),delete G[P];delete L[k]}}delete n[D.id]}function T(D){for(let R in n){let O=n[R];for(let L in O){let k=O[L];if(k[D.id]===void 0)continue;let G=k[D.id];for(let P in G)f(G[P].object),delete G[P];delete k[D.id]}}}function M(D){for(let R in n){let O=n[R],L=D.isInstancedMesh===!0?D.id:0,k=O[L];if(k!==void 0){for(let G in k){let P=k[G];for(let C in P)f(P[C].object),delete P[C];delete k[G]}delete O[L],Object.keys(O).length===0&&delete n[R]}}}function w(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function N2(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let h=0;h<f;h++)u+=l[h];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let M=T===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fn&&T!==ii&&!M&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(te("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:_,samples:S}}function F2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let h=d.length!==0||u||n!==0||s;return s=u,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,h){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let v=r?0:n,b=v*4,y=p.clippingState||null;c.value=y,y=f(m,u,b,h);for(let _=0;_!==b;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,u,h,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=h+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=h;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Fr=4,z2=6,O2=20,B2=256,Ha=new gs,r0=new Vt,Wh=null,Xh=0,Yh=0,jh=!1,k2=new z,Ws=new z,ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=k2}=r;Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wh,Xh,Yh),this._renderer.xr.enabled=jh,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Rn,format:zn,colorSpace:oa,depthBuffer:!1},s=a0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=a0(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=G2(r)),this._blurMaterial=H2(r,t,e),this._ggxMaterial=V2(r,t,e)}return s}_compileMaterial(t){let e=new $t(new de,t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,s,r){let c=new yn(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(r0),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $t(new on,new Qe({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(r0),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[b]));let _=this._cubeSize;Ur(s,y*_,b>2?_:0,_,_),d.setRenderTarget(s),p&&d.render(x,c),d.render(t,c)}d.toneMapping=h,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ur(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,h=d*u,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Fr?n-m+Fr:0),p=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=h,c.mipInt.value=m-e,Ur(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Ha),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Ur(t,g,p,3*x,2*x),s.setRenderTarget(t),s.render(o,Ha)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Fr?s-this._lodMax+Fr:0),u=4*(this._cubeSize-f);Ur(e,d,u,3*f,2*f),a.setRenderTarget(e),a.render(c,Ha)}};function G2(i){let t=[],e=[],n=i,s=i-Fr+1+z2;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,h=3,m=new Float32Array(h*u*d),x=new Float32Array(h*u*d);for(let p=0;p<d;p++){let v=p%3*2/3-1,b=p>2?0:-1,y=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];m.set(y,h*u*p);for(let _=0;_<u;_++){let S=f[_*2]*2-1,T=f[_*2+1]*2-1;p===0?Ws.set(1,T,S):p===1?Ws.set(-S,1,-T):p===2?Ws.set(-S,T,1):p===3?Ws.set(-1,T,-S):p===4?Ws.set(-S,-1,T):Ws.set(S,T,-1),Ws.toArray(x,(p*u+_)*h)}}let g=new de;g.setAttribute("position",new ve(m,h)),g.setAttribute("outputDirection",new ve(x,h)),e.push(new $t(g,null)),n>Fr&&n--}return{lodMeshes:e,sizeLods:t}}function a0(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function V2(i,t,e){return new Re({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:B2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function H2(i,t,e){return new Re({name:"SphericalGaussianBlur",defines:{SAMPLES:O2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function o0(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function c0(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var cl=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Di});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=an),new dc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function W2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?a(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===xc||h===vc)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new cl(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let h=u.mapping,m=h===xc||h===vc,x=h===vs||h===Vs;if(m||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ol(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new ol(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,h){return h===xc?u.mapping=vs:h===vc&&(u.mapping=Vs),u}function c(u){let h=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&h++;return h===m}function l(u){let h=u.target;h.removeEventListener("dispose",l);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(u){let h=u.target;h.removeEventListener("dispose",f);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ls("WebGLRenderer: "+n+" extension not supported."),s}}}function Y2(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let h=r.get(u);h&&(t.remove(h),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let h in u)t.update(u[h],i.ARRAY_BUFFER)}function l(d){let u=[],h=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(h!==null){let v=h.array;x=h.version;for(let b=0,y=v.length;b<y;b+=3){let _=v[b+0],S=v[b+1],T=v[b+2];u.push(_,S,S,T,T,_)}}else{let v=m.array;x=m.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let _=b+0,S=b+1,T=b+2;u.push(_,S,S,T,T,_)}}let g=new(m.count>=65535?ua:fa)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function f(d){let u=r.get(d);if(u){let h=d.index;h!==null&&u.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function j2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,d*a,h),e.update(u,n,h))}function f(d,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function q2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z2(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;h===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*_*4*d),T=new la(S,y,_,d);T.type=ii,T.needsUpdate=!0;let M=b*4;for(let E=0;E<d;E++){let D=g[E],R=p[E],O=v[E],L=y*_*4*E;for(let k=0;k<D.count;k++){let G=k*M;h===!0&&(s.fromBufferAttribute(D,k),S[L+G+0]=s.x,S[L+G+1]=s.y,S[L+G+2]=s.z,S[L+G+3]=0),m===!0&&(s.fromBufferAttribute(R,k),S[L+G+4]=s.x,S[L+G+5]=s.y,S[L+G+6]=s.z,S[L+G+7]=0),x===!0&&(s.fromBufferAttribute(O,k),S[L+G+8]=s.x,S[L+G+9]=s.y,S[L+G+10]=s.z,S[L+G+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new pt(y,_)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let m=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function J2(i,t,e,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var $2={[vh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function K2(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new de;l.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(l,f),u=new gs(-1,1,1,-1,0,1),h=null,m=null,x=!1,g,p=null,v=[],b=!1;this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),c!==null&&c.setSize(y,_);for(let S=0;S<v.length;S++){let T=v[S];T.setSize&&T.setSize(y,_)}},this.setEffects=function(y){v=y,b=v.length>0&&v[0].isRenderPass===!0;let _=a.width,S=a.height;v.length>0&&o===null&&(o=new hn(_,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(_,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<v.length;T++){let M=v[T];M.setSize&&M.setSize(_,S)}},this.begin=function(y,_){if(x||y.toneMapping===qn&&v.length===0)return!1;if(p=_,_!==null){let S=_.width,T=_.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=qn,!0},this.hasRenderPass=function(){return b},this.end=function(y,_){y.toneMapping=g,x=!0;let S=a,T=o;for(let M=0;M<v.length;M++){let w=v[M];w.enabled!==!1&&(w.render(y,T,S,_),w.needsSwap!==!1&&(S=T,T=T===o?c:o))}if(h!==y.outputColorSpace||m!==y.toneMapping){h=y.outputColorSpace,m=y.toneMapping,f.defines={},xe.getTransfer(h)===Ce&&(f.defines.SRGB_TRANSFER="");let M=$2[m];M&&(f.defines[M]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(p),y.render(d,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var I0=new gn,Jh=new ls(1,1),C0=new la,D0=new jo,R0=new da,l0=[],h0=[],f0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=l0[s];if(r===void 0&&(r=new Float32Array(s),l0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fl(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),un(e,n)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;u0.set(n),i.uniformMatrix3fv(this.addr,!1,u0),un(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;f0.set(n),i.uniformMatrix4fv(this.addr,!1,f0),un(e,n)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=e.isReversedDepthBuffer()?sl:il,r=Jh):r=I0,e.setTexture2D(t||r,s)}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||D0,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||R0,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||C0,s)}function vg(i){switch(i){case 5126:return Q2;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return fg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function bg(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function Sg(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wg(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ag(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Pg(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jh:a=I0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ug(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||D0,r[a])}function Fg(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||R0,r[a])}function zg(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||C0,r[a])}function Og(i){switch(i){case 5126:return yg;case 35664:return _g;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Ig;case 35669:case 35673:return Cg;case 5125:return Dg;case 36294:return Rg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return zg}}var $h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function p0(i,t){i.seq.push(t),i.map[t.id]=t}function Bg(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),a=qh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){p0(e,l===void 0?new $h(o,i,t):new Kh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Qh(o),p0(e,d)),e=d}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Bg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function m0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kg=37297,Gg=0;function Vg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var g0=new se;function Hg(i){xe._getMatrix(g0,xe.workingColorSpace,i);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function x0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(t),o)}else return r}function Wg(i,t){let e=Hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Xg={[vh]:"Linear",[yh]:"Reinhard",[_h]:"Cineon",[bh]:"ACESFilmic",[Sh]:"AgX",[Th]:"Neutral",[Mh]:"Custom"};function Yg(i,t){let e=Xg[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new z;function jg(){xe.getLuminanceCoefficients(al);let i=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xa(i){return i!==""}function v0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace($g,Qg)}var Kg=new Map;function Qg(i,t){let e=fe[t];if(e===void 0){let n=Kg.get(t);if(n!==void 0)e=fe[n],te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return tf(e)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(tx,ex)}function ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function b0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nx={[ks]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[vs]:"ENVMAP_TYPE_CUBE",[Vs]:"ENVMAP_TYPE_CUBE",[La]:"ENVMAP_TYPE_CUBE_UV"};function rx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":sx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var ax={[Vs]:"ENVMAP_MODE_REFRACTION"};function ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cx={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function hx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ix(e),l=rx(e),f=ox(e),d=lx(e),u=hx(e),h=qg(e),m=Zg(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xa).join(`
`),p.length>0&&(p+=`
`)):(g=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),p=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?fe.tonemapping_pars_fragment:"",e.toneMapping!==qn?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),a=tf(a),a=v0(a,e),a=y0(a,e),o=tf(o),o=v0(o,e),o=y0(o,e),a=_0(a),o=_0(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+a,y=v+p+o,_=m0(s,s.VERTEX_SHADER,b),S=m0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(D){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(S)||"",k=R.trim(),G=O.trim(),P=L.trim(),C=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,S);else{let j=x0(s,_,"vertex"),q=x0(s,S,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+j+`
`+q)}else k!==""?te("WebGLProgram: Program Info Log:",k):(G===""||P==="")&&(F=!1);F&&(D.diagnostics={runnable:C,programLog:k,vertexShader:{log:G,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(_),s.deleteShader(S),M=new zr(s,x),w=Jg(s,x)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,kg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=S,this}var ux=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}};function dx(i){return i===bs||i===Ba||i===ka}function px(i,t,e,n,s,r){let a=new ha,o=new ef,c=new Set,l=[],f=new Map,d=n.logarithmicDepthBuffer,u=n.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,w,E,D,R,O){let L=D.fog,k=R.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,P=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,C=t.get(M.envMap||G,P),F=C&&C.mapping===La?C.image.height:null,j=h[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&te("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,V=q!==void 0?q.length:0,J=0;k.morphAttributes.position!==void 0&&(J=1),k.morphAttributes.normal!==void 0&&(J=2),k.morphAttributes.color!==void 0&&(J=3);let mt,zt,qt,nt;if(j){let Be=Li[j];mt=Be.vertexShader,zt=Be.fragmentShader}else{mt=M.vertexShader,zt=M.fragmentShader;let Be=o.getVertexShaderStage(M),Ee=o.getFragmentShaderStage(M);o.update(M,Be,Ee),qt=Be.id,nt=Ee.id}let at=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),kt=R.isInstancedMesh===!0,bt=R.isBatchedMesh===!0,Ht=!!M.map,De=!!M.matcap,ht=!!C,gt=!!M.aoMap,xt=!!M.lightMap,vt=!!M.bumpMap&&M.wireframe===!1,St=!!M.normalMap,Kt=!!M.displacementMap,Jt=!!M.emissiveMap,ne=!!M.metalnessMap,re=!!M.roughnessMap,H=M.anisotropy>0,Ae=M.clearcoat>0,pe=M.dispersion>0,N=M.retroreflectivity>0,A=M.iridescence>0,Z=M.sheen>0,tt=M.transmission>0,it=H&&!!M.anisotropyMap,_t=Ae&&!!M.clearcoatMap,Mt=Ae&&!!M.clearcoatNormalMap,ot=Ae&&!!M.clearcoatRoughnessMap,lt=A&&!!M.iridescenceMap,Tt=A&&!!M.iridescenceThicknessMap,Yt=Z&&!!M.sheenColorMap,It=Z&&!!M.sheenRoughnessMap,wt=!!M.specularMap,jt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,ce=tt&&!!M.transmissionMap,Y=tt&&!!M.thicknessMap,At=!!M.gradientMap,ct=!!M.alphaMap,Et=M.alphaTest>0,Pt=!!M.alphaHash,dt=!!M.extensions,Zt=qn;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Gt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:zt,defines:M.defines,customVertexShaderID:qt,customFragmentShaderID:nt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:bt,batchingColor:bt&&R._colorsTexture!==null,instancing:kt,instancingColor:kt&&R.instanceColor!==null,instancingMorph:kt&&R.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:De,envMap:ht,envMapMode:ht&&C.mapping,envMapCubeUVHeight:F,aoMap:gt,lightMap:xt,bumpMap:vt,normalMap:St,displacementMap:Kt,emissiveMap:Jt,normalMapObjectSpace:St&&M.normalMapType===Ou,normalMapTangentSpace:St&&M.normalMapType===Va,packedNormalMap:St&&M.normalMapType===Va&&dx(M.normalMap.format),metalnessMap:ne,roughnessMap:re,anisotropy:H,anisotropyMap:it,clearcoat:Ae,clearcoatMap:_t,clearcoatNormalMap:Mt,clearcoatRoughnessMap:ot,dispersion:pe,retroreflection:N,iridescence:A,iridescenceMap:lt,iridescenceThicknessMap:Tt,sheen:Z,sheenColorMap:Yt,sheenRoughnessMap:It,specularMap:wt,specularColorMap:jt,specularIntensityMap:Qt,transmission:tt,transmissionMap:ce,thicknessMap:Y,gradientMap:At,opaque:M.transparent===!1&&M.blending===Rr&&M.alphaToCoverage===!1,alphaMap:ct,alphaTest:Et,alphaHash:Pt,combine:M.combine,mapUv:Ht&&m(M.map.channel),aoMapUv:gt&&m(M.aoMap.channel),lightMapUv:xt&&m(M.lightMap.channel),bumpMapUv:vt&&m(M.bumpMap.channel),normalMapUv:St&&m(M.normalMap.channel),displacementMapUv:Kt&&m(M.displacementMap.channel),emissiveMapUv:Jt&&m(M.emissiveMap.channel),metalnessMapUv:ne&&m(M.metalnessMap.channel),roughnessMapUv:re&&m(M.roughnessMap.channel),anisotropyMapUv:it&&m(M.anisotropyMap.channel),clearcoatMapUv:_t&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(M.sheenRoughnessMap.channel),specularMapUv:wt&&m(M.specularMap.channel),specularColorMapUv:jt&&m(M.specularColorMap.channel),specularIntensityMapUv:Qt&&m(M.specularIntensityMap.channel),transmissionMapUv:ce&&m(M.transmissionMap.channel),thicknessMapUv:Y&&m(M.thicknessMap.channel),alphaMapUv:ct&&m(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||H),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(Ht||ct),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&St===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:Jt&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function g(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)w.push(E),w.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(p(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function p(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function b(M){let w=h[M.type],E;if(w){let D=Li[w];E=n0.clone(D.uniforms)}else E=M.uniforms;return E}function y(M,w){let E=f.get(w);return E!==void 0?++E.usedTimes:(E=new fx(i,w,M,s),l.push(E),f.set(w,E)),E}function _(M){if(--M.usedTimes===0){let w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),f.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:T}}function mx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function M0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function S0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,m,x,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:h,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=h,v.material=m,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function c(u,h,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let b=o(u,h,m,x,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function l(u,h,m,x,g,p){let v=o(u,h,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function f(u,h){e.length>1&&e.sort(u||gx),n.length>1&&n.sort(h||M0),s.length>1&&s.sort(h||M0)}function d(){for(let u=t,h=i.length;u<h;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new S0,i.set(n,[a])):s>=r.length?(a=new S0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _x=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){let t=new vx,e=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new le,a=new le;function o(l){let f=0,d=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,v=0,b=0,y=0,_=0,S=0,T=0,M=0,w=0,E=0;l.sort(bx);for(let R=0,O=l.length;R<O;R++){let L=l[R],k=L.color,G=L.intensity,P=L.distance,C=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?C=L.shadow.map.texture:C=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=k.r*G,d+=k.g*G,u+=k.b*G;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],G);E++}else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=C;let V=j.getViewportCount();for(let J=0;J<V;J++)n.sunShadowMatrix[x+J]=j.getMatrix(J),n.sunShadowCascade[x+J]=j._cascadeData[J];x+=V,m++}n.sun[h]=F,h++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=C,n.directionalShadowMatrix[g]=L.shadow.matrix,_++}n.directional[g]=F,g++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(k).multiplyScalar(G),F.distance=P,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[v]=F;let j=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,j.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=j.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=C,T++}v++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(k).multiplyScalar(G),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=F,b++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let j=L.shadow,q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=F,p++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(G),F.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[y]=F,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==h||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==b||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==_||D.numPointShadows!==S||D.numSpotShadows!==T||D.numSpotMaps!==M||D.numLightProbes!==E)&&(n.sun.length=h,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,D.sunLength=h,D.directionalLength=g,D.pointLength=p,D.spotLength=v,D.rectAreaLength=b,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=_,D.numPointShadows=S,D.numSpotShadows=T,D.numSpotMaps=M,D.numLightProbes=E,n.version=_x++)}function c(l,f){let d=0,u=0,h=0,m=0,x=0,g=0,p=f.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let y=l[v];if(y.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function T0(i){let t=new Mx(i),e=[],n=[],s=[];function r(u){d.camera=u,e.length=0,n.length=0,s.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){t.setup(e)}function f(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Sx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new T0(i),t.set(s,[o])):r>=a.length?(o=new T0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ex=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],w0=new le,Wa=new z,Zh=new z;function Ix(i,t,e){let n=new wr,s=new pt,r=new pt,a=new ae,o=new us,c=new nc,l={},f=e.maxTextureSize,d={[xs]:bn,[bn]:xs,[Te]:Te},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Tx,fragmentShader:wx}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(S,T,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===xu&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Di),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=p!==this.type;O&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){let G=S[L],P=G.shadow;if(P===void 0){te("WebGLShadowMap:",G,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let C=P.getFrameExtents();s.multiply(C),r.copy(P.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/C.x),s.x=r.x*C.x,P.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/C.y),s.y=r.y*C.y,P.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=F,P.map===null||O===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Dr){if(G.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new hn(s.x,s.y,{format:bs,type:Rn,minFilter:an,magFilter:an,generateMipmaps:!1}),P.map.texture.name=G.name+".shadowMap",P.map.depthTexture=new ls(s.x,s.y,ii),P.map.depthTexture.name=G.name+".shadowMapDepth",P.map.depthTexture.format=Ti,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ke,P.map.depthTexture.magFilter=Ke}else G.isPointLight?(P.map=new cl(s.x),P.map.depthTexture=new Zo(s.x,fi)):(P.map=new hn(s.x,s.y),P.map.depthTexture=new ls(s.x,s.y,fi)),P.map.depthTexture.name=G.name+".shadowMap",P.map.depthTexture.format=Ti,this.type===ks?(P.map.depthTexture.compareFunction=F?sl:il,P.map.depthTexture.minFilter=an,P.map.depthTexture.magFilter=an):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ke,P.map.depthTexture.magFilter=Ke);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let j=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();G.isPointLight!==!0&&P.updateMatrices(G,M);for(let q=0;q<j;q++){let V=P.getCamera(q);if(G.isPointLight){let J=P.camera,mt=P.matrix,zt=G.distance||J.far;zt!==J.far&&(J.far=zt,J.updateProjectionMatrix()),Wa.setFromMatrixPosition(G.matrixWorld),J.position.copy(Wa),Zh.copy(J.position),Zh.add(Ax[q]),J.up.copy(Ex[q]),J.lookAt(Zh),J.updateMatrixWorld(),mt.makeTranslation(-Wa.x,-Wa.y,-Wa.z),w0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P._frustum.setFromProjectionMatrix(w0,J.coordinateSystem,J.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,q),i.clear();else{q===0&&(i.setRenderTarget(P.map),i.clear());let J=P.getViewport(q);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(a)}n=P.getFrustum(q),y(T,M,V,G,this.type)}P.isPointLightShadow!==!0&&this.type===Dr&&v(P,M),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,D)};function v(S,T){let M=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:bs,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,M,u,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,M,h,x,null)}function b(S,T,M,w){let E=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=M.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=E.uuid,O=T.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let k=L[O];k===void 0&&(k=E.clone(),L[O]=k,T.addEventListener("dispose",_)),E=k}if(E.visible=T.visible,E.wireframe=T.wireframe,w===Dr?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:d[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=M}return E}function y(S,T,M,w,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=t.update(S),L=S.material;if(Array.isArray(L)){let k=O.groups;for(let G=0,P=k.length;G<P;G++){let C=k[G],F=L[C.materialIndex];if(F&&F.visible){let j=b(S,F,w,E);S.onBeforeShadow(i,S,T,M,O,j,C),i.renderBufferDirect(M,null,O,j,S,C),S.onAfterShadow(i,S,T,M,O,j,C)}}}else if(L.visible){let k=b(S,L,w,E);S.onBeforeShadow(i,S,T,M,O,k,null),i.renderBufferDirect(M,null,O,k,S,null),S.onAfterShadow(i,S,T,M,O,k,null)}}let R=S.children;for(let O=0,L=R.length;O<L;O++)y(R[O],T,M,w,E)}function _(S){S.target.removeEventListener("dispose",_);for(let M in l){let w=l[M],E=S.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function Cx(i,t){function e(){let Y=!1,At=new ae,ct=null,Et=new ae(0,0,0,0);return{setMask:function(Pt){ct!==Pt&&!Y&&(i.colorMask(Pt,Pt,Pt,Pt),ct=Pt)},setLocked:function(Pt){Y=Pt},setClear:function(Pt,dt,Zt,Gt,Be){Be===!0&&(Pt*=Gt,dt*=Gt,Zt*=Gt),At.set(Pt,dt,Zt,Gt),Et.equals(At)===!1&&(i.clearColor(Pt,dt,Zt,Gt),Et.copy(At))},reset:function(){Y=!1,ct=null,Et.set(-1,0,0,0)}}}function n(){let Y=!1,At=!1,ct=null,Et=null,Pt=null;return{setReversed:function(dt){if(At!==dt){let Zt=t.get("EXT_clip_control");dt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),At=dt;let Gt=Pt;Pt=null,this.setClear(Gt)}},getReversed:function(){return At},setTest:function(dt){dt?at(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(dt){ct!==dt&&!Y&&(i.depthMask(dt),ct=dt)},setFunc:function(dt){if(At&&(dt=Ju[dt]),Et!==dt){switch(dt){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=dt}},setLocked:function(dt){Y=dt},setClear:function(dt){Pt!==dt&&(Pt=dt,At&&(dt=1-dt),i.clearDepth(dt))},reset:function(){Y=!1,ct=null,Et=null,Pt=null,At=!1}}}function s(){let Y=!1,At=null,ct=null,Et=null,Pt=null,dt=null,Zt=null,Gt=null,Be=null;return{setTest:function(Ee){Y||(Ee?at(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Ee){At!==Ee&&!Y&&(i.stencilMask(Ee),At=Ee)},setFunc:function(Ee,si,yi){(ct!==Ee||Et!==si||Pt!==yi)&&(i.stencilFunc(Ee,si,yi),ct=Ee,Et=si,Pt=yi)},setOp:function(Ee,si,yi){(dt!==Ee||Zt!==si||Gt!==yi)&&(i.stencilOp(Ee,si,yi),dt=Ee,Zt=si,Gt=yi)},setLocked:function(Ee){Y=Ee},setClear:function(Ee){Be!==Ee&&(i.clearStencil(Ee),Be=Ee)},reset:function(){Y=!1,At=null,ct=null,Et=null,Pt=null,dt=null,Zt=null,Gt=null,Be=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,b=null,y=null,_=null,S=null,T=null,M=new Vt(0,0,0),w=0,E=!1,D=null,R=null,O=null,L=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,C=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=C>=1):F.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=C>=2);let j=null,q={},V=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),mt=new ae().fromArray(V),zt=new ae().fromArray(J);function qt(Y,At,ct,Et){let Pt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(Y,dt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(At+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return dt}let nt={};nt[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(vr),vt(!1),St(dh),at(i.CULL_FACE),gt(Di);function at(Y){f[Y]!==!0&&(i.enable(Y),f[Y]=!0)}function yt(Y){f[Y]!==!1&&(i.disable(Y),f[Y]=!1)}function kt(Y,At){return u[Y]!==At?(i.bindFramebuffer(Y,At),u[Y]=At,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function bt(Y,At){let ct=m,Et=!1;if(Y){ct=h.get(At),ct===void 0&&(ct=[],h.set(At,ct));let Pt=Y.textures;if(ct.length!==Pt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Zt=Pt.length;dt<Zt;dt++)ct[dt]=i.COLOR_ATTACHMENT0+dt;ct.length=Pt.length,Et=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Et=!0);Et&&i.drawBuffers(ct)}function Ht(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let De={[Gs]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};De[_u]=i.MIN,De[bu]=i.MAX;let ht={[Mu]:i.ZERO,[ni]:i.ONE,[Su]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[Yi]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(Y,At,ct,Et,Pt,dt,Zt,Gt,Be,Ee){if(Y===Di){g===!0&&(yt(i.BLEND),g=!1);return}if(g===!1&&(at(i.BLEND),g=!0),Y!==Ri){if(Y!==p||Ee!==E){if((v!==Gs||_!==Gs)&&(i.blendEquation(i.FUNC_ADD),v=Gs,_=Gs),Ee)switch(Y){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",Y);break}b=null,y=null,S=null,T=null,M.set(0,0,0),w=0,p=Y,E=Ee}return}Pt=Pt||At,dt=dt||ct,Zt=Zt||Et,(At!==v||Pt!==_)&&(i.blendEquationSeparate(De[At],De[Pt]),v=At,_=Pt),(ct!==b||Et!==y||dt!==S||Zt!==T)&&(i.blendFuncSeparate(ht[ct],ht[Et],ht[dt],ht[Zt]),b=ct,y=Et,S=dt,T=Zt),(Gt.equals(M)===!1||Be!==w)&&(i.blendColor(Gt.r,Gt.g,Gt.b,Be),M.copy(Gt),w=Be),p=Y,E=!1}function xt(Y,At){Y.side===Te?yt(i.CULL_FACE):at(i.CULL_FACE);let ct=Y.side===bn;At&&(ct=!ct),vt(ct),Y.blending===Rr&&Y.transparent===!1?gt(Di):gt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Et=Y.stencilWrite;o.setTest(Et),Et&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Jt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Y){D!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),D=Y)}function St(Y){Y!==mu?(at(i.CULL_FACE),Y!==R&&(Y===dh?i.cullFace(i.BACK):Y===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),R=Y}function Kt(Y){Y!==O&&(P&&i.lineWidth(Y),O=Y)}function Jt(Y,At,ct){Y?(at(i.POLYGON_OFFSET_FILL),(L!==At||k!==ct)&&(L=At,k=ct,a.getReversed()&&(At=-At),i.polygonOffset(At,ct))):yt(i.POLYGON_OFFSET_FILL)}function ne(Y){Y?at(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function re(Y){Y===void 0&&(Y=i.TEXTURE0+G-1),j!==Y&&(i.activeTexture(Y),j=Y)}function H(Y,At,ct){ct===void 0&&(j===null?ct=i.TEXTURE0+G-1:ct=j);let Et=q[ct];Et===void 0&&(Et={type:void 0,texture:void 0},q[ct]=Et),(Et.type!==Y||Et.texture!==At)&&(j!==ct&&(i.activeTexture(ct),j=ct),i.bindTexture(Y,At||nt[Y]),Et.type=Y,Et.texture=At)}function Ae(){let Y=q[j];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function A(){try{i.texSubImage2D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function Z(){try{i.texSubImage3D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function _t(){try{i.texStorage2D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function Mt(){try{i.texStorage3D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function ot(){try{i.texImage2D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function lt(){try{i.texImage3D(...arguments)}catch(Y){ee("WebGLState:",Y)}}function Tt(Y){return d[Y]!==void 0?d[Y]:i.getParameter(Y)}function Yt(Y,At){d[Y]!==At&&(i.pixelStorei(Y,At),d[Y]=At)}function It(Y){mt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),mt.copy(Y))}function wt(Y){zt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),zt.copy(Y))}function jt(Y,At){let ct=l.get(At);ct===void 0&&(ct=new WeakMap,l.set(At,ct));let Et=ct.get(Y);Et===void 0&&(Et=i.getUniformBlockIndex(At,Y.name),ct.set(Y,Et))}function Qt(Y,At){let Et=l.get(At).get(Y);c.get(At)!==Et&&(i.uniformBlockBinding(At,Et,Y.__bindingPointIndex),c.set(At,Et))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},j=null,q={},u={},h=new WeakMap,m=[],x=null,g=!1,p=null,v=null,b=null,y=null,_=null,S=null,T=null,M=new Vt(0,0,0),w=0,E=!1,D=null,R=null,O=null,L=null,k=null,mt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:yt,bindFramebuffer:kt,drawBuffers:bt,useProgram:Ht,setBlending:gt,setMaterial:xt,setFlipSided:vt,setCullFace:St,setLineWidth:Kt,setPolygonOffset:Jt,setScissorTest:ne,activeTexture:re,bindTexture:H,unbindTexture:Ae,compressedTexImage2D:pe,compressedTexImage3D:N,texImage2D:ot,texImage3D:lt,pixelStorei:Yt,getParameter:Tt,updateUBOMapping:jt,uniformBlockBinding:Qt,texStorage2D:_t,texStorage3D:Mt,texSubImage2D:A,texSubImage3D:Z,compressedTexSubImage2D:tt,compressedTexSubImage3D:it,scissor:It,viewport:wt,reset:ce}}function Dx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,f=new WeakMap,d=new Set,u,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,A){return m?new OffscreenCanvas(N,A):br("canvas")}function g(N,A,Z){let tt=1,it=pe(N);if((it.width>Z||it.height>Z)&&(tt=Z/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(tt*it.width),Mt=Math.floor(tt*it.height);u===void 0&&(u=x(_t,Mt));let ot=A?x(_t,Mt):u;return ot.width=_t,ot.height=Mt,ot.getContext("2d").drawImage(N,0,0,_t,Mt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+Mt+")."),ot}else return"data"in N&&te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function p(N){return N.generateMipmaps}function v(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,A,Z,tt,it,_t=!1){if(N!==null){if(i[N]!==void 0)return i[N];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Mt;tt&&(Mt=t.get("EXT_texture_norm16"),Mt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=A;if(A===i.RED&&(Z===i.FLOAT&&(ot=i.R32F),Z===i.HALF_FLOAT&&(ot=i.R16F),Z===i.UNSIGNED_BYTE&&(ot=i.R8),Z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.R16_EXT),Z===i.SHORT&&Mt&&(ot=Mt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.R8UI),Z===i.UNSIGNED_SHORT&&(ot=i.R16UI),Z===i.UNSIGNED_INT&&(ot=i.R32UI),Z===i.BYTE&&(ot=i.R8I),Z===i.SHORT&&(ot=i.R16I),Z===i.INT&&(ot=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(ot=i.RG32F),Z===i.HALF_FLOAT&&(ot=i.RG16F),Z===i.UNSIGNED_BYTE&&(ot=i.RG8),Z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RG16_EXT),Z===i.SHORT&&Mt&&(ot=Mt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Z===i.UNSIGNED_INT&&(ot=i.RG32UI),Z===i.BYTE&&(ot=i.RG8I),Z===i.SHORT&&(ot=i.RG16I),Z===i.INT&&(ot=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Z===i.UNSIGNED_INT&&(ot=i.RGB32UI),Z===i.BYTE&&(ot=i.RGB8I),Z===i.SHORT&&(ot=i.RGB16I),Z===i.INT&&(ot=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Z===i.BYTE&&(ot=i.RGBA8I),Z===i.SHORT&&(ot=i.RGBA16I),Z===i.INT&&(ot=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RGB16_EXT),Z===i.SHORT&&Mt&&(ot=Mt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),A===i.RGBA){let lt=_t?ca:xe.getTransfer(it);Z===i.FLOAT&&(ot=i.RGBA32F),Z===i.HALF_FLOAT&&(ot=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ot=lt===Ce?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RGBA16_EXT),Z===i.SHORT&&Mt&&(ot=Mt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(N,A){let Z;return N?A===null||A===fi||A===Lr?Z=i.DEPTH24_STENCIL8:A===ii?Z=i.DEPTH32F_STENCIL8:A===Pr&&(Z=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===Lr?Z=i.DEPTH_COMPONENT24:A===ii?Z=i.DEPTH_COMPONENT32F:A===Pr&&(Z=i.DEPTH_COMPONENT16),Z}function S(N,A){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ke&&N.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function T(N){let A=N.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&d.delete(A)}function M(N){let A=N.target;A.removeEventListener("dispose",M),D(A)}function w(N){let A=n.get(N);if(A.__webglInit===void 0)return;let Z=N.source,tt=h.get(Z);if(tt){let it=tt[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(N),Object.keys(tt).length===0&&h.delete(Z)}n.remove(N)}function E(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let Z=N.source,tt=h.get(Z);delete tt[A.__cacheKey],a.memory.textures--}function D(N){let A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let it=0;it<A.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=N.textures;for(let tt=0,it=Z.length;tt<it;tt++){let _t=n.get(Z[tt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(Z[tt])}n.remove(N)}let R=0;function O(){R=0}function L(){return R}function k(N){R=N}function G(){let N=R;return N>=s.maxTextures&&te("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function P(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function C(N,A){let Z=n.get(N);if(N.isVideoTexture&&H(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let tt=N.image;if(tt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Z,N,A);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function F(N,A){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,A);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function j(N,A){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,A);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function q(N,A){let Z=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Z.__version!==N.version){kt(Z,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let V={[yr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},J={[Ke]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},mt={[ku]:i.NEVER,[Xu]:i.ALWAYS,[Gu]:i.LESS,[il]:i.LEQUAL,[Vu]:i.EQUAL,[sl]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function zt(N,A){if(A.type===ii&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===an||A.magFilter===yc||A.magFilter===Na||A.magFilter===ys||A.minFilter===an||A.minFilter===yc||A.minFilter===Na||A.minFilter===ys)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,V[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,V[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,V[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,J[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,J[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ke||A.minFilter!==Na&&A.minFilter!==ys||A.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qt(N,A){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",T));let tt=A.source,it=h.get(tt);it===void 0&&(it={},h.set(tt,it));let _t=P(A);if(_t!==N.__cacheKey){it[_t]===void 0&&(it[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),it[_t].usedTimes++;let Mt=it[N.__cacheKey];Mt!==void 0&&(it[N.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(A)),N.__cacheKey=_t,N.__webglTexture=it[_t].texture}return Z}function nt(N,A,Z){return Math.floor(Math.floor(N/Z)/A)}function at(N,A,Z,tt){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,tt,A.data);else{_t.sort((Yt,It)=>Yt.start-It.start);let Mt=0;for(let Yt=1;Yt<_t.length;Yt++){let It=_t[Mt],wt=_t[Yt],jt=It.start+It.count,Qt=nt(wt.start,A.width,4),ce=nt(It.start,A.width,4);wt.start<=jt+1&&Qt===ce&&nt(wt.start+wt.count-1,A.width,4)===Qt?It.count=Math.max(It.count,wt.start+wt.count-It.start):(++Mt,_t[Mt]=wt)}_t.length=Mt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Yt=0,It=_t.length;Yt<It;Yt++){let wt=_t[Yt],jt=Math.floor(wt.start/4),Qt=Math.ceil(wt.count/4),ce=jt%A.width,Y=Math.floor(jt/A.width),At=Qt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,ce,Y,At,ct,Z,tt,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function yt(N,A,Z){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);let it=qt(N,A),_t=A.source;e.bindTexture(tt,N.__webglTexture,i.TEXTURE0+Z);let Mt=n.get(_t);if(_t.version!==Mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ct=xe.getPrimaries(xe.workingColorSpace),Et=A.colorSpace===Zn?null:xe.getPrimaries(A.colorSpace),Pt=A.colorSpace===Zn||ct===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let lt=g(A.image,!1,s.maxTextureSize);lt=Ae(A,lt);let Tt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),It=y(A.internalFormat,Tt,Yt,A.normalized,A.colorSpace,A.isVideoTexture);zt(tt,A);let wt,jt=A.mipmaps,Qt=A.isVideoTexture!==!0,ce=Mt.__version===void 0||it===!0,Y=_t.dataReady,At=S(A,lt);if(A.isDepthTexture)It=_(A.format===_s,A.type),ce&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,Tt,Yt,null));else if(A.isDataTexture)if(jt.length>0){Qt&&ce&&e.texStorage2D(i.TEXTURE_2D,At,It,jt[0].width,jt[0].height);for(let ct=0,Et=jt.length;ct<Et;ct++)wt=jt[ct],Qt?Y&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,wt.width,wt.height,Tt,Yt,wt.data):e.texImage2D(i.TEXTURE_2D,ct,It,wt.width,wt.height,0,Tt,Yt,wt.data);A.generateMipmaps=!1}else Qt?(ce&&e.texStorage2D(i.TEXTURE_2D,At,It,lt.width,lt.height),Y&&at(A,lt,Tt,Yt)):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,Tt,Yt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Qt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,It,jt[0].width,jt[0].height,lt.depth);for(let ct=0,Et=jt.length;ct<Et;ct++)if(wt=jt[ct],A.format!==zn)if(Tt!==null)if(Qt){if(Y)if(A.layerUpdates.size>0){let Pt=Oh(wt.width,wt.height,A.format,A.type);for(let dt of A.layerUpdates){let Zt=wt.data.subarray(dt*Pt/wt.data.BYTES_PER_ELEMENT,(dt+1)*Pt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,dt,wt.width,wt.height,1,Tt,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,wt.width,wt.height,lt.depth,Tt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,It,wt.width,wt.height,lt.depth,0,wt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,wt.width,wt.height,lt.depth,Tt,Yt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,It,wt.width,wt.height,lt.depth,0,Tt,Yt,wt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Qt&&ce&&e.texStorage2D(i.TEXTURE_2D,At,It,jt[0].width,jt[0].height);for(let ct=0,Et=jt.length;ct<Et;ct++)wt=jt[ct],A.format!==zn?Tt!==null?Qt?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,It,wt.width,wt.height,0,wt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?Y&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,wt.width,wt.height,Tt,Yt,wt.data):e.texImage2D(i.TEXTURE_2D,ct,It,wt.width,wt.height,0,Tt,Yt,wt.data)}else if(A.isDataArrayTexture)if(Qt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,It,lt.width,lt.height,lt.depth),Y)if(A.layerUpdates.size>0){let ct=Oh(lt.width,lt.height,A.format,A.type);for(let Et of A.layerUpdates){let Pt=lt.data.subarray(Et*ct/lt.data.BYTES_PER_ELEMENT,(Et+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,lt.width,lt.height,1,Tt,Yt,Pt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Yt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,Tt,Yt,lt.data);else if(A.isData3DTexture)Qt?(ce&&e.texStorage3D(i.TEXTURE_3D,At,It,lt.width,lt.height,lt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Yt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,Tt,Yt,lt.data);else if(A.isFramebufferTexture){if(ce)if(Qt)e.texStorage2D(i.TEXTURE_2D,At,It,lt.width,lt.height);else{let ct=lt.width,Et=lt.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,It,ct,Et,0,Tt,Yt,null),ct>>=1,Et>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),lt.parentNode!==ct){ct.appendChild(lt),d.add(A),ct.onpaint=Et=>{let Pt=Et.changedElements;for(let dt of d)Pt.includes(dt.image)&&(dt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let Pt=i.RGBA,dt=i.RGBA,Zt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pt,dt,Zt,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(jt.length>0){if(Qt&&ce){let ct=pe(jt[0]);e.texStorage2D(i.TEXTURE_2D,At,It,ct.width,ct.height)}for(let ct=0,Et=jt.length;ct<Et;ct++)wt=jt[ct],Qt?Y&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Tt,Yt,wt):e.texImage2D(i.TEXTURE_2D,ct,It,Tt,Yt,wt);A.generateMipmaps=!1}else if(Qt){if(ce){let ct=pe(lt);e.texStorage2D(i.TEXTURE_2D,At,It,ct.width,ct.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Yt,lt)}else e.texImage2D(i.TEXTURE_2D,0,It,Tt,Yt,lt);p(A)&&v(tt),Mt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function kt(N,A,Z){if(A.image.length!==6)return;let tt=qt(N,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);let _t=n.get(it);if(it.version!==_t.__version||tt===!0){e.activeTexture(i.TEXTURE0+Z);let Mt=xe.getPrimaries(xe.workingColorSpace),ot=A.colorSpace===Zn?null:xe.getPrimaries(A.colorSpace),lt=A.colorSpace===Zn||Mt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Tt=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,It=[];for(let dt=0;dt<6;dt++)!Tt&&!Yt?It[dt]=g(A.image[dt],!0,s.maxCubemapSize):It[dt]=Yt?A.image[dt].image:A.image[dt],It[dt]=Ae(A,It[dt]);let wt=It[0],jt=r.convert(A.format,A.colorSpace),Qt=r.convert(A.type),ce=y(A.internalFormat,jt,Qt,A.normalized,A.colorSpace),Y=A.isVideoTexture!==!0,At=_t.__version===void 0||tt===!0,ct=it.dataReady,Et=S(A,wt);zt(i.TEXTURE_CUBE_MAP,A);let Pt;if(Tt){Y&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ce,wt.width,wt.height);for(let dt=0;dt<6;dt++){Pt=It[dt].mipmaps;for(let Zt=0;Zt<Pt.length;Zt++){let Gt=Pt[Zt];A.format!==zn?jt!==null?Y?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt,0,0,Gt.width,Gt.height,jt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt,ce,Gt.width,Gt.height,0,Gt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt,0,0,Gt.width,Gt.height,jt,Qt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt,ce,Gt.width,Gt.height,0,jt,Qt,Gt.data)}}}else{if(Pt=A.mipmaps,Y&&At){Pt.length>0&&Et++;let dt=pe(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ce,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Yt){Y?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,It[dt].width,It[dt].height,jt,Qt,It[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ce,It[dt].width,It[dt].height,0,jt,Qt,It[dt].data);for(let Zt=0;Zt<Pt.length;Zt++){let Be=Pt[Zt].image[dt].image;Y?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt+1,0,0,Be.width,Be.height,jt,Qt,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt+1,ce,Be.width,Be.height,0,jt,Qt,Be.data)}}else{Y?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,jt,Qt,It[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ce,jt,Qt,It[dt]);for(let Zt=0;Zt<Pt.length;Zt++){let Gt=Pt[Zt];Y?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt+1,0,0,jt,Qt,Gt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Zt+1,ce,jt,Qt,Gt.image[dt])}}}p(A)&&v(i.TEXTURE_CUBE_MAP),_t.__version=it.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function bt(N,A,Z,tt,it,_t){let Mt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),lt=y(Z.internalFormat,Mt,ot,Z.normalized,Z.colorSpace),Tt=n.get(A),Yt=n.get(Z);if(Yt.__renderTarget=A,!Tt.__hasExternalTextures){let It=Math.max(1,A.width>>_t),wt=Math.max(1,A.height>>_t);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,lt,It,wt,A.depth,0,Mt,ot,null):e.texImage2D(it,_t,lt,It,wt,0,Mt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,Yt.__webglTexture,0,ne(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,Yt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(N,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let tt=A.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,_t=_(A.stencilBuffer,it),Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(A),_t,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(A),_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,N)}else{let tt=A.textures;for(let it=0;it<tt.length;it++){let _t=tt[it],Mt=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),lt=y(_t.internalFormat,Mt,ot,_t.normalized,_t.colorSpace);re(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(A),lt,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(A),lt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,lt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(N,A,Z){let tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(A.depthTexture);if(it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),tt){if(it.__webglInit===void 0&&(it.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),it.__webglTexture===void 0){it.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A.depthTexture);let Tt=r.convert(A.depthTexture.format),Yt=r.convert(A.depthTexture.type),It;A.depthTexture.format===Ti?It=i.DEPTH_COMPONENT24:A.depthTexture.format===_s&&(It=i.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,It,A.width,A.height,0,Tt,Yt,null)}}else C(A.depthTexture,0);let _t=it.__webglTexture,Mt=ne(A),ot=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,lt=A.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ti)re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ot,_t,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,ot,_t,0);else if(A.depthTexture.format===_s)re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ot,_t,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,ot,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(N){let A=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let tt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=tt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let tt=0;tt<6;tt++)De(A.__webglFramebuffer[tt],N,tt);else{let tt=N.texture.mipmaps;tt&&tt.length>0?De(A.__webglFramebuffer[0],N,0):De(A.__webglFramebuffer,N,0)}else if(Z){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ht(A.__webglDepthbuffer[tt],N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,_t)}}else{let tt=N.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ht(A.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,_t)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,A,Z){let tt=n.get(N);A!==void 0&&bt(tt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ht(N)}function xt(N){let A=N.texture,Z=n.get(N),tt=n.get(A);N.addEventListener("dispose",M);let it=N.textures,_t=N.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,a.memory.textures++),_t){Z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[ot]=[];for(let lt=0;lt<A.mipmaps.length;lt++)Z.__webglFramebuffer[ot][lt]=i.createFramebuffer()}else Z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)Z.__webglFramebuffer[ot]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ot=0,lt=it.length;ot<lt;ot++){let Tt=n.get(it[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&re(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ot=0;ot<it.length;ot++){let lt=it[ot];Z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot]);let Tt=r.convert(lt.format,lt.colorSpace),Yt=r.convert(lt.type),It=y(lt.internalFormat,Tt,Yt,lt.normalized,lt.colorSpace,N.isXRRenderTarget===!0),wt=ne(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,It,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let ot=0;ot<6;ot++)if(A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)bt(Z.__webglFramebuffer[ot][lt],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else bt(Z.__webglFramebuffer[ot],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(A)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ot=0,lt=it.length;ot<lt;ot++){let Tt=it[ot],Yt=n.get(Tt),It=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,Yt.__webglTexture),zt(It,Tt),bt(Z.__webglFramebuffer,N,Tt,i.COLOR_ATTACHMENT0+ot,It,0),p(Tt)&&v(It)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,tt.__webglTexture),zt(ot,A),A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)bt(Z.__webglFramebuffer[lt],N,A,i.COLOR_ATTACHMENT0,ot,lt);else bt(Z.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,ot,0);p(A)&&v(ot),e.unbindTexture()}N.depthBuffer&&ht(N)}function vt(N){let A=N.textures;for(let Z=0,tt=A.length;Z<tt;Z++){let it=A[Z];if(p(it)){let _t=b(N),Mt=n.get(it).__webglTexture;e.bindTexture(_t,Mt),v(_t),e.unbindTexture()}}}let St=[],Kt=[];function Jt(N){if(N.samples>0){if(re(N)===!1){let A=N.textures,Z=N.width,tt=N.height,it=i.COLOR_BUFFER_BIT,_t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(N),ot=A.length>1;if(ot)for(let Tt=0;Tt<A.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let lt=N.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Tt]);let Yt=n.get(A[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,Z,tt,0,0,Z,tt,it,i.NEAREST),c===!0&&(St.length=0,Kt.length=0,St.push(i.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(St.push(_t),Kt.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<A.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Tt]);let Yt=n.get(A[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ne(N){return Math.min(s.maxSamples,N.samples)}function re(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function H(N){let A=a.render.frame;f.get(N)!==A&&(f.set(N,A),N.update())}function Ae(N,A){let Z=N.colorSpace,tt=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==oa&&Z!==Zn&&(xe.getTransfer(Z)===Ce?(tt!==zn||it!==Fn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Z)),A}function pe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=C,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=gt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Rx(i,t){function e(n,s=Zn){let r,a=xe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Rh)return i.RGB;if(n===zn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Sc)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===za||n===Oa)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Ic||n===Cc||n===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Lc||n===Nc||n===Uc||n===Ba||n===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Pc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Oc||n===Bc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===Yc||n===jc||n===qc||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Kc||n===Qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===ka||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new sf,p={},v=e.getContextAttributes(),b=null,y=null,_=[],S=[],T=new pt,M=null,w=null,E=new yn;E.viewport=new ae;let D=new yn;D.viewport=new ae;let R=[E,D],O=new pc,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let at=_[nt];return at===void 0&&(at=new Tr,_[nt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(nt){let at=_[nt];return at===void 0&&(at=new Tr,_[nt]=at),at.getGripSpace()},this.getHand=function(nt){let at=_[nt];return at===void 0&&(at=new Tr,_[nt]=at),at.getHandSpace()};function G(nt){let at=S.indexOf(nt.inputSource);if(at===-1)return;let yt=_[at];yt!==void 0&&(yt.update(nt.inputSource,nt.frame,l||a),yt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function P(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",C);for(let nt=0;nt<_.length;nt++){let at=S[nt];at!==null&&(S[nt]=null,_[nt].disconnect(at))}L=null,k=null,g.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(b),h=null,u=null,d=null,s=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(T.width,T.height,!1),w!==null){let nt=w.camera;nt.fov=w.fov,nt.zoom=w.zoom,nt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",P),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,kt=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?_s:Ti,kt=v.stencil?Lr:fi);let Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hn(u.textureWidth,u.textureHeight,{format:zn,type:Fn,depthTexture:new ls(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new hn(h.framebufferWidth,h.framebufferHeight,{format:zn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(nt){for(let at=0;at<nt.removed.length;at++){let yt=nt.removed[at],kt=S.indexOf(yt);kt>=0&&(S[kt]=null,_[kt].disconnect(yt))}for(let at=0;at<nt.added.length;at++){let yt=nt.added[at],kt=S.indexOf(yt);if(kt===-1){for(let Ht=0;Ht<_.length;Ht++)if(Ht>=S.length){S.push(yt),kt=Ht;break}else if(S[Ht]===null){S[Ht]=yt,kt=Ht;break}if(kt===-1)break}let bt=_[kt];bt&&bt.connect(yt)}}let F=new z,j=new z;function q(nt,at,yt){F.setFromMatrixPosition(at.matrixWorld),j.setFromMatrixPosition(yt.matrixWorld);let kt=F.distanceTo(j),bt=at.projectionMatrix.elements,Ht=yt.projectionMatrix.elements,De=bt[14]/(bt[10]-1),ht=bt[14]/(bt[10]+1),gt=(bt[9]+1)/bt[5],xt=(bt[9]-1)/bt[5],vt=(bt[8]-1)/bt[0],St=(Ht[8]+1)/Ht[0],Kt=De*vt,Jt=De*St,ne=kt/(-vt+St),re=ne*-vt;if(at.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(re),nt.translateZ(ne),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),bt[10]===-1)nt.projectionMatrix.copy(at.projectionMatrix),nt.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let H=De+ne,Ae=ht+ne,pe=Kt-re,N=Jt+(kt-re),A=gt*ht/Ae*H,Z=xt*ht/Ae*H;nt.projectionMatrix.makePerspective(pe,N,A,Z,H,Ae),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function V(nt,at){at===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(at.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let at=nt.near,yt=nt.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),O.near=D.near=E.near=at,O.far=D.far=E.far=yt,(L!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,k=O.far),O.layers.mask=nt.layers.mask|6,E.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let kt=nt.parent,bt=O.cameras;V(O,kt);for(let Ht=0;Ht<bt.length;Ht++)V(bt[Ht],kt);bt.length===2?q(O,E,D):O.projectionMatrix.copy(E.projectionMatrix),w===null&&nt.isPerspectiveCamera&&(w={camera:nt,fov:nt.fov,zoom:nt.zoom}),J(nt,O,kt)};function J(nt,at,yt){yt===null?nt.matrix.copy(at.matrixWorld):(nt.matrix.copy(yt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(at.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(at.projectionMatrix),nt.projectionMatrixInverse.copy(at.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Wo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(nt){c=nt,u!==null&&(u.fixedFoveation=nt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(nt){return p[nt]};let mt=null;function zt(nt,at){if(f=at.getViewerPose(l||a),m=at,f!==null){let yt=f.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let kt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,kt=!0);for(let ht=0;ht<yt.length;ht++){let gt=yt[ht],xt=null;if(h!==null)xt=h.getViewport(gt);else{let St=d.getViewSubImage(u,gt);xt=St.viewport,ht===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let vt=R[ht];vt===void 0&&(vt=new yn,vt.layers.enable(ht),vt.viewport=new ae,R[ht]=vt),vt.matrix.fromArray(gt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(gt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(xt.x,xt.y,xt.width,xt.height),ht===0&&(O.matrix.copy(vt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),kt===!0&&O.cameras.push(vt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let ht=d.getDepthInformation(yt[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let ht=0;ht<yt.length;ht++){let gt=yt[ht].camera;if(gt){let xt=p[gt];xt||(xt=new pa,p[gt]=xt);let vt=d.getCameraImage(gt);xt.sourceTexture=vt}}}}for(let yt=0;yt<_.length;yt++){let kt=S[yt],bt=_[yt];kt!==null&&bt!==void 0&&bt.update(kt,at,l||a)}mt&&mt(nt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let qt=new A0;qt.setAnimationLoop(zt),this.setAnimationLoop=function(nt){mt=nt},this.dispose=function(){}}},Nx=new le,P0=new se;P0.set(-1,0,0,0,1,0,0,0,1);function Ux(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(P0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let S=_.program;n.uniformBlockBinding(y,S)}function l(y,_){let S=s[y.id];S===void 0&&(g(y),S=f(y),s[y.id]=S,y.addEventListener("dispose",v));let T=_.program;n.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(u(y),r[y.id]=M)}function f(y){let _=d();y.__bindingPointIndex=_;let S=i.createBuffer(),T=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,w=S.length;M<w;M++){let E=S[M];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)h(E[D],M,D,T);else h(E,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,S,T){if(x(y,_,S,T)===!0){let M=y.__offset,w=y.value;if(Array.isArray(w)){let E=0;for(let D=0;D<w.length;D++){let R=w[D],O=p(R);m(R,y.__data,E),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(E+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function m(y,_,S){typeof y=="number"||typeof y=="boolean"?_[0]=y:y.isMatrix3?(_[0]=y.elements[0],_[1]=y.elements[1],_[2]=y.elements[2],_[3]=0,_[4]=y.elements[3],_[5]=y.elements[4],_[6]=y.elements[5],_[7]=0,_[8]=y.elements[6],_[9]=y.elements[7],_[10]=y.elements[8],_[11]=0):ArrayBuffer.isView(y)?_.set(new y.constructor(y.buffer,y.byteOffset,_.length)):y.toArray(_,S)}function x(y,_,S,T){let M=y.value,w=_+"_"+S;if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{let E=T[w];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(y){let _=y.uniforms,S=0,T=16;for(let w=0,E=_.length;w<E;w++){let D=Array.isArray(_[w])?_[w]:[_[w]];for(let R=0,O=D.length;R<O;R++){let L=D[R],k=Array.isArray(L.value)?L.value:[L.value];for(let G=0,P=k.length;G<P;G++){let C=k[G],F=p(C),j=S%T,q=j%F.boundary,V=j+q;S+=q,V!==0&&T-V<F.storage&&(S+=T-V),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=F.storage}}}let M=S%T;return M>0&&(S+=T-M),y.__size=S,y.__cache={},this}function p(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),_}function v(y){let _=y.target;_.removeEventListener("dispose",v);let S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function b(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:b}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Ox(){return Pi===null&&(Pi=new Us(zx,16,16,bs,Rn),Pi.name="DFG_LUT",Pi.minFilter=an,Pi.magFilter=an,Pi.wrapS=Mi,Pi.wrapT=Mi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var ll=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Fn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=h,g=new Set([Ac,wc,Tc]),p=new Set([Fn,fi,Pr,Lr,bc,Mc]),v=new Uint32Array(4),b=new Int32Array(4),y=new z,_=null,S=null,T=[],M=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,R=null,O=null,L=null,k=null;this._outputColorSpace=nn;let G=0,P=0,C=null,F=-1,j=null,q=new ae,V=new ae,J=null,mt=new Vt(0),zt=0,qt=e.width,nt=e.height,at=1,yt=null,kt=null,bt=new ae(0,0,qt,nt),Ht=new ae(0,0,qt,nt),De=!1,ht=new wr,gt=!1,xt=!1,vt=new le,St=new z,Kt=new ae,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function re(){return C===null?at:1}let H=n;function Ae(I,X){return e.getContext(I,X)}let pe,N,A,Z,tt,it,_t,Mt,ot,lt,Tt,Yt,It,wt,jt,Qt,ce,Y,At,ct,Et,Pt,dt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Be,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",si,!1),H===null){let X="webgl2";if(H=Ae(X,I),H===null)throw Ae(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(I){throw e.removeEventListener("webglcontextlost",Be,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",si,!1),ee("WebGLRenderer: "+I.message),I}function Zt(){pe=new X2(H),pe.init(),Et=new Rx(H,pe),N=new U2(H,pe,t,Et),A=new Cx(H,pe),N.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),O=H.createFramebuffer(),L=H.createFramebuffer(),k=H.createFramebuffer(),Z=new q2(H),tt=new mx,it=new Dx(H,pe,A,tt,N,Et,Z),_t=new W2(E),Mt=new Jp(H),Pt=new L2(H,Mt),ot=new Y2(H,Mt,Z,Pt),lt=new J2(H,ot,Mt,Pt,Z),Y=new Z2(H,N,it),jt=new F2(tt),Tt=new px(E,_t,pe,N,Pt,jt),Yt=new Ux(E,tt),It=new xx,wt=new Sx(pe),ce=new P2(E,_t,A,lt,m,c),Qt=new Ix(E,lt,N),dt=new Fx(H,Z,N,A),At=new N2(H,pe,Z),ct=new j2(H,pe,Z),Z.programs=Tt.programs,E.capabilities=N,E.extensions=pe,E.properties=tt,E.renderLists=It,E.shadowMap=Qt,E.state=A,E.info=Z}x!==Fn&&(w=new K2(x,e.width,e.height,o,s,r));let Gt=new rf(E,H);this.xr=Gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(I){I!==void 0&&(at=I,this.setSize(qt,nt,!1))},this.getSize=function(I){return I.set(qt,nt)},this.setSize=function(I,X,et=!0){if(Gt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=I,nt=X,e.width=Math.floor(I*at),e.height=Math.floor(X*at),et===!0&&(e.style.width=I+"px",e.style.height=X+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(qt*at,nt*at).floor()},this.setDrawingBufferSize=function(I,X,et){qt=I,nt=X,at=et,e.width=Math.floor(I*et),e.height=Math.floor(X*et),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(x===Fn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(q)},this.getViewport=function(I){return I.copy(bt)},this.setViewport=function(I,X,et,$){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,X,et,$),A.viewport(q.copy(bt).multiplyScalar(at).round())},this.getScissor=function(I){return I.copy(Ht)},this.setScissor=function(I,X,et,$){I.isVector4?Ht.set(I.x,I.y,I.z,I.w):Ht.set(I,X,et,$),A.scissor(V.copy(Ht).multiplyScalar(at).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(I){A.setScissorTest(De=I)},this.setOpaqueSort=function(I){yt=I},this.setTransparentSort=function(I){kt=I},this.getClearColor=function(I){return I.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,et=!0){let $=0;if(I){let K=!1;if(C!==null){let Rt=C.texture.format;K=g.has(Rt)}if(K){let Rt=C.texture.type,Ft=p.has(Rt),Dt=ce.getClearColor(),Ot=ce.getClearAlpha(),Wt=Dt.r,he=Dt.g,me=Dt.b;Ft?(v[0]=Wt,v[1]=he,v[2]=me,v[3]=Ot,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=Wt,b[1]=he,b[2]=me,b[3]=Ot,H.clearBufferiv(H.COLOR,0,b))}else $|=H.COLOR_BUFFER_BIT}X&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Be,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",si,!1),ce.dispose(),It.dispose(),wt.dispose(),tt.dispose(),_t.dispose(),lt.dispose(),Pt.dispose(),dt.dispose(),Tt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Df),Gt.removeEventListener("sessionend",Rf),Is.stop()};function Be(I){I.preventDefault(),Lh("WebGLRenderer: Context Lost."),D=!0}function Ee(){Lh("WebGLRenderer: Context Restored."),D=!1;let I=Z.autoReset,X=Qt.enabled,et=Qt.autoUpdate,$=Qt.needsUpdate,K=Qt.type;Zt(),Z.autoReset=I,Qt.enabled=X,Qt.autoUpdate=et,Qt.needsUpdate=$,Qt.type=K}function si(I){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function yi(I){let X=I.target;X.removeEventListener("dispose",yi),Id(X)}function Id(I){Cd(I),tt.remove(I)}function Cd(I){let X=tt.get(I).programs;X!==void 0&&(X.forEach(function(et){Tt.releaseProgram(et)}),I.isShaderMaterial&&Tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,et,$,K,Rt){X===null&&(X=Jt);let Ft=K.isMesh&&K.matrixWorld.determinantAffine()<0,Dt=Pd(I,X,et,$,K);A.setMaterial($,Ft);let Ot=et.index,Wt=1;if($.wireframe===!0){if(Ot=ot.getWireframeAttribute(et),Ot===void 0)return;Wt=2}let he=et.drawRange,me=et.attributes.position,Bt=he.start*Wt,Ie=(he.start+he.count)*Wt;Rt!==null&&(Bt=Math.max(Bt,Rt.start*Wt),Ie=Math.min(Ie,(Rt.start+Rt.count)*Wt)),Ot!==null?(Bt=Math.max(Bt,0),Ie=Math.min(Ie,Ot.count)):me!=null&&(Bt=Math.max(Bt,0),Ie=Math.min(Ie,me.count));let sn=Ie-Bt;if(sn<0||sn===1/0)return;Pt.setup(K,$,Dt,et,Ot);let Ve,Ue=At;if(Ot!==null&&(Ve=Mt.get(Ot),Ue=ct,Ue.setIndex(Ve)),K.isMesh)$.wireframe===!0?(A.setLineWidth($.wireframeLinewidth*re()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(K.isLine){let Mn=$.linewidth;Mn===void 0&&(Mn=1),A.setLineWidth(Mn*re()),K.isLineSegments?Ue.setMode(H.LINES):K.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else K.isPoints?Ue.setMode(H.POINTS):K.isSprite&&Ue.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Mn=K._multiDrawStarts,Ut=K._multiDrawCounts,Dn=K._multiDrawCount,be=Ot?Mt.get(Ot).bytesPerElement:1,ti=tt.get($).currentProgram.getUniforms();for(let _i=0;_i<Dn;_i++)ti.setValue(H,"_gl_DrawID",_i),Ue.render(Mn[_i]/be,Ut[_i])}else if(K.isInstancedMesh)Ue.renderInstances(Bt,sn,K.count);else if(et.isInstancedBufferGeometry){let Mn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,Mn);Ue.renderInstances(Bt,sn,Ut)}else Ue.render(Bt,sn)};function Cf(I,X,et,$){R!==null&&I.isNodeMaterial&&R.setObject($,I),gt===!0&&jt.setState(I,et,!1),I.transparent===!0&&I.side===Te&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,co(I,X,$),I.side=xs,I.needsUpdate=!0,co(I,X,$),I.side=Te):co(I,X,$)}this.compile=function(I,X,et=null){et===null&&(et=I),R!==null&&R.renderStart(I,X,et),S=wt.get(et),S.init(X),M.push(S),et.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),I!==et&&I.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),xt=this.localClippingEnabled,gt=jt.init(this.clippingPlanes,xt),gt===!0&&jt.setGlobalState(this.clippingPlanes,X),R!==null&&Qt.render(S.state.shadowsArray,et,X);let $=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Ft=0;Ft<Rt.length;Ft++){let Dt=Rt[Ft];Cf(Dt,et,X,K),$.add(Dt)}else Cf(Rt,et,X,K),$.add(Rt)}),S=M.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(I,X,et=null){let $=this.compile(I,X,et);return new Promise(K=>{function Rt(){if($.forEach(function(Ft){let Ot=tt.get(Ft).currentProgram;(Ot===void 0||Ot.isReady())&&$.delete(Ft)}),$.size===0){K(I);return}setTimeout(Rt,10)}pe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Il=null;function Dd(I){Il&&Il(I)}function Df(){Is.stop()}function Rf(){Is.start()}let Is=new A0;Is.setAnimationLoop(Dd),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(I){Il=I,Gt.setAnimationLoop(I),I===null?Is.stop():Is.start()},Gt.addEventListener("sessionstart",Df),Gt.addEventListener("sessionend",Rf),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(I,X);let et=Gt.enabled===!0&&Gt.isPresenting===!0,$=w!==null&&(C===null||et)&&w.begin(E,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(X),X=Gt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,X,C),S=wt.get(I,M.length),S.init(X),S.state.textureUnits=it.getTextureUnits(),M.push(S),vt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ht.setFromProjectionMatrix(vt,li,X.reversedDepth),xt=this.localClippingEnabled,gt=jt.init(this.clippingPlanes,xt),_=It.get(I,T.length),_.init(),T.push(_),Gt.enabled===!0&&Gt.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&Cl(Ft,X,-1/0,E.sortObjects)}Cl(I,X,0,E.sortObjects),_.finish(),R!==null&&R.updateLights(S.state.lightsArray),E.sortObjects===!0&&_.sort(yt,kt),ne=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,ne&&ce.addToRenderList(_,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),gt===!0&&jt.beginShadows();let K=S.state.shadowsArray;if(Qt.render(K,I,X),gt===!0&&jt.endShadows(),($&&w.hasRenderPass())===!1){let Ft=_.opaque,Dt=_.transmissive;if(S.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(Dt.length>0)for(let Wt=0,he=Ot.length;Wt<he;Wt++){let me=Ot[Wt];Lf(Ft,Dt,I,me)}ne&&ce.render(I);for(let Wt=0,he=Ot.length;Wt<he;Wt++){let me=Ot[Wt];Pf(_,I,me,me.viewport)}}else Dt.length>0&&Lf(Ft,Dt,I,X),ne&&ce.render(I),Pf(_,I,X)}C!==null&&P===0&&(it.updateMultisampleRenderTarget(C),it.updateRenderTargetMipmap(C)),$&&w.end(E),I.isScene===!0&&I.onAfterRender(E,I,X),Pt.resetDefaultState(),F=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],it.setTextureUnits(S.state.textureUnits),gt===!0&&jt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?_=T[T.length-1]:_=null,R!==null&&R.renderEnd()};function Cl(I,X,et,$){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLightProbeGrid)S.pushLightProbeGrid(I);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(ht)){$&&Kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(vt);let Ft=lt.update(I),Dt=I.material;Dt.visible&&_.push(I,Ft,Dt,et,Kt.z,null,X)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(ht))){let Ft=lt.update(I),Dt=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Kt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Kt.copy(Ft.boundingSphere.center)),Kt.applyMatrix4(I.matrixWorld).applyMatrix4(vt)),Array.isArray(Dt)){let Ot=Ft.groups;for(let Wt=0,he=Ot.length;Wt<he;Wt++){let me=Ot[Wt],Bt=Dt[me.materialIndex];Bt&&Bt.visible&&_.push(I,Ft,Bt,et,Kt.z,me,X)}}else Dt.visible&&_.push(I,Ft,Dt,et,Kt.z,null,X)}}let Rt=I.children;for(let Ft=0,Dt=Rt.length;Ft<Dt;Ft++)Cl(Rt[Ft],X,et,$)}function Pf(I,X,et,$){let{opaque:K,transmissive:Rt,transparent:Ft}=I;S.setupLightsView(et),gt===!0&&jt.setGlobalState(E.clippingPlanes,et),$&&A.viewport(q.copy($)),K.length>0&&oo(K,X,et),Rt.length>0&&oo(Rt,X,et),Ft.length>0&&oo(Ft,X,et),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Lf(I,X,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Bt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new hn(1,1,{generateMipmaps:!0,type:Bt?Rn:Fn,minFilter:ys,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Rt=S.state.transmissionRenderTarget[$.id],Ft=$.viewport||q;Rt.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let Dt=E.getRenderTarget(),Ot=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(Rt),E.getClearColor(mt),zt=E.getClearAlpha(),zt<1&&E.setClearColor(16777215,.5),E.clear(),ne&&ce.render(et);let he=E.toneMapping;E.toneMapping=qn;let me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),gt===!0&&jt.setGlobalState(E.clippingPlanes,$),oo(I,et,$),it.updateMultisampleRenderTarget(Rt),it.updateRenderTargetMipmap(Rt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ie=0,sn=X.length;Ie<sn;Ie++){let Ve=X[Ie],{object:Ue,geometry:Mn,material:Ut,group:Dn}=Ve;if(Ut.side===Te&&Ue.layers.test($.layers)){let be=Ut.side;Ut.side=bn,Ut.needsUpdate=!0,Nf(Ue,et,$,Mn,Ut,Dn),Ut.side=be,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(it.updateMultisampleRenderTarget(Rt),it.updateRenderTargetMipmap(Rt))}E.setRenderTarget(Dt,Ot,Wt),E.setClearColor(mt,zt),me!==void 0&&($.viewport=me),E.toneMapping=he}function oo(I,X,et){let $=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Rt=I.length;K<Rt;K++){let Ft=I[K],{object:Dt,geometry:Ot,group:Wt}=Ft,he=Ft.material;he.allowOverride===!0&&$!==null&&(he=$),Dt.layers.test(et.layers)&&Nf(Dt,X,et,Ot,he,Wt)}}function Nf(I,X,et,$,K,Rt){R!==null&&K.isNodeMaterial&&R.setObject(I,K),I.onBeforeRender(E,X,et,$,K,Rt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(E,X,et,$,I,Rt),K.transparent===!0&&K.side===Te&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,E.renderBufferDirect(et,X,$,K,I,Rt),K.side=xs,K.needsUpdate=!0,E.renderBufferDirect(et,X,$,K,I,Rt),K.side=Te):E.renderBufferDirect(et,X,$,K,I,Rt),I.onAfterRender(E,X,et,$,K,Rt)}function co(I,X,et){X.isScene!==!0&&(X=Jt);let $=tt.get(I),K=S.state.lights,Rt=S.state.shadowsArray,Ft=K.state.version,Dt=Tt.getParameters(I,K.state,Rt,X,et,S.state.lightProbeGridArray),Ot=Tt.getProgramCacheKey(Dt),Wt=$.programs;$.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;let he=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;$.envMap=_t.get(I.envMap||$.environment,he),$.envMapRotation=$.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",yi),Wt=new Map,$.programs=Wt);let me=Wt.get(Ot);if(me!==void 0){if($.currentProgram===me&&$.lightsStateVersion===Ft)return Ff(I,Dt),me}else Dt.uniforms=Tt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,et,Dt),I.onBeforeCompile(Dt,E),me=Tt.acquireProgram(Dt,Ot),Wt.set(Ot,me),$.uniforms=Dt.uniforms;let Bt=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Bt.clippingPlanes=jt.uniform),Ff(I,Dt),$.needsLights=Nd(I),$.lightsStateVersion=Ft,$.needsLights&&(Bt.ambientLightColor.value=K.state.ambient,Bt.lightProbe.value=K.state.probe,Bt.sunLights.value=K.state.sun,Bt.sunLightShadows.value=K.state.sunShadow,Bt.directionalLights.value=K.state.directional,Bt.directionalLightShadows.value=K.state.directionalShadow,Bt.spotLights.value=K.state.spot,Bt.spotLightShadows.value=K.state.spotShadow,Bt.rectAreaLights.value=K.state.rectArea,Bt.ltc_1.value=K.state.rectAreaLTC1,Bt.ltc_2.value=K.state.rectAreaLTC2,Bt.pointLights.value=K.state.point,Bt.pointLightShadows.value=K.state.pointShadow,Bt.hemisphereLights.value=K.state.hemi,Bt.sunShadowMatrix.value=K.state.sunShadowMatrix,Bt.sunShadowCascade.value=K.state.sunShadowCascade,Bt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Bt.spotLightMatrix.value=K.state.spotLightMatrix,Bt.spotLightMap.value=K.state.spotLightMap,Bt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.lightProbeGrid=S.state.lightProbeGridArray.length>0,$.currentProgram=me,$.uniformsList=null,me}function Uf(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=zr.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Ff(I,X){let et=tt.get(I);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Rd(I,X){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;y.setFromMatrixPosition(X.matrixWorld);for(let et=0,$=I.length;et<$;et++){let K=I[et];if(K.texture!==null&&K.boundingBox.containsPoint(y))return K}return null}function Pd(I,X,et,$,K){X.isScene!==!0&&(X=Jt),it.resetTextureUnits();let Rt=X.fog,Ft=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,Dt=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xe.workingColorSpace,Ot=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Wt=_t.get($.envMap||Ft,Ot),he=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,me=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!et.morphAttributes.position,Ie=!!et.morphAttributes.normal,sn=!!et.morphAttributes.color,Ve=qn;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ve=E.toneMapping);let Ue=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Mn=Ue!==void 0?Ue.length:0,Ut=tt.get($),Dn=S.state.lights;if(gt===!0&&(xt===!0||I!==j)){let ke=I===j&&$.id===F;jt.setState($,I,ke)}let be=!1;$.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Dn.state.version||Ut.outputColorSpace!==Dt||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==Wt||$.fog===!0&&Ut.fog!==Rt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==jt.numPlanes||Ut.numIntersection!==jt.numIntersection)||Ut.vertexAlphas!==he||Ut.vertexTangents!==me||Ut.morphTargets!==Bt||Ut.morphNormals!==Ie||Ut.morphColors!==sn||Ut.toneMapping!==Ve||Ut.morphTargetsCount!==Mn||!!Ut.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(be=!0):(be=!0,Ut.__version=$.version);let ti=Ut.currentProgram;be===!0&&(ti=co($,X,K),R&&$.isNodeMaterial&&R.onUpdateProgram($,ti,Ut));let _i=!1,Qi=!1,tr=!1,Le=ti.getUniforms(),en=Ut.uniforms;if(A.useProgram(ti.program)&&(_i=!0,Qi=!0,tr=!0),$.id!==F&&(F=$.id,Qi=!0),Ut.needsLights){let ke=Rd(S.state.lightProbeGridArray,K);Ut.lightProbeGrid!==ke&&(Ut.lightProbeGrid=ke,Qi=!0)}if(_i||j!==I){A.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Le.setValue(H,"projectionMatrix",I.projectionMatrix),Le.setValue(H,"viewMatrix",I.matrixWorldInverse);let es=Le.map.cameraPosition;es!==void 0&&es.setValue(H,St.setFromMatrixPosition(I.matrixWorld)),N.logarithmicDepthBuffer&&Le.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Le.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),j!==I&&(j=I,Qi=!0,tr=!0)}if(Ut.needsLights&&(Dn.state.sunShadowMap.length>0&&Le.setValue(H,"sunShadowMap",Dn.state.sunShadowMap,it),Dn.state.directionalShadowMap.length>0&&Le.setValue(H,"directionalShadowMap",Dn.state.directionalShadowMap,it),Dn.state.spotShadowMap.length>0&&Le.setValue(H,"spotShadowMap",Dn.state.spotShadowMap,it),Dn.state.pointShadowMap.length>0&&Le.setValue(H,"pointShadowMap",Dn.state.pointShadowMap,it)),K.isSkinnedMesh){Le.setOptional(H,K,"bindMatrix"),Le.setOptional(H,K,"bindMatrixInverse");let ke=K.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Le.setValue(H,"boneTexture",ke.boneTexture,it))}K.isBatchedMesh&&(Le.setOptional(H,K,"batchingTexture"),Le.setValue(H,"batchingTexture",K._matricesTexture,it),Le.setOptional(H,K,"batchingIdTexture"),Le.setValue(H,"batchingIdTexture",K._indirectTexture,it),Le.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Le.setValue(H,"batchingColorTexture",K._colorsTexture,it));let ts=et.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Y.update(K,et,ti),(Qi||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,Le.setValue(H,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(en.envMapIntensity.value=X.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Ox()),Qi){if(Le.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&Ld(en,tr),Rt&&$.fog===!0&&Yt.refreshFogUniforms(en,Rt),Yt.refreshMaterialUniforms(en,$,at,nt,S.state.transmissionRenderTarget[I.id]),Ut.needsLights&&Ut.lightProbeGrid){let ke=Ut.lightProbeGrid;en.probesSH.value=ke.texture,en.probesMin.value.copy(ke.boundingBox.min),en.probesMax.value.copy(ke.boundingBox.max),en.probesResolution.value.copy(ke.resolution)}zr.upload(H,Uf(Ut),en,it)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zr.upload(H,Uf(Ut),en,it),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Le.setValue(H,"center",K.center),Le.setValue(H,"modelViewMatrix",K.modelViewMatrix),Le.setValue(H,"normalMatrix",K.normalMatrix),Le.setValue(H,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let ke=$.uniformsGroups;for(let es=0,er=ke.length;es<er;es++){let Of=ke[es];dt.update(Of,ti),dt.bind(Of,ti)}}return ti}function Ld(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Nd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,X,et){let $=tt.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),tt.get(I.texture).__webglTexture=X,tt.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let et=tt.get(I);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,et=0){C=I,G=X,P=et;let $=null,K=!1,Rt=!1;if(I){let Dt=tt.get(I);if(Dt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(H.FRAMEBUFFER,Dt.__webglFramebuffer),q.copy(I.viewport),V.copy(I.scissor),J=I.scissorTest,A.viewport(q),A.scissor(V),A.setScissorTest(J),F=-1;return}else if(Dt.__webglFramebuffer===void 0)it.setupRenderTarget(I);else if(Dt.__hasExternalTextures)it.rebindTextures(I,tt.get(I.texture).__webglTexture,tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let he=I.depthTexture;if(Dt.__boundDepthTexture!==he){if(he!==null&&tt.has(he)&&(I.width!==he.image.width||I.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(I)}}let Ot=I.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);let Wt=tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[X])?$=Wt[X][et]:$=Wt[X],K=!0):I.samples>0&&it.useMultisampledRTT(I)===!1?$=tt.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?$=Wt[et]:$=Wt,q.copy(I.viewport),V.copy(I.scissor),J=I.scissorTest}else q.copy(bt).multiplyScalar(at).floor(),V.copy(Ht).multiplyScalar(at).floor(),J=De;if(et!==0&&($=O),A.bindFramebuffer(H.FRAMEBUFFER,$)&&A.drawBuffers(I,$),A.viewport(q),A.scissor(V),A.setScissorTest(J),K){let Dt=tt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,et)}else if(Rt){let Dt=X;for(let Ot=0;Ot<I.textures.length;Ot++){let Wt=tt.get(I.textures[Ot]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ot,Wt.__webglTexture,et,Dt)}}else if(I!==null&&et!==0){let Dt=tt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,et)}F=-1};function zf(I){let X=tt.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=N.textureFormatReadable(I.format),X.__typeReadable=N.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,et,$,K,Rt,Ft,Dt=0){if(!(I&&I.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ot=Ot[Ft]),Ot){A.bindFramebuffer(H.FRAMEBUFFER,Ot);try{let Wt=I.textures[Dt],he=Wt.format,me=Wt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let Bt=zf(Wt);if(Bt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-$&&et>=0&&et<=I.height-K&&H.readPixels(X,et,$,K,Et.convert(he),Et.convert(me),Rt)}finally{let Wt=C!==null?tt.get(C).__webglFramebuffer:null;A.bindFramebuffer(H.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,X,et,$,K,Rt,Ft,Dt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ot=Ot[Ft]),Ot)if(X>=0&&X<=I.width-$&&et>=0&&et<=I.height-K){A.bindFramebuffer(H.FRAMEBUFFER,Ot);let Wt=I.textures[Dt],he=Wt.format,me=Wt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let Bt=zf(Wt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ie),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),H.readPixels(X,et,$,K,Et.convert(he),Et.convert(me),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let sn=C!==null?tt.get(C).__webglFramebuffer:null;A.bindFramebuffer(H.FRAMEBUFFER,sn);let Ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zu(H,Ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ie),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ie),H.deleteSync(Ve),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,et=0){let $=Math.pow(2,-et),K=Math.floor(I.image.width*$),Rt=Math.floor(I.image.height*$),Ft=X!==null?X.x:0,Dt=X!==null?X.y:0;it.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Ft,Dt,K,Rt),A.unbindTexture()},this.copyTextureToTexture=function(I,X,et=null,$=null,K=0,Rt=0){let Ft,Dt,Ot,Wt,he,me,Bt,Ie,sn,Ve=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(et!==null)Ft=et.max.x-et.min.x,Dt=et.max.y-et.min.y,Ot=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,he=et.min.y,me=et.isBox3?et.min.z:0;else{let en=Math.pow(2,-K);Ft=Math.floor(Ve.width*en),Dt=Math.floor(Ve.height*en),I.isDataArrayTexture?Ot=Ve.depth:I.isData3DTexture?Ot=Math.floor(Ve.depth*en):Ot=1,Wt=0,he=0,me=0}$!==null?(Bt=$.x,Ie=$.y,sn=$.z):(Bt=0,Ie=0,sn=0);let Ue=Et.convert(X.format),Mn=Et.convert(X.type),Ut;X.isData3DTexture?(it.setTexture3D(X,0),Ut=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(it.setTexture2DArray(X,0),Ut=H.TEXTURE_2D_ARRAY):(it.setTexture2D(X,0),Ut=H.TEXTURE_2D),A.activeTexture(H.TEXTURE0),A.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Dn=A.getParameter(H.UNPACK_ROW_LENGTH),be=A.getParameter(H.UNPACK_IMAGE_HEIGHT),ti=A.getParameter(H.UNPACK_SKIP_PIXELS),_i=A.getParameter(H.UNPACK_SKIP_ROWS),Qi=A.getParameter(H.UNPACK_SKIP_IMAGES);A.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),A.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),A.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),A.pixelStorei(H.UNPACK_SKIP_ROWS,he),A.pixelStorei(H.UNPACK_SKIP_IMAGES,me);let tr=I.isDataArrayTexture||I.isData3DTexture,Le=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let en=tt.get(I),ts=tt.get(X),ke=tt.get(en.__renderTarget),es=tt.get(ts.__renderTarget);A.bindFramebuffer(H.READ_FRAMEBUFFER,ke.__webglFramebuffer),A.bindFramebuffer(H.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let er=0;er<Ot;er++)tr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.get(I).__webglTexture,K,me+er),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.get(X).__webglTexture,Rt,sn+er)),H.blitFramebuffer(Wt,he,Ft,Dt,Bt,Ie,Ft,Dt,H.DEPTH_BUFFER_BIT,H.NEAREST);A.bindFramebuffer(H.READ_FRAMEBUFFER,null),A.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||I.isRenderTargetTexture||tt.has(I)){let en=tt.get(I),ts=tt.get(X);A.bindFramebuffer(H.READ_FRAMEBUFFER,L),A.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let ke=0;ke<Ot;ke++)tr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,K,me+ke):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,K),Le?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ts.__webglTexture,Rt,sn+ke):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ts.__webglTexture,Rt),K!==0?H.blitFramebuffer(Wt,he,Ft,Dt,Bt,Ie,Ft,Dt,H.COLOR_BUFFER_BIT,H.NEAREST):Le?H.copyTexSubImage3D(Ut,Rt,Bt,Ie,sn+ke,Wt,he,Ft,Dt):H.copyTexSubImage2D(Ut,Rt,Bt,Ie,Wt,he,Ft,Dt);A.bindFramebuffer(H.READ_FRAMEBUFFER,null),A.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Le?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ut,Rt,Bt,Ie,sn,Ft,Dt,Ot,Ue,Mn,Ve.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ut,Rt,Bt,Ie,sn,Ft,Dt,Ot,Ue,Ve.data):H.texSubImage3D(Ut,Rt,Bt,Ie,sn,Ft,Dt,Ot,Ue,Mn,Ve):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,Bt,Ie,Ft,Dt,Ue,Mn,Ve.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,Bt,Ie,Ve.width,Ve.height,Ue,Ve.data):H.texSubImage2D(H.TEXTURE_2D,Rt,Bt,Ie,Ft,Dt,Ue,Mn,Ve);A.pixelStorei(H.UNPACK_ROW_LENGTH,Dn),A.pixelStorei(H.UNPACK_IMAGE_HEIGHT,be),A.pixelStorei(H.UNPACK_SKIP_PIXELS,ti),A.pixelStorei(H.UNPACK_SKIP_ROWS,_i),A.pixelStorei(H.UNPACK_SKIP_IMAGES,Qi),Rt===0&&X.generateMipmaps&&H.generateMipmap(Ut),A.unbindTexture()},this.initRenderTarget=function(I){tt.get(I).__webglFramebuffer===void 0&&it.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?it.setTextureCube(I,0):I.isData3DTexture?it.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?it.setTexture2DArray(I,0):it.setTexture2D(I,0),A.unbindTexture()},this.resetState=function(){G=0,P=0,C=null,A.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var af=new z(.085,.3,-1).normalize(),di=new z(-.8,.42,.62).normalize(),Pn=()=>({value:new z}),oe={LUNA:{value:af},t:{value:0},mar:{value:-210},playa:{value:-9999},dim:{value:1},viento:{value:1},luces:{value:[]},luzC:{value:[]},foco:{value:new ae(0,0,0,0)},h0:Pn(),h1:Pn(),h2:Pn(),h3:Pn(),lat:Pn(),as0:Pn(),as1:Pn(),ast:Pn(),hal:Pn(),nu0:Pn(),nu1:Pn(),ma0:Pn(),ma1:Pn(),esp:Pn(),kk:{value:new ae(1,.088,0,1)},modo:{value:0},RI:Pn()},of=i=>{for(let t in i)if(oe[t]){let e=oe[t].value;Array.isArray(i[t])?e.set(...i[t]):oe[t].value=i[t]}},Xs=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`,L0=Xs+`
uniform vec3 LUNA,h0,h1,h2,h3,lat,as0,as1,ast,hal,nu0,nu1,ma0,ma1,esp;uniform vec4 kk;uniform float modo;
vec3 cielo(vec3 d){float h=max(d.y,0.);
 vec3 c=mix(h0,h1,smoothstep(0.,.13,h));c=mix(c,h2,smoothstep(.09,.36,h));c=mix(c,h3,smoothstep(.3,.95,h));
 vec2 f=normalize(d.xz+1e-4);float s=max(dot(f,normalize(vec2(-.92,-.40))),0.);
 c+=lat*pow(s,5.)*exp(-h*6.)*.95;return c*.60;}
vec3 halo(vec3 d){float a=max(dot(d,LUNA),0.);return hal*(pow(a,900.)*.34+pow(a,90.)*.16+pow(a,14.)*.07);}
vec3 luna(vec3 d,float tam,float b){float a=acos(clamp(dot(d,LUNA),-1.,1.));return ast*(1.-smoothstep(tam-b,tam+b,a));}`;function N0(){let i=new Re({depthWrite:!1,depthTest:!1,uniforms:{...oe,ip:{value:new le},ojo:{value:new z}},vertexShader:"uniform mat4 ip;uniform vec3 ojo;varying vec3 vd;void main(){vec4 w=ip*vec4(position.xy,1.,1.);vd=w.xyz/w.w-ojo;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:L0+`uniform float t,dim;varying vec3 vd;
void main(){vec3 d=normalize(vd);vec3 c=cielo(d);
 float a=acos(clamp(dot(d,LUNA),-1.,1.));float R=max(kk.y,1e-4);
 if(d.y>.14&&kk.x>0.){vec2 q=d.xy/abs(d.z)*62.;vec2 i=floor(q);float r=h21(i);vec2 o=vec2(h21(i+3.),h21(i+7.))-.5;float e=smoothstep(.16,.0,length(fract(q)-.5-o*.6));c+=vec3(1.,.92,.85)*e*step(.80,r)*(.35+.65*sin(t*(1.+r*3.)+r*40.)*.5+.3)*smoothstep(.16,.5,d.y)*1.3*kk.x;}
 if(kk.y>0.&&kk.z>.5){c=mix(c,mix(as0,as1,smoothstep(R,-R,(d.y-LUNA.y)*1.4)),smoothstep(R*1.02,R*.97,a));}else if(kk.y>0.&&a<R*1.03){vec3 x=normalize(cross(LUNA,vec3(0,1,0))),y=cross(x,LUNA);vec2 p=vec2(dot(d,x),dot(d,y))/R;float z=sqrt(max(0.,1.-dot(p,p)));
  float m=fbm(p*2.1+4.)*.65+fbm(p*5.+9.)*.35;float cr=0.;for(int i=0;i<7;i++){vec2 k=vec2(h21(vec2(float(i),2.)),h21(vec2(float(i),5.)))*1.5-.75;float w=.10+.13*h21(vec2(float(i),9.));float q=length(p-k)/w;cr+=smoothstep(1.,.7,q)*.16-smoothstep(.16,.0,abs(q-1.05))*.10;}
  vec3 l=mix(as0,as1,smoothstep(.36,.66,m))*(1.-cr)*(.62+.5*z);c=mix(c,l*.95,smoothstep(R*1.01,R*.985,a));}
 c+=halo(d);
 if(d.y>0.&&kk.w>0.){vec2 q=d.xz/(d.y+.10);float n=fbm(vec2(q.x*.55+t*.006,q.y*1.5));float k=smoothstep(.62-.12*kk.w,.80,n)*smoothstep(.015,.10,d.y)*smoothstep(.62,.22,d.y);float n2=fbm(vec2(q.x*.55+.10+t*.006,q.y*1.5-.22));
  vec3 nc=mix(nu0,nu1,clamp((n-n2)*3.4+.42,0.,1.));nc=mix(nc,hal,.4*pow(max(dot(d,LUNA),0.),40.));c=mix(c,nc,k*.86*min(1.,kk.w));}
 gl_FragColor=vec4(c*dim,1.);}`}),t=new $t(new Ze(2,2),i);return t.frustumCulled=!1,t.renderOrder=-100,t}function U0(){let i=new Ze(1,1,1,1);i.rotateX(-Math.PI/2);let t=new Re({uniforms:oe,vertexShader:"uniform float mar;varying vec3 w;void main(){w=vec3(position.x*16000.,mar,position.z*9000.-4100.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:L0+`uniform float t,playa,dim,mar;uniform vec4 luces[6];uniform vec3 luzC[6];uniform vec4 foco;varying vec3 w;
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
 gl_FragColor=vec4(c*dim,1.);}`}),e=new $t(i,t);return e.frustumCulled=!1,e.renderOrder=-50,e}function z0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new de,l=0;for(let f=0;f<i.length;++f){let d=i[f],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(e){let f=0,d=[];for(let u=0;u<i.length;++u){let h=i[u].index;for(let m=0;m<h.count;++m)d.push(h.getX(m)+f);f+=i[u].attributes.position.count}c.setIndex(d)}for(let f in r){let d=F0(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<d;++u){let h=[];for(let x=0;x<a[f].length;++x)h.push(a[f][x][u]);let m=F0(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function F0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new ve(a,e,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let d=c/e;for(let u=0,h=f.count;u<h;u++)for(let m=0;m<e;m++){let x=f.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(f.array,c);c+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var ul=7,Ys=i=>{ul=i},je=()=>(ul=ul*16807%2147483647,ul/2147483647),Q=(i,t)=>i+je()*(t-i),Jn=i=>new Vt(i),Ge=class{constructor(){this.g={}}mete(t,e,n,s=.72){e=e.index?e.toNonIndexed():e;let r=e.attributes.position.count,a=new Float32Array(r*3),o=Jn(n);e.computeBoundingBox();let c=e.boundingBox,l=Math.max(1,c.max.y-c.min.y),f=e.attributes.position;for(let d=0;d<r;d+=3){let u=.93+je()*.12;for(let h=d;h<d+3&&h<r;h++){let m=s+(1-s)*Math.min(1,(f.getY(h)-c.min.y)/l*1.6);a[h*3]=o.r*u*m,a[h*3+1]=o.g*u*m,a[h*3+2]=o.b*u*m}}e.setAttribute("color",new ve(a,3));for(let d of Object.keys(e.attributes))["position","normal","uv","color"].includes(d)||e.deleteAttribute(d);return e.attributes.uv||e.setAttribute("uv",new ve(new Float32Array(r*2),2)),(this.g[t]=this.g[t]||[]).push(e),e}caja(t,e,n,s,r,a,o,c,l={}){let f=new on(n,s,r,1,1,1);if(l.punta){let d=f.attributes.position;for(let u=0;u<d.count;u++)d.getY(u)>0&&(d.setX(u,d.getX(u)*l.punta),d.setZ(u,d.getZ(u)*l.punta));f.computeVertexNormals()}return l.rx&&f.rotateX(l.rx),l.rz&&f.rotateZ(l.rz),l.ry&&f.rotateY(l.ry),f.translate(a,o,c),this.mete(t,f,e,l.osc)}palo(t,e,n,s,r,a,o,c,l={}){let f=new We(s,n,r,l.n||8,1);return l.rx&&f.rotateX(l.rx),l.rz&&f.rotateZ(l.rz),f.translate(a,o,c),this.mete(t,f,e,l.osc)}bola(t,e,n,s,r,a,o={}){let c=new Ye(n,o.n||14,o.m||10);return c.scale(o.sx||1,o.sy||1,o.sz||1),c.translate(s,r,a),this.mete(t,c,e,o.osc===void 0?.6:o.osc)}cierra(t,e,n,s){for(let r in this.g){let a=z0(this.g[r]),o=new $t(a,t[r]);o.castShadow=r!=="luz"&&r!=="agua"&&r!=="neon",o.receiveShadow=r!=="luz"&&r!=="neon",o.layers.set(e),n.add(o)}}};function js(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Hi(s);return r.colorSpace=n.lineal?Zn:nn,r.anisotropy=4,n.rep&&(r.wrapS=r.wrapT=yr),n.px&&(r.magFilter=Ke),r}var O0=(i,t,e,n,s,r)=>{i.font=s+'px "Jersey 10",sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(t,e,n)};function cn(i,t,e,n,s,r={}){return js(t*4,e*4,(a,o,c)=>{a.fillStyle=n,a.fillRect(0,0,o,c),a.fillStyle="rgba(0,0,0,.14)";for(let f=0;f<60;f++)a.fillRect(f*137%o,f*71%c,14+f*13%40,2);r.borde&&(a.strokeStyle=r.borde,a.lineWidth=8,a.strokeRect(6,6,o-12,c-12));let l=Array.isArray(i)?i:[i];l.forEach((f,d)=>{let u=c/l.length*(l.length>1?.92:.86);a.font=u+'px "Jersey 10"';let h=a.measureText(f).width;h>o*.9&&(u*=o*.9/h),O0(a,f,o/2+(r.dx||0),c*(d+.5)/l.length,u,Array.isArray(s)?s[d]:s)}),r.mas&&r.mas(a,o,c)},{})}function Bx(){let i=js(256,256,(e,n,s)=>{e.fillStyle="#fff",e.fillRect(0,0,n,s);for(let r=0;r<s;r+=32){e.fillStyle="rgba(60,30,30,.55)",e.fillRect(0,r,n,3),e.fillStyle="rgba(255,255,255,.5)",e.fillRect(0,r+3,n,2);for(let a=0;a<9;a++)e.fillStyle="rgba(70,40,30,"+Q(.05,.16)+")",e.fillRect(Q(0,n),r+Q(6,28),Q(20,90),Q(1,3))}},{rep:1}),t={vertexColors:!0,roughness:.86,metalness:0};return{liso:new Se(t),chato:new Se({...t,flatShading:!0,roughness:.95}),tabla:new Se({...t,map:i}),brillo:new Se({...t,roughness:.28}),luz:new Qe({vertexColors:!0,toneMapped:!1}),neon:new Qe({vertexColors:!0,toneMapped:!1,color:new Vt(3,3,3)}),doble:new Se({vertexColors:!0,side:Te,roughness:.85})}}function kx(i={}){let t=new Se({color:"#ffffff",vertexColors:!0,roughness:.96});return t.onBeforeCompile=e=>{e.uniforms.uPlaya=oe.playa,e.uniforms.uT=oe.t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uPlaya,uT;`+Xs+`
float alt(vec2 p){float r=sin(p.x*.16+p.y*.34+vn(p*.03)*7.)*.5+.5;return r*.55+vn(p*.32)*.5+vn(p*.9)*.22;}`).replace("#include <color_fragment>",`#include <color_fragment>
 float gr=vn(vW.xz*1.7),mz=fbm(vW.xz*.022);diffuseColor.rgb*=.80+.22*mz+.16*gr;
 float cq=step(.972,h21(floor(vW.xz*.33)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.86,.78),cq*.55);
 float mj=uPlaya>-9000.?smoothstep(uPlaya+64.,uPlaya+4.,vW.z+(vn(vec2(vW.x*.012,uT*.12))-.5)*30.):0.;diffuseColor.rgb*=1.-.52*mj;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.22,mj);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 p=vW.xz;float e=.9,a=alt(p);vec3 b=vec3(a-alt(p+vec2(e,0.)),0.,a-alt(p+vec2(0.,e)))*(1.-mj)*.85;normal=normalize(normal+(viewMatrix*vec4(b,0.)).xyz);}`)},t}function Ms(i,t,e,n=1,s){let r=new de,a=[],o=[];for(let h=0;h<3;h++){let m=h*1.05,x=Math.cos(m),g=Math.sin(m),p=(h-1)*2.2;for(let[v,b]of[[-1,0],[1,0],[0,1]])a.push(p+v*1.1*x+(b?(h-1)*4:0),b*22,v*1.1*g),o.push(b)}r.setAttribute("position",new Nt(a,3)),r.setAttribute("k",new Nt(o,1)),r.computeVertexNormals();let c=new Aa({color:"#fff",side:Te});c.onBeforeCompile=h=>{h.uniforms.uT=oe.t,h.uniforms.uV=oe.viento,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float k;uniform float uT,uV;varying float vk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vk=k;vec3 o=instanceMatrix[3].xyz;transformed.x+=k*(sin(uT*1.9+o.x*.03+o.z*.02)*4.+5.+sin(uT*5.+o.x*.2)*1.4)*uV;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying float vk;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.42+.9*vk;`)};let l=new Wn(r,c,i),f=new le,d=new _n,u=new z(0,1,0);for(let h=0;h<i;h++){let[m,x,g,p]=t(h);d.setFromAxisAngle(u,Q(0,6.3));let v=(p||1)*Q(.6,1.25)*n;f.compose(new z(m,x,g),d,new z(v,v*Q(.8,1.3),v)),l.setMatrixAt(h,f),l.setColorAt(h,Jn((s||["#7f9a48","#a5a552","#5f8240","#c4b465"])[h%4]))}return l.layers.set(e),l.receiveShadow=!0,l.frustumCulled=!1,l}function dl(i,t,e){let n=new Ge,s=[["#fff1d8","#e2604f","#2f8fae"],["#ffd76a","#2b2a4e","#e2604f"],["#6fe0c4","#fff1d8","#c0398a"],["#ffe45a","#1f9a5a","#2f6ae0"],["#1f9a5a","#ffe45a","#fff3dc"],["#fff3dc","#1f9a5a","#ffe45a"]][e%6],r=new Yn,a=t/2+3,o=15;r.moveTo(-a,0),r.bezierCurveTo(-a*.92,o*.75,-a*.45,o,0,o),r.bezierCurveTo(a*.55,o,a*.96,o*.62,a,0),r.bezierCurveTo(a*.96,-o*.62,a*.55,-o,0,-o),r.bezierCurveTo(-a*.45,-o,-a*.92,-o*.75,-a,0);let c=new Ci(r,{depth:4,bevelEnabled:!0,bevelSize:1.6,bevelThickness:1.6,bevelSegments:2,curveSegments:14});c.rotateX(-Math.PI/2),c.translate(0,-5.6,0),n.mete("brillo",c,s[0],.9);for(let[f,d]of[[-7,s[1]],[0,s[2]],[7,s[1]]])n.caja("brillo",d,t*(f?.86:.97),.5,f?2.4:4.4,0,.1,f,{osc:1});for(let f of[-1,1])n.caja("brillo",s[1],9,.6,26*.72,f*t*.27,.15,0,{osc:1});n.mete("brillo",(()=>{let f=new Yn;f.moveTo(0,0),f.quadraticCurveTo(-3,-10,-12,-14),f.quadraticCurveTo(-13,-5,-11,0);let d=new Ci(f,{depth:1.6,bevelEnabled:!1});return d.translate(t*.42,-6,-.8),d})(),s[1]);let l=new ge;n.cierra(i,0,l);for(let f of[-t*.34,t*.34])for(let d of[0]){let u=new $t(new We(.55,.55,900,4),i.liso),h=new Float32Array(u.geometry.attributes.position.count*3).fill(.1);u.geometry.setAttribute("color",new ve(h,3)),u.position.set(f,450,d),u.castShadow=!1,l.add(u)}return l}function B0(i,t){let e=Bx();e.arena=kx();let n=[],s={M:e,luces:n},r=new Ca("#a9a4ea","#6a3f34",1.25),a=new Os("#ffbd84",2.9),o=new Os("#ff5a3c",.9);a.position.copy(di).multiplyScalar(900),o.position.copy(af).multiplyScalar(900),a.castShadow=!0,a.shadow.mapSize.set(t.sm,t.sm),Object.assign(a.shadow.camera,{left:-560,right:560,top:430,bottom:-330,near:100,far:2200}),a.shadow.bias=-6e-4,a.shadow.normalBias=1.2,a.shadow.radius=3;for(let _ of[r,o])_.layers.enable(1),i.add(_);a.layers.set(1),a.target.position.set(0,0,-330),a.position.z-=330,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,Object.assign(a.shadow.camera,{left:-820,right:820,top:470,bottom:-380});let c=new Os("#ffbd84",2.9);c.position.copy(di).multiplyScalar(900),c.castShadow=!0,c.shadow.mapSize.set(t.sm,t.sm),Object.assign(c.shadow.camera,{left:-470,right:470,top:470,bottom:-300,near:100,far:2e3}),c.shadow.bias=-8e-4,c.shadow.normalBias=1,c.layers.set(0),c.shadow.radius=2.5,i.add(a,a.target,c,c.target),s.sol=a,s.sol0=c,s.amb=r,s.con=o,s.pt=[0,1,2].map(()=>{let _=new Pa("#fff",0,460,1.6);return _.layers.enable(1),i.add(_),_});let l=new ge;i.add(l),s.fondo=l;let f=new Ge,d=[],u=(_,S,T,M,w,E,D,R={})=>{let O=new on(S,T,M),L=new Se({color:R.canto||"#2a1a20",roughness:.8}),k=new $t(O,[L,L,L,L,new Se({map:_,roughness:.7,emissive:"#fff",emissiveMap:_,emissiveIntensity:R.e===void 0?.55:R.e}),L]);return k.position.set(w,E,D),R.ry&&(k.rotation.y=R.ry),R.rz&&(k.rotation.z=R.rz),k.castShadow=!0,k.layers.set(1),l.add(k),k},h=(_,S,T,M,w)=>{n.push({p:new ae(_,S,T,w),c:Jn(M)})},m=(_,S,T,M,w,E)=>{f.caja("liso","#fff0d6",M+7,w+7,4,_,S,T),f.caja(E?"luz":"brillo",E||"#27486a",M,w,3,_,S,T+2.4,{osc:1}),f.caja("liso","#fff0d6",2.4,w,2,_,S,T+4.4),f.caja("liso","#fff0d6",M,2.4,2,_,S,T+4.4)},x=(_,S,T,M,w)=>{let E=Math.round(T/13);for(let D=0;D<E;D++)f.caja("liso",["#a77448","#8f5f3a","#b98452"][D%3],T/E-1.1,5,M,_-T/2+(D+.5)*T/E,w-2.5+Q(-.5,.5),S);f.caja("liso","#6d452b",T,7,5,_,w-8,S+M/2-4),f.caja("liso","#6d452b",T,7,5,_,w-8,S-M/2+4);for(let D=0;D<4;D++)for(let R of[-1,1])f.palo("liso","#5b3a27",4.2,3.6,330,_-T/2+10+(T-20)*D/3,w-168,S+R*(M/2-9));for(let D=0;D<=5;D++)f.palo("liso","#7a5033",2,2,26,_-T/2+4+(T-8)*D/5,w+13,S+M/2-3);f.caja("liso","#8f5f3a",T-6,2.6,3.4,_,w+25,S+M/2-3)},g=(_,S,T,M,w,E,D)=>{f.caja("tabla",E,T,M,w,_,D+M/2,S);let R=f.g.tabla[f.g.tabla.length-1],O=R.attributes.uv,L=R.attributes.position,k=R.attributes.normal;for(let G=0;G<O.count;G++)O.setXY(G,(Math.abs(k.getX(G))>.5?L.getZ(G):L.getX(G))/110,L.getY(G)/110);for(let G of[-1,1])f.caja("liso","#5b3a2c",5,M+2,5,_+G*(T/2-1),D+M/2,S+w/2-1)},p=-6;{let T=p+36,M=new Ye(300,40,16,0,6.3,0,1.57);M.scale(1.15,.3,.62),M.translate(-630,p-48,-490);let w=M.attributes.position;for(let R=0;R<w.count;R++)w.setY(R,w.getY(R)+Math.sin(w.getX(R)*.03)*5+Math.cos(w.getZ(R)*.05)*4);M.computeVertexNormals(),f.mete("arena",M,"#93924e",.6);let E=new We(345,320,330,30,5);E.scale(1,1,.62),E.translate(-630,p-212,-490);let D=E.attributes.position;for(let R=0;R<D.count;R++){let O=1+.06*Math.sin(D.getX(R)*.05+D.getY(R)*.04);D.setX(R,-630+(D.getX(R)- -590+40)*O)}E.computeVertexNormals(),f.mete("arena",E,"#c39a72",.55),g(-590,-470,150,78,96,"#b5683a",T);for(let R of[-1,1])f.caja("liso",R<0?"#4a3228":"#5d4032",96,6,118,-590+R*40,T+98,-470,{rz:-R*.56});{let R=new Yn;R.moveTo(-74,0),R.lineTo(74,0),R.lineTo(0,46);let O=new Ci(R,{depth:94,bevelEnabled:!1});O.translate(-590,T+77,-517),f.mete("tabla",O,"#a45c33")}f.caja("liso","#8a4632",16,52,16,-548,T+122,-480),f.caja("liso","#4a2a20",20,5,20,-548,T+148,-480),s.humo=[-548,T+154,-480],m(-634,T+42,-421,34,30,"#ffb04a"),m(-544,T+42,-421,34,30,"#ffb04a"),f.caja("liso","#4a2718",30,56,4,-588,T+28,-421),f.bola("luz","#ffe09a",2.4,-578,T+28,-417,{osc:1}),h(-610,T+45,-410,"#ff9a40",.9),u(cn("LA ESCONDIDA",104,22,"#3a2016","#ffd98a",{borde:"#7a4a2a"}),104,22,5,-590,T+86,-418,{e:.7}),u(cn(["TORNI","AFUERA"],44,26,"#fff3dc",["#2a1a20","#d8382a"]),44,26,3,-682,T+4,-386,{e:.25,rz:-.06}),f.palo("liso","#6d452b",2,2,30,-682,T-16,-388);for(let R=0;R<26;R++){let O=Q(-2.9,.1),L=Q(170,310),k=-610+Math.cos(O)*L*1.15,G=-480+Math.sin(O)*L*.55-R%3*10;if(Math.abs(k- -590)<104&&G>-540)continue;let P=Q(120,215),C=T-14-Math.abs(k- -590)*.07;f.palo("liso","#5b3a27",5,3,40,k,C+14,G);for(let F=0;F<5;F++){let j=new Un((36-F*6)*P/170,P*.34,9,1);j.rotateY(Q(0,6)),j.translate(k+Q(-1.5,1.5),C+P*(.24+F*.165),G),f.mete("chato",j,["#28583c","#1f4a38","#33694a"][R%3],.45)}}}{let T=p;x(-232,-337,196,150,T),g(-232,-359,146,78,84,"#7d4a30",T),m(-278,T+42,-316,32,28,"#ff9a4a"),m(-186,T+42,-316,32,28,"#ff9a4a"),f.caja("luz","#ffb45a",30,54,3,-232,T+27,-316,{osc:1}),f.caja("liso","#f4dcc0",37,4,8,-232,T+57,-315);for(let w=0;w<12;w++)f.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,3,44,-315+(w+.5)*166/12,T+80,-301,{rx:.34}),f.caja("liso",w%2?"#fff0dc":"#d8463a",166/12,9,2,-315+(w+.5)*166/12,T+68,-280);f.caja("liso","#4a2c22",158,7,96,-232,T+82,-359),u(cn("LUNA ROJA",112,26,"#24121f","#ff8a5a",{borde:"#ff5a3a"}),112,26,8,-232,T+99,-315,{e:1.1});let M=new $t(new Ye(36,28,20),new Se({color:"#d8321f",roughness:.45,emissive:"#ff3a1c",emissiveIntensity:.75}));M.position.set(-232,T+146,-351),M.castShadow=!0,M.layers.set(1),l.add(M),s.bola=M;for(let[w,E,D]of[[.4,.5,9],[-.6,.1,12],[.1,-.5,8],[.75,-.1,6]])f.bola("liso","#a3200f",D,-232+Math.sin(w)*34*Math.cos(E),T+146+Math.sin(E)*34,-351+Math.cos(w)*34*Math.cos(E),{sz:.25});h(-232,T+120,-305,"#ff4a24",1.5),h(-232,T+34,-295,"#ff9a48",1);for(let w of[-1,1])f.palo("liso","#8f5f3a",12,12,3,-232+w*68,T+24,-287,{n:14}),f.palo("liso","#5b3a27",2,2,24,-232+w*68,T+12,-287),f.palo("luz","#ffc23a",2.6,3,9,-232+w*68-4,T+30,-287,{osc:1}),f.palo("luz","#ffc23a",2.6,3,9,-232+w*68+4,T+30,-285,{osc:1}),f.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68-4,T+35.4,-287,{osc:1}),f.palo("liso","#fff8ea",3.1,3.1,2.4,-232+w*68+4,T+35.4,-285,{osc:1})}{let T=p;x(236,-337,206,150,T),g(236,-359,150,76,84,"#2c86a8",T),m(190,T+42,-316,32,28,"#ffd06a"),m(282,T+42,-316,32,28,"#ffd06a"),f.caja("brillo","#17384a",32,54,3,236,T+27,-316),f.caja("liso","#1f5f78",166,10,98,236,T+80,-359),u(cn("EL CALAMAR LOCO",136,24,"#fbe6c4","#7a1f5a",{borde:"#e0588f"}),136,24,7,236,T+94,-311,{e:.6}),h(236,T+44,-295,"#ffc05a",1.1),h(236,T+150,-345,"#ff5aa8",.7);for(let E=0;E<4;E++)f.palo("liso","#e8d0a8",13,13,3,154+E*14,T+3+E*0,-275-E%2*6,{n:12});s.cal=[236,T+86,-355];let M=354,w=-279;f.palo("liso","#6d452b",2.6,2.2,122,M,T+56,w),[["BAI BAI","#f0b43a",1,102],["S. CHAPA","#8fce5a",-1,84],["VENECIA","#e2604f",1,66]].forEach(([E,D,R,O],L)=>u(cn(E,50,14,D,"#2a1a20"),50,14,3,M+R*13,T+O,w+3,{e:.35,rz:[.05,-.04,.07][L]})),u(cn(["GALAXIA","DE","CAMAR\xD3N"],54,44,"#1f3a34",["#ffd98a","#fff3dc","#ff8a6a"],{borde:"#6d452b"}),54,44,4,110,T+30,-273,{e:.4,ry:.25})}{let T=p+14,M=new We(330,350,320,30,4);M.scale(1.1,1,.6),M.translate(660,T-162,-450);let w=M.attributes.position;for(let E=0;E<w.count;E++)w.setX(E,w.getX(E)+Math.sin(w.getY(E)*.05+w.getZ(E)*.03)*14);M.computeVertexNormals(),f.mete("arena",M,"#d6b78c",.62),g(600,-440,158,74,90,"#f0e2c6",T),f.caja("liso","#2a62a8",162,10,94,600,T+70,-440),f.caja("liso","#2a62a8",162,8,94,600,T+8,-440),m(552,T+38,-394,32,28,"#ffd98a"),m(648,T+38,-394,32,28,"#ffd98a"),f.caja("liso","#1c3560",30,54,4,600,T+27,-394),h(600,T+44,-380,"#ffd08a",.8),u(cn("CRUZ DEL SUR",164,38,"#142a5c","#fff6e0",{dx:70,mas:(E,D,R)=>{E.fillStyle="#ffe08a";for(let[O,L,k]of[[.1,.22,9],[.05,.52,8],[.155,.5,8],[.105,.84,11],[.13,.62,5]]){E.save(),E.translate(D*O,R*L);for(let G=0;G<4;G++)E.rotate(1.5708),E.beginPath(),E.moveTo(-k*.3,0),E.lineTo(0,-k*2),E.lineTo(k*.3,0),E.fill();E.restore()}}}),164,38,8,600,T+98,-404,{e:.8});for(let E=0;E<5;E++){let D=728+E*50,R=-410-E%2*16,O=E%2?"#e2604f":"#2f8fae";for(let L=0;L<6;L++)f.caja("liso",L%2?"#fff3dc":O,42/6,50,40,D-21+(L+.5)*7,T+25,R);for(let L=0;L<4;L++){let k=new de,G=L*1.5708,P=G+1.5708,C=33;k.setAttribute("position",new Nt([Math.sin(G+.785)*C,0,Math.cos(G+.785)*C,Math.sin(P+.785)*C,0,Math.cos(P+.785)*C,0,30,0],3)),k.computeVertexNormals(),k.translate(D,T+50,R),f.mete("liso",k,L%2?"#fff3dc":O)}f.palo("liso","#6d452b",1,1,16,D,T+86,R),f.caja("liso","#f0b43a",11,6,1,D+6,T+91,R)}}let v=(_,S,T)=>{let M=new hi(_.map(j=>new z(j[0],0,j[1]))),w=120,E=16,D=new Ze(1,1,w,E+3),R=D.attributes.position,O=[],L=["#b98f66","#9c7452","#cfa67a","#86624c","#bf9468"].map(Jn),k=Jn("#6f7440"),G=Jn("#4f5a34"),P=new z;for(let j=0;j<=E+3;j++)for(let q=0;q<=w;q++){let V=q/w;M.getPoint(V,P);let J=M.getTangent(V),mt=J.z,zt=-J.x,qt=j*(w+1)+q,nt=S(V),at,yt=0,kt,bt=Math.sin(V*97)*.5+Math.sin(V*41+1)*.7+Math.sin(V*211)*.25;if(j>=3){let Ht=1-(j-3)/E;at=-260+(nt+260)*Ht,yt=-(1-Ht)*(60+30*bt)+bt*26*(1-Ht*.3)+Math.sin(Ht*26+V*30)*5,kt=L[Math.floor(Math.abs(Ht*9+Math.sin(V*9)*.6+bt*.3))%5].clone().multiplyScalar(.55+.5*Ht)}else at=nt+(3-j)*10+Q(-3,3),yt=(3-j)*(j?120:600),kt=(q%3?k:G).clone().multiplyScalar(Q(.85,1.1));R.setXYZ(qt,P.x+mt*yt,at,P.z+zt*yt),O.push(kt.r,kt.g,kt.b)}D.setAttribute("color",new Nt(O,3));let C=D.toNonIndexed();C.computeVertexNormals();let F=new $t(C,new Se({vertexColors:!0,flatShading:!0,roughness:1,side:Te}));F.layers.set(T),l.add(F)};v([[-1350,-300],[-1050,-900],[-980,-1700],[-760,-2700],[-520,-4200],[-420,-5600]],_=>520-140*_+Math.sin(_*14)*26,1),v([[620,-5200],[980,-4e3],[1500,-2900],[2300,-2100],[3200,-1500]],_=>300+160*_+Math.sin(_*17)*24,1);{for(let w=0;w<6;w++)f.palo("liso",w%2?"#e8dcc8":"#c23a30",34-w*2.6,31.6-w*2.6,56,1230,388+w*56,-3300,{n:16,osc:.95});f.palo("liso","#2a1a20",26,26,8,1230,700,-3300,{n:16}),f.palo("luz","#fff0b0",14,14,30,1230,719,-3300,{n:12,osc:1});let M=new Un(24,26,14);M.translate(1230,747,-3300),f.mete("liso",M,"#c23a30"),s.faro=[1230,719,-3300]}let b=[],y=(_,S,T,M,w)=>{let E=[];for(let D=0;D<=M;D++){let R=D/M;E.push(new z(_[0]+(S[0]-_[0])*R,_[1]+(S[1]-_[1])*R-T*4*R*(1-R),_[2]+(S[2]-_[2])*R))}f.mete("liso",new Xi(new hi(E),M*2,.7,4),"#2a1a20");for(let D=1;D<M;D++)b.push([E[D],w?w[D%w.length]:"#ffb95a"])};for(let[_,S]of[[-128,196],[128,196]])f.palo("liso","#6d452b",3.4,2.6,S+40,_,p+S/2-20,-262);y([-128,190,-262],[128,190,-262],34,13),y([-128,190,-262],[-330,150,-262],20,10),y([128,190,-262],[340,150,-262],20,10),y([-330,150,-262],[-520,130,-380],22,8),y([340,150,-262],[540,130,-370],22,8);{let _=new Ye(2.9,8,6),S=new Qe({color:"#fff",toneMapped:!1}),T=new Wn(_,S,b.length),M=new le;b.forEach(([w,E],D)=>{M.setPosition(w.x,w.y-4,w.z),T.setMatrixAt(D,M),T.setColorAt(D,Jn(E).multiplyScalar(3.4))}),T.layers.set(1),T.frustumCulled=!1,l.add(T),s.focos=T}f.cierra(e,1,l),l.add(Ms(300,()=>{let _=je()<.4,S=Q(0,6.28),T=Math.sqrt(je());return _?[-630+Math.cos(S)*T*300,p-46+82*Math.sqrt(Math.max(0,1-T*T))*1.02,-490+Math.sin(S)*T*165,1.3]:[660+Math.cos(S)*T*340,p+12,-450+Math.sin(S)*T*185,1.2]},1));{let _=new ge;_.position.set(...s.cal),l.add(_);let S=new Ge,T="#e0569a",M="#a8306e",w=[];for(let L=0;L<=12;L++){let k=L/12;w.push(new pt(Math.max(.1,26*Math.sin(Math.min(1,k*1.15)*2.2+.55)*(1-k*k*.55)),k*74))}let E=new zs(w,18);E.translate(0,24,0),S.mete("brillo",E,T,.8);let D=new Un(38,34,4);D.scale(1,1,.22),D.translate(0,90,-2),S.mete("brillo",D,M,.9);for(let L of[-1,1])S.bola("brillo","#fff",10.5,L*11.5,44,19,{osc:1}),S.bola("brillo","#1a1020",4.8,L*11.5+(L<0?-2:3),45+(L<0?-2:3),28,{osc:1});S.caja("liso","#3a1028",17,8,4,0,26,23),S.caja("liso","#fff",4,4,2,-5,28,25.4,{osc:1}),S.caja("liso","#fff",4,4,2,3,28,25.4,{osc:1}),S.caja("brillo","#ff5a6a",6,12,3,4,19,25,{osc:1});for(let L=0;L<7;L++)S.bola("brillo",M,Q(2,4.5),Q(-16,16),Q(62,86),17,{sz:.4});S.cierra(e,1,_);let R=80,O=new Wn(new Ye(1,8,6),new Se({roughness:.35,color:"#fff"}),R);for(let L=0;L<R;L++)O.setColorAt(L,Jn(L%10%2?T:M));O.layers.set(1),O.castShadow=!0,O.frustumCulled=!1,_.add(O),s.calG=_,s.ten=O}{let _=new de;_.setAttribute("position",new Nt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2],3)),_.computeVertexNormals();let S=new Qe({color:"#3a2038",side:Te});S.onBeforeCompile=E=>{E.uniforms.uT=oe.t,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.6*sin(uT*7.+instanceMatrix[3].x*.02);`)};let T=new Wn(_,S,9);T.layers.set(1),T.frustumCulled=!1,l.add(T),s.gav=T;let M=new Ge;M.mete("liso",(()=>{let E=new Yn;return E.moveTo(-60,0),E.lineTo(64,0),E.lineTo(46,-20),E.lineTo(-48,-20),new Ci(E,{depth:22,bevelEnabled:!1})})(),"#3a2434");for(let E of[[[0,8],[0,150],[56,14]],[[-6,8],[-6,130],[-44,16]]]){let D=new de;D.setAttribute("position",new Nt(E.flatMap(R=>[R[0],R[1],10]),3)),D.computeVertexNormals(),M.mete("chato2",D,"#ffd9b8",1)}e.chato2=new Se({vertexColors:!0,side:Te,roughness:.9});let w=new ge;M.cierra(e,1,w),w.position.set(-420,0,-2600),w.scale.setScalar(1.5),l.add(w),s.velero=w}{s.playa=new ge;let _=(T,M,w,E)=>{let D=new Ze(2600,M-T,130,w);D.rotateX(-Math.PI/2),D.translate(0,0,(T+M)/2);let R=D.attributes.position,O=[],L=Jn("#e8cfa6"),k=Jn("#cfae84");for(let P=0;P<R.count;P++){let C=R.getX(P),F=R.getZ(P);R.setY(P,s.suelo(C,F));let j=L.clone().lerp(k,.5+.5*Math.sin(C*.013+F*.02));O.push(j.r,j.g,j.b)}D.setAttribute("color",new Nt(O,3)),D.computeVertexNormals();let G=new $t(D,e.arena);G.receiveShadow=!0,G.layers.set(E),s.playa.add(G)};s.suelo=(T,M)=>{let w=0;M<-150&&(w=-Math.pow((-150-M)/300,1.4)*62);let E=Math.max(0,Math.abs(T)-300);return w+=Math.min(70,E*E*9e-4)*(M<-20?1:.35)*(M>-230?1:Math.max(0,1-(-230-M)/120)),M>60&&(w-=(M-60)*.06),w},_(-150,720,40,0),_(-560,-150,26,1),s.playa.add(Ms(620,()=>{let T=je()<.5?-1:1,M=T*Q(330,620),w=Q(-146,-40);return[M,s.suelo(M,w)-1,w,1.25]},0));let S=new Ge;k0(S,e,1),S.cierra(e,0,s.playa),i.add(s.playa)}return s.islas={},s.isla=_=>{if(s.islas[_])return s.islas[_];let S=Ss(e,_);return i.add(S),s.islas[_]=S},s.pasto=Ms,s}function k0(i,t,e){let n=(c,l,f)=>{i.palo("liso","#e8dcc8",1.6,1.6,92,c,44,l,{rz:.1});for(let d=0;d<8;d++){let u=d*.7854,h=u+.7854,m=new de,x=46;m.setAttribute("position",new Nt([Math.cos(h)*x,0,Math.sin(h)*x,Math.cos(u)*x,0,Math.sin(u)*x,0,22,0],3)),m.computeVertexNormals(),m.rotateZ(.1),m.translate(c-5,84,l),i.mete("liso2",m,d%2?"#fff3dc":f,.95)}};t.liso2=t.liso2||new Se({vertexColors:!0,side:Te,roughness:.85});let s=e?-112:-58,r=e?[[-250,"#e2604f"],[262,"#2f8fae"]]:[[-150,"#e2604f"]];for(let[c,l]of r)n(c,s,l);let a=e?-205:-104;for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff3dc":"#2f8fae",5,2,26,a-14+c*5.4,12+Math.max(0,3-c)*4.4,s+4,{rz:c<3?-.7:0});i.caja("liso","#8f5f3a",34,2,2,a,8,s+16,{rz:.12}),i.caja("liso","#8f5f3a",34,2,2,a,8,s-8,{rz:.12});let o=e?206:112;i.caja("brillo","#d8463a",26,17,17,o,8.5,s+4,{osc:.9}),i.caja("brillo","#fff3dc",27,4,18,o,18.6,s+4,{osc:1}),i.palo("brillo","#4aa06a",4.4,3.8,20,o+24,10,s+8),i.palo("liso","#2a1a20",3,3,4,o+24,21.4,s+8),i.bola("liso","#7a4a2a",5.4,o+36,5,s+12),i.palo("liso","#d8d0c0",.6,.6,11,o+38.6,11,s+12,{rz:-.35});for(let[c,l,f,d]of e?[[-320,.1,"#ffd76a","#e2604f"],[-302,-.06,"#6fe0c4","#2b2a4e"],[330,.08,"#fff1d8","#e2604f"]]:[[162,.09,"#ffd76a","#e2604f"],[178,-.05,"#6fe0c4","#2b2a4e"]]){let u=new Ye(1,16,12);u.scale(11,56,2.4),u.rotateZ(l),u.translate(c,46,s-8),i.mete("brillo",u,f,.9);let h=new Ye(1,8,10);h.scale(2,54,2.9),h.rotateZ(l),h.translate(c,46,s-8),i.mete("brillo",h,d,1)}}function G0(i,t,e,n,s){i.computeVertexNormals();let r=i.attributes.position,a=i.attributes.color;for(let o=0;o<r.count;o+=3){let c=(r.getX(o)+r.getX(o+1)+r.getX(o+2))/3,l=(r.getY(o)+r.getY(o+1)+r.getY(o+2))/3,f=Math.floor((l+s(c,l))/e),d=t[(f*7%t.length+t.length)%t.length],u=n(l)*(.93+.14*je());for(let h=0;h<3;h++)a.setXYZ(o+h,d.r*u,d.g*u,d.b*u)}return i}function Ss(i,t,e={}){let n=new ge,s=new Ge,r=30,a=-92;{let o=new Ze(t*2,r-a,60,18);o.rotateX(-Math.PI/2),o.translate(0,0,(r+a)/2);let c=o.attributes.position,l=[],f=Jn((e.ca||["#ecd2a8","#d2b088"])[0]),d=Jn((e.ca||["#ecd2a8","#d2b088"])[1]);for(let h=0;h<c.count;h++){let m=c.getX(h),x=c.getZ(h),g=e.liso?0:Math.max(0,(-40-x)/52);c.setY(h,-.2+g*g*7+(g>0?Math.sin(m*.05)*1.6*g:0));let p=f.clone().lerp(d,.5+.5*Math.sin(m*.03+x*.05));l.push(p.r,p.g,p.b)}if(o.setAttribute("color",new Nt(l,3)),o.computeVertexNormals(),e.uv){let h=o.attributes.uv;for(let m=0;m<c.count;m++)h.setXY(m,c.getX(m)/e.uv,c.getZ(m)/e.uv)}let u=new $t(o,e.tapa||i.arena);u.receiveShadow=!0,n.add(u)}{let l=new Ze(1,1,112,22),f=l.attributes.position,d=Array.from({length:2576},()=>je()-.5),u=[],h=(e.es||["#c99f74","#a37a58","#dbb488","#86604a","#b98a62","#6b4a3e"]).map(Jn),m=2*(2*t+r-a);for(let p=0;p<=22;p++)for(let v=0;v<=112;v++){let b=p*113+v,y=p/22,_=v%112/112*m,S,T,M=2*t,w=r-a;_<M?(S=-t+_,T=r):_<M+w?(S=t,T=r-(_-M)):_<2*M+w?(S=t-(_-M-w),T=a):(S=-t,T=a+(_-2*M-w));let E=Math.pow(1-y,.55),D=d[v%112*23+p],R=-y*(118+t*.24)*(1+.12*Math.sin(S*.03)),O=y===0?1:E*(1+.07*D)+.035,L=h[(Math.floor(y*13+Math.sin(S*.02)*.9)+6)%6].clone().multiplyScalar(1-.45*y+.1*D);f.setXYZ(b,S*O+(y?D*5*y:0),R-(y?0:.2),(T-(r+a)/2)*O+(r+a)/2+(y&&y<1?D*5:0)),u.push(L.r,L.g,L.b)}l.setAttribute("color",new Nt(u,3));let x=G0(l.toNonIndexed(),h,16,p=>1-.5*Math.min(1,-p/(118+t*.24)),(p,v)=>Math.sin(p*.019)*3+Math.sin(p*.05+2)*1.5),g=new $t(x,new Se({vertexColors:!0,flatShading:!0,roughness:1,side:Te}));g.castShadow=g.receiveShadow=!0,n.add(g)}if(!e.sinraiz)for(let o=0;o<Math.round(t/5);o++){let c=Q(-t+6,t-6),l=Q(14,44);s.palo("liso",(e.ra||["#6d452b","#5b3a27"])[o%2],1.3,.3,l,c,-l/2-2,r+Q(0,2),{rz:Q(-.25,.25),n:5})}for(let o=0;o<9;o++){let c=Q(-1,1);s.mete("chato",(()=>{let l=new Ii(Q(7,17),0);return l.rotateX(Q(0,3)),l.translate(c*t*.86,-Q(18,70),r+Q(-3,4)-Math.abs(c)*6),l})(),(e.ro||["#9a7658","#7d5b48","#b08a64"])[o%3],.6)}return e.props?e.props(s,i,0,t,r,a,n):k0(s,i,0),s.cierra(i,0,n),e.pasto!==0&&n.add(Ms(Math.round(t*1.1*(e.pasto||1)),o=>{let c=o%5;return c<3?[Q(-t+3,t-3),-1.5,r-Q(-1,2.5),.42]:c===3?[(je()<.5?-1:1)*(t-Q(1,9)),-1,Q(a,r-6),.6]:[Q(-t+6,t-6),4,Q(a+2,a+22),1.05]},0,e.alto||1,e.pc)),n}var V0=i=>new Vt(i),cf=null;function Gx(){if(cf)return cf;let i=8,t=16,e=256,n=512,s=[],r=[];for(let o=0;o<i*t;o++){let c=je();s.push(c)}let a=o=>js(e,n,c=>{c.fillStyle=o?"#000":"#c9c4d2",c.fillRect(0,0,e,n);for(let l=0;l<t;l++)for(let f=0;f<i;f++){let d=s[l*i+f],u=f*32,h=l*32;o||(c.fillStyle="rgba(0,0,0,.16)",c.fillRect(u,h+28,32,4),c.fillStyle="rgba(255,255,255,.18)",c.fillRect(u,h,32,2)),d<.32?(c.fillStyle=o?["#ffd28a","#ffb75a","#ffe6b8","#ff9d5a"][(d*97|0)%4]:"#ffe2a8",c.fillRect(u+6,h+7,20,18),d<.14&&(c.fillStyle="rgba(40,20,30,.55)",c.fillRect(u+6,h+7,20,6))):(c.fillStyle=o?"#04060c":d<.66?"#2c3a5a":"#3f5278",c.fillRect(u+6,h+7,20,18),o||(c.fillStyle="rgba(190,215,255,.22)",c.beginPath(),c.moveTo(u+6,h+25),c.lineTo(u+16,h+7),c.lineTo(u+22,h+7),c.lineTo(u+12,h+25),c.fill()))}},{rep:1});return cf=[a(0),a(1)]}var qi=class{constructor(t){this.M=t,this.F=new ge,this.A=new Ge,this.luces=[],this.mov=[]}torres(t,e){let[n,s]=Gx();return this.M[t]||(this.M[t]=new Se({vertexColors:!0,map:n,emissive:"#fff",emissiveMap:s,emissiveIntensity:e,roughness:.55})),t}letrero(t,e,n,s,r,a,o,c={}){let l=new on(e,n,s),f=new Se({color:c.canto||"#2a1a20",roughness:.8}),d=new $t(l,[f,f,f,f,new Se({map:t,roughness:.7,emissive:"#fff",emissiveMap:t,emissiveIntensity:c.e===void 0?.55:c.e}),f]);return d.position.set(r,a,o),c.ry&&(d.rotation.y=c.ry),c.rz&&(d.rotation.z=c.rz),d.castShadow=!0,d.layers.set(c.cap===void 0?1:c.cap),(c.en||this.F).add(d),d}foco(t,e,n,s,r){this.luces.push({p:new ae(t,e,n,r),c:V0(s)})}ventana(t,e,n,s,r,a,o="#fff0d6"){let c=this.A;c.caja("liso",o,s+7,r+7,4,t,e,n),c.caja(a?"luz":"brillo",a||"#27486a",s,r,3,t,e,n+2.4,{osc:1}),c.caja("liso",o,2.4,r,2,t,e,n+4.4),c.caja("liso",o,s,2.4,2,t,e,n+4.4)}muelle(t,e,n,s,r,a=["#a77448","#8f5f3a","#b98452"]){let o=this.A,c=Math.round(n/13);for(let l=0;l<c;l++)o.caja("liso",a[l%3],n/c-1.1,5,s,t-n/2+(l+.5)*n/c,r-2.5+Q(-.5,.5),e);o.caja("liso","#6d452b",n,7,5,t,r-8,e+s/2-4),o.caja("liso","#6d452b",n,7,5,t,r-8,e-s/2+4);for(let l=0;l<4;l++)for(let f of[-1,1])o.palo("liso","#5b3a27",4.2,3.6,330,t-n/2+10+(n-20)*l/3,r-168,e+f*(s/2-9));for(let l=0;l<=5;l++)o.palo("liso","#7a5033",2,2,26,t-n/2+4+(n-8)*l/5,r+13,e+s/2-3);o.caja("liso","#8f5f3a",n-6,2.6,3.4,t,r+25,e+s/2-3)}tablado(t,e,n,s,r,a,o,c){let l=this.A;l.caja("tabla",a,n,s,r,t,o+s/2,e);let f=l.g.tabla[l.g.tabla.length-1],d=f.attributes.uv,u=f.attributes.position,h=f.attributes.normal;for(let m=0;m<d.count;m++)d.setXY(m,(Math.abs(h.getX(m))>.5?u.getZ(m):u.getX(m))/110,u.getY(m)/110);for(let m of[-1,1])l.caja("liso",c||"#5b3a2c",5,s+2,5,t+m*(n/2-1),o+s/2,e+r/2-1)}torre(t,e,n,s,r,a,o,c,l=11){let f=this.A,d=f.caja(t,e,n,s,r,a,o+s/2,c,{osc:.8}),u=d.attributes.uv,h=d.attributes.position,m=d.attributes.normal,x=(je()*8|0)/8,g=(je()*16|0)/16,p=Math.max(1,Math.round(n/l)),v=Math.max(1,Math.round(r/l)),b=Math.max(1,Math.round(s/l));for(let y=0;y<u.count;y++){if(Math.abs(m.getY(y))>.5){u.setXY(y,.004,.004);continue}let _=Math.abs(m.getX(y))>.5;u.setXY(y,x+(_?((h.getZ(y)-c)/r+.5)*v:((h.getX(y)-a)/n+.5)*p)/8,g+(h.getY(y)-o)/s*b/16)}return d}palmera(t,e,n,s,r={}){let a=this.A,o=r.cu===void 0?Q(-.28,.28):r.cu,c=8,l=t,f=e;for(let m=0;m<c;m++){let x=o*(m+.5)/c*1.6,g=s/c,p=new We(5.6-m*.32,6.6-m*.32,g*1.08,7,1);p.rotateZ(-x);let v=l+Math.sin(x)*g,b=f+Math.cos(x)*g;p.translate((l+v)/2,(f+b)/2,n),a.mete("chato",p,m%2?r.tr||"#8a6248":r.tr2||"#74503c",.85),l=v,f=b}let d=11,u=(r.s||1)*s/150,h=r.ve||["#2f7a4a","#3f9455","#256640"];for(let m=0;m<d;m++){let x=m/d*6.283+Q(-.15,.15),g=Q(72,92)*u,p=Q(.25,.75),v=[],b=6,y=(S,T)=>{let M=g*S,w=p*M*.9-S*S*g*.92,E=11*u*Math.sin(Math.min(1,S*1.05+.08)*3),D=Math.cos(x),R=Math.sin(x);return[l+D*M-R*E*T,f+w-Math.abs(T)*E*.55,n+R*M+D*E*T]};for(let S=0;S<b;S++){let T=S/b,M=(S+1)/b;for(let w of[-1,1])v.push(...y(T,0),...y(M,0),...y(M,w),...y(T,0),...y(M,w),...y(T,w))}let _=new de;_.setAttribute("position",new Nt(v,3)),_.computeVertexNormals(),a.mete("doble",_,h[m%3],.75)}for(let m=0;m<4;m++)a.bola("liso",r.co||"#6a4428",4.6*u,l+Math.cos(m*1.6)*6*u,f-5*u,n+Math.sin(m*1.6)*6*u,{n:8,m:6});return[l,f]}arbol(t,e,n,s,r,a={}){let o=this.A;o.palo("chato",a.tr||"#6a4a3a",5.4*s/120,3.2*s/120,s*.62,t,e+s*.31,n,{n:7});for(let l of[-1,1]){let f=new We(1.6*s/120,2.6*s/120,s*.34,6);f.rotateZ(-l*.62),f.translate(t+l*s*.1,e+s*.62,n),o.mete("chato",f,a.tr||"#6a4a3a")}let c=a.n||9;for(let l=0;l<c;l++){let f=l/c*6.283+Q(0,.6),d=(l%3?.27:.1)*s*(a.an||1),u=new hs(s*Q(.13,.21),1),h=u.attributes.position;for(let m=0;m<h.count;m++){let x=1+Math.sin(h.getX(m)*1.7+h.getY(m)*2.1+l)*.09;h.setXYZ(m,h.getX(m)*x,h.getY(m)*x*.8,h.getZ(m)*x)}u.computeVertexNormals(),u.translate(t+Math.cos(f)*d,e+s*(.76+Q(-.08,.16)),n+Math.sin(f)*d*.8),o.mete("chato",u,r[l%r.length],.55)}}sierra(t,e,n,s,r={}){let a=r.nx||110,o=r.ny||12,c=new Ze(1,1,a,o),l=c.attributes.position,f=[],d=[];for(let v=0;v<l.count;v++)d.push(je()-.5);for(let v=0;v<=o;v++)for(let b=0;b<=a;b++){let y=v*(a+1)+b,_=b/a,S=1-v/o,T=s(_),M=d[y];l.setXYZ(y,e+(n-e)*_+M*(n-e)/a*.9*(S<1?1:.3),(r.y||-260)+(T-(r.y||-260))*Math.pow(S,r.po||1.25)+(S>0&&S<1?M*T*.1:0),t+(1-S)*(r.fo||700)+(S<1?M*(r.fo||700)*.12:0)),f.push(1,1,1)}c.setAttribute("color",new Nt(f,3));let u=c.toNonIndexed();u.computeVertexNormals();let h=u.attributes.position,m=u.attributes.color,x=u.attributes.normal,g=new Vt;for(let v=0;v<h.count;v+=3){let b=(h.getY(v)+h.getY(v+1)+h.getY(v+2))/3,y=(h.getX(v)+h.getX(v+1)+h.getX(v+2))/3;r.col(g,b,y,x.getY(v),s((y-e)/(n-e)),x.getX(v));for(let _=0;_<3;_++)m.setXYZ(v+_,g.r,g.g,g.b)}let p=new $t(u,this.M.cerro=this.M.cerro||new Se({vertexColors:!0,flatShading:!0,roughness:1,side:Te}));return p.layers.set(1),this.F.add(p),p}hilo(t,e,n,s,r,a){let o=[];for(let c=0;c<=s;c++){let l=c/s;o.push(new z(t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l-n*4*l*(1-l),t[2]+(e[2]-t[2])*l))}if(this.A.mete("liso",new Xi(new hi(o),s*2,.7,4),a||"#2a1a20"),r)for(let c=1;c<s;c++)(this.fo=this.fo||[]).push([o[c],r[c%r.length]]);return o}suelta(t,e=1){let n=new Ge,s=new ge;return t(n,s),n.cierra(this.M,e,s),this.F.add(s),s}cierra(){if(this.fo){let t=new Ye(2.9,8,6),e=new Qe({color:"#fff",toneMapped:!1}),n=new Wn(t,e,this.fo.length),s=new le;this.fo.forEach(([r,a],o)=>{s.setPosition(r.x,r.y-4,r.z),n.setMatrixAt(o,s),n.setColorAt(o,V0(a).multiplyScalar(3.2))}),n.layers.set(1),n.frustumCulled=!1,this.F.add(n)}this.A.cierra(this.M,1,this.F)}};function qs(i,t={}){let e=new ge,n=t.suelo||(()=>0),s=t.uv||120,r=(a,o,c,l)=>{let f=new Ze(2600,o-a,t.suelo?110:4,c);f.rotateX(-Math.PI/2),f.translate(0,0,(a+o)/2);let d=f.attributes.position,u=f.attributes.uv,h=[];for(let x=0;x<d.count;x++){let g=d.getX(x),p=d.getZ(x);d.setY(x,n(g,p)),u.setXY(x,g/s,p/s);let v=t.col?t.col(g,p):[1,1,1];h.push(v[0],v[1],v[2])}f.setAttribute("color",new Nt(h,3)),f.computeVertexNormals();let m=new $t(f,i);m.receiveShadow=!0,m.layers.set(l),e.add(m)};return r(-150,720,t.suelo?40:4,0),r(t.z0||-560,-150,t.suelo?26:3,1),e}var Ya=(i,t,e,n={})=>new Se({map:js(i,t,e,{rep:1}),roughness:n.r===void 0?.9:n.r,metalness:n.m||0,vertexColors:!!n.vc});function Ln(i){let t=new Yn;return i.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function dn(i,t,e){let n=new Yn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}var Fe=(i,t,e={})=>new Ci(i,{depth:t,bevelEnabled:!!e.b,bevelSize:e.b||0,bevelThickness:e.b||0,bevelSegments:e.bs||2,curveSegments:e.cs||6});function Br(i,t,e,n=.1){for(let s of[-e*.36,e*.36]){let r=new $t(new We(.55,.55,900,4),i.liso),a=new Float32Array(r.geometry.attributes.position.count*3).fill(n);r.geometry.setAttribute("color",new ve(a,3)),r.position.set(s,450,0),r.castShadow=!1,t.add(r)}}var $n=i=>new Vt(i),Ne=Math.PI,J0=new le,$0=new _n,H0=new wn,K0=new z,Q0=new z,kr={chapa:{h0:[.98,.4,.2],h1:[.7,.2,.26],h2:[.27,.11,.32],h3:[.055,.045,.19],lat:[1,.4,.1],as0:[1.12,.185,.075],as1:[.46,.055,.035],ast:[1.5,.3,.14],hal:[1,.17,.09],nu0:[.17,.06,.17],nu1:[.78,.26,.17],ma0:[.022,.045,.085],ma1:[.02,.055,.06],esp:[.7,.5,.52],kk:[1,.088,0,1],modo:0,RI:[1.45,.4,.22],amb:["#a9a4ea","#6a3f34",1.25],sol:["#ffbd84",2.9],con:["#ff5a3c",.9],to:[1,1,1],pol:null,ex:1.05,br:.55,mi:-225,mp:-14,gota:[1,1,1]},cala:{h0:[.92,1.08,1.18],h1:[.46,.84,1.22],h2:[.15,.45,1.02],h3:[.04,.17,.62],lat:[.35,.28,.12],as0:[2.6,2.4,2],as1:[2.6,2.4,2],ast:[1.6,1.5,1.3],hal:[.7,.62,.45],nu0:[.62,.74,.92],nu1:[1.45,1.45,1.42],ma0:[.035,.2,.24],ma1:[.05,.2,.2],esp:[1,1.1,1.12],kk:[0,.04,1,1.2],modo:0,RI:[.75,.85,1],amb:["#cfe4ff","#8a8f80",1.75],sol:["#fff0d2",3.3],con:["#bfe0ff",.9],to:[1.02,1.06,1.12],pol:[.92,1.28,1.75],ex:.92,br:.3,mi:-225,mp:-14,gota:[.9,1.35,1.5]},miami:{h0:[1.3,.42,.42],h1:[.95,.2,.52],h2:[.32,.09,.5],h3:[.045,.03,.2],lat:[1,.32,.4],as0:[1.45,.62,.2],as1:[1.25,.16,.36],ast:[1.5,.5,.36],hal:[.62,.2,.26],nu0:[.2,.05,.3],nu1:[.98,.24,.46],ma0:[.018,.03,.1],ma1:[.02,.05,.09],esp:[.8,.5,.7],kk:[.7,.094,1,.9],modo:0,RI:[1.35,.35,.95],amb:["#b79cff","#7a3a62",1.35],sol:["#ffb0a0",2.6],con:["#ff4fb8",1.1],to:[1.03,.96,1.08],pol:[1.05,1.1,1.6],ex:1.05,br:.62,mi:-225,mp:-14,gota:[1,.9,1.5]},micro:{h0:[1.42,.82,.42],h1:[1.02,.58,.46],h2:[.42,.38,.58],h3:[.11,.14,.36],lat:[.9,.45,.12],as0:[1.7,1.15,.5],as1:[1.6,.7,.22],ast:[1.6,.95,.42],hal:[.7,.38,.16],nu0:[.3,.24,.34],nu1:[1.15,.66,.42],ma0:[.03,.032,.045],ma1:[.62,.6,.52],esp:[.6,.6,.65],kk:[0,.066,1,1.1],modo:2,RI:[1.35,.62,.28],amb:["#aab4dc","#5c5058",1.35],sol:["#ffd09a",2.8],con:["#ff8a48",1],to:[1,1,1.02],pol:[.86,1.15,1.6],ex:1,br:.45,mi:-300,mp:-14,gota:[.6,.8,1]},origen:{h0:[1.05,1,.92],h1:[.46,.84,1.16],h2:[.17,.5,1.05],h3:[.05,.22,.72],lat:[.5,.32,.1],as0:[2.8,2.5,1.9],as1:[2.8,2.3,1.6],ast:[1.6,1.4,1],hal:[.8,.62,.36],nu0:[.7,.72,.88],nu1:[1.45,1.36,1.24],ma0:[.13,.25,.56],ma1:[1,.93,.86],esp:[1.1,1.05,1],kk:[0,.045,1,1.1],modo:1,RI:[1,.78,.5],amb:["#d6e2ff","#a08468",1.7],sol:["#ffe6bc",3.2],con:["#ffd0a0",.8],to:[1.05,1.03,1.02],pol:[1.05,1.35,1.75],ex:.94,br:.3,mi:-245,mp:-34,gota:[1.1,1.4,1.6]},grupo:{h0:[.03,.3,.25],h1:[.018,.155,.145],h2:[.008,.065,.075],h3:[.006,.035,.045],lat:[.02,.16,.14],as0:[0,0,0],as1:[0,0,0],ast:[0,0,0],hal:[.03,.22,.18],nu0:[.01,.08,.08],nu1:[.04,.3,.25],ma0:[.004,.03,.03],ma1:[.05,.62,.48],esp:[.3,1,.85],kk:[.5,0,0,.35],modo:3,RI:[.3,1.35,1.05],amb:["#a8e8dc","#1d4a48",1.45],sol:["#e6fff4",2.5],con:["#38ffc4",1.1],to:[.95,1.06,1.03],pol:[.55,1.45,1.9],ex:1.04,br:.62,mi:-225,mp:-14,gota:[.4,1.6,1.7]},brasil:{h0:[1.3,.88,.5],h1:[1.02,.62,.58],h2:[.26,.48,.86],h3:[.05,.2,.62],lat:[1,.5,.12],as0:[1.75,1.25,.48],as1:[1.7,.72,.2],ast:[1.8,1.1,.42],hal:[.72,.4,.14],nu0:[.52,.3,.4],nu1:[1.45,.86,.46],ma0:[.01,.16,.2],ma1:[.02,.42,.38],esp:[1.25,1,.8],kk:[0,.092,1,1.1],modo:0,RI:[1.55,.78,.3],amb:["#c4c6ff","#8a6a48",1.5],sol:["#ffd9a0",3.1],con:["#ffa24a",1.1],to:[1.03,1,1],pol:null,ex:1,br:.42,mi:-225,mp:-14,gota:[1,1.3,1.3]}},Lt=-6,ln=(i,t)=>i[t%i.length];function pl(i,t,e,n,s,r=0,a=1){i.palo("liso","#e8dcc8",1.6*a,1.6*a,92*a,t,r+44*a,e,{rz:.1});for(let o=0;o<8;o++){let c=o*.7854,l=c+.7854,f=new de,d=46*a;f.setAttribute("position",new Nt([Math.cos(l)*d,0,Math.sin(l)*d,Math.cos(c)*d,0,Math.sin(c)*d,0,22*a,0],3)),f.computeVertexNormals(),f.rotateZ(.1),f.translate(t-5*a,r+84*a,e),i.mete("doble",f,o%2?n:s,.95)}}function Vx(i,t,e,n="#3a7a5a"){i.palo("liso","#2a2430",1.6,1.6,30,t,15,e),i.palo("brillo","#f4ead8",17,17,2.4,t,31,e,{n:18}),i.palo("liso","#2a2430",9,9,1.6,t,1,e,{n:12}),i.palo("brillo","#fff",3.2,2.6,5,t-5,35,e+3),i.palo("liso","#4a2a1a",2.6,2.6,.6,t-5,37.6,e+3),i.palo("brillo","#fff",3.2,2.6,5,t+6,35,e-3);for(let s of[-1,1]){i.caja("liso",n,18,2.4,17,t+s*31,17,e),i.caja("liso",n,2.4,22,17,t+s*39,29,e,{rz:-s*.1});for(let r of[-7,7])for(let a of[-6,6])i.palo("liso","#2a2430",.9,.9,17,t+s*31+r,8.5,e+a)}}function ja(i,t,e,n,s,r,a="#b8623e"){i.palo("liso",a,6*s,8*s,13*s,t,e+6.5*s,n,{n:12});for(let o=0;o<7;o++){let c=new hs(Q(5,8.5)*s,0);c.translate(t+Q(-7,7)*s,e+Q(15,27)*s,n+Q(-5,5)*s),i.mete("chato",c,ln(r,o),.6)}}function Hx(i){Ys(71);let t=new qi(i),e=t.A,n={K:t},s=["#e9f8ff","#cfeeff","#a9dcf6","#86c8ee","#f6fcff"];i.hielo=i.hielo||new Se({vertexColors:!0,flatShading:!0,roughness:.32,emissive:"#2a78b0",emissiveIntensity:.16});for(let h=0;h<3;h++)for(let m=0;m<74;m++){let x=m/73,g=-2300+4600*x+Q(-26,26),p=-1420-h*110-Math.abs(x-.5)*500+Q(-24,24),v=(62+h*36)*(1+.22*Math.sin(x*23+h)+.14*Math.sin(x*61+h*2))*(1.15-.3*Math.abs(x-.5))+Q(0,26),b=new We(Q(18,36),Q(38,56),v+240,5,1);b.rotateY(Q(0,3));let y=b.attributes.position;for(let _=0;_<y.count;_++)y.getY(_)>0&&y.setY(_,y.getY(_)+Q(-26,22));b.translate(g,v/2-120,p),e.mete("hielo",b,ln(s,m+h*2),.42)}let r=(h,m,x,g)=>x*Math.max(0,1-Math.abs(h-m)/g),a=h=>430+150*Math.sin(h*11)+70*Math.sin(h*37+1)+Math.max(r(h,.44,1150,.055),r(h,.5,820,.045),r(h,.385,760,.05),r(h,.56,520,.05),r(h,.72,420,.09),r(h,.22,560,.08),r(h,.12,380,.07),r(h,.88,520,.08)),o=$n("#7f93b4"),c=$n("#5c7198"),l=$n("#ffffff"),f=$n("#b79a8e");t.sierra(-4700,-6200,6200,a,{nx:190,ny:16,po:1.1,fo:1300,col:(h,m,x,g,p,v)=>{h.copy(v>0?c:o),p>1050&&h.lerp(f,.55);let b=m>p*.62?g*1.9-.35+(m-p*.62)/p*1.2:g*1.7-.75;h.lerp(l,Math.max(0,Math.min(1,b+.25*je()))),h.lerp($n("#a9c6e4"),.22)}}),t.sierra(-2900,-5200,-900,h=>420*(1-h*.8)+60*Math.sin(h*21)+30*Math.sin(h*57),{nx:70,fo:700,col:(h,m,x,g,p)=>{h.set(g>.75?"#6f7d58":"#6a6f7c").lerp($n("#9fbcd6"),.18),m>p*.72&&h.lerp(l,.6)}}),t.sierra(-2900,900,5200,h=>90+380*h+60*Math.sin(h*19+2)+30*Math.sin(h*53),{nx:70,fo:700,col:(h,m,x,g,p)=>{h.set(g>.75?"#6f7d58":"#6a6f7c").lerp($n("#9fbcd6"),.18),m>p*.72&&h.lerp(l,.6)}});let d=(h,m,x)=>{let p=Lt;t.muelle(h,-337,206,150,p),t.tablado(h,-359,152,76,84,x,p,"#4a2c1e");for(let v=0;v<6;v++)e.palo("liso",v%2?"#8a5a38":"#7a4c2e",5,5,160,h,p+8+v*13,-316,{rz:Ne/2,n:8});t.ventana(h-48,p+42,-313,34,30,"#ffc25a","#4a2c1e"),t.ventana(h+50,p+42,-313,34,30,"#ffc25a","#4a2c1e"),e.caja("liso","#3a2018",32,56,5,h+2,p+28,-312),e.bola("luz","#ffe09a",2.4,h+12,p+28,-308,{osc:1});{let v=Fe(Ln([[-76,0],[76,0],[0,58]]),90);v.translate(h,p+75,-403),e.mete("tabla",v,x)}for(let v of[-1,1])e.caja("liso","#4a2c1e",108,6,112,h+v*42,p+101,-357,{rz:-v*.66}),e.caja("liso","#ffffff",112,9,116,h+v*43,p+109,-357,{rz:-v*.66,osc:.95});for(let v=0;v<9;v++){let b=new Un(2.2,Q(8,17),5);b.rotateX(Ne),b.translate(h-84+v*21,p+66+Math.max(0,28-Math.abs(v-4)*6)*1.2,-300),v!==4&&e.mete("hielo",b,"#e9f8ff")}return e.caja("liso","#7a6a62",18,58,18,h+44,p+126,-365),e.caja("liso","#fff",22,7,22,h+44,p+157,-365,{osc:.95}),t.letrero(cn(m,104,40,"#e8c98a",["#3a2016","#3a2016"],{borde:"#7a4a2a"}),104,40,6,h,p+104,-299,{e:.18}),t.foco(h,p+44,-290,"#ffb050",.8),[h+44,p+164,-365]};n.humos=[d(-236,["CAF\xC9","CON VISTA"],"#8f5a34"),d(236,["HUANACO","INN"],"#7e4a2c")];let u=(h,m,x,g)=>{let p=new Ye(x,36,12,0,6.3,0,1.57);p.scale(1.2,g/x,.6),p.translate(h,Lt-46,m);let v=p.attributes.position;for(let y=0;y<v.count;y++)v.setY(y,v.getY(y)+Math.sin(v.getX(y)*.05)*3);p.computeVertexNormals(),e.mete("chato",p,"#a99a5a",.6);let b=new We(x*1.2,x*1.05,300,26,4);b.scale(1,1,.6),b.translate(h,Lt-196,m),e.mete("chato",b,"#8a8478",.5)};u(-600,-470,270,58),u(610,-460,270,50);{let x=Lt+2;for(let g of[-70,70])e.palo("liso","#5b3a27",4,4,96,-600+g,x+30,-400);t.letrero(cn(["HUANACOS CRUZANDO","SIN AVISAR"],190,54,"#d98a3e",["#2a1a12","#2a1a12"],{borde:"#7a4422"}),190,54,6,-600,x+72,-397,{e:.14})}{let x=Lt,g=new Ii(44,1);g.scale(1.25,.8,.7),g.translate(596,x+22,-400),e.mete("chato",g,"#6c7f9e",.6),t.letrero(cn("NORTE",58,24,"#e2604f","#fff"),58,24,4,596,x+76,-396,{e:.2,rz:.05}),e.palo("liso","#5b3a27",2.4,2.4,40,596,x+54,-400)}for(let[h,m,x]of[[-770,-520,150],[-470,-560,120],[470,-560,130],[720,-520,165],[800,-430,120],[-850,-430,130]])t.arbol(h,Lt+(Math.abs(h)>560?-6:-22),m,x,["#c8542e","#e07a34","#b5402a","#e8a03e"],{n:10});return n.hua=[[-690,Lt+8,-420],[-520,Lt+4,-470],[-740,Lt-2,-360],[540,Lt+2,-430]].map((h,m)=>{let x=t.suelta(g=>{let p=m%2?"#c58a52":"#b97a46",v="#f3e2c8";g.bola("chato",p,13,0,34,0,{sx:1.55,sz:.85}),g.bola("chato",v,10,1,28,0,{sx:1.6,sz:.8});for(let y of[-13,13])for(let _ of[-5,5])g.palo("chato",p,2.2,2,28,y,12,_);let b=new We(3.4,5.4,34,7);b.rotateZ(-.28),b.translate(20,56,0),g.mete("chato",b,p),g.bola("chato","#6a5a50",5.6,27,74,0,{sx:1.5});for(let y of[-2.6,2.6])g.palo("chato","#4a3a34",1.1,.5,9,23,82,y);g.bola("chato",p,4,-22,40,0)});return x.position.set(...h),x.rotation.y=[.3,-2.6,.9,-2.8][m],x}),n.tem=[[-300,-900,1.5],[210,-1050,1.9],[620,-820,1.2],[-820,-1e3,1.6],[20,-760,.7]].map(([h,m,x],g)=>{let p=t.suelta(v=>{for(let b=0;b<5;b++){let y=new We(Q(4,15),Q(24,38),Q(36,84),5);y.rotateY(Q(0,3)),y.rotateZ(Q(-.2,.2)),y.translate(Q(-34,34),Q(2,14),Q(-14,14)),v.mete("hielo",y,ln(s,g+b),.5)}});return p.position.set(h,0,m),p.scale.setScalar(x),p}),n.troz=t.suelta(h=>{let m=new We(16,30,120,5);h.mete("hielo",m,"#cfeeff",.5)}),t.cierra(),t.F.add(Ms(420,()=>{let h=je()<.5?-1:1,m=Q(0,6.28),x=Math.sqrt(je());return[h*604+Math.cos(m)*x*300,Lt-46+(h<0?58:50)*Math.sqrt(Math.max(0,1-x*x))-2,-465+Math.sin(m)*x*150,1.2]},1,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"])),n.anima=(h,m,x,g,p)=>{n.hua.forEach((S,T)=>{S.rotation.z=Math.sin(h*.5+T*2)*.03,S.position.y=[Lt+8,Lt+4,Lt-2,Lt+2][T]+(x.fiesta>.5?Math.abs(Math.sin(h*9+T))*12:0)}),n.tem.forEach((S,T)=>{S.position.y=oe.mar.value-p+Math.sin(h*.7+T*1.7)*5,S.rotation.z=Math.sin(h*.5+T)*.05,S.rotation.x=Math.cos(h*.4+T)*.04});let v=h%17-1,b=v<0?0:v,y=130-b*b*150,_=oe.mar.value-p;if(n.troz.visible=y>_-90,n.troz.position.set(160,y,-1330+b*40),n.troz.rotation.z=b*.9,!n.pl&&y<_+20&&b>0){n.pl=1;for(let S=0;S<26;S++)g.nace({k:"humo",no:1,x:160+Q(-60,60),y:_+p,z:-1320,sx:Q(30,60),cr:2.2,vx:Q(-60,60),vy:Q(40,240),ro:.95,g:160,d:1.8,c:[.95,.85,.62],a:.8})}if(b===0&&(n.pl=0),Math.random()<m*2.2){let S=n.humos[Math.random()*2|0];g.nace({k:"humo",no:1,x:S[0],y:S[1]+p,z:S[2],sx:9,cr:3.4,vx:14,vy:26,d:3.6,c:[.9,.68,.52],a:.4})}Math.random()<m*12&&g.nace({k:"brillo",x:Q(-520,520),y:Q(150,420),z:Q(-260,90),sx:Q(1.4,2.6),vx:Q(8,34),vy:Q(-60,-30),d:5,c:[1.3,1.4,1.5],a:.85})},n.isla=h=>Ss(i,h,{ca:["#cdbf9e","#a99a80"],es:["#8d94a4","#767e90","#a3a9b6","#646b7d","#98a0ae","#565c6e"],ra:["#6d5a45","#5b4a38"],ro:["#8a90a0","#747a8c","#a8adb8"],pc:["#c9b45a","#b89a44","#d8c878","#a48a3e"],pasto:1.4,props:(m,x,g,p)=>{W0(m,-p*.62,p*.62)}}),n.playa=()=>{let h=(g,p)=>{let v=0;p<-150&&(v=-Math.pow((-150-p)/300,1.4)*62);let b=Math.max(0,Math.abs(g)-300);return v+Math.min(60,b*b*8e-4)*(p<-20?1:.35)*(p>-230?1:Math.max(0,1-(-230-p)/120))+(Math.abs(g)>300?Math.sin(g*.11)*2+Math.cos(p*.13)*2:0)-(p>60?(p-60)*.06:0)},m=qs(i.arena,{suelo:h,col:(g,p)=>{let v=.5+.5*Math.sin(g*.013+p*.02),b=$n("#cdbf9e").lerp($n("#a5967c"),v);return[b.r,b.g,b.b]}});m.add(Ms(700,()=>{let g=je()<.5?-1:1,p=g*Q(300,640),v=Q(-146,-30);return[p,h(p,v)-1,v,1.2]},0,1,["#c9b45a","#b89a44","#d8c878","#a48a3e"]));let x=new Ge;W0(x,-300,300,-105);for(let g=0;g<9;g++){let p=new Ii(Q(9,24),0);p.translate((g%2?1:-1)*Q(310,520),Q(0,6),Q(-130,-60)),x.mete("chato",p,"#8a90a0",.6)}return x.cierra(i,0,m),m},n.tabla=(h,m)=>{let x=new ge,g=new Ge,p=9,v=[];for(let _=0;_<=p;_++)v.push([-h/2-3+(h+6)*_/p,(_%2?14:17)*(_===0||_===p?.55:1)]);for(let _=p;_>=0;_--)v.push([-h/2-3+(h+6)*_/p,-(_%2?16:13)*(_===0||_===p?.55:1)]);let b=Fe(Ln(v),12,{b:1.4,bs:1});b.rotateX(-Ne/2),b.translate(0,-13.5,0),g.mete("hielo",b,"#a9e0fa",.55);let y=Fe(Ln(v.map(_=>[_[0]*.985,_[1]*.94])),2.2,{b:.6,bs:1});y.rotateX(-Ne/2),y.translate(0,-2.6,0),g.mete("liso",y,"#ffffff",1);for(let _=0;_<8;_++){let S=new Un(Q(1.8,3.4),Q(9,22),5);S.rotateX(Ne),S.translate(-h*.42+h*.84*_/7,-20,8+Q(-3,5)),g.mete("hielo",S,"#d8f3ff")}return g.cierra(i,0,x),Br(i,x,h,.22),x},n}function W0(i,t,e,n=-58){i.caja("liso","#d2533a",22,28,13,t,14,n),i.caja("liso","#8a2f22",18,11,15,t,9,n+1),i.palo("liso","#5a8a5a",5,5,25,t,31,n,{rz:Ne/2,n:10});for(let r of[-1,1])i.palo("brillo","#cfd6e0",.9,.9,56,t+24+r*4,27,n-3,{rz:r*.13});let s=e;for(let r=0;r<4;r++)i.palo("liso","#6a4a34",1.8,1.8,30,s-42+r*28,14,n-8);for(let r of[10,20])i.palo("liso","#5a4a40",.5,.5,86,s,r,n-8,{rz:Ne/2});i.caja("liso","#e2604f",30,13,3,s-6,33,n-6,{rz:.06}),i.palo("liso","#5b3a27",1.6,1.6,34,s-6,16,n-9);for(let r=0;r<4;r++){let a=new Ye(Q(10,18),10,6,0,6.3,0,1.57);a.scale(1.6,.28,.8),a.translate(t+(e-t)*Q(.25,.75),0,n-6+Q(-6,6)),i.mete("liso",a,"#ffffff",.95)}}function Wx(i){Ys(173);let t=new qi(i),e=t.A,n={K:t},s=t.torres("torreN",1.5);for(let o=0;o<70;o++){let c=o/69,l=-3300+6600*c+Q(-20,20),f=o%3,d=(150+f*70)*(1+.7*Math.pow(Math.abs(Math.sin(c*9+1)),2))+Q(0,210)*(Math.abs(c-.5)>.07?1:.35),u=Q(60,120);t.torre(s,ln(["#5b4a9a","#6a3f8a","#43407e","#7a4a92"],o),u,d+260,60,l,-260,-2600-f*170,18),o%4===1&&e.palo("neon",o%8===1?"#ff3a9a":"#38d8ff",1.6,1.2,46,l,d+22,-2600-f*170)}let r=(o,c,l,f,d,u,h,m,x)=>{let g=Lt,p=86;t.muelle(o,c+18,l+34,150,g,["#e8a8b4","#d892a2","#f2bcc4"]);let v=c+p/2;e.caja("liso",d,l,f,p,o,g+f/2,c,{osc:.8});for(let _ of[-1,1])e.palo("liso",d,15,15,f-8,o+_*(l/2-4),g+(f-8)/2,v-10,{n:16,osc:.8}),e.palo("neon",h,1.3,1.3,f-14,o+_*(l/2+9),g+f/2,v-2);let b=26;e.caja("liso",u,b,f+44,16,o,g+(f+44)/2,v+3,{osc:.9});for(let _=0;_<3;_++)e.caja("liso",u,b-6-_*6,9,14-_*3,o,g+f+48+_*9,v+3);e.caja("neon",h,3,f+30,2,o-8,g+(f+30)/2+16,v+12),e.caja("neon",h,3,f+30,2,o+8,g+(f+30)/2+16,v+12);let y=Math.floor((f-62)/34);for(let _=0;_<y;_++){let S=g+66+_*34;for(let T of[-1,1]){let M=je()<.62,w=o+T*(l/4+5);e.caja(M?"luz":"brillo",M?ln(["#ffcf70","#ffb04a","#ffe2a0"],_+T+1):"#31407e",l*.26,17,3,w,S,v+.6,{osc:1}),e.caja("liso",u,2,17,3,w,S,v+2),e.caja("liso",u,l*.4,3.4,13,w-T*2,S+13,v+5)}}e.caja("liso",u,l+10,7,16,o,g+f,v-4),e.caja("luz","#ff9ec4",l-22,34,3,o,g+19,v+1,{osc:1});for(let _=0;_<5;_++)e.caja("liso",u,3,36,4,o-l/2+16+(l-32)*_/4,g+19,v+3);e.caja("neon",h,l+4,2.6,3,o,g+42,v+20),e.caja("liso",d,l+2,6,24,o,g+45.5,v+9),t.letrero(cn(m,l*.96,24,"#160f30",x,{borde:x}),l*.96,24,6,o,g+f-18,v+16,{e:1.5}),t.foco(o,g+f-14,v+30,x,1.5),t.foco(o,g+22,v+20,"#ff7ab0",.9)};r(-238,-372,150,176,"#f5a3b8","#ffe3e6","#38e8ff","MOTEL BUFFER","#5af0ff"),r(238,-372,150,196,"#ffd49a","#fff3da","#ff3aa0","RECONECTANDO","#ff6ac0"),r(-560,-430,136,140,"#96e6d6","#eafff8","#ff3aa0","SIN SE\xD1AL","#ff5ab8"),r(566,-430,136,158,"#c3b0f5","#f1eaff","#ffd23a","EL PIXEL","#ffe04a");for(let[o,c,l,f]of[[-128,-300,168,.24],[128,-296,182,-.22],[-372,-330,190,-.2],[374,-330,176,.2],[-690,-380,200,.2],[700,-380,190,-.2],[-455,-300,150,.3],[462,-300,158,-.3]])t.palmera(o,Lt-(Math.abs(o)<140?90:10),c,l+(Math.abs(o)<140?70:0),{cu:f,ve:["#1f6a5a","#2f8a6a","#174f4c"],tr:"#7a5068",tr2:"#603c54"});n.auto=t.suelta(o=>{o.caja("brillo","#f4f6ff",76,15,30,0,14,0,{punta:.97,osc:.9}),o.caja("brillo","#1c2440",46,14,27,-3,27,0,{punta:.8}),o.caja("brillo","#f4f6ff",36,2.4,23,-3,34.6,0),o.palo("brillo","#20243a",5,6,6,-3,39,0),o.palo("neon","#38e8ff",5.4,5.4,1.4,-3,40,0,{osc:1});for(let c of[-24,24])for(let l of[-14,14])o.palo("liso","#15131f",7.4,7.4,5,c,7.4,l,{rx:Ne/2,n:14});for(let c of[-9,9])o.caja("neon","#fff0c8",2,4,6,38,15,c,{osc:1}),o.caja("neon","#ff2a3a",2,4,6,-38,15,c,{osc:1})}),t.muelle(0,-470,1500,60,Lt-26,["#5a4a7a","#4e4070","#665488"]),t.letrero(cn("JACOB ONLY",74,20,"#1d2742","#ffe04a",{borde:"#ffe04a"}),74,20,4,0,Lt+34,-440,{e:1}),e.palo("liso","#3a3050",2.4,2.4,60,0,Lt+4,-442);for(let o=0;o<=8;o++){let c=-720+o*180;e.palo("liso","#4a4070",2.6,2,118,c,Lt+32,-505),e.bola("neon","#ffb0d8",6.5,c,Lt+94,-505,{osc:1})}for(let o of[-1,1])t.hilo([o*128,Lt+150,-292],[o*330,Lt+140,-300],18,9,["#ff6ac0","#5af0ff","#ffd23a"]);t.hilo([-128,Lt+150,-292],[128,Lt+158,-292],26,11,["#ff6ac0","#5af0ff","#ffd23a"]),t.cierra(),n.anima=(o,c,l,f,d)=>{let u=o*70%2100-1050;n.auto.position.set(u,Lt-25,-468),Math.random()<c*1.5&&f.nace({k:"pedazo",x:Q(-600,600),y:Q(60,300),z:-380,sx:Q(6,16),sy:2,vx:0,d:.12,c:Math.random()<.5?[.4,1.8,2.2]:[2.2,.4,1.4],a:.7})};let a=()=>i.tablaR=i.tablaR||Ya(256,256,(o,c,l)=>{o.fillStyle="#f0b4bc",o.fillRect(0,0,c,l);for(let f=0;f<l;f+=32){o.fillStyle=f/32%3===1?"#e29aa8":f/32%3===2?"#f6c6c8":"#ecabb5",o.fillRect(0,f,c,32),o.fillStyle="rgba(90,30,60,.55)",o.fillRect(0,f,c,3),o.fillStyle="rgba(255,255,255,.35)",o.fillRect(0,f+3,c,2);let d=f*53%c;o.fillStyle="rgba(90,30,60,.5)",o.fillRect(d,f,3,32),o.fillRect((d+130)%c,f,3,32);for(let u=0;u<6;u++)o.fillStyle="rgba(120,40,80,.10)",o.fillRect(Q(0,c),f+Q(6,28),Q(20,80),2)}},{r:.85});return n.isla=o=>Ss(i,o,{tapa:a(),uv:96,ca:["#fff","#fff"],liso:1,es:["#7a4a86","#5c3a78","#8e5a92","#4a2f68","#6a4282","#3a2658"],ro:["#6a4282","#5c3a78","#8e5a92"],ra:["#3a7a6a","#2c5a58"],pasto:0,props:(c,l,f,d,u,h)=>{c.caja("liso","#c97a90",d*2+4,9,4,0,-5,u+1.5),c.caja("neon","#ff3aa0",d*2+4,2,2,0,-11,u+2.5);for(let m of[-1,1])c.caja("liso","#c97a90",4,9,u-h,m*(d+1),-5,(u+h)/2),c.caja("neon","#38e8ff",2,2,u-h,m*(d+2.6),-11,(u+h)/2);X0(c,-d*.6,d*.62)}}),n.playa=()=>{let o=qs(a(),{uv:96,z0:-250}),c=new Ge;X0(c,-290,290,-110);for(let l=0;l<14;l++){let f=-650+l*100;c.palo("liso","#fff",2.2,2.2,30,f,15,-146),c.palo("neon",l%2?"#ff3aa0":"#38e8ff",2.6,2.6,2,f,31,-146,{osc:1})}return c.caja("liso","#fff",1320,3,4,0,27,-146),c.caja("liso","#fff",1320,2,3,0,15,-146),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new ge,f=new Ge,d=["#38e8ff","#ff3aa0","#ffd23a"][c%3],u=Fe(dn(o+4,28,10),7,{b:1.2});u.rotateX(-Ne/2),u.translate(0,-8.4,0),f.mete("brillo",u,"#2a1c50",.9);let h=Fe(dn(o,24,8),1,{});h.rotateX(-Ne/2),h.translate(0,-1.2,0),f.mete("brillo",h,["#ffc6d6","#bff3ea","#dccfff"][c%3],1),f.caja("neon",d,o-8,2.4,1.6,0,-4.4,16.2,{osc:1});for(let m=0;m<5;m++)f.caja("liso","#ffffff",o*.1,.6,22,-o*.36+m*o*.18,.05,0,{osc:1});return f.cierra(i,0,l),Br(i,l,o,.16),l},n}function X0(i,t,e,n=-60){pl(i,t-20,n,"#fff3ee","#ff5a9e");for(let c=0;c<6;c++)i.caja("liso",c%2?"#fff":"#38c8e0",5,2,26,t+30+c*5.4,12+Math.max(0,3-c)*4.4,n+4,{rz:c<3?-.7:0});i.caja("liso","#d8b0b8",34,2,2,t+44,8,n+16),i.caja("liso","#d8b0b8",34,2,2,t+44,8,n-8);let s=e,r="#ff6aa8",a=new fs(19,7.5,10,22);a.rotateX(Ne/2),a.translate(s,8,n),i.mete("brillo",a,r,.85);let o=new hi([[13,9,0],[23,26,0],[16,42,0],[22,55,0],[31,53,0]].map(c=>new z(s+c[0],c[1],n+c[2])));i.mete("brillo",new Xi(o,18,4.6,8),r,.9),i.bola("brillo",r,6.6,s+29,54,n,{}),i.bola("brillo","#2a1a28",4,s+37,51,n,{sx:1.4,sy:.8}),i.bola("brillo","#fff",1.8,s+31,57,n+5.4,{osc:1}),i.bola("brillo",r,9,s-19,17,n,{sx:.8,sy:1.2}),i.palo("liso","#5a5a72",1.6,1.6,64,s-62,32,n-6);for(let c=0;c<5;c++)i.palo("liso","#8a8aa4",.7,.7,30-c*4,s-62,44+c*5,n-6,{rz:Ne/2});i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:.785}),i.caja("liso","#ff4a5a",14,3,3,s-62,72,n-6,{rz:-.785})}function Xx(i){Ys(311);let t=new qi(i),e=t.A,n={K:t},s=t.torres("torreT",1.05),r=-330;for(let l of[-1,1])for(let f=0;f<13;f++){let d=-900-f*330,u=Q(330,640)+(f%3===1?200:0);t.torre(s,ln(["#a7aec6","#c2ab96","#8d99ba","#b69aa4","#d0c4b0"],f+(l>0?2:0)),Q(210,290),u-r,270,l*(560+Q(0,60)+f%2*30),r,d,17),f%2?e.caja("liso","#7a7f94",60,40,60,l*600,u+20,d):(e.palo("liso","#6a6f84",2.6,1.6,120,l*620,u+60,d),e.bola("neon","#ff3a2a",5,l*620,u+122,d,{osc:1}))}for(let l=0;l<24;l++){let f=(l-11.5)*250;Math.abs(f)<620||t.torre(s,ln(["#8d99ba","#a7aec6","#b69aa4"],l),Q(170,240),Q(420,900),200,f,r,-1700-l%3*260,17)}{let d=new We(24,44,690,4,1);d.rotateY(Ne/4),d.translate(0,r+690/2,-1750),e.mete("liso",d,"#fdf6e8",.86);let u=new Un(24,58,4);u.rotateY(Ne/4),u.translate(0,r+690+29,-1750),e.mete("liso",u,"#fff9ee",.95),e.caja("liso","#d8cbb4",130,16,130,0,r+8,-1750),e.caja("liso","#e8dcc6",100,14,100,0,r+22,-1750);for(let h=0;h<4;h++)e.caja("liso","#3a3448",5,9,3,(h-1.5)*0,r+690-40+h*0,-1730);for(let h=-3;h<=3;h++)h&&t.arbol(h*64,r,-1640,110,["#5a7a44","#6f8a4a","#4a6a3e"],{n:7})}let a=(l,f,d,u,h,m,x)=>{t.torre(s,h,d,u-r,120,l,r,f,15);let g=Lt,p=f+60;e.caja("liso","#2b2c3c",d+8,62,14,l,g+30,p+2);for(let v=0;v<4;v++)e.caja("luz",v===1?"#ffd9a0":"#ffc070",(d-28)/4-5,46,3,l-d/2+14+(v+.5)*(d-28)/4,g+27,p+9.6,{osc:1});e.caja("liso","#c8ccd8",d+20,6,34,l,g+62,p+14);for(let v of[-1,1])e.palo("liso","#c8ccd8",2.2,2.2,64,l+v*(d/2+4),g+30,p+27);e.caja("liso","#8a8c9c",d+44,9,66,l,g-4,p+16),e.caja("liso","#77798a",d+30,330,50,l,g-172,p+6),t.letrero(cn([m,x],d*.98,50,"#12131f",["#ffffff","#ffc23a"],{borde:"#3a3c52"}),d*.98,50,8,l,g+94,p+16,{e:1.15}),t.foco(l,g+92,p+30,"#ffc870",1.3)};a(-262,-420,206,330,"#94a2c4","TORRE SINERGIA","ATIENDE LA IA"),a(268,-420,206,390,"#cdb394","SALA DE REUNIONES","POD\xCDA SER UN MAIL"),a(-566,-500,210,470,"#c4a6a8","AFTER OFFICE","DESDE LAS 11 AM"),a(572,-500,210,420,"#a8a4c4","MEN\xDA EJECUTIVO","NO EJECUTA NADA");{e.caja("liso","#1a1b28",150,92,10,-262,214,-352);let u=[0,1].map(h=>cn(h?["TU LLAMADO","NOS IMPORTA"].map(m=>m):["ESPERE EN","L\xCDNEA\u2026"],140,82,h?"#1240c8":"#c8205a",["#fff","#ffe45a"]));n.pan=t.letrero(u[0],140,82,3,-262,214,-346,{e:1.5}),n.pc=u,t.foco(-262,214,-322,"#ff7ab0",.9)}for(let l of[-1,1])e.palo("liso","#2c2d3a",3,2.6,330,l*132,Lt-60,-330),e.caja("liso","#2c2d3a",60,4,4,l*106,Lt+104,-330),e.caja("liso","#20212c",13,34,10,l*80,Lt+92,-330),["#ff3a2a","#5a4a1a","#1a4a2a"].forEach((f,d)=>e.bola(d?"brillo":"neon",f,4,l*80,Lt+103-d*10.5,-324,{osc:1}));let o=(l,f)=>t.suelta(d=>{d.caja("brillo",l,60,14,26,0,12,0,{punta:.97}),d.caja("brillo","#1c2030",36,12,23,-2,24,0,{punta:.8}),d.caja("brillo",f?"#f2c230":l,28,2.4,20,-2,31,0),f&&d.caja("luz","#fff2b0",12,4,6,-2,34,0,{osc:1});for(let u of[-19,19])for(let h of[-12,12])d.palo("liso","#15131f",6.4,6.4,4.6,u,6.4,h,{rx:Ne/2,n:12});for(let u of[-8,8])d.caja("neon","#fff0c8",2,3.6,5,30,13,u,{osc:1}),d.caja("neon","#ff2a3a",2,3.6,5,-30,13,u,{osc:1})});n.autos=[["#1a1a22",1],["#d8dae4",0],["#1a1a22",1],["#b8323a",0],["#1a1a22",1],["#3a5a9a",0]].map(([l,f],d)=>({g:o(l,f),c:(d%2?1:-1)*(d<2?60:d<4?115:200),v:d%2?-190:170,f:d*560})),n.bondi=t.suelta(l=>{l.caja("brillo","#e23a34",150,42,38,0,32,0,{osc:.8}),l.caja("brillo","#f4ead8",150,8,38.4,0,46,0),l.caja("brillo","#f4ead8",146,5,36,0,56,0);for(let f=0;f<7;f++)l.caja("luz","#ffe0a0",15,15,39,-60+f*19,37,0,{osc:1});for(let f of[-48,46])for(let d of[-18,18])l.palo("liso","#15131f",9,9,5,f,9,d,{rx:Ne/2,n:14});l.caja("neon","#fff0c8",2,6,8,76,18,-12,{osc:1}),l.caja("neon","#fff0c8",2,6,8,76,18,12,{osc:1}),l.caja("luz","#ffb03a",3,9,28,75,50,0,{osc:1})}),t.cierra(),n.anima=(l,f,d,u,h)=>{let m=oe.mar.value-h;n.autos.forEach(v=>{let b=-420-(l*Math.abs(v.v)+v.f)%3e3;v.g.position.set(v.c,m,v.v>0?b:-3840-b),v.g.rotation.y=v.v>0?Ne/2:-Ne/2});let x=l*95%2600-1300;n.bondi.position.set(x,m,-620);let g=(l/2.6|0)%2,p=n.pan.material[4];n.k!==g&&(n.k=g,p.map=p.emissiveMap=n.pc[g]),p.emissiveIntensity=1.35+.25*Math.sin(l*31)*(Math.sin(l*3)>.8?1:0),Math.random()<f*2.4&&u.nace({k:"pedazo",no:1,x:Q(-500,500),y:Q(220,420),z:Q(-280,40),sx:4.6,sy:6,r:Q(0,6),vr:Q(-3,3),vx:Q(-26,26),vy:Q(-52,-28),d:6,c:[1,.98,.92],a:.95})};let c=()=>i.bald=i.bald||Ya(256,256,(l,f,d)=>{for(let u=0;u<4;u++)for(let h=0;h<4;h++){l.fillStyle=ln(["#b9b8c0","#a9a8b2","#c5c3c8","#b0aeb8"],h*3+u*5+h*u),l.fillRect(h*64,u*64,64,64),l.fillStyle="rgba(40,38,54,.55)",l.fillRect(h*64,u*64,64,3),l.fillRect(h*64,u*64,3,64),l.fillStyle="rgba(60,58,76,.28)";for(let m=1;m<4;m++)l.fillRect(h*64+4,u*64+m*16,58,2),l.fillRect(h*64+m*16,u*64+4,2,58);l.fillStyle="rgba(255,255,255,.22)",l.fillRect(h*64+3,u*64+3,60,2)}for(let u=0;u<26;u++)l.fillStyle="rgba(50,46,66,.14)",l.beginPath(),l.arc(Q(0,f),Q(0,d),Q(2,9),0,7),l.fill()},{r:.8});return n.isla=l=>Ss(i,l,{tapa:c(),uv:128,ca:["#fff","#fff"],liso:1,es:["#7d7a86","#6b6572","#8f8a92","#5a4c4c","#746a70","#4a3e42"],ro:["#8a8690","#6b6572","#9a949c"],ra:["#8a5a3a","#6a6f84"],pasto:0,props:(f,d,u,h,m,x)=>{let g=Math.round(h/14);for(let p=0;p<g;p++)f.caja("liso",p%2?"#f2c230":"#e8e6ea",h*2/g-1,10,5,-h+(p+.5)*h*2/g,-5,m+1);for(let p of[-1,1])f.caja("liso","#d8d6dc",5,10,m-x,p*(h+1),-5,(m+x)/2);for(let p=0;p<3;p++)f.palo("liso",p%2?"#5a7a8a":"#8a5a3a",6,6,h*Q(.3,.6),Q(-h*.4,h*.4),-34-p*17,m-3-p*5,{rz:Ne/2,n:10});Y0(f,-h*.62,h*.62)}}),n.playa=()=>{let l=qs(c(),{uv:128,z0:-300}),f=new Ge;Y0(f,-300,300,-108);for(let d=0;d<27;d++)f.caja("liso",d%2?"#f2c230":"#e8e6ea",50,8,8,-650+d*50,-1,-296);return f.cierra(i,0,l),l},n.tabla=(l,f)=>{let d=new ge,u=new Ge;u.caja("brillo","#c9ccd8",l+4,3,28,0,-1.5,0,{osc:.95});for(let h=0;h<Math.round(l/9);h++)u.caja("liso",h%2?"#1d1d26":"#f2c230",l/Math.round(l/9),7,3,-l/2+(h+.5)*l/Math.round(l/9),-6,14,{osc:1});u.caja("liso","#5a5e70",l,5,22,0,-6,-1);for(let h of[-l*.36,l*.36])u.caja("liso","#e2604f",10,9,30,h,-7,0),u.palo("liso","#8a8fa4",1.4,1.4,52,h,26,-13);return u.caja("liso","#8a8fa4",l*.72,2,2,0,30,-13),u.caja("liso","#8a8fa4",l*.72,2,2,0,50,-13),u.palo("brillo","#4a90c8",5,6,11,l*.24,5.5,-8),u.cierra(i,0,d),Br(i,d,l,.12),d},n}function Y0(i,t,e,n=-60){i.palo("liso","#22222e",2,2,16,t,12,n);for(let s=0;s<5;s++){let r=s*1.257;i.caja("liso","#22222e",15,2.4,3,t+Math.cos(r)*7,3.4,n+Math.sin(r)*7,{ry:-r}),i.bola("liso","#111",2.4,t+Math.cos(r)*14,2.4,n+Math.sin(r)*14,{n:8,m:6})}i.caja("liso","#3a62c8",25,5,24,t,22,n),i.caja("liso","#3a62c8",4,30,22,t-12,40,n,{rz:.12}),i.palo("liso","#2f6a4a",9,11,26,e,13,n,{n:14}),i.palo("liso","#24543a",12,12,3,e,27,n,{n:14});for(let s=0;s<4;s++)i.caja("liso","#fff",6,7,1,e-6+s*4,31+Q(0,4),n+Q(-3,3),{rz:Q(-.6,.6)});i.palo("liso","#2c2d3a",2.6,2,124,e+34,62,n-10),i.caja("liso","#2c2d3a",26,3,3,e+24,124,n-10),i.caja("luz","#ffe0a0",16,3,7,e+18,121,n-10,{osc:1}),i.caja("liso","#6a3f2a",24,17,8,t+36,8.5,n+6),i.caja("liso","#d8a83a",5,3,9,t+36,14,n+6.4),i.caja("liso","#4a2a1c",9,2.4,3,t+36,19,n+6)}function Yx(i,t){Ys(433);let e=new qi(i),n=e.A,s={K:e},r=(u,h,m,x)=>{let g=document.createElement("canvas");g.width=m,g.height=x,g.getContext("2d").drawImage(t,u,h,m,x,0,0,m,x);let p=new Hi(g);return p.colorSpace=nn,p.magFilter=Ke,p.anisotropy=4,p},a=(u,h,m,x,g,p,v=.1)=>{let b=new $t(new Ze(h,m),new Se({map:u,roughness:.85,alphaTest:.5,emissive:"#fff",emissiveMap:u,emissiveIntensity:v}));return b.position.set(x,g+m/2,p),b.receiveShadow=!0,b.layers.set(1),e.F.add(b),b},o=(u,h,m,x,g="#cbb89a")=>{n.caja("liso",g,m,12,x,u,Lt-6,h),n.caja("liso","#8a7a68",m-6,7,x-6,u,Lt-15,h);for(let p=0;p<5;p++){let v=new Un(m*(.5-p*.055),70+p*22,7,1);v.rotateX(Ne),v.scale(1,1,x/m),v.translate(u+(p-2)*m*.1,Lt-48-p*9,h),n.mete("chato",v,ln(["#9a7a5e","#b08c6a","#86684f"],p),.5)}for(let p=0;p<12;p++)n.palo("liso","#5a7a3e",1.4,.4,Q(18,54),u+Q(-m/2,m/2),Lt-26,h+x/2-4,{rz:Q(-.2,.2),n:5})},c=.6;s.casa=1;{let x=320*c*1;o(-262,-358,350,190);let g=r(0,80,496,520);a(g,300,314,-262,Lt,-328,.12),n.caja("liso","#1f6fd0",270,236,80,-272,Lt+118,-370),n.caja("liso","#1a5ab8",274,8,86,-272,Lt+240,-370);for(let p of[-34,30])ja(n,-262+p,Lt,-310,1.4,["#4a8a4a","#6aa85a","#3a7040"],"#e8e4da");e.foco(-262,Lt+60,-312,"#ffc070",.5)}{o(268,-358,300,190);let m=r(655,150,345,450);a(m,240,313,268,Lt,-328,.12),n.caja("liso","#c9714c",226,262,80,268,Lt+131,-370);for(let x=0;x<10;x++)n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,3,40,182+x*19,Lt+112,-310,{rx:.42}),n.caja("liso",x%2?"#fff6e4":"#2f6a4a",19,9,2,182+x*19,Lt+99,-292);for(let[x,g]of[[-70,"#e2604f"],[-16,"#f0b43a"]]){n.palo("liso","#2a2430",1.4,1.4,28,268+x,Lt+14,-288),n.palo("brillo","#fff6e4",15,15,2.4,268+x,Lt+29,-288,{n:16});for(let p of[-1,1])n.caja("liso",g,14,18,3,268+x+p*22,Lt+9,-288)}ja(n,340,Lt,-296,1.5,["#4a8a4a","#6aa85a","#3a7040"]),e.foco(248,Lt+60,-302,"#ffc878",.7),s.vapor=[198,Lt+38,-288]}let l=["#9a7ad8","#b294ea","#8462c4","#c8aef2"];for(let[u,h,m]of[[-92,-420,230],[96,-440,250],[-470,-360,210],[462,-366,220]])Math.abs(u)<100?o(u,h,120,110,"#b8a68a"):o(u,h,150,120,"#b8a68a"),e.arbol(u,Lt,h,m,l,{n:12,an:1.15});for(let u of[-430,-88,84,430])n.palo("liso","#26382e",3,2.2,150,u,Lt+75,-292),n.bola("luz","#fff0c8",8,u,Lt+156,-292,{osc:1,sy:1.2}),n.palo("liso","#26382e",7,3,6,u,Lt+166,-292);e.hilo([-430,Lt+148,-292],[-88,Lt+148,-292],24,14,["#ffd98a"]),e.hilo([-88,Lt+148,-292],[84,Lt+148,-292],16,8,["#ffd98a"]),e.hilo([84,Lt+148,-292],[430,Lt+148,-292],24,14,["#ffd98a"]);let f=["#e8a24e","#d8695a","#6fb3c8","#f0d27a","#a8c878","#c98ab0","#f3ead8"];for(let u=0;u<26;u++){let h=u%3,m=-1900+u*152+Q(-30,30),x=-1100-h*420,g=Q(110,170),p=Q(120,250),v=-60+h*46+Q(-20,20);if(Math.abs(m)<170&&h<1)continue;let b=ln(f,u*3+h);n.caja("liso",b,g,p,90,m,v+p/2,x,{osc:.85});for(let _=0;_<3;_++)for(let S=0;S<Math.floor(p/46);S++)n.caja("liso","#fff",22,28,3,m+(_-1)*g*.29,v+28+S*46,x+45),n.caja("brillo","#4a6a8a",16,22,3,m+(_-1)*g*.29,v+28+S*46,x+46.5,{osc:1});if(n.caja("liso","#fff6e4",g+8,8,96,m,v+p,x),u%2)n.palo("liso","#4a90b8",16,16,30,m+g*.2,v+p+22,x,{n:12});else for(let _=0;_<4;_++)n.bola("chato",ln(["#5a9a4a","#7ab85a"],_),Q(12,20),m-g*.3+_*g*.2,v+p+12,x,{n:7,m:5});let y=new Un(g*.66,130,7);y.rotateX(Ne),y.scale(1,1,.6),y.translate(m,v-64,x),n.mete("chato",y,"#a08468",.5)}s.globo=e.suelta(u=>{for(let h=0;h<12;h++){let m=new Ye(60,4,14,h*Ne/6,Ne/6);m.scale(1,1.12,1),m.translate(0,120,0),u.mete("liso",m,ln(["#e2604f","#fff3dc","#2f8fae"],h),.85)}u.caja("liso","#8a5a34",26,20,26,0,22,0);for(let h of[-1,1])for(let m of[-1,1])u.palo("liso","#3a2a20",.7,.7,44,h*14,50,m*14)}),e.cierra(),s.anima=(u,h,m,x,g)=>{s.globo.position.set(u*9%1800-900,230+Math.sin(u*.4)*16,-980),s.globo.rotation.y=u*.1,Math.random()<h*5&&x.nace({k:"pedazo",no:1,x:Q(-480,480),y:Q(180,330),z:Q(-330,60),sx:2.6,sy:2,r:Q(0,6),vr:Q(-4,4),vx:Q(6,34),vy:Q(-42,-20),d:6,c:[.42,.28,.82],a:.95}),Math.random()<h*2&&x.nace({k:"humo",no:1,x:s.vapor[0],y:s.vapor[1]+g,z:s.vapor[2],sx:4,cr:2,vy:14,d:1.6,c:[1,.75,.55],a:.35})};let d=()=>i.ado=i.ado||Ya(256,256,(u,h,m)=>{u.fillStyle="#8a7c70",u.fillRect(0,0,h,m);for(let x=0;x<8;x++)for(let g=-1;g<6;g++){let p=g*48+x%2*24;u.fillStyle=ln(["#d9c7a8","#cbb797","#e3d4b8","#c2ad8f","#d2bd9e"],g*3+x*7+8),u.beginPath(),u.roundRect(p+2,x*32+2,44,28,5),u.fill(),u.fillStyle="rgba(255,255,255,.28)",u.fillRect(p+6,x*32+4,34,3),u.fillStyle="rgba(80,54,40,.16)",u.fillRect(p+6,x*32+25,34,4)}},{r:.88});return s.isla=u=>Ss(i,u,{tapa:d(),uv:110,ca:["#fff","#fff"],liso:1,es:["#c08a62","#a87450","#d09a70","#94623f","#b57e58","#7a4e36"],ro:["#c8a078","#b0855f","#d8b48c"],ra:["#6d5a3a","#5a7a3e"],pc:["#6aa84a","#8ac05a","#4f8a3e","#a8c86a"],pasto:.5,props:(h,m,x,g,p,v)=>{let b=Math.round(g/16);for(let y=0;y<b;y++)h.caja("liso",y%3?"#e6d8bc":"#f0c43a",g*2/b-1,9,5,-g+(y+.5)*g*2/b,-4.5,p+1);for(let y of[-1,1])h.caja("liso","#e6d8bc",5,9,p-v,y*(g+1),-4.5,(p+v)/2);j0(h,-g*.6,g*.62)}}),s.playa=()=>{let u=qs(d(),{uv:110,z0:-330}),h=new Ge;j0(h,-300,300,-106);for(let m of[-430,430])ja(h,m,0,-100,2,["#4a8a4a","#6aa85a","#3a7040"]);return h.cierra(i,0,u),u},s.tabla=(u,h)=>{let m=new ge,x=new Ge,g=["#ffcf3a","#2f7fd8","#d8785a"][h%3];x.caja("liso","#f7f0e2",u+4,4,28,0,-2,0,{osc:.95}),x.caja("liso",g,u,8,24,0,-8,0);for(let p=0;p<Math.round(u/14);p++){let v=new hs(Q(4.5,7.5),0);if(v.translate(-u*.46+p*14,-9+Q(-6,1),14+Q(0,3)),x.mete("chato",v,ln(["#4a9a4a","#6ab85a","#d86aa8","#3a7a40"],p),.65),p%2){let b=Q(12,30);x.palo("chato","#5aa04a",1.6,.5,b,-u*.46+p*14,-12-b/2,15,{n:5})}}for(let p of[-u*.36,u*.36])x.caja("liso","#f7f0e2",7,12,22,p,-13,-2,{punta:1});return x.cierra(i,0,m),Br(i,m,u,.14),m},s}function j0(i,t,e,n=-60){Vx(i,t,n,"#d8574a"),pl(i,t-2,n-8,"#fff6e4","#2f7a5a",4,1);let s=e,r=15;for(let o of[-17,17]){let c=new fs(13.5,1.5,6,20);c.translate(s+o,r,n),i.mete("liso",c,"#1d1b26"),i.palo("liso","#c8ccd8",2,2,3,s+o,r,n,{rx:Ne/2})}let a=(o,c,l="#e2604f",f=1.5)=>{let d=c[0]-o[0],u=c[1]-o[1],h=Math.hypot(d,u);i.palo("brillo",l,f,f,h,s+(o[0]+c[0])/2,(o[1]+c[1])/2,n,{rz:-Math.atan2(d,u)})};a([-17,15],[-6,34]),a([-6,34],[12,33]),a([12,33],[-1,14]),a([-1,14],[-6,34]),a([-17,15],[-1,14]),a([12,37],[17,15]),i.caja("liso","#3a2418",13,3,6,s-8,38,n),i.caja("liso","#3a2418",3,2.4,20,s+11,41,n),i.caja("liso","#a87848",15,10,13,s+20,37,n),ja(i,s-50,0,n-6,1.25,["#4a8a4a","#6aa85a","#d86aa8"]),ja(i,s+48,0,n-4,1,["#5a9a4a","#7ab85a","#f0c45a"],"#3f7fae")}function jx(i,t,e){let n=t.t,s=t.w||158,r=26+n.length*21+(t.q?14:0),a=new ge,o=new Ge,c=t.mio?"#178a66":"#25463f",l=dn(s,r,11),f=Fe(l,12,{b:2.2,bs:2});f.translate(0,0,-12),o.mete("brillo",f,c,.8);let d=Ln(t.mio?[[s/2-10,r/2],[s/2+17,r/2+1],[s/2-3,r/2-20]]:[[-s/2+10,r/2],[-s/2-17,r/2+1],[-s/2+3,r/2-20]]),u=Fe(d,10,{b:1});u.translate(0,0,-11),o.mete("brillo",u,c,.9),o.cierra(i.M,t.cap===void 0?1:t.cap,a);let h=js(s*4,r*4,(x,g,p)=>{x.fillStyle=c,x.fillRect(0,0,g,p),x.textBaseline="middle",x.textAlign="left";let v=30;if(t.q?(x.font='62px "Jersey 10"',x.fillStyle=t.c,x.fillText(t.q,34,v+8),v+=66):v+=16,n.forEach((b,y)=>{let _=84;x.font=_+'px "Jersey 10"';let S=x.measureText(b).width;S>g-68&&(_*=(g-68)/S),x.font=_+'px "Jersey 10"',x.fillStyle="#f4fffa",x.fillText(b,34,v+y*84+20)}),t.mio){x.strokeStyle="#5ad8ff",x.lineWidth=9;for(let b of[0,22])x.beginPath(),x.moveTo(g-104+b,p-40),x.lineTo(g-90+b,p-25),x.lineTo(g-60+b,p-58),x.stroke()}}),m=new $t(new Ze(s-6,r-5),new Se({map:h,emissive:"#fff",emissiveMap:h,emissiveIntensity:.62,roughness:.5}));return m.position.z=2.7,m.layers.set(t.cap===void 0?1:t.cap),a.add(m),(e||i.F).add(a),a.userData={h:r},a}function qx(i){Ys(599);let t=new qi(i),e=t.A,n={K:t,g:[]},s={nacho:"#ff9a4a",agus:"#8fb8ff",benja:"#5ae0a8",alfre:"#ffd23a",juanse:"#ffb86a",mateo:"#8fe0ff"},r=[[-236,112,-330,1,"Nacho","nacho",["CHAPA ES MEJOR","QUE VENECIA"],0],[238,128,-340,1.02,"Alfre","alfre",["AGARR\xC1 LA BICI.","APUNT\xC1 AL NORTE."],0],[0,214,-470,1.12,"Benja","benja",["LA VIDA ES","UNA REUNI\xD3N"],0],[-560,70,-420,1.2,"Mateo","mateo",["\xBFESTAR\xCDAN PARA","IR A RODAR?"],0],[560,84,-420,1.15,"Juanse","juanse",["ALINEANDO MESAS"],1],[-540,240,-520,1.2,"Agus","agus",["RIDERS SIEMPRE","EN EL CORA"],0],[548,246,-520,1.2,"Agus","agus",["BRASIL 2027"],1],[-256,-4,-360,1.05,"Nacho","nacho",["ME BA\xD1O Y VOY"],1],[262,14,-372,1.05,"Benja","benja",["C\xC1GUENSE A PI\xD1AS","DE UNA VEZ"],0]];for(let[o,c,l,f,d,u,h,m]of r){let x=jx(t,{q:d,c:s[u],t:h,mio:m,w:h[0].length>13?172:156});x.position.set(o,c,l),x.scale.setScalar(f),x.rotation.y=-o*55e-5,n.g.push({G:x,y:c,f:je()*6})}for(let o=0;o<54;o++){let c=o%2?1:-1,l=c*Q(260,2300),f=Q(-160,900),d=-Q(900,3200),u=Q(130,330),h=Q(56,110),m=je()<.4,x=Fe(dn(u,h,18),16,{b:2,bs:1});x.translate(l,f,d),e.mete("brillo",x,m?"#14674f":"#1c3a36",.6);for(let g=0;g<2;g++)e.caja("luz",m?"#4fd8a8":"#4a8a80",u*Q(.4,.75),7,2,l-u*.08,f+10-g*22,d+20,{osc:1})}for(let[o,c,l,f]of[[-300,196,-430,"OCT 2022"],[318,206,-440,"2024"],[0,136,-520,"HOY"]]){let d=Fe(dn(92,26,12),8,{b:1.4});d.translate(o,c,l),e.mete("brillo",d,"#0c211e"),t.letrero(cn(f,84,20,"#0c211e","#a8f0dc"),84,20,1,o,c,l+9.6,{e:.8,canto:"#0c211e"})}n.esc=t.suelta(o=>{let c=Fe(dn(128,54,24),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#25463f")}),n.esc.position.set(0,52,-430),n.pun=[-28,0,28].map(o=>{let c=new $t(new Ye(8.5,14,10),new Qe({color:new Vt(.55,2.2,1.7),toneMapped:!1}));return c.position.set(o,0,6),c.layers.set(1),n.esc.add(c),c}),t.letrero(cn("ALGUIEN EST\xC1 ESCRIBIENDO",170,18,"#06201d","#7af0d0"),170,18,1,0,10,-430,{e:1,canto:"#06201d"}),n.aud=t.suelta(o=>{let c=Fe(dn(230,52,16),12,{b:2.2});c.translate(0,0,-12),o.mete("brillo",c,"#178a66");let l=Fe(Ln([[-96,-12],[-96,12],[-76,0]]),4);o.mete("luz",l,"#eafff6",1)}),n.aud.position.set(0,318,-620);{let c=new Wn(new on(3.6,1,4),new Qe({color:new Vt(.5,2.1,2.4),toneMapped:!1}),26);c.layers.set(1),c.frustumCulled=!1,n.aud.add(c),n.bar=c}t.foco(-236,112,-300,"#5affc8",.8),t.foco(238,128,-300,"#5affc8",.8),t.foco(0,52,-400,"#9affe0",1),t.cierra(),n.anima=(o,c,l,f,d)=>{let u=l.fiesta||0;for(let h of n.g)h.G.position.y=h.y+Math.sin(o*.8+h.f)*5+Math.abs(Math.sin(o*8+h.f))*10*u,h.G.rotation.z=Math.sin(o*.6+h.f)*.018;n.pun.forEach((h,m)=>{h.position.y=Math.max(0,Math.sin(o*5-m*.9))*11-2}),n.esc.position.y=52+Math.sin(o*.9)*4,n.aud.position.y=318+Math.sin(o*.7)*6;for(let h=0;h<26;h++){let m=6+Math.abs(Math.sin(h*1.7)*Math.cos(h*.6+o*(2+u*6))*28);n.bar.setMatrixAt(h,J0.compose(K0.set(-58+h*6.3,0,5),$0.identity(),Q0.set(1,m,1)))}n.bar.instanceMatrix.needsUpdate=!0,Math.random()<c*8&&f.nace({k:"pedazo",x:Q(-600,600),y:Q(-120,60),z:Q(-400,40),sx:Q(1.4,3),vy:Q(24,70),d:4,fa:"cola",c:Math.random()<.3?[.4,1.7,2.2]:[.25,1.7,1.2],a:.7})};let a=()=>i.lad=i.lad||Ya(256,256,(o,c,l)=>{o.fillStyle="#0d3f36",o.fillRect(0,0,c,l);for(let f=0;f<4;f++)for(let d=-1;d<3;d++){let u=d*128+f%2*64;o.fillStyle=ln(["#1f7a62","#1a6b57","#24866c","#17604e"],d*2+f*3+4),o.beginPath(),o.roundRect(u+4,f*64+4,120,56,10),o.fill(),o.fillStyle="rgba(255,255,255,.12)",o.fillRect(u+14,f*64+7,100,4),o.strokeStyle="rgba(120,225,255,.75)",o.lineWidth=5;for(let h of[0,11])o.beginPath(),o.moveTo(u+82+h,f*64+38),o.lineTo(u+89+h,f*64+46),o.lineTo(u+104+h,f*64+28),o.stroke()}},{r:.8});return n.isla=o=>Ss(i,o,{tapa:a(),uv:120,ca:["#fff","#fff"],liso:1,es:["#1c5a4c","#144438","#237060","#0f342c","#1a5044","#0a2620"],ro:["#1f7a62","#17604e","#2a9478"],sinraiz:1,pasto:0,props:(c,l,f,d,u,h)=>{c.caja("neon","#2affb8",d*2+4,1.8,2,0,-3,u+2);for(let m of[-1,1])c.caja("neon","#2affb8",2,1.8,u-h,m*(d+2),-3,(u+h)/2);for(let m=0;m<7;m++){let x=Q(-d*.75,d*.75),g=Q(24,46),p=Fe(dn(g,14,5),6,{b:.8,bs:1});p.translate(x,-Q(20,62),u-2-Math.abs(x)*.05),c.mete("brillo",p,m%2?"#1f9a74":"#2c5a50",.8)}q0(c,-d*.62,d*.62)}}),n.playa=()=>{let o=qs(a(),{uv:120,z0:-270}),c=new Ge;return q0(c,-300,300,-108),c.caja("neon","#2affb8",2600,2,3,0,0,-268),c.cierra(i,0,o),o},n.tabla=(o,c)=>{let l=new ge,f=new Ge,d=c%2,u=["#25564c","#178a66","#2c5a78"][c%3],h=Fe(dn(o+2,26,9),9,{b:1.4});h.rotateX(-Ne/2),h.translate(0,-10.5,0),f.mete("brillo",h,u,.95);let m=Fe(Ln(d?[[o/2-16,0],[o/2+8,0],[o/2-6,-20]]:[[-o/2+16,0],[-o/2-8,0],[-o/2+6,-20]]),14,{b:1});m.translate(0,-8,-7),f.mete("brillo",m,u,.95),f.caja("neon","#2affb8",o-14,1.4,1.4,0,-9.4,14.6,{osc:1});for(let x=0;x<3;x++)f.caja("luz","#d8fff0",x===2?o*.2:o*.5,.5,3,x===2?-o*.28:-o*.13,.1,-7+x*7,{osc:1});return f.cierra(i,0,l),Br(i,l,o,.05),l},n}function q0(i,t,e,n=-58){let s=Fe(dn(44,84,7),7,{b:1.4});s.rotateY(.32),s.translate(t,46,n),i.mete("brillo",s,"#12141c");let r=Fe(dn(38,74,4),1,{});r.rotateY(.32),r.translate(t+3,46,n+8),i.mete("luz",r,"#2fae88",1);for(let a=0;a<4;a++){let o=Fe(dn(a%2?20:25,9,3),1,{});o.translate(a%2?6:-5,26-a*14,0),o.rotateY(.32),o.translate(t+3.6,46,n+9.4),i.mete("luz",o,a%2?"#c8ffe8":"#0f4438",1)}i.caja("brillo","#1b2430",34,48,24,e,24,n);for(let[a,o]of[[33,7],[15,12]])i.palo("brillo","#3affc0",o+1.6,o+1.6,2,e,a,n+12.4,{rx:Ne/2,n:20}),i.palo("liso","#0c1016",o,o*.5,3,e,a,n+13,{rx:Ne/2,n:20});for(let a=0;a<3;a++){let o=Fe(dn(38-a*5,12,5),14,{b:1});o.translate(e+46-a*2,8+a*14,n-6),i.mete("brillo",o,a%2?"#25564c":"#178a66")}}function Z0(i){Ys(727);let t=new qi(i),e=t.A,n={K:t},s=["#3a7a4e","#4c9058","#2f6644","#63a060"],r=(o,c,l,f,d=1)=>{let u=[];for(let _=0;_<=14;_++){let S=_/14;u.push(new pt(l*Math.pow(Math.max(0,Math.cos(S*1.5707)),.62*d)+.1,f*Math.sin(S*1.5708)))}let h=new zs(u,22),m=h.attributes.position;for(let _=0;_<m.count;_++){let S=1+.09*Math.sin(m.getX(_)*.016+c)+.07*Math.sin(m.getZ(_)*.021+o)+.05*Math.sin(m.getY(_)*.03);m.setX(_,m.getX(_)*S),m.setZ(_,m.getZ(_)*S*.7)}let x=h.toNonIndexed();x.computeVertexNormals();let g=x.attributes.position,p=x.attributes.normal,v=[],b=new Vt;for(let _=0;_<g.count;_+=3){let S=p.getY(_),T=g.getY(_),M=Math.sin(g.getX(_)*.021+T*.013)+Math.sin(g.getZ(_)*.03+T*.02);b.set(S<.2&&T>f*.3?M>0?"#8f7d78":"#7c6c6c":M>.7?"#58985a":M<-.6?"#33704a":"#43854f"),b.lerp($n("#d8a4a0"),Math.min(.3,-c/13e3));for(let w=0;w<3;w++)v.push(b.r,b.g,b.b)}x.setAttribute("color",new Nt(v,3)),x.translate(o,-60,c);let y=new $t(x,i.cerro=i.cerro||new Se({vertexColors:!0,flatShading:!0,roughness:1,side:Te}));y.layers.set(1),t.F.add(y)};r(-560,-2700,230,640,1.3),r(-930,-2900,420,360),r(-250,-2850,260,250),r(760,-3e3,330,470,1.2),r(1250,-3100,560,620),r(420,-3200,280,240),r(-1600,-2700,620,720),r(1900,-2600,600,560),r(-2500,-3200,700,520);{let o=["#ff8a5a","#ffd23a","#4ac0b0","#ff5a7a","#6a9af0","#f7f0e0","#9ad05a"],c=(l,f)=>{let d=new Ye(330,30,12,0,6.3,0,1.57);d.scale(1.15,.62,.6),d.translate(l,Lt-60,f),e.mete("chato",d,"#4c8a50",.6);let u=new We(376,350,300,26,3);u.scale(1,1,.6),u.translate(l,Lt-208,f),e.mete("chato",u,"#a8764a",.55)};c(-720,-620),c(730,-620);for(let l of[-1,1])for(let f=0;f<4;f++)for(let d=0;d<7-f;d++){let u=(d-(6-f)/2)*62,h=l*725+u+Q(-8,8),m=Lt+18+f*44-Math.abs(u)*.18,x=-470-f*52,g=Q(44,58),p=Q(34,46);e.caja("liso",ln(o,d*3+f*2+(l>0?1:0)),g,p,44,h,m+p/2,x),e.caja("liso",ln(["#b5523a","#8a4a3a"],d+f),g+6,4,50,h,m+p+2,x),e.caja(je()<.55?"luz":"brillo",je()<.55?"#ffd27a":"#34507a",11,13,3,h-g*.2,m+p*.5,x+22,{osc:1}),e.caja("liso","#4a2a22",10,22,3,h+g*.22,m+11,x+22)}}{let l=Lt;t.muelle(-240,-337,212,150,l),t.tablado(-240,-363,150,62,70,"#e8b04a",l,"#7a4a2a"),e.caja("liso","#3a2418",120,34,4,-240,l+42,-327),e.caja("tabla","#b5683a",160,8,34,-240,l+27,-313);for(let f=0;f<9;f++)e.palo("brillo",ln(["#4aa06a","#e2604f","#f0c43a","#fff3dc"],f),2.6,2.2,13,-292+f*13,l+38,-323,{n:8});for(let f=0;f<3;f++)e.bola("brillo","#58a840",7,-210+f*14,l+37,-307,{n:10,m:8}),e.palo("liso","#fff",.8,.8,11,-208+f*14,l+47,-307,{rz:-.3});for(let f=0;f<4;f++)for(let d=0;d<20;d++){let u=new Un(8,30,4);u.translate(-335+d*10+f%2*5,l+73+f*13,-301-f*22),e.mete("chato",u,ln(["#c9a050","#b58a3e","#dcb868"],d+f),.6)}e.caja("liso","#a87a3a",196,6,90,-240,l+84,-345);for(let f of[-1,1])e.palo("liso","#7a4a2a",4,4,76,-240+f*88,l+38,-303);t.letrero(cn("LLEGARON LOS SEIS",150,27,"#137a4a","#ffe45a",{borde:"#ffe45a"}),150,27,7,-240,l+116,-309,{e:.6}),t.foco(-240,l+50,-295,"#ffc060",1),n.som=1,pl(e,-112,-293,"#ffe45a","#1f9a5a",l,.9)}{let l=Lt;t.muelle(240,-337,212,150,l);for(let f of[-1,1]){e.palo("liso","#fff3dc",7,6,132,240+f*86,l+66,-325,{n:12});for(let d=0;d<4;d++)e.palo("liso","#1f9a5a",7.4,7.2,14,240+f*86,l+18+d*32,-325,{n:12})}t.letrero(cn(["BRASIL","2027"],196,64,"#1f9a5a",["#ffe45a","#ffffff"],{borde:"#ffe45a"}),196,64,10,240,l+134,-323,{e:.75}),t.foco(240,l+132,-305,"#ffe060",1.1),["#e2604f","#2f8fae","#f0b43a","#6a4aa8","#3a9a6a","#e8e0d0"].forEach((f,d)=>{let u=178+d*25,h=30+d%3*8;e.caja("brillo",f,19,h,12,u,l+h/2+3,-301),e.caja("liso","#2a2230",2,14,2,u-5,l+h+9,-303),e.caja("liso","#2a2230",2,14,2,u+5,l+h+9,-303),e.caja("liso","#2a2230",12,2,2,u,l+h+16,-303)})}for(let[o,c,l,f]of[[-116,-312,250,.3],[118,-316,268,-.28],[-392,-340,200,-.3],[388,-340,210,.26],[-500,-400,230,.24],[505,-400,220,-.22],[-880,-440,240,.2],[885,-440,240,-.2]])t.palmera(o,Lt-(Math.abs(o)<130?96:12),c,l,{cu:f});t.hilo([-116,Lt+130,-306],[118,Lt+140,-306],26,12,["#ffe45a","#4affa0","#6ab8ff"]);{let o=["#1f9a5a","#ffe45a","#2f6ae0"];for(let c of[-1,1]){let l=t.hilo([c*118,Lt+124,-306],[c*330,Lt+118,-300],18,16);for(let f=1;f<16;f++){let d=Fe(Ln([[-6,0],[6,0],[0,-13]]),1);d.translate(l[f].x,l[f].y,l[f].z),e.mete("doble",d,o[f%3],1)}}}n.bar=[["#e2604f","#ffe45a"],["#2f8fae","#fff3dc"],["#6a4aa8","#4affa0"]].map((o,c)=>t.suelta(l=>{l.mete("doble",new Wi(Ln([[0,24],[16,4],[0,0]])),o[0],1),l.mete("doble",new Wi(Ln([[0,24],[-16,4],[0,0]])),o[1],1),l.mete("doble",new Wi(Ln([[16,4],[0,-26],[0,0]])),o[1],1),l.mete("doble",new Wi(Ln([[-16,4],[0,-26],[0,0]])),o[0],1);for(let f=0;f<5;f++)l.caja("liso",o[f%2],7,3,1,Math.sin(f)*4,-36-f*12,0,{rz:.4,osc:1})})),n.jan=[[-380,-1300,"#fff3dc"],[340,-1500,"#ffe45a"],[60,-1900,"#e2604f"]].map(([o,c,l])=>{let f=t.suelta(d=>{d.caja("liso","#8a5a34",70,7,20,0,4,0),d.palo("liso","#5b3a27",1.8,1.4,110,-6,58,0),d.mete("doble",new Wi(Ln([[-4,14],[-4,112],[52,22]])),l,1)});return f.position.set(o,0,c),f.scale.setScalar(1.5),f});{let o=new de;o.setAttribute("position",new Nt([0,0,6,0,0,-8,22,2,-2,0,0,-8,0,0,6,-22,2,-2,0,0,-8,3,0,-24,-3,0,-24],3)),o.computeVertexNormals();let c=new Qe({color:"#fff",side:Te});c.onBeforeCompile=f=>{f.uniforms.uT=oe.t,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.x)*.7*sin(uT*11.+instanceMatrix[3].x*.02);`)};let l=new Wn(o,c,8);for(let f=0;f<8;f++)l.setColorAt(f,$n(ln(["#d8322a","#1f9a5a","#2f6ae0","#f0b43a"],f)));l.layers.set(1),l.frustumCulled=!1,t.F.add(l),n.lor=l}t.cierra(),n.anima=(o,c,l,f,d)=>{n.bar.forEach((u,h)=>{u.position.set(-430+h*430+Math.sin(o*.5+h*2)*46,300+Math.sin(o*.8+h)*24-(h===1?-40:0),-640),u.rotation.z=Math.sin(o*1.3+h)*.25,u.scale.setScalar(1.6)}),n.jan.forEach((u,h)=>{u.position.y=oe.mar.value-d+3+Math.sin(o*.9+h*2)*3,u.rotation.z=Math.sin(o*.8+h)*.04,u.position.x=[-380,340,60][h]+Math.sin(o*.05+h)*180});for(let u=0;u<8;u++){let h=o*(.16+.01*u)+u*.8,m=280+u*36;H0.set(0,-h+Ne,.15),n.lor.setMatrixAt(u,J0.compose(K0.set(Math.cos(h)*m*1.5,250+u*15+Math.sin(h*3)*18,-800+Math.sin(h)*m),$0.setFromEuler(H0),Q0.setScalar(.75)))}n.lor.instanceMatrix.needsUpdate=!0};let a=(o,c,l,f=-58)=>{pl(o,c,f,"#ffe45a","#1f9a5a"),o.bola("brillo","#fff",9,c+46,9,f+10,{osc:.8});for(let d=0;d<6;d++){let u=d*1.05;o.bola("brillo",d%2?"#1f9a5a":"#2f6ae0",2.8,c+46+Math.cos(u)*6.4,9+Math.sin(u)*6.4,f+16.4,{sz:.4,n:6,m:5})}o.caja("brillo","#2f8fae",26,17,17,l,8.5,f+4),o.caja("brillo","#fff",27,4,18,l,18.6,f+4),o.bola("brillo","#58a840",7.4,l-28,7,f+8),o.palo("liso","#fff",.8,.8,12,l-26,17,f+8,{rz:-.3});for(let[d,u,h]of[[l+30,"#ffe45a","#1f9a5a"],[l+48,"#1f9a5a","#ffe45a"]]){let m=new Ye(1,16,12);m.scale(11,56,2.4),m.rotateZ(.08),m.translate(d,46,f-8),o.mete("brillo",m,u,.9);let x=new Ye(1,8,10);x.scale(2,54,2.9),x.rotateZ(.08),x.translate(d,46,f-8),o.mete("brillo",x,h,1)}};return n.isla=o=>Ss(i,o,{ca:["#f6dfb0","#e2c08c"],es:["#c99a62","#a8764a","#dcb07a","#8a5c3a","#b98852","#5f7a44"],pc:["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"],ra:["#5a7a3e","#6d5a3a"],alto:1.15,props:(c,l,f,d)=>a(c,-d*.72,d*.6)}),n.playa=()=>{let o=(f,d)=>{let u=0;d<-150&&(u=-Math.pow((-150-d)/300,1.4)*62);let h=Math.max(0,Math.abs(f)-320);return u+Math.min(40,h*h*6e-4)*(d<-20?1:.35)*(d>-230?1:Math.max(0,1-(-230-d)/120))-(d>60?(d-60)*.06:0)},c=qs(i.arena,{suelo:o,col:(f,d)=>{let u=$n("#f6dfb0").lerp($n("#dcb884"),.5+.5*Math.sin(f*.013+d*.02));return[u.r,u.g,u.b]}});c.add(Ms(420,()=>{let f=je()<.5?-1:1,d=f*Q(360,650),u=Q(-146,-60);return[d,o(d,u)-1,u,1.5]},0,1.2,["#4a9a4a","#6ab85a","#3a7a40","#8ac86a"]));let l=new Ge;return a(l,-290,250,-110),l.cierra(i,0,c),c},n.tabla=(o,c)=>dl(i,o,c+3),n}kr.tormenta={...kr.brasil,h0:[.46,.17,.34],h1:[.19,.11,.34],h2:[.07,.06,.21],h3:[.02,.02,.08],lat:[.9,.16,.2],as0:[1,.24,.26],as1:[.6,.08,.18],ast:[1.2,.26,.26],hal:[.62,.12,.16],nu0:[.05,.03,.1],nu1:[.42,.14,.26],ma0:[.012,.035,.07],ma1:[.03,.06,.09],esp:[.62,.5,.7],kk:[0,.092,1,1.9],RI:[1.35,.32,.42],amb:["#9a90d8","#4a3440",1.15],sol:["#ffa0a0",2.2],con:["#ff4a5a",1.2],to:[.94,.9,1.02],pol:[.8,.9,1.2],ex:1.05,br:.55,gota:[.8,.9,1.2]};var lf={cala:Hx,miami:Wx,micro:Xx,origen:Yx,grupo:qx,brasil:Z0,tormenta:Z0};var Zx=5,qa={value:Array.from({length:6},()=>new ae)},Gr={value:Array.from({length:6},()=>new z)},Vr={value:new ae(1,1,1,1)},Za={value:1};function Jx(i){let t=i.width,e=i.height,n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,t,e),a=r.data,o=t*e,c=new Float32Array(o),l=new Float32Array(o);for(let p=0;p<o;p++)c[p]=a[p*4+3]>127?1:0,l[p]=(a[p*4]*.3+a[p*4+1]*.59+a[p*4+2]*.11)/255*c[p];let f=9,d=new Float32Array(o),u=c.slice();for(let p=0;p<f;p++){let v=new Float32Array(o);for(let b=1;b<e-1;b++)for(let y=b*t+1,_=y+t-2;y<_;y++)u[y]&&u[y-1]&&u[y+1]&&u[y-t]&&u[y+t]&&(v[y]=1);for(let b=0;b<o;b++)d[b]+=u[b];u=v}let h=new Float32Array(o);for(let p=0;p<o;p++){let v=Math.min(1,d[p]/f);h[p]=Math.sqrt(1-(1-v)*(1-v))*7+l[p]*1.5}let m=new Float32Array(o);for(let p=1;p<e-1;p++)for(let v=p*t+1,b=v+t-2;v<b;v++)m[v]=(h[v]*4+(h[v-1]+h[v+1]+h[v-t]+h[v+t])*2+h[v-t-1]+h[v-t+1]+h[v+t-1]+h[v+t+1])/16;let x=new Uint8Array(o*4);for(let p=1;p<e-1;p++)for(let v=1;v<t-1;v++){let b=p*t+v,y=(m[b-1]-m[b+1])*.62,_=(m[b+t]-m[b-t])*.62,S=1/Math.sqrt(y*y+_*_+1);x[b*4]=(y*S*.5+.5)*255,x[b*4+1]=(_*S*.5+.5)*255,x[b*4+2]=Math.min(1,d[b]/f)*255,x[b*4+3]=255}let g=new Us(x,t,e,zn);return g.magFilter=g.minFilter=an,g.needsUpdate=!0,g}var td=`attribute vec4 iR,iP,iQ,iT,iE;attribute float cap;varying vec2 vU;varying vec4 vR;varying vec4 vT;varying vec4 vE;varying float vC;varying vec3 vW;varying vec2 vG;
vec3 ficha(vec2 q){vec2 l=vec2(q.x*iR.z-iQ.x,iQ.y-(1.-q.y)*iR.w);l.y*=iE.y;l.x*=pow(iE.y,-.7);l.x+=iE.z*l.y*sign(iQ.z);l*=iQ.w;l.x*=iQ.z;float c=cos(-iP.w),s=sin(-iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);
 vU=vec2(iR.x+q.x*iR.z,iR.y+(1.-q.y)*iR.w);vR=iR;vT=iT;vE=iE;vC=cap;vG=vec2(sign(iQ.z),-iP.w);vec2 bd=cap<.5?vec2(0.):cap<1.5?vec2(1.,-.4):cap<2.5?vec2(-1.,-.4):cap<3.5?vec2(.3,1.):vec2(-.3,-1.1);vW=vec3(iP.xy+l+bd*1.15,iP.z-cap*1.2*iQ.w);return vW;}`,$x=`uniform sampler2D at;uniform vec2 tam;
vec4 pix(vec2 u,vec4 r){vec2 f=fwidth(u)*.7+1e-4;vec2 k=floor(u)+.5,o=u-k;vec2 p=k+clamp((abs(o)-.5+f)/f,0.,1.)*sign(o)*.5;p=clamp(p,r.xy+.5,r.xy+r.zw-.5);return texture2D(at,p/tam);}`,ml=class{constructor(t,e,n=96){let s=new gn(t);s.flipY=!1,s.colorSpace=nn,s.magFilter=s.minFilter=an,s.generateMipmaps=!1,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r=Jx(t),a={value:new pt(t.width,t.height)},o={...oe,at:{value:s},nm:{value:r},tam:a,lp:qa,lc:Gr,am:Vr,rl:Za},c=(m,x)=>{let g=new Bs,p=[],v=[],b=[];for(let _=m-1;_>=0;_--){let S=p.length/3;p.push(0,0,0,1,0,0,1,1,0,0,1,0),v.push(_,_,_,_),b.push(S,S+1,S+2,S,S+2,S+3)}g.setAttribute("position",new Nt(p,3)),g.setAttribute("normal",new Nt(p.map((_,S)=>S%3===2?1:0),3)),g.setAttribute("uv",new Nt(new Float32Array(p.length/3*2),2)),g.setAttribute("cap",new Nt(v,1)),g.setIndex(b);let y={};for(let _ of["iR","iP","iQ","iT","iE"])y[_]=new Ei(new Float32Array(n*4),4),y[_].setUsage(ji),g.setAttribute(_,y[_]);return g.instanceCount=0,{g,A:y,n:0}},l=m=>$x+`uniform sampler2D nm;uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am;uniform float mar,rl,t;uniform vec3 RI;varying vec2 vU,vG;varying vec4 vR,vT,vE;varying float vC;varying vec3 vW;
void main(){vec4 q=pix(vU,vR);${m?"":"float al=clamp((q.a-.5)/max(fwidth(q.a),.02)+.5,0.,1.);if(al<.04)discard;"}
 vec3 a=q.rgb/max(q.a,.02);vec4 m=texture2D(nm,vU/tam);vec3 N=vec3(m.xy*2.-1.,0.);N.x*=vG.x;float c=cos(vG.y),s=sin(vG.y);N.xy=vec2(c*N.x-s*N.y,s*N.x+c*N.y);N.z=sqrt(max(.04,1.-dot(N.xy,N.xy)));
 float bo=1.-smoothstep(.0,.42,m.z);
 vec3 L=am.rgb*mix(vec3(.82,.64,.68),vec3(1.10,.98,1.14),N.y*.5+.5);
 L+=vec3(1.55,.93,.55)*max(dot(N,vec3(${di.x.toFixed(3)},${di.y.toFixed(3)},${di.z.toFixed(3)})),0.)*am.w;
 vec3 c0=a*L;
 float rm=bo*max(dot(normalize(N.xy+1e-3),normalize(vec2(.62,.78))),0.);c0+=RI*rm*rm*(.25+a)*rl;
 for(int i=0;i<6;i++){if(lc[i].x+lc[i].y+lc[i].z<.001)continue;vec3 d=lp[i].xyz-vW;float l=length(d);d/=l;float f=1.-clamp(l/lp[i].w,0.,1.);c0+=lc[i]*f*f*(max(dot(N,d),0.)*1.2+.18+bo*.5*max(dot(N.xy,d.xy),0.))*(a+.04);}
 c0=mix(c0,vT.rgb*(.75+.5*a),vT.a);c0*=1.+min(vE.w,0.);c0+=max(vE.w,0.)*vec3(1.4,1.2,1.);
 if(vC>.5)c0=a*vec3(.05,.03,.07)+vec3(.018,.010,.028);{float l=max(c0.r,max(c0.g,c0.b));c0/=1.+max(0.,l-.62)*.75;}
 ${m?"gl_FragColor=vec4(c0*q.a*vE.x,q.a*vE.x*.75);if(q.a<.02)discard;":`if(vW.y<mar){float k=smoothstep(0.,60.,mar-vW.y);c0=mix(c0,vec3(.02,.06,.11),.45+.5*k);if(k>.96)discard;}
 if(vE.x<.99){float b=fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)));if(b>vE.x)discard;}gl_FragColor=vec4(c0,al);`}}`;this.a=c(Zx),this.b=c(1);let f=td+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ficha(position.xy),1.);}",d=new Re({uniforms:o,vertexShader:f,fragmentShader:l(0),side:Te,alphaToCoverage:!0}),u=new Re({uniforms:o,vertexShader:f,fragmentShader:l(1),side:Te,transparent:!0,depthWrite:!1,blending:Ri,blendSrc:ni,blendDst:Yi});this.ma=new $t(this.a.g,d),this.mb=new $t(this.b.g,u),this.ma.frustumCulled=this.mb.frustumCulled=!1,this.ma.castShadow=!0,this.mb.renderOrder=4,this.ma.renderOrder=5;let h=new us({depthPacking:Ga,side:Te});h.onBeforeCompile=m=>{Object.assign(m.uniforms,{at:o.at,tam:a}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+td).replace("#include <begin_vertex>","vec3 transformed=ficha(position.xy);"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;varying vec4 vR;varying float vC;uniform sampler2D at;uniform vec2 tam;`).replace("#include <clipping_planes_fragment>","if(vC>.5||texture2D(at,vU/tam).a<.5)discard;")},this.ma.customDepthMaterial=h,e.add(this.ma,this.mb),this.max=n}limpia(){this.a.n=this.b.n=0}pone(t,e,n,s,r){let a=r.a!==void 0&&r.a<.85,o=a?this.b:this.a;if(o.n>=this.max)return;let c=o.n++*4,l=o.A,f=t[6]||1;l.iR.array.set([t[0],t[1],t[2],t[3]],c),l.iP.array.set([e,n,s,r.r||0],c),l.iQ.array.set([t[4]*f,t[5]*f,r.d===void 0?1:Math.abs(r.d)<.06?.06*(r.d<0?-1:1):r.d,(r.s||1)/f],c);let d=r.t;l.iT.array.set(d?[d.r,d.g,d.b,r.ta||0]:[0,0,0,0],c),l.iE.array.set([r.a===void 0?1:r.a,r.sy||1,r.le||0,r.fl||0],c)}sube(){for(let t of[this.a,this.b]){t.g.instanceCount=t.n;for(let e in t.A)t.A[e].clearUpdateRanges(),t.A[e].addUpdateRange(0,t.n*4),t.A[e].needsUpdate=!0}this.ma.visible=this.a.n>0,this.mb.visible=this.b.n>0}};var ed={chispa:0,humo:1,onda:2,impacto:3,tajo:4,columna:5,brillo:6,pedazo:7,orbe:8,burbuja:9,aura:10,fuego:11,rayo:12},Kx="attribute vec4 iP,iS,iC;attribute vec2 iF;varying vec2 p;varying vec4 vS,vC;varying float se;void main(){p=position.xy;vS=iS;vC=iC;se=iF.y;vec2 l=p*iS.xy;float c=cos(iP.w),s=sin(iP.w);l=vec2(c*l.x-s*l.y,s*l.x+c*l.y);vec3 w=iF.x>.5?iP.xyz+vec3(l.x,0.,-l.y):iP.xyz+vec3(l,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",Qx=Xs+`uniform float t;varying vec2 p;varying vec4 vS,vC;varying float se;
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
 a*=vC.a;if(a<.004)discard;gl_FragColor=vec4(c*a*FZA,ALFA);}`,gl=class{constructor(t,e,n){this.max=n;let s=new Bs;s.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),this.A={};for(let[a,o]of[["iP",4],["iS",4],["iC",4],["iF",2]]){let c=new Ei(new Float32Array(n*o),o);c.setUsage(ji),s.setAttribute(a,c),this.A[a]=c}let r=new Re({uniforms:oe,vertexShader:Kx,fragmentShader:Qx.replace("ALFA",e?"0.":"a").replace("FZA",e?".58":"1."),transparent:!0,depthWrite:!1,side:Te,blending:Ri,blendSrc:ni,blendDst:e?ni:Yi});this.m=new $t(s,r),this.m.frustumCulled=!1,this.g=s,this.n=0,t.add(this.m)}pone(t,e,n,s,r,a,o,c,l,f,d,u){if(this.n>=this.max)return;let h=this.n++,m=this.A;m.iP.array.set([e,n,s,o],h*4),m.iS.array.set([r,a,t,f],h*4),m.iC.array.set([c[0],c[1],c[2],l],h*4),m.iF.array.set([d,u],h*2)}sube(){this.g.instanceCount=this.n;for(let t in this.A){let e=this.A[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}this.m.visible=this.n>0,this.n=0}},nd={},st=(i,t=1)=>{let e=nd[i]||(nd[i]=new Vt(i));return[e.r*t,e.g*t,e.b*t]},xl=class{constructor(t){this.no=new gl(t,0,700),this.ad=new gl(t,1,900),this.no.m.renderOrder=8,this.ad.m.renderOrder=9,this.v=[]}ya(t,e,n,s,r,a,o,c=1,l={}){(l.no?this.no:this.ad).pone(ed[t],e,n,s,r,a===void 0?r:a,l.r||0,o,c,l.u||0,l.fl?1:0,l.se||0)}nace(t){return this.pol&&t.k==="humo"&&t.c&&(t.c=[t.c[0]*this.pol[0],t.c[1]*this.pol[1],t.c[2]*this.pol[2]]),this.v.length<900&&this.v.push(Object.assign({t:0,vx:0,vy:0,vz:0,g:0,ro:1,se:Math.random(),z:2,a:1,cr:0,sy:t.sx,r:0},t)),t}estalla(t,e,n,s){for(let r=0;r<t;r++)this.nace(s(r/t,Math.random()))}paso(t,e){let n=this.v,s=0;for(let r=0;r<n.length;r++){let a=n[r];if(a.t+=t,a.t>=a.d||(n[s++]=a,a.t<0))continue;let o=a.t/a.d;if(a.ro!==1){let m=Math.pow(a.ro,t*60);a.vx*=m,a.vy*=m,a.vz*=m}if(a.vy-=a.g*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.re&&a.vy<0&&e){let m=e(a.x,a.y);a.y<m+1&&a.y>m-14&&(a.y=m+1,a.vy*=-.42,a.vx*=.7,a.vr=(a.vr||0)*.5)}a.vr&&(a.r+=a.vr*t);let c=a.sal?1-Math.pow(1-o,a.sal):o,l=1+a.cr*c,f=a.sx*l,d=a.sy*l,u=a.r;if(a.k==="chispa"){let m=Math.hypot(a.vx,a.vy);u=Math.atan2(a.vy,a.vx),f=Math.max(a.sy,a.sx*Math.min(2.4,m/260))*(1-o*.5),d=a.sy*(1-o*.6)}let h=a.a*(a.fa==="plano"?1:a.fa==="cola"?Math.min(1,(1-o)*2.4):a.k==="onda"||a.k==="tajo"||a.k==="impacto"?1:Math.min(1,o*8)*(1-o));(a.no?this.no:this.ad).pone(ed[a.k],a.x,a.y,a.z,f,d,u,a.c,h,o,a.fl?1:0,a.se)}n.length=s}sube(){this.no.sube(),this.ad.sube()}};var tv="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",vl=(i,t)=>new Re({vertexShader:tv,fragmentShader:"varying vec2 v;"+i,uniforms:t,depthTest:!1,depthWrite:!1}),yl=class{constructor(t,e){this.r=t,this.cam=new gs(-1,1,1,-1,0,1),this.q=new $t(new Ze(2,2)),this.q.frustumCulled=!1,this.es=new Ns,this.es.add(this.q),this.cal=e,this.fo=vl("uniform sampler2D a;uniform vec2 px;uniform float b;void main(){vec3 c=texture2D(a,v).rgb;float w=1.;for(int i=0;i<12;i++){float f=float(i),q=f*2.39996,r=sqrt((f+.5)/12.)*b;vec3 s=texture2D(a,v+vec2(cos(q),sin(q))*r*px).rgb;float k=1.+min(3.,dot(s,vec3(.3)));c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{a:{value:null},px:{value:new pt},b:{value:2}}),this.ba=vl("uniform sampler2D a;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture2D(a,v+o*px*.75).rgb,vec3(9.));}c*=.25;if(um>0.){float l=max(c.r,max(c.g,c.b));float k=max(0.,l-um);c*=k*k/(k*k+.35)/1.;}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new pt},um:{value:0}}),this.su=vl("uniform sampler2D a,b;uniform vec2 px;uniform float m;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture2D(a,v+o*px).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+c*.25*m,1.);}",{a:{value:null},b:{value:null},px:{value:new pt},m:{value:1}}),this.fi=vl(Xs+`uniform sampler2D a,b;uniform vec2 re;uniform float t,ex,br,fl,imp,cro,oscu;uniform vec4 on[3];
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v,as=vec2(re.x/re.y,1.);for(int i=0;i<3;i++){if(on[i].w<=0.)continue;vec2 d=(v-on[i].xy)*as;float l=length(d),q=(l-on[i].z)/.055;u-=normalize(d+1e-5)/as*exp(-q*q)*on[i].w;}
 vec3 c;vec2 e=(v-.5)*cro;c.r=texture2D(a,u+e).r;c.g=texture2D(a,u).g;c.b=texture2D(a,u-e).b;c+=texture2D(b,u).rgb*br;
 c*=ex;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.10);c=aces(c);
 c=mix(c,c*c*(3.-2.*c),.22);c=mix(c,vec3(.10,.05,.16)+c*.93,.35*(1.-smoothstep(0.,.35,dot(c,vec3(.333)))));
 vec2 q=(v-.5)*vec2(1.,.9);c*=1.-smoothstep(.30,.86,length(q))*.42;
 if(imp>0.){vec2 z=(v-.5)*as;float an=atan(z.y,z.x),l=length(z);float n=vn(vec2(an*15.,floor(t*22.)*7.)),s=smoothstep(.66,.70,n)*smoothstep(.20,.62,l+(n-.7)*.7);c=mix(c,vec3(.95,.17,.13),s*imp);}
 c=mix(c,vec3(1.,.96,.9),fl);c=pow(max(c,0.),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+fract(t)*61.)-.5)/255.*1.6;gl_FragColor=vec4(c,1.);}`,{a:{value:null},b:{value:null},re:{value:new pt},t:oe.t,ex:{value:1.05},br:{value:.55},fl:{value:0},imp:{value:0},cro:{value:0},oscu:{value:0},on:{value:[new ae,new ae,new ae]}})}mide(t,e){for(let c of["bg","ma"])this[c]&&this[c].dispose();(this.m||[]).forEach(c=>c.dispose()),this.w=t,this.h=e;let n=this.cal,s={type:Rn,samples:n.ms,depthBuffer:!0},r=n.fo;this.bg=new hn(Math.round(t*r),Math.round(e*r),s),this.ma=new hn(t,e,s),this.m=[];let a=t,o=e;for(let c=0;c<n.mi;c++)a=Math.max(2,a>>1),o=Math.max(2,o>>1),this.m.push(new hn(a,o,{type:Rn,depthBuffer:!1}));this.n=this.m.map(c=>new hn(c.width,c.height,{type:Rn,depthBuffer:!1})),this.fi.uniforms.re.value.set(t,e)}pasa(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.es,this.cam)}dibuja(t,e,n){let s=this.r;s.autoClear=!1,e.layers.set(1),s.setRenderTarget(this.bg),s.clear(),s.render(t,e),s.setRenderTarget(this.ma),s.clear();let r=this.fo.uniforms;r.a.value=this.bg.texture,r.px.value.set(1/this.bg.width,1/this.bg.height),r.b.value=n,this.pasa(this.fo,this.ma),e.layers.set(0),s.render(t,e);let a=this.ma,o=this.ba.uniforms;this.m.forEach((f,d)=>{o.a.value=a.texture,o.px.value.set(1/a.width,1/a.height),o.um.value=d?0:.95,this.pasa(this.ba,f),a=f});let c=this.su.uniforms,l=this.m[this.m.length-1];for(let f=this.m.length-2;f>=0;f--)c.a.value=l.texture,c.b.value=this.m[f].texture,c.px.value.set(.6/l.width,.6/l.height),c.m.value=.86,this.pasa(this.su,this.n[f]),l=this.n[f];this.fi.uniforms.a.value=this.ma.texture,this.fi.uniforms.b.value=l.texture,this.pasa(this.fi,null)}};var Ts=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ja=class{constructor(t){this.esc=t;let e=this.G=new ge,n=(c,l={})=>new Se({color:c,roughness:.42,...l});e.visible=!1,t.add(e),this.B=new ge,e.add(this.B);let s=(c,l,f,d=!0)=>{let u=new $t(l,f);return u.castShadow=d,u.receiveShadow=!0,c.add(u),u};this.mc=n("#8c1f3c",{emissive:"#ff2a4a",emissiveIntensity:.1}),this.mo=n("#4a1030");let r=Fe(dn(126,100,22),26,{b:6,bs:3,cs:8});r.translate(0,0,-16),s(this.B,r,this.mc);let a=Fe(dn(134,108,24),14,{b:4,bs:2,cs:8});a.translate(0,0,-30),s(this.B,a,this.mo),this.cv=null,this.tx=null,this.mf=new Qe({toneMapped:!1,color:new Vt(.92,.92,.92),transparent:!0}),this.ca=new $t(new Ze(122,96),this.mf),this.ca.position.z=17.2,this.B.add(this.ca);let o=Fe(Ln([[-26,8],[20,8],[-10,-46]]),18,{b:4,bs:2});o.translate(0,0,-12),this.co=new ge,this.co.position.set(-18,-50,0),s(this.co,o,this.mc),this.B.add(this.co),this.pu=[-1,1].map(c=>{let l=new ge,f=Fe(dn(36,32,10),22,{b:4,bs:2});f.translate(0,0,-11),s(l,f,this.mc);let d=new Qe({color:new Vt(.6,2.4,3),toneMapped:!1});for(let u of[-5,5])for(let[h,m,x,g]of[[-4,-1,8,-.8],[2,2,14,.9]]){let p=s(l,new on(x,2.8,2),d,!1);p.position.set(h+u,m,16),p.rotation.z=g}return l.position.set(c*88,-10,8),this.B.add(l),l});{let c=new ge,l=new We(13,13,6,24);l.rotateX(Math.PI/2),s(c,l,new Qe({color:new Vt(1.15,.06,.08),toneMapped:!1}),!1);let f=new Qe({color:"#fff",toneMapped:!1}),d=s(c,new on(3.6,10,2),f,!1),u=s(c,new on(3.6,3.6,2),f,!1);d.position.set(0,2.6,3.6),u.position.set(0,-6,3.6),c.position.set(62,48,18),this.B.add(c),this.av=c}this.or=["#25463f","#178a66","#4a2a5a","#25463f","#5a1a34"].map((c,l)=>{let f=new ge;s(f,Fe(dn(34,16,6),6,{b:1.4,bs:1}),n(c));let d=new Qe({color:"#cfeee2"});for(let u=0;u<2;u++)s(f,new on(u?12:20,2.2,1),d,!1).position.set(u?-5:-1,u?-3:3,8);return e.add(f),f}),this.s={x:0,y:0,r:0,sx:1,sy:1,yaw:0,co:1,al:1,e:0},this.nue=1}lienzo(t){this.cv!==t&&(this.cv=t,this.tx=new Hi(t),this.tx.colorSpace=nn,this.tx.anisotropy=4,this.mf.map=this.tx,this.mf.needsUpdate=!0)}saca(){this.G.visible=!1,this.nue=1}pon(t,e,n,s,r){this.lienzo(s),this.ver!==r&&(this.ver=r,this.tx.needsUpdate=!0);let a=this.s;this.G.visible=!0;let o=Math.sin(e*1.7)*.035,c=1+Math.sin(e*2.6)*.012,l=1-Math.sin(e*2.6)*.018,f=(t.d||-1)*.3,d=1,u=[-88,-10,8],h=[88,-10,8],m=t.k===void 0?1:t.k,x=0,g=t.g,p=t.t;if(t.e==="jd"&&(o=Math.sin(e*3)*.1-.16,l=.9,c=1.06,u=[-84,-44,8],h=[84,-44,8]),t.e==="ja"){if(g==="cae"&&(t.vy<-8?(c=.8,l=1.24,d=1.5):(o=Math.sin(e*16)*.05,l=.92,c=1.05,u=[-70,46,8],h=[70,46,8])),g==="emb"&&(o=-(t.d||1)*(Math.abs(t.vx)>8?.3:-.16),u=[-60,0,30],h=[96,4,30],x=Math.abs(t.vx)>8?0:1.6),g==="pun"&&(u=[-64,24,34],h=[64,24,34],f*=1.7),g==="llu"&&(u=[-74,62,8],h=[74,62,8],o=Math.sin(e*9)*.05),g==="gri"){let b=Math.min(1,p/44);c=1+.16*b,l=1+.22*b,u=[-92,20-30*b,8],h=[92,20-30*b,8]}if(g==="lat"&&(d=t.pu?2:1.25,o=(t.d||1)*(t.pu?.5:-.18)),g==="bor"){let b=t.inv?Math.max(0,1-p/16):1;m*=b,c*=1+(1-b)*1.6}}t.hi>0&&(o+=t.hi%2?.07:-.07,c*=1.05,l*=.95),t.e==="jx"&&(x=3+t.u*4,o=Math.sin(e*22)*.1,m*=1+t.u*.18);let v=this.nue?60:14;this.nue=0,a.r=Ts(a.r,o,v*1.4,n),a.sx=Ts(a.sx,c,v*1.6,n),a.sy=Ts(a.sy,l,v*1.6,n),a.yaw=Ts(a.yaw,f,6,n),a.co=Ts(a.co,d,22,n),this.G.position.set(t.x+(Math.random()-.5)*x,t.y+52+(Math.random()-.5)*x,-48),this.B.rotation.set(0,a.yaw,-a.r),this.B.scale.set(a.sx*m,a.sy*m,m),this.co.scale.set(1,a.co,1),[u,h].forEach((b,y)=>{let _=this.pu[y],S=Math.sin(e*2.3+y*2)*5;_.position.x=Ts(_.position.x,b[0],12,n),_.position.y=Ts(_.position.y,b[1]+S,12,n),_.position.z=Ts(_.position.z,b[2],12,n),_.rotation.z=Math.sin(e*2+y)*.16}),this.av.scale.setScalar(1+.14*Math.sin(e*7)),this.or.forEach((b,y)=>{let _=e*(.7+.05*y)+y*1.257,S=128+y*5;b.position.set(Math.cos(_)*S,Math.sin(_)*(84+y*3)+6,-34),b.rotation.set(0,0,Math.sin(e+y)*.16),b.scale.setScalar(m*(t.e==="jx"?Math.max(0,1-t.u*2):1))}),this.mc.emissiveIntensity=t.hi>0?.85:t.f2?.26+.1*Math.sin(e*6):.1}};var As=z,pn=()=>new As,$a=(i,t,e)=>Math.max(t,Math.min(e,i)),gf=38,ev={nardo:1.13,colo:1.02,huguito:.98,gavo:.99},hf={};async function nv(i){let t=Uint8Array.from(atob(i),b=>b.charCodeAt(0)),e=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint8Array(e),s=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(n.subarray(4,4+s))),a=4+s,o=r.nv,c=r.nt*3,l=new de,f=new Float32Array(o*3),d=new Int8Array(o*3),u=new Uint8Array(o*3);for(let b=0;b<3;b++){let y=0;for(let _=0;_<o;_++)y=y+(n[a+_]|n[a+o+_]<<8)<<16>>16,f[_*3+b]=y/32767*r.q;a+=2*o}for(let b=0;b<3;b++){let y=0;for(let _=0;_<o;_++)y=y+n[a+_]<<24>>24,d[_*3+b]=y;a+=o}for(let b=0;b<3;b++){let y=0;for(let _=0;_<o;_++)y=y+n[a+_]&255,u[_*3+b]=y;a+=o}let h=new Float32Array(n.subarray(a,a+o));a+=o;let m=new Uint8Array(o*4),x=new Uint8Array(o*4);for(let b=0;b<4;b++){for(let y=0;y<o;y++)m[y*4+b]=n[a+y];a+=o}for(let b=0;b<4;b++){for(let y=0;y<o;y++)x[y*4+b]=n[a+y];a+=o}let g=new(o>65535?Uint32Array:Uint16Array)(c),p=-1;for(let b=0;b<c;b++){let y=p+1-(n[a+b]|n[a+c+b]<<8|n[a+2*c+b]<<16);g[b]=y,y>p&&(p=y)}a+=3*c;let v=new Uint16Array(o*2);if(r.uv)for(let b=0;b<2;b++){for(let y=0;y<o;y++)v[y*2+b]=n[a+y]|n[a+o+y]<<8;a+=2*o}return l.setAttribute("uv",new ve(v,2,!0)),l.setAttribute("position",new ve(f,3)),l.setAttribute("normal",new ve(d,3,!0)),l.setAttribute("tinta",new ve(u,3,!0)),l.setAttribute("mt",new ve(h,1)),l.setAttribute("si",new ve(m,4)),l.setAttribute("sw",new ve(x,4,!0)),l.setIndex(new ve(g,1)),{h:r,g:l}}var ad="attribute vec4 si,sw;uniform mat4 hu[16];mat4 piel(){return hu[int(si.x+.5)]*sw.x+hu[int(si.y+.5)]*sw.y+hu[int(si.z+.5)]*sw.z+hu[int(si.w+.5)]*sw.w;}",ff=ad+`attribute vec3 tinta;attribute float mt;varying vec3 n,c,w;varying vec2 at;varying float q0;uniform float gro;
void main(){mat4 k=piel();vec4 a=modelMatrix*(k*vec4(position,1.));n=normalize(mat3(modelMatrix)*(mat3(k)*normal));c=pow(tinta,vec3(2.2));q0=mt;at=uv;w=a.xyz;w+=n*gro*(mt>6.5&&uv.y<.5&&uv.x<.625&&abs(uv.x-.272)<.085?-1.:1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,iv=`uniform vec4 lp[6];uniform vec3 lc[6];uniform vec4 am,tin;uniform float mar,rl,fl,alf;uniform vec3 RI;uniform sampler2D atl;varying vec3 n,c,w;varying vec2 at;varying float q0;
const vec3 S=vec3(${di.x.toFixed(3)},${di.y.toFixed(3)},${di.z.toFixed(3)});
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
 if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(k,1.);}`,sv="uniform float mar,alf;uniform vec4 am;varying vec3 n,c,w;varying float q0;uniform sampler2D atl;varying vec2 at;void main(){vec3 c=c;if(q0>6.5)c*=pow(texture2D(atl,at).rgb,vec3(2.2));if(w.y<mar-50.)discard;if(alf<.99&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))>alf)discard;gl_FragColor=vec4(c*.10+vec3(.012,.007,.02),1.);}",rv="uniform vec4 tin;varying vec3 n,c,w;varying float q0;void main(){float f=1.-max(dot(normalize(n),normalize(cameraPosition-w)),0.);gl_FragColor=vec4(tin.rgb*tin.a*(.25+1.3*f*f),0.);}",Qa={p:[0,-.12],r:[0,0,0],t:[.13,-.3,0],c:[.02,.05],D:[.3,1.34,.13],I:[.56,1.42,.1],pD:[-.33,.125,.2,0],pI:[.3,.125,.17,0],eD:[-.35,-.9,.55],eI:[-.2,-1,.5]},ft=(i,t=Qa)=>{let e={};for(let n in Qa)e[n]=i[n]||t[n];return e};var to=(()=>{let i={};i.gd=[ft({})];let t=ft({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]});return i.pie=[ft({D:[.06,1.02,.36],I:[.06,1.02,.36],eD:[-1,-.2,.4],eI:[-1,-.2,.4]},t)],i.aj=[ft({t:[.12,-.1,0],I:[.24,1.52,.12]}),ft({p:[.1,-.12],t:[.2,-.62,0],I:[.92,1.62,-.1],D:[.2,1.55,.1],pI:[.42,.125,.16,0]}),ft({t:[.14,-.42,0],I:[.62,1.56,.02]})],i.ac=[ft({p:[-.04,-.13],t:[.08,-.62,0],D:[.02,1.46,.3],I:[.42,1.56,.1]}),ft({p:[.18,-.15],t:[.26,.72,0],D:[1.02,1.6,-.16],I:[.12,1.52,.16],pD:[-.4,.17,.18,.55],pI:[.42,.125,.18,0]}),ft({p:[.1,-.12],t:[.2,.35,0],D:[.66,1.5,-.02],I:[.3,1.5,.14]})],i.az=[ft({p:[-.16,-.2],t:[-.02,-1.02,.06],c:[0,.35],D:[-.52,1.58,.42],I:[.62,1.52,.02],eD:[-.7,.5,.5],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.15]}),ft({p:[.34,-.24],t:[.34,.95,0],c:[-.05,-.4],D:[1.1,1.56,-.24],I:[-.18,1.38,.34],pD:[-.52,.2,.18,.7],pI:[.58,.125,.2,0]}),ft({p:[.26,-.18],t:[.36,1.15,-.05],D:[.74,1.16,-.42],I:[-.1,1.4,.3],pD:[-.44,.19,.18,.6],pI:[.5,.125,.2,0]})],i.gz=[ft({p:[0,-.26],t:[.3,-.55,.1],D:[.05,1.05,.26]}),ft({p:[.02,-.38],t:[.42,-.72,.18],D:[-.08,.84,.28],I:[.46,1.4,.08],eD:[-1,-.1,.2]}),ft({p:[.1,-.16],t:[.1,.25,-.05],c:[-.12,0],D:[.66,1.46,0],I:[.18,1.4,.18]}),ft({p:[.14,.03],t:[-.14,.72,-.12],c:[-.42,-.2],D:[.52,2.4,-.02],I:[-.12,1.2,.3],pD:[-.18,.22,.18,.75],pI:[.26,.16,.16,.35],eD:[.4,0,1]}),ft({p:[.12,.02],t:[-.12,.8,-.1],c:[-.36,-.2],D:[.3,2.52,-.02],I:[-.1,1.16,.32],pD:[-.16,.22,.18,.75],pI:[.24,.16,.16,.35],eD:[.4,0,1]}),ft({p:[.04,-.1],t:[.1,.1,0],D:[.42,1.66,.1]})],i.ap=[ft({p:[-.04,-.02],t:[-.02,.25,0],D:[.2,1.5,.2],I:[.42,1.52,.12],pD:[.26,.74,.12,.5],pI:[.02,.125,.14,0]}),ft({p:[.06,0],t:[-.36,.55,.05],c:[.24,-.2],D:[-.18,1.36,.36],I:[.34,1.52,.2],pD:[1.02,1.06,.02,-.35],pI:[-.02,.125,.14,0]}),ft({p:[0,-.03],t:[-.08,.35,0],D:[.1,1.42,.24],I:[.4,1.5,.14],pD:[.36,.72,.1,.4],pI:[0,.125,.14,0]})],i.barr=[ft({p:[-.06,-.42],t:[.4,-.3,0],D:[-.1,1.1,.36],I:[.42,1.22,.16],pD:[.05,.2,.24,.2],pI:[.04,.125,.16,.1]}),ft({p:[-.12,-.52],t:[.14,.65,.12],c:[.05,-.3],D:[-.42,.62,.42],I:[.44,1.12,.22],pD:[.98,.17,.1,-.2],pI:[-.08,.15,.14,.5],eD:[-1,.3,.3]}),ft({p:[0,-.34],t:[.32,.2,0],D:[0,1.16,.3],I:[.44,1.26,.14],pD:[.4,.15,.22,0],pI:[.02,.125,.16,0]})],i.ar1=[ft({p:[-.05,-.06],t:[.02,-.5,0],D:[-.1,1.45,.38],I:[.46,1.52,.1],pD:[.2,.72,.18,.4],pI:[.02,.14,.12,.2]}),ft({p:[.04,.02],t:[-.5,.72,.18],c:[.35,-.35],D:[-.55,1.35,.42],I:[.1,1.55,.42],pD:[.98,1.36,.04,-.5],pI:[-.02,.15,.12,.35]})],i.av=[ft({p:[0,-.24],t:[.34,-.3,0],D:[-.18,1.12,.34],I:[.5,1.4,.12],pD:[-.1,.42,.18,.8],pI:[.2,.34,.16,.1]}),ft({p:[.06,.05],t:[-.22,.45,.06],c:[.12,-.2],D:[-.48,1.4,.36],I:[.48,1.52,.2],pD:[1,.86,.03,-.3],pI:[-.02,.6,.14,.9]}),ft({p:[0,-.12],t:[.16,.1,0],D:[-.02,1.26,.28],I:[.48,1.46,.12],pD:[.3,.36,.16,.4],pI:[-.1,.3,.16,.5]})],i.aba=[ft({p:[0,.05],t:[.45,0,0],c:[.4,0],D:[.1,1.9,.3],I:[.1,1.9,.3],pD:[.1,.75,.12,.3],pI:[.2,.75,.12,.3]}),ft({p:[0,.05],t:[.32,0,0],c:[.4,0],D:[-.35,1.75,.38],I:[-.35,1.75,.38],pD:[.05,.02,.06,.9],pI:[.1,.04,.06,.9]}),ft({p:[0,-.05],t:[.2,0,0],D:[.2,1.4,.3],I:[.3,1.4,.3],pD:[-.05,.25,.14,.4],pI:[.12,.25,.14,.4]})],i.asu=[ft({p:[0,0],t:[.1,-.15,0],D:[.1,1.34,.4],I:[.38,1.48,.3],pD:[-.22,.42,.16,.7],pI:[.28,.52,.14,.3]}),ft({p:[0,.06],t:[-.04,-.15,0],c:[-.18,0],D:[-.1,1.12,.4],I:[.38,2.22,.1],eI:[-.3,0,1],pD:[-.24,.16,.14,1],pI:[.26,.66,.13,.35]}),ft({p:[0,.02],t:[.16,-.1,0],c:[.2,0],D:[-.02,1.92,.44],I:[.26,1.98,.42],eD:[-.4,-.5,1],eI:[-.4,-.5,1],pD:[-.14,.2,.18,.5],pI:[.22,.36,.16,.25]})],i.aw=[ft({D:[.12,2.44,.16],I:[.1,2.4,.2],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.22,0],p:[0,.02]},t),ft({D:[.16,2.16,.3],I:[.14,2.12,.32],eD:[-.1,0,1],eI:[-.1,0,1],c:[-.1,0],p:[0,-.1]},t)],i.al=[ft({p:[0,-.44],t:[.46,-.25,0],c:[-.18,0],D:[.36,1.16,.12],I:[.52,1.2,.12],pD:[-.34,.16,.22,.45],pI:[.26,.125,.2,0]}),ft({p:[0,-.24],t:[.28,-.25,0],D:[.28,1.26,.22],I:[.48,1.34,.16]})],i.cub=[ft({p:[-.05,-.2],t:[.22,-.15,0],c:[.12,0],D:[.38,1.72,.04],I:[.46,1.7,.05],eD:[.1,-1,.35],eI:[.1,-1,.35]})],i.ah=[ft({p:[-.16,-.1],t:[-.52,-.35,.14],c:[-.42,.3],D:[.44,1.3,.34],I:[.62,1.46,.3],pD:[-.36,.125,.2,0],pI:[.2,.2,.18,-.45]}),ft({p:[-.08,-.12],t:[-.2,-.25,.06],c:[-.15,.1],D:[.4,1.28,.26],I:[.56,1.36,.22]})],i.ahb=[ft({p:[-.1,-.22],t:[.72,.15,-.1],c:[.45,0],D:[.34,1.05,.1],I:[.36,1.06,.1],pD:[-.3,.125,.2,0],pI:[.16,.125,.2,0]})],i.hu=[ft({p:[-.06,-.06],t:[-.18,.1,.2],c:[-.1,.2],D:[.18,.98,.34],I:[.3,1.02,.34],eD:[-1,0,.3],eI:[-1,0,.3]},t)],i.at=[ft({p:[0,0],r:[-1.45,0,0],t:[-.1,0,0],c:[.3,0],D:[.3,1.7,.46],I:[.45,1.95,.4],pD:[.16,.28,.18,.2],pI:[.36,.52,.18,.2],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.vue=[ft({r:[-1.05,0,.15],t:[-.38,.2,.1],c:[-.45,.2],D:[.5,1.95,.48],I:[.62,1.66,.46],pD:[.4,.4,.22,.4],pI:[.62,.62,.2,.4],eD:[-.5,-.4,1],eI:[-.5,-.4,1]},t)],i.am=[ft({p:[-.05,-.12],t:[0,0,0],D:[.1,1.6,.62],I:[.3,1.6,.6]}),ft({p:[.26,-.24],t:[.62,.05,0],c:[-.35,0],D:[.96,1.4,.06],I:[.98,1.42,.06],pD:[-.52,.2,.18,.7],pI:[.46,.125,.2,0]}),ft({p:[.1,-.22],t:[.52,0,0],D:[.62,1.12,.14],I:[.64,1.14,.14]})],i.sup=[ft({p:[0,-.2],t:[.22,0,0],D:[.62,1.46,.08],I:[.66,1.48,.08],eD:[-.2,-1,.3],eI:[-.2,-1,.3]}),ft({p:[.02,.03],t:[-.22,0,0],c:[-.36,0],D:[.42,2.42,.14],I:[.44,2.42,.14],eD:[.2,0,1],eI:[.2,0,1]})],i.car=[ft({p:[-.06,0],t:[-.24,0,0],c:[-.1,0],D:[.02,2.36,.06],I:[.06,2.36,.06],eD:[.3,0,1],eI:[.3,0,1]}),ft({p:[.32,-.28],t:[.72,.05,0],c:[-.3,0],D:[.96,1.1,.03],I:[.98,1.1,.03],pD:[-.5,.19,.18,.6],pI:[.52,.125,.2,0]}),ft({p:[.24,-.22],t:[.58,.05,0],D:[.8,.92,.05],I:[.82,.92,.05],pD:[-.44,.18,.18,.5],pI:[.46,.125,.2,0]})],i.moo=[0,1,2,3].map(e=>ft({p:[0,-.03],t:[.1,-.15,0],c:[.12,0],D:[e%2?.3:-.12,1.18,.3],I:[e%2?-.08:.34,1.2,.28],pD:e<2?[-.36+.36*e,.125,.13,0]:[.28-.36*(e-2),.2,.13,.75],pI:e<2?[.28-.36*e,.2,.13,.75]:[-.36+.36*(e-2),.125,.13,0]},t)),i.sel=[ft({D:[.42,1.42,.12],I:[.4,1.1,.24]},t),ft({p:[.02,0],t:[-.1,.4,.06],c:[-.12,-.35],D:[.7,1.98,.06],I:[.1,1.05,.34],eD:[0,-1,.6]},t)],i.aud=[ft({D:[.3,1.62,.12],I:[.05,1.02,.34],eD:[.2,-1,.7],c:[.08,-.2]},t),ft({D:[.32,1.6,.12],I:[.3,1.3,.3],eD:[.2,-1,.7],c:[-.04,0]},t)],i.sil=[ft({D:[.26,1.76,-.05],I:[.06,1.02,.34],eD:[.2,-1,.8],c:[-.12,0]},t),ft({p:[.06,-.08],t:[.1,.45,0],D:[.98,1.66,-.08],I:[.02,1.04,.32]})],i.duc=[ft({t:[-.1,0,0],c:[-.35,0],D:[.02,2.46,.1],I:[.34,1.6,.12],eD:[.2,0,1]},t),ft({t:[-.02,0,0],c:[-.18,.2],D:[.26,1.62,-.02],I:[-.02,2.42,.12],eI:[.2,0,1]},t)],i.pan=[ft({p:[-.06,-.22],t:[.4,0,0],D:[-.1,1.12,.36],I:[-.06,1.14,.36]}),ft({p:[.44,.02],r:[-.2,0,0],t:[-.62,0,0],c:[.42,0],D:[-.62,1.28,.52],I:[-.6,1.3,.52],eD:[0,-.2,1],eI:[0,-.2,1],pD:[-.26,.22,.18,.9],pI:[.1,.3,.18,.8]}),ft({p:[.12,-.12],t:[-.1,0,0],D:[-.12,1.06,.36],I:[-.1,1.08,.36]})],i.cab=[ft({p:[-.18,-.14],t:[-.46,0,0],c:[-.4,0],D:[.22,1.06,.3],I:[.46,1.26,.26]}),ft({p:[.4,-.24],t:[1.12,0,0],c:[.3,0],D:[-.42,1.1,.4],I:[-.38,1.12,.4],eD:[-.5,.6,.8],eI:[-.5,.6,.8],pD:[-.54,.2,.18,.7],pI:[.44,.125,.2,0]}),ft({p:[.14,-.14],t:[.42,0,0],D:[.1,1.05,.3],I:[.44,1.2,.24]})],i.gol=[ft({p:[0,-.14],t:[.46,.1,0],c:[.22,0],D:[.46,1,.02],I:[.5,1.07,-.02]},t),ft({p:[-.04,-.1],t:[.1,-1.1,.05],c:[0,.7],D:[-.3,1.94,.16],I:[-.18,1.92,-.16],pD:[-.28,.125,.2,0],pI:[.28,.16,.18,.35]}),ft({p:[.04,-.16],t:[.48,.05,0],c:[.22,0],D:[.44,.96,.02],I:[.48,1.02,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]}),ft({p:[.14,-.06],t:[.1,.8,0],D:[.84,1.56,-.12],I:[.74,1.6,.1],pD:[-.3,.19,.2,.6],pI:[.3,.125,.18,0]}),ft({p:[.12,0],t:[-.12,1.25,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],eD:[.3,0,1],eI:[.3,0,1],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0]})],i.cam=[ft({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.88,.2],I:[.52,1.78,.02],eD:[.1,-1,.5]}),ft({t:[.2,.12,0],c:[.04,-.1],D:[.4,1.86,.2],I:[.52,1.76,.02],eD:[.1,-1,.5]})],i.gri=[ft({p:[-.06,-.1],t:[-.3,0,0],c:[-.3,0],D:[-.12,1.34,.62],I:[0,1.36,.62]}),ft({p:[-.04,-.05],t:[-.46,0,0],c:[-.48,0],D:[-.16,1.62,.66],I:[-.1,1.64,.66]})],i.bur=[ft({p:[0,-.52],t:[.95,0,0],c:[-.5,0],D:[.44,.52,.18],I:[.46,.52,.18],pD:[-.3,.17,.2,.5],pI:[-.12,.14,.2,.3]}),ft({p:[0,.05],t:[-.14,0,0],c:[-.25,0],D:[.16,2.48,.12],I:[.14,2.48,.12],eD:[.1,0,1],eI:[.1,0,1],pD:[-.06,.1,.12,1],pI:[.1,.16,.12,.9]},t),ft({p:[0,-.42],t:[.62,0,0],c:[-.25,0],D:[.28,.86,.22],I:[.38,.92,.22]})],i.ket=[ft({p:[-.1,-.44],t:[.8,0,0],c:[-.45,0],D:[.06,1.02,-.06],I:[.06,1.02,-.06],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),ft({p:[.04,-.14],t:[.24,0,0],D:[.7,1.26,-.05],I:[.7,1.26,-.05],pD:[-.1,.125,.3,0],pI:[.14,.125,.3,0]}),ft({p:[.06,.02],t:[-.18,0,0],c:[-.3,0],D:[.4,2.4,-.05],I:[.4,2.4,-.05],eD:[.1,0,1],eI:[.1,0,1],pD:[-.1,.15,.28,.2],pI:[.14,.15,.28,.2]}),ft({p:[.06,-.12],t:[.2,0,0],D:[.8,1.46,-.05],I:[.8,1.46,-.05],pD:[-.16,.125,.28,0],pI:[.2,.125,.28,0]})],i.com=[ft({D:[.36,1.66,.06],I:[.36,1.3,.26],eD:[.2,-1,.8],c:[.1,0]},t),ft({D:[.4,1.58,.08],I:[.36,1.26,.26],eD:[.2,-1,.8],c:[-.04,0]},t)],i.dro=[ft({D:[.46,1.36,.07],I:[.48,1.36,.07],c:[.28,0],t:[.1,0,0]},t),ft({D:[.47,1.38,.07],I:[.47,1.34,.07],c:[.24,.05],t:[.08,0,0]},t)],i.moc=[ft({p:[-.12,-.16],t:[0,-1,0],c:[0,.5],D:[-.62,1.5,.4],I:[.5,1.5,.1],eD:[-.4,-.3,1]}),ft({p:[.3,-.22],t:[.36,.9,0],D:[1.02,1.44,-.18],I:[0,1.32,.32],pD:[-.5,.2,.18,.6],pI:[.52,.125,.2,0]}),ft({p:[.12,-.04],t:[-.05,.9,0],D:[.52,2.3,-.1],I:[-.06,1.24,.32],eD:[.3,0,1],pD:[-.3,.18,.18,.5]})],i.bas=[ft({p:[.1,-.18],t:[.3,.55,0],D:[.82,1.36,0],I:[.2,1.3,.18],pI:[.44,.125,.18,0]}),ft({p:[.1,-.18],t:[.3,-.55,0],D:[.16,1.28,.2],I:[.86,1.38,0],pI:[.44,.125,.18,0]})],i})();var od=["p","r","t","c","D","I","pD","pI","eD","eI"],av=od.map(i=>Qa[i].length),ws=av.reduce((i,t)=>i+t,0),pf=(i,t)=>{let e=0;for(let n of od)for(let s of i[n])t[e++]=s;return t},ov=new As(0,1,0),id=Math.PI*2,Ni=()=>new le,Wr=Ni(),Ka=Ni(),Zs=new wn,pi=pn(),Hr=pn(),sd=pn(),cv=pn(),uf=pn(),rd=pn();function df(i,t,e,n){return uf.crossVectors(n,e).normalize(),rd.crossVectors(e,uf),i.makeBasis(rd,e,uf),i.setPosition(t),i}var mf=class{constructor(t){this.h=t;let e=a=>new As(a[0],a[1],a[2]);this.HO=e(t.ho),this.CA=e(t.ca),this.la=e(t.co).distanceTo(e(t.ho)),this.lb=e(t.mu).distanceTo(e(t.co)),this.lm=e(t.ma).distanceTo(e(t.mu)),this.pa=e(t.ro).distanceTo(e(t.ca)),this.pb=e(t.to).distanceTo(e(t.ro)),this.re=Array.from({length:16},Ni);let n=(a,o)=>[a[2],a[1],a[0]*o],s={p:[0,0],r:[0,0,0],t:[0,0,0],c:[0,0],D:[t.mu[2],t.mu[1],t.mu[0]],I:[t.mu[2],t.mu[1],t.mu[0]],pD:[t.to[2],t.to[1],t.to[0],0],pI:[t.to[2],t.to[1],t.to[0],0],eD:[-1,0,0],eI:[-1,0,0]},r=Array.from({length:16},Ni);this.arma(pf(s,new Float32Array(ws)),r,0,0,1),r.forEach((a,o)=>this.re[o].copy(a).invert())}dos(t,e,n,s,r,a,o,c){pi.subVectors(e,t);let l=pi.length(),f=(n+s)*.999;l>f&&(pi.multiplyScalar(f/l),l=f),l<.12&&(pi.set(0,-.12,0),l=.12),c.copy(t).add(pi),pi.divideScalar(l);let d=(n*n-s*s+l*l)/(2*l),u=Math.sqrt(Math.max(0,n*n-d*d));Hr.copy(r).addScaledVector(pi,-r.dot(pi)),Hr.lengthSq()<1e-5&&Hr.set(0,0,1),Hr.normalize(),sd.copy(t).addScaledVector(pi,d).addScaledVector(Hr,u);let h=cv.crossVectors(pi,Hr).negate().normalize().clone(),m=sd.clone(),x=m.clone().sub(t).normalize(),g=c.clone().sub(m).normalize();return df(a,t,x,h),df(o,m,g,h),{N:h,w:g}}arma(t,e,n,s,r){let a=0,o=D=>{let R=t.subarray(a,a+D);return a+=D,R},c=o(2),l=o(3),f=o(3),d=o(2),u=o(3),h=o(3),m=o(4),x=o(4),g=o(3),p=o(3),v=Wr.clone().makeRotationFromEuler(Zs.set(l[0],l[1],l[2],"YXZ")),b=pn().set(0,1+c[1],c[0]),y=v.clone().setPosition(b.clone()).multiply(Ka.makeTranslation(0,-1,0)),_=e[0];_.makeTranslation(0,1,0).multiply(Ka.makeRotationFromEuler(Zs.set(f[0]*.28,f[1]*.3,f[2]*.3,"YXZ"))),_.premultiply(y);let S=e[1];S.makeTranslation(0,1.18,0).multiply(Ka.makeRotationFromEuler(Zs.set(f[0],f[1],f[2],"YXZ"))),S.premultiply(y);let T=(D,R,O)=>pn().set(D,R-1.18,O).applyMatrix4(S),M=T(0,1.86,-.01),w=e[2];w.makeRotationFromEuler(Zs.set(f[0]*.3+d[0],f[1]*.18+d[1],f[2]*.35,"YXZ")),w.premultiply(v).setPosition(M);let E=(D,R,O)=>pn().set(O,R+c[1]*0,D).applyMatrix4(y);for(let[D,R,O,L]of[[-1,u,g,3],[1,h,p,6]]){let k=T(this.HO.x*D,this.HO.y,this.HO.z),G=E(R[0],R[1],R[2]*D);if(!r){let j=G.clone().sub(k),q=Math.min(1,j.length()/(this.la+this.lb));j.normalize(),k.addScaledVector(j,.055*q*q),k.y+=.05*Math.max(0,j.y)*q}let P=pn().set(O[2]*D,O[1],O[0]).transformDirection(v),C=pn(),F=this.dos(k,G,this.la,this.lb,P,e[L],e[L+1],C);df(e[L+2],C,F.w,F.N)}for(let[D,R,O]of[[-1,m,9],[1,x,12]]){let L=pn().set(this.CA.x*D,this.CA.y-1,this.CA.z).applyMatrix4(_),k=pn().set(R[2]*D,R[1],R[0]);{let F=Math.min(1,2.5*(Math.abs(Math.sin(l[0]/2))+Math.abs(Math.sin(l[2]/2))));if(F>0||l[1]){let j=k.clone();j.y-=1,j.applyMatrix4(v).add(b),k.applyAxisAngle(ov,l[1]),k.lerp(j,F)}}let G=pn().set(.22*D,0,1).transformDirection(v),P=pn(),C=this.dos(L,k,this.pa,this.pb,G,e[O],e[O+1],P);e[O+2].makeRotationFromEuler(Zs.set(R[3],D*.16*(r?0:1),0,"YXZ")),e[O+2].premultiply(v),e[O+2].setPosition(P)}return this.h.id==="mateo"||this.h.id==="panchito"?e[15].makeTranslation(0,.42,-.2).multiply(Ka.makeRotationFromEuler(Zs.set(n*.5,0,s*.4))).premultiply(S):e[15].makeTranslation(0,.42,-.1).multiply(Ka.makeRotationFromEuler(Zs.set(n,0,s))).premultiply(w),e}salida(t,e){for(let n=0;n<16;n++)e[n].multiplyMatrices(t[n],this.re[n]);return e}};function lv(i){let t={},e=new As(...i.ma),n=new As(i.ma[0]-i.mu[0],i.ma[1]-i.mu[1],i.ma[2]-i.mu[2]).normalize(),s=new As(0,0,1),r=new As().crossVectors(n,s),a=m=>{let x=Ni().makeBasis(r,n,s);return x.setPosition(e),m<0&&x.premultiply(Ni().makeScale(-1,1,1)),x},o=(m,x,g)=>{let p=[],v=[],b=[],y=[],_=[],S=x===1||x===2?Ni():a(x===5?-1:1),T=x===5;for(let[E,D,R]of g){let O=E.index?E.toNonIndexed():E;O.applyMatrix4(S);let L=new Vt(D).convertLinearToSRGB(),k=O.attributes;for(let G=0;G<k.position.count;G+=3)for(let P of T?[0,2,1]:[0,1,2])p.push(k.position.getX(G+P),k.position.getY(G+P),k.position.getZ(G+P)),v.push(k.normal.getX(G+P),k.normal.getY(G+P),k.normal.getZ(G+P)),b.push(L.r,L.g,L.b),y.push(R),_.push(x,0,0,0)}let M=new de;M.setAttribute("position",new Nt(p,3)),M.setAttribute("normal",new Nt(v,3)),M.setAttribute("tinta",new Nt(b,3)),M.setAttribute("mt",new Nt(y,1)),M.setAttribute("si",new ve(new Uint8Array(_),4));let w=new Uint8Array(_.length);for(let E=0;E<w.length;E+=4)w[E]=255;M.setAttribute("sw",new ve(w,4,!0)),t[m]=M},c=(m,x,g,p,v,b,y={})=>{let _=new on(m,x,g);return y.rx&&_.rotateX(y.rx),y.rz&&_.rotateZ(y.rz),_.translate(p,v,b),_},l=(m,x,g,p,v,b,y={})=>{let _=new We(x,m,g,y.n||14);return y.rx&&_.rotateX(y.rx),y.rz&&_.rotateZ(y.rz),_.translate(p,v,b),_},f=(m,x,g,p,v={})=>{let b=new Ye(m,16,12);return b.scale(v.sx||1,v.sy||1,v.sz||1),b.translate(x,g,p),b};o("tel",5,[[c(.035,.26,.15,-.02,.1,.1),"#1c1f28",3],[c(.012,.22,.125,-.042,.1,.1),"#7fe0b0",5]]),o("carp",5,[[c(.05,.52,.62,0,.2,.05),"#aeb6c4",3],[c(.054,.44,.54,0,.2,.05),"#2b3142",5],[c(.058,.05,.3,0,.32,.05),"#f0b43a",2]]),o("tarj",8,[[c(.012,.13,.2,-.02,.14,.02),"#ff8a1f",3],[c(.016,.03,.2,-.02,.17,.02),"#20222a",3]]);let d=(m,x,g)=>o(m,x,[[l(.27,.27,.022,-.02,.16,.1,{rz:1.57,n:22}),"#17171c",3],[l(.2,.2,.026,-.02,.16,.1,{rz:1.57,n:22}),"#2a2a32",2],[l(.1,.1,.032,-.02,.16,.1,{rz:1.57}),g,3]]);d("vin",5,"#ff4f86"),d("vin2",8,"#38c6f4"),o("almo",5,[[f(.34,0,.4,0,{sx:.48,sy:1.02,sz:.86}),"#f2efe8",0],[c(.1,.62,.52,0,.4,0),"#dfe6f2",0]]),o("hoja",5,[[c(.012,.34,.26,-.02,.18,.06),"#f6f2e6",0],[c(.016,.03,.18,-.02,.26,.06),"#5a6379",0],[c(.016,.03,.18,-.02,.18,.06),"#5a6379",0]]),o("claq",8,[[c(.4,.05,.34,0,.08,.1),"#20222a",0],[c(.42,.054,.07,0,.13,.1),"#f4f1e8",0]]),o("palo",5,[[l(.026,.026,.34,0,.05,.02,{rx:1.57}),"#20222a",2],[l(.013,.016,1.15,0,.05,.7,{rx:1.57}),"#dfe4ec",3],[c(.07,.17,.09,0,.11,1.28),"#c6ccd8",3]]),o("pesa",5,[[(()=>{let m=new fs(.115,.03,8,18);return m.rotateY(1.57),m.translate(0,.08,0),m})(),"#3a3d47",3],[f(.2,0,.32,0),"#2a2d36",3],[l(.115,.115,.402,0,.32,0,{rz:1.57}),"#e2562c",2]]),o("gall",5,[[l(.125,.125,.045,-.04,.06,.13,{rz:1.3}),"#d99a4a",2],...[[.03,.05],[-.05,.02],[0,-.06],[.06,-.03],[-.03,.08]].map(([m,x])=>[f(.02,-.065,.06+m,.13+x),"#4a2a18",2])]),o("ctrl",5,[[c(.1,.13,.36,-.05,.1,-.13),"#22252e",2],[c(.02,.2,.24,-.06,.24,-.13,{rz:.35}),"#58c8f0",5],[l(.008,.008,.24,-.02,.24,0),"#aeb6c4",3],[l(.008,.008,.24,-.02,.24,-.26),"#aeb6c4",3]]),o("camf",5,[[c(.24,.3,.44,-.12,.12,.06),"#22252e",2],[l(.09,.105,.24,-.12,.34,.1),"#14161c",3],[l(.085,.085,.02,-.12,.465,.1),"#7fc8f0",5],[c(.1,.14,.12,-.12,.1,.33),"#3a3f4c",2],[f(.022,-.25,.18,0),"#ff3b30",5]]),o("moch",5,[[f(.27,0,.34,0,{sx:.7,sy:1.05,sz:.95}),"#4e5640",0],[c(.1,.2,.3,-.17,.34,0),"#3a4130",0],[l(.02,.02,.2,0,.04,0,{rx:1.57}),"#14161d",2]]),o("espo",5,[[c(.12,.16,.24,0,.12,.03),"#ffd54a",0],...[[.05,.09],[-.03,0],[.02,-.06]].map(([m,x])=>[f(.05,.02,.2+m,.03+x),"#ffffff",4])]);for(let[m,x]of[["basD",5],["basI",8]])o(m,x,[[l(.024,.03,.22,0,.02,0),"#20222a",2],[l(.014,.016,1.1,0,.66,0),"#e23b34",3],[l(.045,.045,.012,0,1.1,0),"#20222a",2],[l(.012,.004,.1,0,1.25,0),"#cfd6e2",3]]);let u=(m,x,g,p,v,b={})=>{let y=new ma(m,x,6,12);return b.rx&&y.rotateX(b.rx),b.rz&&y.rotateZ(b.rz),y.scale(b.sx||1,b.sy||1,b.sz||1),y.translate(g,p,v),y};o("chor",5,[[u(.115,.3,-.03,.08,.14,{rx:1.57,sx:.72}),"#e0a64e",2],[u(.075,.44,.055,.1,.14,{rx:1.57}),"#a8391f",3],[u(.022,.34,.125,.12,.14,{rx:1.57}),"#6fae3a",2]]),o("birra",5,[[l(.075,.075,.26,0,.12,0),"#c98a1c",3],[l(.075,.028,.1,0,.3,0),"#c98a1c",3],[l(.028,.028,.1,0,.4,0),"#d8a03a",3],[l(.078,.078,.11,0,.12,0),"#f1ead6",0],[l(.034,.034,.025,0,.46,0),"#e8c23a",3]]),o("verde",5,[[l(.075,.075,.26,0,.12,0),"#2f8a3a",3],[l(.075,.028,.1,0,.3,0),"#2f8a3a",3],[l(.028,.028,.1,0,.4,0),"#3f9a48",3],[l(.078,.078,.1,0,.12,0),"#f1ead6",0]]),o("mic",5,[[l(.04,.058,.3,0,.14,0),"#2b2d34",2],[l(.066,.066,.03,0,.3,0),"#8f959e",3],[f(.098,0,.4,0,{sy:1.05}),"#b9bec6",3],[l(.1,.1,.016,0,.4,0),"#5c626c",3]]),o("taco",5,[[l(.022,.022,.3,0,.02,0),"#23252c",2],[l(.013,.013,1.05,0,.62,0),"#c79a5a",2],[l(.05,.05,.34,0,1.16,0,{rx:1.57}),"#a9713a",2],[l(.053,.053,.05,0,1.16,.13,{rx:1.57}),"#f1efe8",0],[l(.053,.053,.05,0,1.16,-.13,{rx:1.57}),"#c03a3a",0]]),o("pron",8,[[c(.024,.44,.34,-.02,.2,.08),"#8a5a32",2],[c(.028,.37,.28,-.022,.18,.08),"#f3f1ea",0],[c(.032,.018,.2,-.024,.28,.08),"#5a6a7c",0],[c(.032,.018,.2,-.024,.22,.08),"#5a6a7c",0],[c(.032,.018,.14,-.024,.16,.06),"#d0483e",0],[c(.05,.05,.12,-.02,.41,.08),"#b9bec6",3]]),o("casc",5,[[f(.25,0,.24,.02,{sx:.94,sy:1,sz:1.04}),"#2c2d31",3],[c(.4,.13,.2,0,.24,.17),"#5d6a7a",5],[c(.3,.07,.12,0,.08,.2),"#1b1c20",2],[l(.254,.254,.018,0,.36,.02),"#c8402f",3]]),((m,x)=>o(m,x,[[l(.2,.2,.095,0,.86,0,{rx:1.57,n:20}),"#cf8c40",2],[l(.15,.15,.095,0,.62,0,{rx:1.57,n:20}),"#cf8c40",2],[l(.06,.06,.1,0,.7,0,{rx:1.57}),"#2a1409",2],[c(.052,.62,.036,0,.22,.03),"#6b3a1e",2],[c(.092,.15,.032,0,-.13,.02),"#4f2814",2],[c(.14,.024,.104,0,.93,0),"#3a1d0e",2]]))("guit",5);{let m=x=>(x.rotateZ(.42),x.translate(-.02,1.14,.29),x);o("gtoc",1,[[m(l(.215,.215,.095,-.2,0,0,{rx:1.57,n:20})),"#cf8c40",2],[m(l(.16,.16,.095,.06,0,0,{rx:1.57,n:20})),"#cf8c40",2],[m(l(.062,.062,.1,-.02,0,0,{rx:1.57})),"#2a1409",2],[m(c(.62,.052,.036,.46,0,.03)),"#6b3a1e",2],[m(c(.16,.092,.032,.82,0,.02)),"#4f2814",2],[m(c(.024,.14,.104,-.28,0,0)),"#3a1d0e",2]])}o("cput",2,[[(()=>{let m=new Ye(.345,18,14);return m.scale(.93,1.03,1.02),m.translate(0,2.19,0),m})(),"#2c2d31",3],[c(.46,.15,.2,0,2.17,.245),"#5d6a7a",5],[c(.36,.08,.12,0,1.98,.28),"#1b1c20",2],[l(.35,.35,.02,0,2.33,0),"#c8402f",3]]),o("tapa",5,[[f(.3,0,.16,0,{sy:.42,sz:1.15}),"#dc9d48",2],[f(.28,0,.1,0,{sy:.2,sz:1.12}),"#f3dcae",0]]),o("mate",5,[[f(.105,0,.1,.02,{sy:.96}),"#7a4422",2],[l(.082,.088,.035,0,.18,.02),"#c9ced6",3],[l(.01,.01,.24,.03,.27,.06,{rx:.35}),"#dfe4ec",3],[l(.078,.078,.01,0,.198,.02),"#5f8a3a",0]]),o("mani",5,[[c(.07,.17,.2,0,.1,.04),"#e4d3a4",0],[c(.074,.09,.16,0,.1,.04),"#c8452e",0],...[[0,0],[.05,.05],[-.04,.06]].map(([m,x])=>[f(.024,m,.2+x*.3,.04+x),"#c99a56",2])]),o("pinz",5,[[c(.018,.95,.045,.035,.46,0,{rz:-.04}),"#cfd4dc",3],[c(.018,.95,.045,-.035,.46,0,{rz:.04}),"#cfd4dc",3],[c(.1,.035,.05,0,0,0),"#8f959e",3],[c(.02,.12,.075,.018,.94,0),"#aeb4be",3],[c(.02,.12,.075,-.018,.94,0),"#aeb4be",3]]),o("cost",5,[[c(.09,.62,.36,0,.44,.04),"#8a3a20",3],[c(.094,.56,.05,0,.44,.12),"#a9512c",3],[c(.094,.56,.05,0,.44,-.03),"#a9512c",3],...[0,1,2,3,4].map(m=>[u(.028,.42,0,.19+m*.125,.05,{rx:1.57}),"#efe2c4",2])]),t.pt={};for(let[m,x,g,p,v]of[["palo",5,0,.11,1.24],["pesa",5,0,.34,0],["basD",5,0,1.1,0],["basI",8,0,1.1,0],["vin",5,0,.34,.14],["vin2",8,0,.34,.14],["almo",5,0,.62,0],["carp",5,0,.44,0],["moch",5,0,.5,0],["camf",5,-.12,.4,.1],["chor",5,0,.2,.3],["mic",5,0,.42,0],["taco",5,0,1.16,0],["casc",5,0,.4,.1],["guit",5,0,.95,0],["pinz",5,0,.95,0],["cost",5,0,.72,0],["verde",5,0,.4,0]])t.pt[m]=[x===5?0:1,new As(g,p,v).applyMatrix4(a(x===5?-1:1)),x];return t}var hv={car:["carp"],sel:["tel"],aud:["tel"],gol:["palo"],ket:["pesa"],com:["gall"],dro:["ctrl"],cam:["camf"],moc:["moch"],duc:["espo"],bas:["basD","basI"]},fv=()=>({...oe,lp:qa,lc:Gr,am:Vr,rl:Za}),eo=class{constructor(t){this.esc=t,this.l={},this.f=[],this.n=0}static async carga(t,e){let n=await fetch(t+"cuerpos.json?v=14");if(!n.ok)throw new Error("cuerpos "+n.status);let s=await n.json();await Promise.all(e.map(async r=>{let a=await nv(s[r]);a.h.id=r,a.at=await new Ia().loadAsync(t+r+".webp"),a.at.flipY=!1,a.at.colorSpace=Zn,a.at.anisotropy=4,a.hu=new mf(a.h),a.co=lv(a.h),a.pt=a.co.pt,delete a.co.pt,hf[r]=a}))}static hay(t){return!!hf[t]}crea(t,e){let n=hf[t],s=Array.from({length:16},Ni),r={...fv(),hu:{value:s},tin:{value:new ae},fl:{value:0},alf:{value:1},gro:{value:0},atl:{value:n.at}},a={...r,gro:{value:.85}},o=new ge;o.matrixAutoUpdate=!1;let c=new Re({uniforms:r,vertexShader:ff,fragmentShader:iv}),l=new Re({uniforms:a,vertexShader:ff,fragmentShader:sv,side:bn}),f=new us({depthPacking:Ga});f.onBeforeCompile=h=>{h.uniforms.hu=r.hu,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+ad).replace("#include <begin_vertex>","vec3 transformed=(piel()*vec4(position,1.)).xyz;")};let d=h=>{let m=new $t(h,c),x=new $t(h,l);m.frustumCulled=x.frustumCulled=!1,m.castShadow=!0,m.customDepthMaterial=f,m.renderOrder=5,x.renderOrder=5;let g=new ge;return g.add(m,x),g};o.add(d(n.g));let u={};for(let h in n.co)u[h]=d(n.co[h]),u[h].visible=!1,o.add(u[h]);return this.esc.add(o),{id:t,m:n,g:o,u:r,hu:s,co:u,o:Array.from({length:16},Ni),q:pf(ft({}),new Float32Array(ws)),ob:new Float32Array(ws),of:new Float32Array(ws),ov:new Float32Array(ws),vq:new Float32Array(ws),pu:[pn(),pn(),pn(),pn()],ex:0,ez:0,vx:0,vz:0,px:0,py:0,uso:0,nue:1}}empieza(){this.n++}pone(t,e,n,s,r,a,o){let c=this.l[t];c&&c.id!==e&&(this.esc.remove(c.g),c=null),c||(c=this.l[t]=this.crea(e)),c.uso=this.n,c.g.visible=!0;let l=a.po,f=Array.isArray(l)?to[l[0]][Math.min(l[1],to[l[0]].length-1)]:l;pf(f,c.ob);let d=a.clip||(Array.isArray(l)?l[0]+l[1]:"libre");if(a.k!==0)if(c.nue)c.of.fill(0),c.ov.fill(0),c.q.set(c.ob),c.nue=0,c.cv=d;else{if(c.cv!==d){c.cv=d;for(let w=0;w<ws;w++){let E=c.q[w]-c.ob[w];w>1&&w<5&&(E-=Math.round(E/id)*id),c.of[w]=E,c.ov[w]=w>1&&w<5?0:$a(c.vq[w],-9,9)*.6}}let T=(a.k||22)*1.15,M=Math.exp(-T*o);for(let w=0;w<ws;w++){let E=c.ov[w]+T*c.of[w],D=(c.of[w]+E*o)*M;c.ov[w]=(c.ov[w]-T*E*o)*M,c.of[w]=D;let R=c.ob[w]+D;o>0&&(c.vq[w]=c.vq[w]*.4+.6*(R-c.q[w])/o),c.q[w]=R}}let u=(n-c.px)*Math.sign(a.d||1),h=s-c.py;if(c.px=n,c.py=s,o>0&&Math.abs(u)<60&&Math.abs(h)<60&&c.uso2){o=Math.min(o,1/30);let T=$a(u*.05,-1,.55)-$a(h*.035,-.35,.9);c.vx+=((-T*.9-c.ex)*150-c.vx*11)*o,c.vz+=((Math.sin(oe.t.value*2.1+n)*.05-c.ez)*90-c.vz*8)*o,c.ex=$a(c.ex+c.vx*o,-1.1,.75),c.ez=$a(c.ez+c.vz*o,-.5,.5)}c.uso2=1;let m=a.vivo?Math.sin(oe.t.value*3.2+(a.fa||0)):0,x=c.q[1],g=c.q[9];c.q[1]+=m*.012;{let T=(a.r||a.gira||a.yaw!==void 0&&!a.pe?0:1)*Math.max(0,1-1.6*Math.abs(Math.sin(c.q[3]/2))-1.6*Math.abs(Math.sin(c.q[2]/2)));c.q[9]-=(.3+Math.max(0,(a.yaw||.8)-.8)*.75)*T*Math.sign(a.d||1)}c.m.hu.arma(c.q,c.o,c.ex,c.ez),c.q[1]=x,c.q[9]=g,(a.sinm||e==="panchito"&&a.lle&&(a.lle[0]==="guit"||a.lle[0]==="gtoc"))&&c.o[15].scale(pi.set(.01,.01,.01)),c.m.hu.salida(c.o,c.hu);let p=gf*(a.s||1)*(ev[e]||1),v=a.sy||1,b=(a.yaw===void 0?.8:a.yaw)*(a.d===void 0?1:a.d)+(a.gira||0),y=c.g.matrix;if(y.makeScale(.94*p*Math.pow(v,-.5),1.04*p*v,.94*p*Math.pow(v,-.5)),y.premultiply(Wr.makeRotationY(b)),a.r){let T=(a.y0===void 0?1:a.y0)*p;y.premultiply(Wr.makeTranslation(0,-T,0)).premultiply(Wr.makeRotationZ(-a.r)).premultiply(Wr.makeTranslation(0,T,0))}if(y.premultiply(Wr.makeTranslation(n,s,r)),c.g.matrixWorldNeedsUpdate=!0,[5,8,11,14].forEach((T,M)=>c.pu[M].setFromMatrixPosition(c.o[T]).applyMatrix4(y)),a.lle)for(let T of a.lle){let M=c.m.pt[T];M&&c.pu[M[0]].copy(M[1]).applyMatrix4(c.hu[M[2]]).applyMatrix4(y)}let _=a.t;c.u.tin.value.set(_?_.r:0,_?_.g:0,_?_.b:0,_&&a.ta||0),c.u.fl.value=a.fl||0,c.u.alf.value=a.a===void 0?1:a.a;let S=a.lle||Array.isArray(l)&&hv[l[0]]||[];for(let T in c.co)c.co[T].visible=S.includes(T);return c}estela(t,e,n,s){let r=this.f.find(a=>a.t<=0);if(!r){if(this.f.length>=8)return;let a=Array.from({length:16},Ni),o=new Re({uniforms:{...oe,hu:{value:a},tin:{value:new ae},gro:{value:.3}},vertexShader:ff,fragmentShader:rv,transparent:!0,depthWrite:!1,blending:Ri,blendSrc:ni,blendDst:ni}),c=new $t(t.m.g,o);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=4,this.esc.add(c),r={q:c,m:o,hu:a,t:0},this.f.push(r)}r.q.geometry=t.m.g,r.q.visible=!0,r.q.matrix.copy(t.g.matrix),r.q.matrix.elements[14]-=6,r.q.matrixWorldNeedsUpdate=!0,t.hu.forEach((a,o)=>r.hu[o].copy(a)),r.t=r.d=s,r.a=n,r.m.uniforms.tin.value.set(e.r,e.g,e.b,n)}termina(t){for(let e in this.l)this.l[e].uso!==this.n&&(this.l[e].g.visible=!1,this.l[e].nue=1);for(let e of this.f)e.t<=0||(e.t-=t,e.m.uniforms.tin.value.w=e.a*Math.max(0,e.t/e.d),e.t<=0&&(e.q.visible=!1))}vacia(){for(let t in this.l)this.l[t].g.visible=!1,this.l[t].nue=1;for(let t of this.f)t.t=0,t.q.visible=!1}};var cd=Math.PI*2,ze=Math.sin,xf=Math.cos;var Xr=(i,t)=>Object.fromEntries(t.map(e=>[e,[i]])),ld={colo:{s4:["mani"]},chori:{...Xr("chor",["t","x","y","z","j3","d"]),s1:["birra"],s4:["birra"],s3:["tapa"],U:{n:["birra"],h:99}},paqui:Xr("mic",["j3","t","u","d","n","f","a","x","y","z","s1","s2","s3","s4","U"]),gavo:{...Xr("taco",["j1","j2","j3","t","u","d","n","f","b","a","v","x","y","z","s1","s2","U"]),s4:["pron"]},huguito:{t:["vin"],d:["vin"],x:["vin"],n:["vin","vin2"],z:["vin","vin2"],s1:{n:["vin"],h:10},s2:["vin2"]},negro:{...Xr("casc",["j3","t","u","x","y","z","b","a"]),s1:["tel"],s4:{n:["casc"],h:13,d:["cput"]},s2:["cput"],s3:["cput"],U:["cput"]},panchito:{...Xr("guit",["j3","t","u","d","n","a","x","y","z"]),s1:["gtoc"],U:["gtoc"],s3:["gtoc"],s4:["mate"]},nardo:{...Xr("cost",["t","x","y","z","u"]),d:["pinz"],s1:["pinz"],f:["pinz"],s4:["pinz"],U:["pinz"]}},hd=(i,t,e,n)=>{let{LU:s,LM:r,AG:a,AN:o,EN:c,CO:l,JU:f,PI_:d,am:u,G:h}=n,{agus:m,nacho:x,benja:g,alfre:p,mateo:v}=e,b=(V,J=3.6,mt=1.62)=>zt=>{let qt=t(zt*mt/60,J,0);return{...qt,...V(zt,qt)}},y=(V,J={})=>h(u(.6,1.26,.14),{p:[-.02,-.1],t:[.34,0,0],c:[-.24,0],pD:[.12,.52,.34,-.1],pI:[.12,.52,.34,-.1],y:V},J),_=[h(u(-.1,2.44,.1),{p:[-.12,0],t:[-.3,-.1,0],c:[-.16,0]},a),h(u(1,1.04,.04),{p:[.3,-.28],t:[.7,.06,0],c:[-.32,0]},s),h(u(.84,.86,.05),{p:[.26,-.26],t:[.62,.05,0],c:[-.28,0]},s)],S=[{p:[-.12,-.16],t:[.04,-1.2,.05],c:[0,.9],D:[-.52,1.66,.24],I:[-.3,1.66,-.12],...a},h({p:[.26,-.2],t:[.3,.62,0],c:[0,-.4],D:[1,1.34,-.04],I:[.88,1.38,.14]},s),h({p:[.24,-.18],t:[.2,1.34,0],c:[0,-.8],D:[.46,1.5,-.56],I:[.5,1.44,.14]},s)],T=[h({p:[-.02,-.48],t:[.8,-.4,0],c:[-.4,.2],D:[-.1,.66,.2],I:[.06,.7,.06]},o),h({p:[.06,.04],t:[-.22,.4,0],c:[-.46,-.1],D:[.44,2.44,.02],I:[.38,2.36,.16],y:16},d),h({p:[.04,.04],t:[-.38,.55,0],c:[-.4,-.2],D:[-.1,2.44,-.04],I:[-.04,2.34,.22],y:12},d)],M=[h({p:[-.04,-.42],t:[.56,-.8,0],c:[-.2,.4],D:[-.14,.96,.34],I:[.04,.96,.14]},o),h({r:[0,2.4,0],p:[0,-.36],t:[.4,.2,0],c:[-.2,0],D:[.86,1.1,.02],I:[.8,1.14,.1]},o),h({r:[0,12.1,0],p:[0,-.32],t:[.36,.2,0],c:[-.2,0],D:[.88,1.14,.02],I:[.82,1.18,.1]},o)],w=(V={})=>[h({p:[0,-.42],t:[.5,-.5,0],D:[.1,1,.36],I:[.34,1.1,.3]},a),h({r:[0,2.4,0],p:[0,.06],t:[-.1,.3,-.06],c:[-.4,0],D:[.24,2.54,.04],I:[-.02,1.3,.6],...V},f),h({r:[0,18.6,0],p:[0,.06],t:[-.08,.3,-.06],c:[-.4,0],D:[.16,2.54,.06],I:[-.02,1.24,.66],...V},f)],E=V=>{let J=Math.abs(ze(V*.2));return h(u(.12,2.4-.22*J,.34),{p:[0,-.03-.1*J],t:[-.1+.2*J,0,0],c:[-.36+.3*J,0],eD:[0,0,1],eI:[0,0,1]},o)},D={...x,j1:p.j1,j2:x.j1,j3:p.j3,t:p.t,d:p.d,h:x.h,f:p.f,n:p.n,b:x.b,a:x.a,v:x.v,u:[h(u(.3,.92,.2),{p:[0,-.42],t:[.56,0,0],c:[-.2,0]},a),h(u(.34,2.36,.22),{p:[.06,.04],t:[-.18,0,0],c:[-.44,0],y:18},d),h(u(.1,2.44,.4),{p:[.02,.04],t:[-.26,0,0],c:[-.46,0],y:14},d)],x:[h(u(-.1,1.2,.44),{p:[-.3,-.22],t:[.2,0,0],c:[-.1,0],pD:[-.46,.125,.22,0],pI:[.2,.125,.2,0]}),h(u(-.46,1.1,.4),{p:[.5,-.3],t:[1.26,0,0],c:[.4,0],pD:[-.6,.2,.18,.7],pI:[.54,.125,.2,0]}),h(u(-.3,1.12,.44),{p:[.42,-.2],t:[.9,0,0],c:[-.1,0],pD:[-.54,.2,.18,.6],pI:[.52,.125,.2,0]})],y:[h({p:[0,-.5],t:[.86,-.1,0],c:[-.4,0],D:[.24,.56,.24],I:[.3,.56,.24]},o),h(u(.3,2.46,.24),{p:[.04,.05],t:[-.24,0,0],c:[-.5,0],y:26},f),h(u(.1,2.5,.4),{p:[.02,.05],t:[-.3,0,0],c:[-.5,0],y:30},f),h({p:[0,-.28],t:[.3,0,0],y:0},o)],z:p.z,s1:[h(u(-.1,.92,.2),{p:[-.08,-.28],t:[.52,-.2,0],c:[-.1,0]},a),h(u(.94,1.62,.1),{p:[.22,-.14],t:[.1,0,0],c:[-.1,0]},s),h(u(.7,2.06,.16),{p:[.2,-.12],t:[-.1,0,0],c:[-.2,0]},s)],s2:b((V,J)=>({p:[-.1,J.p[1]-.02],t:[.3,.1,0],c:[-.16,0],D:[.3+.18*ze(V*.7),2.3+.12*xf(V*.7),.1],I:[.62,1.44,.1],eD:[.1,0,1]})),s3:[h(u(.3,.9,.3),{p:[0,-.46],t:[.6,0,0]},a),{r:[0,0,-.42],p:[0,.06],t:[.1,.2,.1],c:[-.2,0],D:[.3,1.06,.1],I:[-.1,1.9,.6],eI:[-.2,0,1],pD:[.36,.8,.1,.3],pI:[.3,.76,.3,.3]},{r:[0,0,-.2],p:[0,.06],t:[-.1,.1,0],c:[-.3,0],D:[.1,2.44,.24],I:[.1,2.44,.24],eD:[.1,0,1],eI:[.1,0,1],pD:[.1,.4,.14,.6],pI:[.24,.52,.14,.4]}],s4:V=>{let J=(V-8)%16/16,mt=V<8?0:J<.3?ze(J/.3*1.57):Math.max(0,1-(J-.3)*2.4);return i(h({p:[0,-.03],t:[-.08-.12*mt,.1,0],c:[-.1-.42*mt,-.1],D:[.4+.06*mt,1.3+.42*mt,.12],I:[.3,1.12,.24],eD:[-.4,-.8,.6]},d))},U:V=>{if(V<16)return p.U(V);if(V>74)return i({});let J=ze(V*.4)*.2;return i(h({p:[.1,-.16],t:[.16,.4,0],c:[-.2,-.3],D:[.9,1.9+J,-.04],I:[.24,1.98-J,.4],eI:[0,-.2,1]},s))}},R={...m,j1:x.j1,j2:p.j2,j3:_,t:S,h:v.h,n:x.n,f:m.f,b:p.b,a:m.a,v:x.v,u:[h({p:[0,-.36],t:[.34,-.46,.08],D:[.06,.96,.28],I:[.34,1.18,.22]},a),{p:[.06,.05],t:[-.14,.55,-.08],c:[-.42,0],D:[.4,2.5,-.02],I:[0,1.1,.34],pD:[-.14,.16,.14,.9],pI:[.34,.6,.12,.4],y:18},{p:[.03,.05],t:[-.16,.65,-.05],c:[-.36,0],D:[.04,2.5,.1],I:[-.04,1.12,.36],pD:[-.12,.14,.14,.95],pI:[.28,.5,.12,.4],y:16},h({p:[0,-.26],t:[.3,-.1,0],y:0},a)],d:p.d,x:[{p:[-.18,-.22],t:[-.04,-1.2,.06],c:[0,.8],D:[-.6,1.8,.2],I:[.44,1.44,.14],...a},h({p:[.38,-.26],t:[.44,.95,0],c:[-.05,-.5],D:[1.12,1.3,-.18],I:[-.18,1.3,.36]},s),h({p:[.34,-.24],t:[.4,1.26,0],c:[0,-.6],D:[.66,1,-.44],I:[-.14,1.3,.36]},s)],y:T,z:M,s1:[{p:[-.04,-.1],t:[-.1,-.5,0],c:[0,.2],D:[-.06,1.8,.3],I:[.34,1.3,.2],...a},h({p:[.2,-.16],t:[.24,.6,0],c:[0,-.4],D:[1.04,1.66,-.06],I:[0,1.1,.36]},s),h({p:[.18,-.14],t:[.22,.7,0],c:[0,-.4],D:[1,1.34,-.1],I:[0,1.1,.36]},s)],s2:V=>{let J=Math.min(1,V/6);return i(h({r:[-.52*J,0,0],p:[.06*J,-.46*J],t:[.2,.2,0],c:[.35*J,-.2],D:[-.3,1.3,.44],I:[.3,1.86,.3],eI:[-.2,0,1],pD:[.72*J,.17,.1,-.2],pI:[.16,.4*J+.125,.18,.5]}))},s3:[h(u(.24,1,.3),{p:[0,-.48],t:[.6,0,0],c:[-.2,0]},a),h(u(.12,2.5,.2),{p:[0,.06],t:[-.12,0,0],c:[-.3,0],eD:[.1,0,1],eI:[.1,0,1]},f),h(u(.1,2.46,.34),{p:[0,.05],t:[-.1,0,0],c:[-.24,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.12,.34,.18,1],pI:[.1,.44,.18,.8]})],s4:V=>V<8?i(h({p:[0,-.02],t:[-.04,.1,0],D:[.44,1.5,.08],I:[.1,1.06,.34]},d)):V<26?i(h({p:[-.02,-.02],t:[-.26,.1,0],c:[-.46,-.1],D:[.24,1.98+.02*ze(V),.05],I:[.05,1.04,.36],eD:[.4,.2,1]},d)):V>38?i({}):i(h({p:[.1,-.12],t:[.3,.2,0],c:[-.24,-.1],D:[.5,2.2,.2],I:[-.1,1.1,.42]},r)),U:V=>V<18?i(h({p:[-.04,-.08],t:[-.18,.1,0],c:[-.3,0],D:[.2,2.44,.12],I:[.2,1.3,.3],eD:[.2,0,1]},d)):V>76?i({}):i(E(V))},O=(V,J)=>({D:[.4,1.66+V*.02,.1],eD:[.2,-1,.6],I:[.56+.18*J,1.5+.22*V,.2],eI:[-.2,-1,.6]}),L={...m,j1:m.j1,j2:x.j2,t:[{p:[-.1,-.16],t:[.02,-1,0],c:[0,.7],D:[-.4,1.6,.36],I:[.46,1.44,.14],...a},h({p:[.3,-.22],t:[.34,.9,0],c:[0,-.5],D:[1.12,1.58,-.16],I:[-.1,1.3,.38]},s),h({p:[.28,-.2],t:[.3,.96,0],c:[0,-.5],D:[1.08,1.54,-.18],I:[-.1,1.3,.38]},s)],j3:S,u:p.u,d:v.d,h:m.h,n:v.n,f:p.f,b:m.b,a:v.a,v:v.v,x:_,y:T,z:M,s1:V=>{if(V<7)return i(h({p:[-.04,-.08],t:[0,-.3,0],D:[.2,1.62,.16],I:[.4,1.4,.2]},d));if(V>38)return i({});let J=ze(V*2.6)*.02;return i(h({p:[.16+J,-.18],t:[.18,.55,0],c:[-.06,-.35],D:[1.02,1.62+J,-.02],I:[.06,2,.34],eI:[-.2,0,1]},s))},s2:b((V,J)=>({p:[.06,J.p[1]-.02],t:[.22,.12*ze(V*.5),0],c:[-.14,0],...O(ze(V*.8),xf(V*.8)),I:[.74+.26*Math.max(0,ze(V*1.05)),1.46+.18*xf(V*.6),.06]})),s3:[h({p:[0,-.42],t:[.5,0,0],D:[.36,1.1,.1],I:[.36,1,.14]},a),h({p:[0,.06],t:[-.12,.1,0],c:[-.36,0],D:[.3,2.44,.02],I:[.26,1.9,.22],eD:[.2,0,1],pD:[-.1,.12,.1,1],pI:[.12,.2,.1,.9]}),h({p:[0,.06],t:[-.16,.1,0],c:[-.42,0],D:[.26,2.5,.02],I:[-.1,1.6,.8],eD:[.2,0,1],pD:[-.16,.16,.12,1],pI:[.2,.3,.12,.8]})],s4:[h({p:[0,-.04],t:[-.06,-.2,0],c:[0,.1],...O(0,0)},d),h({p:[.22,-.16],t:[.24,.6,0],c:[.06,-.3],D:[1.08,1.72,0],I:[-.16,1.24,.44],eI:[-.6,.2,1]},s),h({p:[.22,-.16],t:[.22,.56,.06],c:[.02,-.3],D:[1.08,1.74,0],I:[-.16,1.24,.44],eI:[-.6,.2,1]},s)],U:V=>{if(V<22)return i(h({p:[-.02,-.02],t:[-.14,.2,0],c:[-.24,-.1],...O(ze(V*.5),1)},d));if(V>70)return i({});let J=ze(V*2.2)*.015;return i(h({p:[-.04,-.02],t:[-.18,.1,0],c:[-.3,0],D:[.96,1.7+J,.12],I:[-.1,1.8+J,.92],eD:[0,-1,.3],eI:[-.2,-1,.3]},o))}},k={...g,j1:v.j1,j2:g.j2,j3:g.j3,t:S,u:g.u,d:g.d,h:m.h,n:M.map(V=>({...V,p:[0,.03],pD:[-.18,.4,.14,.8],pI:[.2,.46,.14,.6]})),f:_.map((V,J)=>({...V,p:[.02,.04],pD:[-.3,.34,.14,1],pI:[.14,.5,.13,.7]})),b:p.b,a:v.a,v:v.v,x:[{p:[-.12,-.14],t:[.04,-1.34,.06],c:[0,1],D:[-.5,2.06,.2],I:[-.24,1.9,-.1],...a},h({p:[.26,-.24],t:[.56,.36,0],c:[0,-.2],D:[.86,.98,0],I:[.84,1.06,.08]},s),h({p:[.24,-.1],t:[-.04,1.3,-.05],c:[-.05,-.8],D:[.3,2.16,-.3],I:[.16,2.06,.16]},s)],y:T,z:M,s1:[{p:[-.06,-.16],t:[.16,-1.1,0],c:[0,.7],D:[-.4,1.7,.2],I:[-.1,1.6,0],...a},h({p:[.12,-.22],t:[.62,.2,0],c:[-.1,-.1],D:[.6,.86,.02],I:[.62,.96,.06]},r),h({p:[.18,-.08],t:[.1,1,0],c:[-.05,-.5],D:[.7,1.86,-.16],I:[.56,1.8,.1]},r)],s2:V=>{let J=Math.min(1,V/7),mt=Math.abs(ze(V*.3))*5;return G(V,J,34*J+mt,V>40)},s3:[h(u(.3,1,.26),{p:[0,-.46],t:[.6,0,0]},a),h({r:[.3,0,0],p:[.04,.06],t:[0,.2,0],c:[-.3,0],D:[.7,2.2,.04],I:[.3,1.6,.4],pD:[-.4,.4,.13,1],pI:[.3,.7,.12,.4]}),h({r:[.18,0,0],p:[.04,.06],t:[-.1,.1,0],c:[-.3,0],D:[.44,2.4,.06],I:[-.1,1.6,.6],pD:[-.3,.36,.13,1],pI:[.26,.62,.12,.4]})],s4:[h({p:[-.02,-.06],t:[.1,-.2,0],c:[.24,0],I:[.4,1.4,.1],D:[.2,1.34,.2]},d),h({p:[.22,-.16],t:[.24,-.62,0],c:[0,.4],I:[1.04,1.6,0],D:[-.06,1.24,.36]},s),h({p:[.2,-.14],t:[.18,-.4,0],c:[.1,.2],I:[.76,1.56,.06],D:[.44,1.62,.1]},s)],U:V=>V<16?p.U(V):V>74?i({}):i(h({p:[.16,-.16],t:[.22,.5,0],c:[-.1,-.3],D:[.7+.14*ze(V*.3),2.3,-.02],I:[-.06,1.1,.38]},s))},G=(V,J,mt,zt)=>{if(zt)return{...i({}),y:0};let qt=i(y(0,{p:[-.02,-.12*J+.02*ze(V*.6)],D:[.24+.6*J+.08*ze(V*.5),1.6-.4*Math.max(0,ze(V*.22)),.06],I:[.6,1.26,.12]}));return qt.y=mt,qt},P={...m,j1:p.j1,j2:m.j2,j3:v.j3,t:m.t,u:m.u,d:m.d,h:p.h,n:m.n,f:g.f,b:m.b,a:p.a,v:m.v,x:[{r:[0,-.6,0],p:[-.18,-.22],t:[0,-1,0],c:[0,.9],D:[-.6,1.56,.4],I:[.5,1.46,.12],...a},{r:[0,cd,0],p:[.36,-.24],t:[.36,.92,0],c:[-.05,-.5],D:[1.12,1.52,-.16],I:[-.16,1.3,.38],...s,pre:{r:[0,3.2,0],p:[.06,-.1],D:[.5,1.7,.6]}},{r:[0,cd,0],p:[.32,-.2],t:[.24,1.24,0],c:[0,-.6],D:[.62,1.7,-.44],I:[-.14,1.3,.38],...s}],y:m.y,z:m.z,s1:[{p:[-.08,-.18],t:[.14,1.1,0],c:[0,-.6],D:[.24,1.3,-.46],I:[.1,1.3,.4],...a},h({p:[.24,-.2],t:[.2,-.1,0],D:[1.08,1.66,.1],I:[-.2,1.3,.44]},s),h({p:[.22,-.16],t:[.12,-.76,0],c:[0,.4],D:[.44,1.7,.8],I:[-.14,1.34,.42]},s)],s2:V=>{if(V>26)return i({});let J=ze(V*1.4);return i(h({p:[.14,-.3],t:[.42,.2+.24*J,0],c:[-.2,-.1],D:[.8+.16*J,1.1,.04],I:[.7,1.12,.16],eD:[-.4,.5,.8]},s))},s3:w({I:[0,1.9,.7]}),s4:V=>{if(V<9)return i(h({p:[0,-.24],t:[.4,0,0],D:[.44,1.1,.16],I:[.44,1.1,.16]},o));if(V>40)return i({});let J=(V-12)%10/10,mt=Math.max(0,1-J*2.2);return i(h({p:[0,-.1-.3*mt],t:[.1+.44*mt,0,0],c:[-.1-.2*mt,0],D:[.5,1.02+.7*(1-mt),.2],I:[.46,1.02+.7*(1-mt),.24]},o))},U:m.U},C={...x,j1:x.j1,j2:m.j2,j3:S,t:p.t,u:m.u,d:v.d,h:x.h,n:p.n,f:m.f,b:m.b,a:v.a,v:p.v,x:_,y:T,z:M,s1:[{p:[0,-.04],t:[.1,-.2,0],c:[.24,0],D:[.44,1.44,.08],I:[.2,1.3,.24],...d},h({p:[.16,-.12],t:[.16,.56,0],c:[0,-.3],D:[1.02,1.76,-.08],I:[0,1.12,.38]},r),h({p:[.14,-.1],t:[.1,.8,0],c:[0,-.4],D:[.86,1.96,-.3],I:[0,1.12,.38]},r)],s2:V=>{let J=Math.min(1,V/7);if(V>38)return i({});let mt=i(y(0,{p:[-.06,-.18*J+.01*ze(V*2)],t:[.62,.06*ze(V*.4),0],c:[-.46,0],D:[.7,1.22,.2],I:[.7,1.22,.2]}));return mt.y=20*J,mt},s3:V=>{let J=Math.min(1,V/6),mt=i(h(u(.6,1.62,.18),{r:[-.55*J,0,0],p:[0,-.04],t:[.1,0,0],c:[.1,0],pD:[.34,.5,.26,-.2],pI:[.34,.5,.26,-.2]}));return mt.y=6,mt},s4:V=>{if(V<17){let J=Math.min(1,V/11);return i(h(u(.24-.1*J,1.4+.92*J,.2),{p:[0,-.06],t:[.04,0,0],c:[-.04,0],eD:[-.2,0,1],eI:[-.2,0,1]},d))}return V<34?i(x.x[1]):i({})},U:V=>{if(V<20){let J=V/20;return i(h({p:[-.04,-.1],t:[.1,-.6+.8*J,0],c:[0,.4-.6*J],D:[.2+.4*J,1.6+.6*J,.2],I:[.3,1.2,.3]},a))}return V>74?i({}):i(h({r:[0,0,0],p:[.02,-.14],t:[-.1,.5,.08],c:[-.12,-.4],D:[.4,2.4,.1],I:[-.2,1.2,.5],eI:[-.6,.2,1]},o))}},F=(V,J)=>({D:[.22+.04*V,1.24-.14*V,.06],I:[.52,1.62,.46],eD:[-1,.2,.8],eI:[-.3,-1,.5],t:[.02,-.2,0],c:[.1,.1]}),j={...v,j1:m.j1,j2:p.j2,j3:_,t:S,u:T.map((V,J)=>J?{...V,y:8}:V),d:g.d,h:p.h,n:M.map(V=>({...V,p:[0,.03],pD:[-.18,.4,.14,.8],pI:[.2,.46,.14,.6]})),f:p.f,b:m.b,a:v.a,v:x.v,x:[h(u(-.3,2.3,.12),{p:[-.14,-.04],t:[-.26,-.5,0],c:[-.1,.3]},a),h(u(1.04,1.1,.04),{p:[.34,-.3],t:[.72,.1,0],c:[-.3,0]},s),h(u(.9,.8,.05),{p:[.3,-.3],t:[.7,.08,0],c:[-.3,0]},s)],y:T,z:M,s1:V=>V<9?i(h({p:[-.06,-.1],...F(-1,0)},d)):V<13?i(h({p:[.1,-.16],...F(1.4,0),t:[.14,.3,0],c:[-.1,-.2]},r)):V>28?i({}):i(h({p:[.12,-.16],t:[.12,.34,0],c:[-.12,-.2],D:[.6,1.9,.1],I:[.52,1.62,.4]},r)),s2:V=>{let J=V*1.25,mt=Math.max(0,ze(J)),zt=Math.max(0,-ze(J)),qt=ze(V*.42)*.16;return i({p:[.02,-.1+.03*Math.abs(ze(J))],t:[.06,.1*ze(V*.42),0],c:[-.06,0],D:[-.24,1.1,.18],I:[-.24,1.1,.18],eD:[-.8,.1,.8],eI:[-.8,.1,.8],pD:[.04+qt+.3*mt,.125+.4*mt,.1,.5*mt],pI:[.04-qt+.3*zt,.125+.4*zt,.1,.5*zt]})},s3:w({D:[.1,1.4,.3],I:[.3,2.3,.2]}),s4:V=>V<14?i(h({p:[0,-.04],t:[.06,.1,0],c:[.22,0],D:[.48,1.34,.06],I:[.44,1.3,.16]},d)):V<48?i(h({p:[0,-.03],t:[-.04,.1,0],c:[.02+.02*ze(V*.4),-.1],D:[.36,1.6,.04],I:[.1,1.06,.34],eD:[.2,-1,.7]},d)):i(h({p:[0,-.03],t:[-.06,.1,0],c:[-.1,-.1],D:[.6,1.5,.1],I:[.4,1.9,.2]},d)),U:V=>{if(V>98)return i({});let J=ze(V*.72);return i(h({p:[-.02,-.1-.04*Math.abs(J)],...F(J,0),t:[-.12,-.1,.05*J],c:[-.34,0]},o))}},q={...x,j1:[{p:[-.04,-.12],t:[.02,-.7,0],c:[0,.4],D:[-.2,1.4,.5],I:[.4,1.4,.2]},h({p:[.18,-.14],t:[.24,.8,0],c:[0,-.5],D:[1.02,1.56,-.02],I:[0,1.26,.38]},r),h({p:[.16,-.14],t:[.22,.9,0],c:[0,-.5],D:[.92,1.52,-.06],I:[0,1.26,.38]},r)],j2:m.j1,j3:x.j3,t:S,u:T.map((V,J)=>J?{...V,y:6}:V),d:v.d,h:x.h,n:x.n,f:_.map(V=>({...V,p:[.02,.04],pD:[-.3,.34,.14,1],pI:[.14,.5,.13,.7]})),b:x.b,a:m.a,v:x.v,x:_,y:T,z:M,s1:[{p:[-.1,-.14],t:[.04,-.9,0],c:[0,.6],D:[-.3,1.46,.3],I:[.44,1.4,.14],...a},h({p:[.36,-.22],t:[.4,.86,0],c:[-.05,-.5],D:[1.14,1.5,-.1],I:[-.1,1.26,.38]},s),h({p:[.1,-.18],t:[.1,-.3,0],c:[0,.2],D:[.36,1.4,.24],I:[-.06,1.26,.38]},a)],s2:b((V,J)=>({p:[.14,J.p[1]-.14],t:[.6,.7,0],c:[-.3,-.6],D:[-.1,1.2,.3],I:[.5,1.56,.3],eI:[.6,-.2,1]}),3,1.5),s3:[h(u(.24,.9,.36),{p:[0,-.5],t:[.6,0,0],c:[-.2,0]},a),h(u(0,1.1,.6),{p:[0,.06],t:[-.1,0,0],c:[-.36,0],eD:[-.6,.2,1],eI:[-.6,.2,1]},f),h(u(0,1.6,.8),{p:[0,.06],t:[-.1,0,0],c:[-.4,0],eD:[-.4,0,1],eI:[-.4,0,1]},f)],s4:[h({p:[-.04,-.02],t:[-.24,-.2,0],c:[-.2,0],D:[.2,2.46,.06],I:[.4,1.5,.2]},o),h({p:[.1,-.52],t:[.86,.1,0],c:[-.4,0],D:[.6,.7,.02],I:[.3,.9,.4]},o),h({p:[.08,-.48],t:[.76,.1,0],c:[-.36,0],D:[.58,.76,.02],I:[.3,.9,.4]},o)],U:V=>{if(V<18)return i(h({p:[-.02,-.06],t:[-.14,.1,0],c:[-.2,0],D:[.24,2.4,.08],I:[-.12,1.16,.44],eI:[-.6,.2,1]},o));if(V>76)return i({});let J=ze(V*.9)*.06;return i(h({p:[.04,-.12],t:[.2,.2,0],c:[0,-.1],D:[.74+J,1.44+J,.02],I:[-.12,1.16,.44],eI:[-.6,.2,1]},o))}};return{colo:D,chori:R,paqui:L,gavo:k,huguito:P,negro:C,panchito:j,nardo:q}};var fd=Math.PI*2,In=Math.sin,uv=Math.cos,Cn={pD:[-.5,.19,.18,.6],pI:[.54,.125,.2,0]},_e={pD:[-.38,.17,.18,.4],pI:[.44,.125,.17,0]},Pe={pD:[-.3,.16,.21,.4],pI:[.28,.125,.19,0]},Oe={pD:[-.18,.125,.3,0],pI:[.2,.125,.3,0]},Je={pD:[.18,.66,.12,.5],pI:[.26,.7,.12,.4]},mi={pD:[-.14,.2,.14,.7],pI:[.2,.32,.14,.3]},On={pD:[-.06,.1,.1,1],pI:[.04,.13,.1,.95]},Zi={pD:[-.08,.2,.18,.6],pI:[.1,.2,.18,.6]},ut=(i,t,e,n={})=>({D:[i,t,e],I:[i,t,e],...n}),W=(...i)=>Object.assign({},...i),dv={LU:Cn,LM:_e,AG:Pe,AN:Oe,EN:Je,CO:mi,JU:On,PI_:Zi,am:ut,G:W},pv={...ld,juanse:{x:["carp"],s1:["tel"],s4:["tel"],j1:["tarj"]},agus:{t:["vin"],d:["vin"],z:["vin","vin2"],s1:{n:["vin"],h:11}},nacho:{t:["almo"],y:["almo"],s1:{n:["hoja"],h:10},s4:["espo"]},benja:{j1:["palo"],j2:["palo"],j3:["palo"],t:["palo"],u:["palo"],d:["palo"],b:["palo"],x:["palo"],y:["palo"],z:["palo"],s1:["palo"],h:["camf"],n:["camf"],f:["camf"],a:["camf"],v:["camf"],s2:["camf"],s3:["camf"],s4:["claq"]},alfre:{u:["pesa"],v:["pesa"],x:["pesa"],y:["pesa"],z:["pesa"],s4:["pesa"],s1:{n:["gall"],h:26}},mateo:{j1:["basD","basI"],j2:["basD","basI"],j3:["basD","basI"],t:["basD","basI"],u:["basD","basI"],d:["basD","basI"],h:["basD","basI"],n:["basD","basI"],a:["basD","basI"],v:["basD","basI"],z:["basD","basI"],y:["basD","basI"],s2:["basD","basI"],s4:{n:["basD","basI"],h:99},x:["moch"],s1:["ctrl"],U:["ctrl"]}},_l=(i,t,e)=>{let n=(pv[i]||{})[t];return n?Array.isArray(n)?n:e<=n.h?n.n:n.d||[]:[]},ud=(i,t)=>{let e={j1:[{p:[-.02,-.14],t:[.08,.32,0],D:[.2,1.4,.16],I:[.34,1.52,-.22]},W({p:[.13,-.14],t:[.2,-.72,0],c:[0,.5],I:[.98,1.58,.02],D:[0,1.34,.3]},_e),W({p:[.12,-.13],t:[.16,-.94,.04],c:[0,.6],I:[.66,1.5,.48],D:[.02,1.34,.3]},_e)],j2:[{p:[0,-.15],t:[.1,-.74,0],c:[0,.4],D:[-.1,1.4,.46],I:[.34,1.44,.2]},W({p:[.19,-.16],t:[.24,.86,0],c:[0,-.5],D:[1.04,1.52,-.08],I:[-.04,1.3,.34]},_e),W({p:[.17,-.15],t:[.22,1.16,-.04],c:[0,-.6],D:[.64,1.3,-.44],I:[-.04,1.32,.32]},_e)],j3:[{p:[-.12,-.1],t:[-.48,0,.1],c:[-.5,0],D:[-.2,1.1,.42],I:[.06,1.12,.42]},W(ut(-.44,1.22,.42),{p:[.28,-.26],t:[1,0,-.1],c:[.42,0]},Cn),W(ut(-.4,1.16,.42),{p:[.26,-.28],t:[1.14,0,-.05],c:[.5,0]},Cn)],t:[{p:[-.06,-.16],t:[.06,1.05,0],c:[0,-.6],D:[.26,1.52,-.46],I:[.1,1.24,.38]},W({p:[.24,-.18],t:[.2,.18,0],c:[0,-.1],D:[1.08,1.5,.12],I:[-.2,1.3,.42]},Cn),W({p:[.22,-.16],t:[.12,-.66,0],c:[0,.4],D:[.34,1.52,.88],I:[-.16,1.34,.4]},Cn)],u:[W({p:[0,-.36],t:[.34,-.46,.08],D:[.06,.96,.28],I:[.34,1.18,.22]},Pe),{p:[.04,.05],t:[-.16,.55,-.08],c:[-.42,0],D:[.2,2.58,0],I:[-.1,1.2,.4],pD:[-.12,.14,.14,.95],pI:[.32,.66,.12,.4],y:24},{p:[.03,.05],t:[-.12,.45,-.05],c:[-.36,0],D:[.16,2.44,.1],I:[-.08,1.22,.4],pD:[-.12,.14,.14,.95],pI:[.28,.52,.12,.4],y:26},W({p:[0,-.26],t:[.3,-.1,0],y:0},Pe)],d:[W({p:[-.04,-.44],t:[.62,.8,0],c:[-.3,-.4],D:[.16,.66,-.34],I:[.1,1.1,.36]},Pe),{p:[.08,-.48],t:[.8,.2,0],c:[-.42,-.1],D:[1.02,.34,.1],I:[-.16,1.1,.42],pD:[-.52,.2,.2,.7],pI:[.42,.125,.22,0]},{p:[.06,-.46],t:[.7,-.5,0],c:[-.35,.3],D:[.48,.36,.78],I:[-.12,1.12,.42],pD:[-.5,.2,.2,.7],pI:[.42,.125,.22,0]}],h:[W({p:[0,-.26],t:[.36,-.1,0],D:[0,1.3,.36],I:[.4,1.5,.2]},_e),W(ut(.14,2.5,.36),{r:[1.2,0,0],p:[0,.02],t:[-.16,0,0],c:[-.7,0],pD:[-.14,.15,.15,1.1],pI:[-.04,.24,.15,1.1],y:4}),W(ut(.1,2.46,.44),{r:[1.32,0,0],p:[0,-.1],t:[-.2,0,0],c:[-.75,0],pD:[-.1,.2,.16,1.1],pI:[-.08,.18,.16,1.1],y:-18}),W({p:[0,-.46],t:[.55,0,0],D:[.3,.8,.28],I:[.4,.9,.24],y:0},Pe)],n:[W({r:[-.8,.7,0],p:[0,.02],D:[.1,1.6,.55],I:[.2,1.6,.55]},Je),{r:[-1.5,3,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]},{r:[-1.5,14.2,0],p:[0,.02],t:[0,0,0],c:[.1,0],D:[0,1.62,.92],I:[0,1.62,.92],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.125,.36,.6],pI:[.04,.125,.36,.6]}],f:[W({r:[-.25,0,0],p:[0,.04],t:[.3,0,0],D:[.2,1.4,.36],I:[.3,1.42,.34]},Je),W(ut(-.16,1.72,.6),{r:[-1.18,0,0],p:[.04,.04],t:[.18,0,0],c:[.5,0],pD:[.14,.06,.08,-.3],pI:[.18,.07,.08,-.3]}),W(ut(-.1,1.64,.6),{r:[-1.1,0,0],p:[.04,.04],t:[.16,0,0],c:[.5,0],pD:[.16,.1,.09,-.2],pI:[.2,.11,.09,-.2]})],b:[W({t:[.42,.45,0],c:[.3,-.2],D:[.62,1.44,-.06],I:[.44,1.44,.2]},Je),W({p:[-.12,.02],t:[-.44,-.95,0],c:[-.5,-.75],D:[-.74,1.62,.3],I:[.34,1.34,.2],eD:[-1,.2,.1]},mi),W({p:[-.12,.02],t:[-.38,-1,0],c:[-.4,-.8],D:[-.7,1.56,.34],I:[.32,1.32,.2],eD:[-1,.2,.1]},mi)],a:[W(ut(.36,1.2,.2),{t:[.66,0,0],c:[.45,0]},Je),W(ut(.1,2.58,.22),{p:[0,.06],t:[-.34,0,0],c:[-.62,0],eD:[-.2,0,1],eI:[-.2,0,1]},On),W(ut(0,2.46,.42),{p:[0,.06],t:[-.26,0,0],c:[-.4,0],eD:[-.2,0,1],eI:[-.2,0,1]},On)],v:[W(ut(.06,2.52,.18),{p:[0,.06],t:[-.26,0,0],c:[-.1,0]},Je),W(ut(.38,.5,.12),{p:[0,.02],t:[.82,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]}),W(ut(.38,.48,.12),{p:[0,.02],t:[.84,0,0],c:[-.36,0],pD:[-.2,.74,.16,1],pI:[-.1,.8,.16,1]})],x:[{p:[-.2,-.26],t:[-.02,-1.05,.08],c:[0,.7],D:[-.6,1.16,.4],I:[.6,1.52,.06],pD:[-.42,.125,.22,0],pI:[.32,.125,.18,-.1]},{p:[.38,-.26],t:[.38,1,0],c:[-.05,-.5],D:[1.12,1.52,-.24],I:[-.24,1.34,.38],pD:[-.56,.2,.18,.7],pI:[.6,.125,.2,0],pre:{D:[-.1,2.44,.4],t:[-.1,-.1,0],p:[.1,-.1]}},{p:[.34,-.24],t:[.44,1.26,-.05],c:[-.05,-.5],D:[.7,.96,-.44],I:[-.2,1.34,.36],pD:[-.52,.2,.18,.6],pI:[.58,.125,.2,0]}],y:[W({p:[0,-.46],t:[.62,-.2,0],c:[-.3,0],D:[.52,1,.1],I:[.26,1.44,.2]},Oe),W(ut(.1,2.56,.3),{p:[0,.06],t:[-.24,0,0],c:[-.5,0],pD:[-.2,.44,.3,.8],pI:[-.1,.46,.3,.8],y:44}),W(ut(.04,2.5,.4),{p:[0,.06],t:[-.2,0,0],c:[-.46,0],pD:[-.2,.4,.3,.8],pI:[-.1,.42,.3,.8],y:56}),W({p:[0,-.3],t:[.34,0,0],y:0},Oe)],z:[W({p:[0,-.34],t:[.34,-.8,0],D:[-.24,1.16,.5],I:[.36,1.2,.3]},Oe),W(ut(.06,1.16,.96),{r:[0,2.6,0],p:[0,-.24],t:[.16,0,.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},Oe),W(ut(.06,1.2,.96),{r:[0,12.2,0],p:[0,-.2],t:[.14,0,-.06],eD:[-.3,.2,1],eI:[-.3,.2,1]},Oe)],s1:[{p:[-.1,-.2],t:[.1,1.15,0],c:[0,-.6],D:[.2,1.4,-.5],I:[.1,1.24,.4],...Pe},W({p:[.28,-.22],t:[.24,-.1,0],D:[1.06,1.54,.16],I:[-.24,1.3,.44]},Cn),W({p:[.24,-.18],t:[.12,-.86,0],c:[0,.5],D:[.36,1.62,.86],I:[-.18,1.34,.42]},Cn)],s2:[{p:[-.02,-.03],t:[-.1,-.1,0],c:[-.14,0],D:[.26,1.8,-.03],I:[.05,1.02,.34],eD:[.2,-1,.8]},W({p:[.14,-.12],t:[.18,.6,0],c:[0,-.4],D:[1.04,1.52,-.1],I:[0,1.04,.34]},_e),W({p:[.13,-.11],t:[.16,.56,0],c:[0,-.4],D:[1.02,1.58,-.08],I:[0,1.04,.34]},_e)],s3:[W({p:[0,-.4],t:[.5,-.6,0],D:[-.1,1,.5],I:[.34,1.1,.4]},Pe),W(ut(0,1.76,.86),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},On),W(ut(0,1.66,.9),{r:[0,24.6,0],p:[0,.04],t:[.1,0,-.1],c:[-.1,0],eD:[-.3,-.2,1],eI:[-.3,-.2,1]},On)],s4:[W({p:[.04,-.34],t:[.56,.4,0],c:[-.25,-.3],D:[.56,.92,.04],I:[.1,1.72,.22],eI:[0,-1,.6]},Oe),W({p:[0,-.1],t:[-.24,.1,0],c:[-.5,0],D:[.4,2.4,.3],I:[.26,1.8,.18],eI:[0,-1,.6]},Oe),W({p:[0,-.2],t:[.2,.1,0],c:[.3,0],D:[.42,2.36,.32],I:[.26,1.76,.18],eI:[0,-1,.6]},Oe),W({p:[0,-.1],t:[-.1,.05,0],c:[-.3,0],D:[.36,2.2,.34],I:[.28,1.6,.2]},Oe)],U:f=>{let d=f<20?0:Math.abs(In((f-20)*.21));return i(f<18?W({p:[-.04,-.06],t:[-.12,.3,0],c:[-.1,-.3],D:[.4,1.7,.1],I:[.06,1.04,.34],eD:[0,-1,.5]},Zi):f<70?W(ut(.16,2.44-.3*d,.4),{p:[0,-.04-.16*d],t:[-.1+.34*d,0,0],c:[-.4+.5*d,0],eD:[0,0,1],eI:[0,0,1]},Oe):{})}},n=W(ut(-.42,1.24,.58),{t:[-.62,0,0],c:[.42,0],eD:[0,-.2,1],eI:[0,-.2,1]}),s={j1:[{p:[-.02,-.12],t:[.04,-.8,0],c:[0,.5],D:[-.24,1.66,.62],I:[.36,1.36,.22]},W({p:[.17,-.12],t:[.2,.82,0],c:[0,-.5],D:[1,1.68,-.04],I:[-.02,1.26,.38]},_e),W({p:[.16,-.12],t:[.2,1.14,0],c:[0,-.6],D:[.58,1.54,-.5],I:[-.02,1.26,.38]},_e)],j2:[{p:[.1,-.12],t:[.12,1.1,0],c:[0,-.6],D:[.46,1.56,-.5],I:[0,1.3,.36]},W({p:[.2,-.12],t:[.16,0,0],D:[1.04,1.62,.2],I:[-.1,1.26,.42]},_e),W({p:[.18,-.12],t:[.1,-.62,0],c:[0,.4],D:[.4,1.6,.82],I:[-.06,1.28,.4]},_e)],j3:[W(ut(-.1,1.14,.4),{p:[-.14,-.16],t:[.34,0,0],c:[.05,0]},Pe),W(n,{p:[.46,-.02],pD:[-.26,.2,.2,.6],pI:[.24,.125,.2,0]}),W(n,{p:[.4,-.04],t:[-.5,0,0],pD:[-.24,.18,.2,.5],pI:[.26,.125,.2,0]})],t:[{p:[-.12,-.14],t:[0,-1.15,.06],c:[0,.8],D:[-.52,1.7,.3],I:[-.24,1.72,-.1],...Pe},W({p:[.26,-.2],t:[.28,.72,0],c:[0,-.4],D:[.98,1.36,-.08],I:[.9,1.4,.14]},Cn),W({p:[.24,-.18],t:[.24,1.32,0],c:[0,-.8],D:[.42,1.12,-.58],I:[.5,1.16,.2]},Cn)],u:[W(ut(.34,1.44,.16),{p:[0,-.24],t:[.34,0,0],c:[.15,0]},Oe),W(ut(-.02,2.52,.34),{p:[0,.06],t:[-.4,0,.08],c:[-.5,0],eD:[-.4,0,1],eI:[-.4,0,1]},Zi),W(ut(-.12,2.4,.62),{p:[0,.05],t:[-.44,0,-.14],c:[-.54,0],eD:[-.4,0,1],eI:[-.4,0,1]},Zi)],d:[W({p:[-.04,-.46],t:[.3,0,0],D:[-.2,.9,.36],I:[.2,1,.34]},Pe),{r:[-1.34,0,0],p:[-.24,-.72],t:[.12,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.12,.14,.1,0]},{r:[-1.38,0,0],p:[-.24,-.74],t:[.1,0,0],c:[.3,0],D:[-.12,2.02,.3],I:[-.1,2.02,.3],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[.02,.1,.11,0],pI:[.1,.12,.1,0]},W({r:[-.3,0,0],p:[-.1,-.5],t:[.5,0,0],D:[-.2,.8,.4],I:[.2,1,.34]},Pe)],h:[W(ut(.2,1.2,.36),{p:[0,-.32],t:[.72,0,0],c:[-.4,0]},_e),W(ut(.62,2.02,.34),{r:[.92,0,0],p:[.08,-.2],t:[.1,0,0],c:[-.62,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.3,.18,.16,1],pI:[.06,.28,.16,.9]}),W(ut(.66,1.92,.1),{r:[1.16,0,0],p:[.08,-.44],t:[.1,0,0],c:[-.7,0],eD:[0,-.3,1],eI:[0,-.3,1],pD:[-.26,.2,.18,1.1],pI:[0,.24,.18,1]}),W({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Pe)],n:[W(ut(.4,1.24,.2),{t:[.4,0,0]},Je),W(ut(.46,.84,.08),{r:[2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]}),W(ut(.46,.84,.08),{r:[12.2,0,0],p:[0,.02],t:[.74,0,0],c:[.45,0],pD:[.3,.72,.1,.3],pI:[.32,.72,.1,.3]})],f:[W(ut(.1,1.9,.5),{r:[.3,0,0],t:[-.2,0,0]},mi),W(ut(.02,1.96,.86),{r:[1.34,0,0],p:[0,.04],t:[-.2,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),W(ut(-.02,1.9,.88),{r:[1.44,0,0],p:[0,.02],t:[-.24,0,0],c:[-.74,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.42,1.1],pI:[-.06,.14,.42,1.1]})],b:[W(ut(0,1.3,.44),{p:[.1,.04],t:[-.2,0,0]},mi),W(ut(.62,1.2,.3),{p:[-.3,0],t:[1.06,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]}),W(ut(.6,1.18,.3),{p:[-.3,0],t:[1.04,0,0],c:[-.5,.4],pD:[.4,.52,.16,.2],pI:[.46,.56,.16,.2]})],a:[W(ut(.1,1.7,.6),{t:[-.52,0,0],c:[-.42,0]},Je),W(ut(-.36,1.16,.5),{p:[.04,.1],t:[.3,0,0],c:[-.3,0],y:8},On),W(ut(-.3,1.2,.52),{p:[.04,.08],t:[.44,0,0],c:[-.1,0],y:6},On)],v:[W(ut(.2,1.8,.5),{p:[0,.06],t:[.2,0,0]},Je),W(ut(0,2.1,.66),{p:[0,-.08],t:[-.06,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.84,.22,-.2],pI:[.8,.88,.22,-.2]}),W(ut(0,2.16,.62),{p:[0,-.08],t:[-.02,0,0],c:[.1,0],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[.78,.8,.22,-.2],pI:[.8,.84,.22,-.2]})],x:[W(ut(-.06,1.14,.5),{p:[-.28,-.16],t:[-.62,0,0],c:[-.46,0],pD:[-.4,.125,.24,0],pI:[.26,.18,.2,-.3]}),W(ut(-.5,1.16,.42),{p:[.48,-.28],t:[1.2,0,0],c:[.34,0],pD:[-.58,.2,.18,.7],pI:[.54,.125,.2,0]}),W(ut(-.46,1.12,.42),{p:[.44,-.3],t:[1.28,0,0],c:[.38,0],pD:[-.54,.2,.18,.7],pI:[.54,.125,.2,0]})],y:[W({p:[-.02,-.48],t:[.8,-.4,0],c:[-.4,.2],D:[-.2,.62,.24],I:[-.02,.64,.06]},Oe),W({p:[.06,.04],t:[-.24,.4,0],c:[-.46,-.1],D:[.5,2.36,.02],I:[.42,2.36,.16],y:14},Zi),W({p:[.04,.04],t:[-.42,.6,0],c:[-.4,-.2],D:[-.1,2.4,-.04],I:[-.06,2.34,.22],y:10},Zi)],z:[{p:[-.1,-.1],t:[.1,0,.42],c:[0,-.1],D:[.24,1.02,.52],I:[.24,1.02,.52],eD:[-.2,.3,1],eI:[-.2,.3,1],pD:[-.02,.125,.1,0],pI:[.1,.92,.9,0]},W(ut(.3,.92,.52),{p:[0,-.46],t:[.52,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]}),W(ut(.3,.9,.52),{p:[0,-.48],t:[.54,0,0],c:[-.35,0],eD:[-.2,.4,1],eI:[-.2,.4,1],pD:[-.1,.125,.46,0],pI:[.12,.125,.46,0]})],s1:[{p:[-.06,-.1],t:[0,-.7,0],c:[0,.4],D:[-.1,1.84,.44],I:[.46,1.4,.16],...Pe},W({p:[.2,-.14],t:[.2,.6,0],c:[0,-.3],D:[1.04,1.56,-.04],I:[.1,1.1,.4]},_e),W({p:[.18,-.12],t:[.16,.9,0],c:[0,-.4],D:[.76,1.3,-.26],I:[.1,1.1,.4]},_e)],s2:[W(ut(-.1,1.12,.4),{p:[-.04,-.42],t:[.5,0,0]},Pe),W(n,{r:[.2,0,0],p:[.3,.04],pD:[-.3,.24,.2,1],pI:[-.1,.36,.2,.9]}),W(ut(0,1.94,.84),{r:[1.3,0,0],p:[.04,-.1],t:[-.24,0,0],c:[-.72,0],eD:[-.2,0,1],eI:[-.2,0,1],pD:[-.1,.14,.4,1.1],pI:[-.06,.14,.4,1.1]}),W({p:[0,-.48],t:[.62,0,0],D:[.34,.7,.3],I:[.44,.8,.26]},Pe)],s3:[W(ut(-.1,.92,.44),{p:[0,-.46],t:[.56,0,0],c:[-.2,0]},Pe),W(ut(0,.96,.24),{r:[0,1.6,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},On),W(ut(0,.96,.24),{r:[0,18.4,0],p:[0,.08],t:[.02,0,0],c:[.16,0],eD:[-1,0,.3],eI:[-1,0,.3]},On)],s4:f=>{let d=In(f*.42),u=uv(f*.42),h=f<30;return i(W(h?{D:[.1+.1*d,2.36+.1*u,.1],I:[.36+.05*u,1.52+.16*d,-.04],eD:[-.2,0,1],c:[-.28,.12*d]}:{D:[.36+.04*u,1.4+.22*d,-.1],I:[.02+.1*d,2.34+.1*u,.1],eI:[-.2,0,1],c:[-.22,.12*d]},{p:[0,-.05+.02*u],t:[-.04,.14*d,.06*u],pD:[-.06,.125,.17,0],pI:[.08,.125+.03*Math.max(0,d),.17,0]}))},U:f=>{let d=Math.max(0,f-18)/9,u=d%1,h=Math.min(1,u*2.6),m=h*h*(3-2*h);return f<14?i(W({p:[-.02,-.02],t:[-.1,.1,0],c:[-.1,-.2],D:[.34,1.7,.06],I:[.34,1.4,.14],eD:[0,-1,.5]},Zi)):f>86?i({}):i(W({p:[.04,-.08],t:[.06,.7-1.1*m*(1-Math.max(0,u-.6)*2.5),0],c:[-.08,-.3],D:[.8,1.86-.2*m,-.4+1.2*m*(1-Math.max(0,u-.6)*2.5)],I:[.14,1.06,.36]},_e))}},r=(f,d=3.6,u=1.62)=>h=>{let m=t(h*u/60,d,0);return{...m,...f(h,m)}},a={j1:[{p:[-.02,-.1],t:[0,-.3,0],D:[.12,2.12,.14],I:[.16,2.02,.06]},W({p:[.15,-.14],t:[.32,.34,0],D:[.78,1.18,0],I:[.74,1.24,.08]},_e),W({p:[.15,-.15],t:[.4,.4,0],D:[.62,.96,0],I:[.6,1.02,.08]},_e)],j2:[{p:[.06,-.18],t:[.44,.3,0],D:[.4,.9,.1],I:[.4,.94,.12]},W({p:[.18,-.12],t:[.1,.62,0],D:[.92,1.52,-.04],I:[.82,1.5,.1]},_e),W({p:[.16,-.08],t:[-.04,.8,0],D:[.66,2,-.1],I:[.56,1.94,.1]},_e)],j3:[{p:[-.05,-.12],t:[.14,-1.05,0],c:[0,.7],D:[-.3,1.84,.2],I:[-.18,1.84,-.12],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.3]},W({p:[.08,-.18],t:[.5,.2,0],c:[.1,-.1],D:[.56,.92,0],I:[.58,.98,0]},_e),W({p:[.16,-.02],t:[-.08,1.1,0],c:[-.05,-.6],D:[.44,2.16,-.2],I:[.3,2.08,.16],pD:[-.3,.21,.2,.8],pI:[.34,.125,.18,0]})],t:[{p:[-.08,-.12],t:[.1,-1.25,.05],c:[0,.9],D:[-.42,1.86,.24],I:[-.28,1.86,-.14],pD:[-.32,.125,.21,0],pI:[.26,.18,.18,.35]},W({p:[.16,-.18],t:[.46,.34,0],c:[.05,-.2],D:[.68,.98,0],I:[.7,1.04,.02]},Cn),W({p:[.22,-.04],t:[-.06,1.34,-.05],c:[-.05,-.9],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.36,.22,.2,.85],pI:[.4,.125,.18,0]})],u:[W({p:[-.02,-.38],t:[.62,-.7,0],c:[-.1,.4],D:[-.22,.8,.18],I:[-.04,.8,.02]},Pe),{p:[.1,0],t:[-.1,.5,0],c:[-.4,-.2],D:[.72,1.98,-.04],I:[.66,1.94,.1],pD:[-.28,.2,.19,.7],pI:[.32,.125,.18,0]},{p:[.08,.02],t:[-.3,.9,0],c:[-.44,-.5],D:[.02,2.44,-.1],I:[.04,2.34,.2],pD:[-.26,.21,.19,.8],pI:[.3,.125,.18,0]}],d:[W({p:[-.06,-.42],t:[.74,-.5,0],c:[-.2,.3],D:[-.06,.72,.2],I:[.06,.72,.06]},Oe),{p:[.04,-.46],t:[.8,.24,0],c:[-.3,-.1],D:[.66,.58,.02],I:[.64,.64,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]},{p:[.05,-.44],t:[.74,.5,0],c:[-.34,-.2],D:[.86,.78,-.06],I:[.82,.84,.06],pD:[-.4,.18,.24,.5],pI:[.36,.125,.24,0]}],h:r((f,d)=>({p:[.08,d.p[1]-.1],t:[.46,.46,0],c:[-.28,-.3],D:[.74+.05*In(f*.9),1.62,.06],I:[.7,1.44,.12]})),n:[W({r:[0,.6,0],p:[0,.02],D:[.36,1.6,.2],I:[.44,1.5,.14]},Je),W({r:[0,2.6,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},mi),W({r:[0,12,0],p:[0,.04],t:[.1,.3,0],c:[0,-.2],D:[.9,1.62,.02],I:[.82,1.5,.12]},mi)],f:[W({p:[-.06,.02],t:[-.1,-.5,0],c:[0,.3],D:[-.02,1.6,.34],I:[.2,1.46,.22]},Je),{r:[.34,0,0],p:[.06,.04],t:[.2,.55,0],c:[-.3,-.3],D:[1.02,1.76,-.02],I:[.94,1.66,.1],pD:[-.52,.34,.13,1.1],pI:[-.06,.56,.12,1]},{r:[.36,0,0],p:[.06,.04],t:[.2,.6,0],c:[-.3,-.3],D:[1.06,1.76,-.04],I:[.98,1.66,.08],pD:[-.54,.34,.13,1.1],pI:[-.08,.54,.12,1]}],b:[W({t:[.1,.6,0],c:[0,-.1],D:[.4,1.96,-.1],I:[.42,1.5,.16]},Je),W({p:[-.08,.02],t:[-.1,-1.2,0],c:[0,-.8],D:[-.84,1.42,.36],I:[.3,1.44,.24],eD:[-.2,.4,1]},mi),W({p:[-.08,.02],t:[-.04,-1.3,0],c:[0,-.8],D:[-.8,1.02,.36],I:[.3,1.42,.24],eD:[-.2,.4,1]},mi)],a:[W({p:[0,-.02],t:[.36,0,0],D:[.36,1.3,.14],I:[.4,1.24,.16]},Je),W({p:[0,.08],t:[-.18,.1,0],c:[-.5,0],D:[.16,2.56,.05],I:[.2,2.34,.16],eD:[.1,0,1],eI:[.1,0,1]},On),W({p:[0,.08],t:[-.2,.1,0],c:[-.5,0],D:[.1,2.54,.06],I:[.14,2.32,.17],eD:[.1,0,1],eI:[.1,0,1]},On)],v:[W({p:[0,.08],t:[-.2,0,0],D:[.16,2.4,.08],I:[.2,2.24,.16]},Je),{p:[0,.04],t:[.86,0,0],c:[-.2,0],D:[.34,.52,.06],I:[.4,.66,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]},{p:[0,.04],t:[.88,0,0],c:[-.2,0],D:[.34,.5,.06],I:[.4,.64,.12],pD:[-.34,.7,.14,1.2],pI:[-.24,.76,.14,1.2]}],x:[{p:[-.1,-.12],t:[.08,-1.38,.06],c:[0,1],D:[-.46,1.92,.22],I:[-.32,1.92,-.18],pD:[-.32,.125,.22,0],pI:[.26,.2,.18,.5]},W({p:[.2,-.22],t:[.52,.3,0],c:[.05,-.1],D:[.7,.94,0],I:[.72,1,.02]},Cn),{r:[0,1.5,0],p:[.12,-.02],t:[-.06,1.3,-.05],c:[-.05,-.6],D:[.26,2.18,-.28],I:[.1,2.1,.18],pD:[-.1,.2,.2,.7],pI:[.24,.125,.18,0]},{r:[0,5.4,0],p:[.02,-.08],t:[0,.5,0],D:[.4,1.9,0],I:[.36,1.8,.1],pD:[-.14,.16,.18,.3],pI:[.18,.125,.18,0]}],y:[W({p:[-.02,-.48],t:[.76,-.8,0],c:[-.1,.5],D:[-.3,.7,.2],I:[-.12,.7,.02]},Oe),{r:[0,.8,0],p:[.06,.04],t:[-.1,.5,0],c:[-.46,-.2],D:[.62,2.2,-.04],I:[.56,2.14,.1],pD:[-.14,.18,.14,.9],pI:[.3,.7,.12,.4],y:28},{r:[0,4.6,0],p:[.04,.04],t:[-.26,.7,0],c:[-.44,-.3],D:[.06,2.48,-.1],I:[.08,2.38,.2],pD:[-.14,.18,.14,.9],pI:[.26,.6,.12,.4],y:44},W({r:[0,6.28,0],p:[0,-.28],t:[.3,0,0],D:[.4,1.1,.1],I:[.42,1.14,.12],y:0},Pe)],z:[W({p:[-.04,-.44],t:[.6,-.8,0],c:[-.2,.4],D:[-.2,.8,.3],I:[-.02,.8,.1]},Oe),{r:[0,2.4,0],p:[0,-.46],t:[.62,.2,0],c:[-.3,0],D:[.76,.8,.02],I:[.74,.86,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]},{r:[0,12,0],p:[0,-.42],t:[.56,.2,0],c:[-.3,0],D:[.78,.86,.02],I:[.76,.92,.06],pD:[-.36,.17,.24,.4],pI:[.2,.125,.24,0]}],s1:[{p:[-.06,-.1],t:[.1,-1.2,.05],c:[0,.8],D:[-.36,1.98,.18],I:[-.22,1.96,-.18],pD:[-.28,.125,.2,0],pI:[.28,.17,.18,.4],u:8},{p:[.06,-.17],t:[.5,.1,0],c:[.2,0],D:[.48,.94,.02],I:[.52,1,-.02],pD:[-.28,.125,.2,0],pI:[.28,.125,.18,0]},{p:[.12,0],t:[-.12,1.26,-.05],c:[-.1,-.7],D:[.18,2.12,-.24],I:[.02,2.06,.18],pD:[-.24,.22,.18,.85],pI:[.26,.125,.18,0],u:20}],s2:r((f,d)=>({p:[.1,d.p[1]-.06],t:[.4,.4+.1*In(f*.5),0],c:[-.22,-.3],D:[.8+.1*Math.max(0,In(f*.9)),1.66,.06],I:[.74+.1*Math.max(0,In(f*.9)),1.46,.12]})),s3:[W({p:[0,-.42],t:[.5,-.4,0],D:[.3,1.1,.2],I:[.4,1.1,.16]},Pe),W({r:[0,2.4,0],p:[0,.06],t:[-.06,.3,0],c:[-.2,-.2],D:[.78,2.1,.04],I:[.7,1.94,.14]},On),W({r:[0,24,0],p:[0,.06],t:[.1,.3,0],c:[-0,-.2],D:[.88,1.7,.04],I:[.8,1.56,.14]},On)],s4:[{p:[-.04,-.06],t:[-.16,.1,0],c:[-.1,-.1],D:[.66,2.16,.16],I:[.62,1.14,.14],eD:[0,-.2,1]},W({p:[.1,-.14],t:[.16,.1,0],c:[-.1,-.1],D:[.8,1.56,.1],I:[.78,1.38,.1]},_e),W({p:[.1,-.13],t:[.1,.1,0],c:[-.24,-.1],D:[.78,1.6,.1],I:[.76,1.4,.1]},_e)],U:f=>{if(f<20){let u=Math.min(1,f/14);return i(W(ut(-.1-.1*u,1.3+.1*u,.5+.1*u),{p:[-.1*u,-.06-.12*u],t:[-.36*u,0,0],c:[-.3*u,0]},Pe))}if(f>64)return i({});let d=In(f*2.4)*.02;return i(W(ut(-.22+d,1.36,.72),{p:[.16+d,-.2],t:[.46,d*2,0],c:[-.66,d*3],eD:[-.4,-.2,1],eI:[-.4,-.2,1]},Cn))}},o={j1:[{p:[-.02,-.13],t:[.1,.1,0],D:[.3,1.52,.1],I:[.26,1.5,.12]},W({p:[.14,-.13],t:[.18,-.66,0],c:[0,.5],I:[1,1.66,-.06],D:[.22,1.56,.1]},_e),{p:[.06,-.12],t:[.14,-.42,0],c:[0,.3],I:[.6,1.56,.04],D:[.26,1.54,.1]}],j2:[{p:[-.02,-.16],t:[.12,-.8,0],c:[0,.5],D:[-.1,1.46,.36],I:[.3,1.56,.1]},W({p:[.2,-.16],t:[.26,.92,0],c:[0,-.6],D:[1,1.66,-.22],I:[.2,1.56,.1],eD:[-.2,.3,1]},_e),W({p:[.18,-.15],t:[.22,1.14,0],c:[0,-.6],D:[.74,1.6,-.44],I:[.2,1.54,.1],eD:[-.2,.3,1]},_e)],j3:[{p:[-.04,-.14],t:[.22,-.3,0],D:[.6,1.66,.12],I:[.66,1.66,.12],...Pe},{p:[.24,.05],t:[-.26,.34,0],c:[.1,-.3],D:[.26,1.16,.22],I:[.34,1.18,.2],pD:[.5,1.1,.06,1.1],pI:[-.06,.18,.12,.5]},{p:[.22,.04],t:[-.2,.3,0],c:[.1,-.3],D:[.28,1.2,.22],I:[.36,1.22,.2],pD:[.46,1.02,.07,1],pI:[-.05,.17,.12,.45]}],t:[{p:[-.08,-.02],t:[-.04,.3,0],c:[0,-.2],D:[.2,1.4,.26],I:[.4,1.46,.22],pD:[.4,1.14,.08,.2],pI:[-.02,.125,.13,0]},{p:[.16,0],t:[-.42,.24,0],c:[.28,-.1],D:[-.26,1.28,.44],I:[.1,1.4,.42],pD:[1.16,1.18,.02,-.6],pI:[-.1,.16,.13,.35]},{p:[.15,0],t:[-.38,.24,0],c:[.26,-.1],D:[-.24,1.28,.44],I:[.12,1.4,.42],pD:[1.12,1.14,.02,-.55],pI:[-.08,.15,.13,.3]}],u:[{p:[-.06,-.42],t:[.86,-.1,0],c:[-.45,0],D:[.02,.76,0],I:[.3,1.26,.46],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]},W({p:[.04,.02],t:[-.1,.3,0],c:[-.3,0],D:[.54,2.22,.02],I:[-.1,1.24,.52]},Oe),W({p:[.02,0],t:[-.14,.2,0],c:[-.3,0],D:[.1,2.52,.06],I:[-.06,1.4,.62]},Oe)],d:[W({p:[-.04,-.36],t:[.4,-.8,0],c:[0,.4],D:[-.3,1.1,.36],I:[.46,1.24,.1]},Pe),{p:[.32,-.52],t:[.72,.64,0],c:[-.42,-.4],D:[1.06,.52,-.04],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]},{p:[.32,-.52],t:[.72,.72,0],c:[-.42,-.4],D:[1.02,.5,-.08],I:[-.16,1.16,.36],pD:[-.62,.22,.18,.9],pI:[.56,.125,.2,0]}],h:r((f,d)=>({p:[.12,d.p[1]-.16],t:[.86,d.t[1]*.4,0],c:[-.6,0],D:[1,1.24,.18],I:[1,1.24,.18]}),2.9,1.9),n:[W(ut(.4,1.1,.1),{r:[0,.2,0],p:[0,.02],t:[.6,0,0],c:[.2,0]},Je),{r:[0,.35,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.14,.86],I:[0,2.14,.86],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.34,.92,.2],pI:[.04,.34,.92,.2]},{r:[0,-.25,0],p:[0,.06],t:[-.1,0,0],c:[-.1,0],D:[0,2.1,.9],I:[0,2.1,.9],eD:[-.2,-.2,1],eI:[-.2,-.2,1],pD:[-.02,.36,.9,.2],pI:[.04,.36,.9,.2]}],f:[W({p:[-.04,0],t:[.24,-.4,0],D:[.5,1.6,.16],I:[.6,1.64,.12]},Je),{r:[.12,0,0],p:[.12,.06],t:[-.12,.44,0],c:[0,-.3],D:[-.1,1.1,.36],I:[.52,1.76,.12],pD:[.54,1.14,.05,1.1],pI:[-.5,.36,.13,1.2]},{r:[.14,0,0],p:[.12,.06],t:[-.1,.44,0],c:[0,-.3],D:[-.12,1.1,.36],I:[.5,1.74,.12],pD:[.52,1.1,.05,1.1],pI:[-.5,.36,.13,1.2]}],b:[W({r:[.3,0,0],t:[.4,0,0],D:[.4,1.4,.22],I:[.46,1.42,.2]},Je),{r:[.78,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.6,.3],I:[.56,1.7,.24],pD:[-.72,.48,.06,.7],pI:[.24,.56,.13,.9]},{r:[.8,0,0],p:[.02,.04],t:[-.1,0,.1],c:[-.45,.6],D:[.4,1.58,.3],I:[.54,1.68,.24],pD:[-.7,.46,.06,.7],pI:[.24,.56,.13,.9]}],a:[W(ut(.1,2.5,.26),{p:[0,.04],t:[-.2,0,0],c:[-.2,0],pD:[-.3,.26,.12,1],pI:[-.26,.28,.12,1]}),W(ut(.2,2.5,.26),{r:[-.62,0,0],p:[0,.06],t:[.2,0,0],c:[.1,0],pD:[.86,1.54,.08,-.4],pI:[.88,1.56,.08,-.4]}),W(ut(.2,2.46,.26),{r:[-.7,0,0],p:[0,.06],t:[.24,0,0],c:[.1,0],pD:[.86,1.5,.08,-.4],pI:[.88,1.52,.08,-.4]})],v:[W(ut(.1,2.46,-.04),{p:[0,.08],t:[-.24,0,0],eD:[.1,0,1],eI:[.1,0,1]},Je),W(ut(.34,.56,-.04),{p:[0,.02],t:[.8,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]}),W(ut(.34,.54,-.04),{p:[0,.02],t:[.82,0,0],c:[-.4,0],pD:[-.36,.62,.18,1.1],pI:[-.26,.68,.18,1.1]})],x:[W(ut(0,.9,-.05),{p:[-.12,-.46],t:[.94,0,0],c:[-.55,0],pD:[-.06,.125,.32,0],pI:[.1,.125,.32,0]}),W(ut(1,1.44,-.05),{p:[.14,-.06],t:[0,0,0],c:[-.1,0],pD:[-.2,.14,.3,.2],pI:[.24,.125,.3,0]}),W(ut(.64,2.2,-.05),{p:[.12,.02],t:[-.26,0,0],c:[-.3,0],pD:[-.2,.2,.28,.5],pI:[.24,.125,.28,0]})],y:[W(ut(0,.86,-.05),{p:[-.1,-.52],t:[1,0,0],c:[-.55,0]},Oe),W(ut(.42,2.38,-.05),{p:[.02,.06],t:[-.2,0,0],c:[-.42,0],pD:[-.1,.12,.26,.9],pI:[.06,.14,.26,.9],y:20}),W(ut(.14,2.56,-.05),{p:[0,.06],t:[-.24,0,0],c:[-.42,0],pD:[-.1,.14,.34,.8],pI:[.06,.16,.34,.8],y:36}),W(ut(.62,1.1,-.05),{p:[0,-.34],t:[.44,0,0],y:0},Oe)],z:[W(ut(-.1,.96,.1),{p:[-.06,-.38],t:[.6,-.8,0],c:[-.2,.4]},Oe),W(ut(.96,1.18,-.05),{r:[0,2.2,0],p:[-.14,-.2],t:[-.16,0,0],c:[0,0]},Oe),W(ut(.96,1.24,-.05),{r:[0,12.1,0],p:[-.14,-.16],t:[-.18,0,0],c:[0,0]},Oe)],s1:f=>{if(f<20){let d=Math.min(1,f/8);return i({p:[0,-.02],t:[-.04,.1,0],c:[.02,-.2],D:[.36,1.5+.22*d,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}if(f<27){let d=In(f*1.5);return i({p:[0,-.03],t:[0,.1,0],c:[.04+.08*d,-.1],D:[.34,1.7,.05],I:[.05,1.06,.34],eD:[.2,-1,.8],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]})}return f>38?i({}):i(W(ut(.06,2.04,.44),{p:[0,-.02],t:[-.12,0,0],c:[-.12,-.2],eD:[-.3,.1,1],eI:[-.3,.1,1]},Oe))},s2:r((f,d)=>{let u=In(f*.9),h=Math.max(0,u),m=Math.max(0,-u);return{p:[.08,d.p[1]-.05],t:[.36,u*.55,0],c:[-.2,-u*.4],D:[.3+.74*h,1.58+.08*h,.1-.16*h],I:[.3+.74*m,1.58+.08*m,.1-.16*m]}}),s3:[W(ut(.56,1.4,.2),{r:[1,0,0],p:[0,-.56],t:[.1,0,0],c:[-.5,0],pD:[-.1,.16,.18,1],pI:[-.06,.16,.18,1]}),W(ut(.16,2.54,.06),{p:[0,.06],t:[-.16,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1]},On),W(ut(.1,2.56,.04),{p:[0,.06],t:[-.18,0,0],c:[-.32,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.22,.4,.18,1.1],pI:[-.12,.42,.18,1.1]})],s4:[W(ut(.3,2.46,-.05),{p:[0,.03],t:[-.2,0,0],c:[-.3,0],eD:[.1,0,1],eI:[.1,0,1],pD:[-.12,.2,.28,.5],pI:[.16,.2,.28,.5],u:10}),W(ut(.62,.66,-.05),{p:[-.06,-.52],t:[.76,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]}),W(ut(.62,.62,-.05),{p:[-.06,-.54],t:[.78,0,0],c:[-.45,0],pD:[-.06,.125,.36,0],pI:[.1,.125,.36,0]})],U:f=>{if(f<16)return i(W({p:[-.03,-.03],t:[-.12,-.1,0],c:[-.16,0],D:[.26,1.8,-.03],I:[.26,1.8,-.03],eD:[.2,-1,.8],eI:[.2,-1,.8]},Zi));if(f<21)return i(W({p:[-.1,-.12],t:[-.1,-.9,0],c:[0,.6],D:[-.2,2.3,.4],I:[.4,1.4,.2]},Pe));if(f>72)return i({});let d=f>34?In((f-34)*.35)*.16:0;return i(W({p:[.26,-.22],t:[.3,.8,0],c:[-.1,-.5],D:[1.06,1.62+d,-.14],I:[-.06,1.08,.36]},Cn))}},c={p:[0,-.02],t:[0,0,0],c:[0,0],D:[0,1.6,.98],I:[0,1.6,.98],eD:[-.3,0,1],eI:[-.3,0,1],pD:[0,.125,.17,0],pI:[0,.125,.17,0]},l={j1:[{p:[-.02,-.13],t:[.1,-.5,0],c:[0,.3],D:[-.14,1.36,.3],I:[.44,1.3,.2]},W({p:[.16,-.14],t:[.2,.66,0],c:[0,-.4],D:[.86,1.5,-.02],I:[.1,1.26,.34]},_e),W({p:[.1,-.13],t:[.16,.4,0],c:[0,-.3],D:[.52,1.46,.06],I:[.2,1.28,.3]},_e)],j2:[{p:[.04,-.13],t:[.12,.5,0],c:[0,-.3],I:[-.08,1.36,.3],D:[.44,1.34,.16]},W({p:[.2,-.14],t:[.2,-.66,0],c:[0,.4],I:[.88,1.5,-.02],D:[.1,1.26,.34]},_e),W({p:[.14,-.13],t:[.16,-.4,0],c:[0,.3],I:[.54,1.46,.06],D:[.2,1.28,.3]},_e)],j3:[W(ut(.06,2.06,.62),{p:[-.06,-.08],t:[-.2,0,0]},Pe),W(ut(.72,1.4,-.18),{p:[.2,-.18],t:[.38,0,0],c:[-.1,0]},_e),W(ut(.34,.98,-.34),{p:[.2,-.2],t:[.5,0,0],c:[-.2,0]},_e)],t:[W(ut(-.16,1.36,.34),{p:[-.14,-.2],t:[.06,0,0]},Pe),W(ut(.88,1.48,.08),{p:[.36,-.26],t:[.4,0,0],c:[-.2,0]},Cn),W(ut(.84,1.46,.09),{p:[.35,-.25],t:[.38,0,0],c:[-.2,0]},Cn)],u:[W(ut(.3,1,.3),{p:[0,-.38],t:[.44,0,0]},Pe),W(ut(.14,2.52,.24),{p:[.02,.05],t:[-.18,0,0],c:[-.36,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:16}),W(ut(.06,2.44,.44),{p:[.02,.05],t:[-.16,0,0],c:[-.32,0],eD:[-.1,0,1],eI:[-.1,0,1],pD:[-.1,.14,.13,.95],pI:[.36,.78,.12,.2],y:18}),W({p:[0,-.22],t:[.24,0,0],y:0},Pe)],d:[W({p:[-.04,-.46],t:[.52,-.9,0],c:[-.2,.5],D:[-.3,.86,.48],I:[.3,1.16,.3]},Pe),{p:[.1,-.48],t:[.72,.36,0],c:[-.35,-.2],D:[.76,.56,.04],I:[-.1,1.2,.44],pD:[-.5,.2,.2,.6],pI:[.4,.125,.22,0]},{p:[.08,-.46],t:[.66,1.1,0],c:[-.3,-.6],D:[.36,.56,-.5],I:[-.1,1.22,.44],pD:[-.48,.2,.2,.6],pI:[.4,.125,.22,0]}],h:f=>i(f>26?{}:W(ut(-.26,1.04+.03*In(f*.5),.34),{p:[-.04,-.44+.02*In(f*.7)],t:[.84,.14*In(f*.22),.1*In(f*.22)],c:[-.62,0],eD:[-1,.4,.4],eI:[-1,.4,.4],pD:[.02,.125,.14,0],pI:[.14,.125,.14,0]})),n:[W(ut(.2,1.6,.4),{r:[0,.6,0],p:[0,.02]},Je),W(ut(.02,1.56,.8),{r:[0,2.8,0],p:[0,.04],t:[.1,0,.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},mi),W(ut(.02,1.56,.8),{r:[0,12.1,0],p:[0,.04],t:[.1,0,-.08],eD:[-.2,-.2,1],eI:[-.2,-.2,1]},mi)],f:[W(ut(.2,2.4,.12),{r:[.1,0,0],p:[0,.04],t:[.1,0,0]},Je),W(ut(.34,2.5,.1),{r:[-.52,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.8,.82,.1,-.4],pI:[.84,.86,.1,-.4]}),W(ut(.34,2.48,.1),{r:[-.56,0,0],p:[.02,.06],t:[.1,0,0],c:[.2,0],pD:[.82,.82,.1,-.4],pI:[.86,.86,.1,-.4]})],b:[W(ut(.34,1.5,.12),{t:[.5,0,0]},Je),W(ut(.26,1.56,.14),{r:[-.62,0,0],p:[-.16,.04],t:[-.4,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]}),W(ut(.26,1.56,.14),{r:[-.66,0,0],p:[-.16,.04],t:[-.42,0,0],c:[.36,.4],pD:[.44,.66,.14,.4],pI:[.5,.7,.14,.4]})],a:[W({t:[.24,-.4,0],D:[.1,1.4,.36],I:[.3,1.9,.2]},Je),{p:[.02,.08],t:[-.14,.44,-.1],c:[-.44,-.1],D:[.24,2.56,.02],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.36,.86,.11,.3]},{p:[.02,.08],t:[-.14,.4,-.1],c:[-.44,-.1],D:[.18,2.54,.04],I:[-.04,1.2,.42],eD:[.2,0,1],pD:[-.18,.18,.13,1],pI:[.34,.8,.11,.3]}],v:[W(ut(.24,2.1,.24),{p:[0,.06],t:[-.16,0,0]},Je),W(ut(.26,.98,.16),{p:[0,.02],t:[.5,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]}),W(ut(.26,.96,.16),{p:[0,.02],t:[.52,0,0],c:[-.3,0],eD:[-1,.6,.6],eI:[-1,.6,.6],pD:[-.34,.66,.16,1.1],pI:[-.24,.72,.16,1.1]})],x:[{r:[0,-.55,0],p:[-.18,-.24],t:[.02,-.9,0],c:[0,.9],D:[-.62,1.42,.42],I:[.46,1.44,.14],...Pe},{r:[0,fd,0],p:[.34,-.24],t:[.38,.86,0],c:[-.05,-.5],D:[1.06,1.46,-.18],I:[-.06,1.28,.36],pD:[-.52,.2,.18,.6],pI:[.56,.125,.2,0],pre:{r:[0,3.2,0],p:[.06,-.1],D:[.5,1.7,.5],pD:[-.14,.16,.18,.3],pI:[.2,.125,.18,0]}},{r:[0,fd,0],p:[.3,-.16],t:[.12,1.24,0],c:[0,-.6],D:[.5,1.92,-.4],I:[-.06,1.26,.36],pD:[-.48,.2,.18,.6],pI:[.54,.125,.2,0]}],y:[W(ut(.56,.96,.12),{p:[-.04,-.44],t:[.6,0,0],c:[-.3,0]},_e),W(ut(.1,2.46,.16),{r:[-2.35,0,0],p:[0,.04],t:[-.1,0,0],c:[-.3,0],pD:[.34,.16,.08,.6],pI:[.44,.34,.09,.6],y:34}),W(ut(.1,2.44,.16),{r:[-2.9,0,0],p:[0,.04],t:[-.06,0,0],c:[-.3,0],pD:[.1,.08,.08,.7],pI:[.24,.26,.09,.7],y:46}),W(ut(.3,1.6,.4),{r:[-5.6,0,0],p:[0,-.02],t:[.2,0,0],pD:[.1,.24,.16,.2],pI:[.24,.28,.16,.1],y:14})],z:[W(ut(.1,1.1,.34),{p:[0,-.4],t:[.5,-.4,0]},Oe),W(ut(.1,.94,.78),{r:[0,2.2,0],p:[0,-.4],t:[.3,0,.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},Oe),W(ut(.1,.94,.78),{r:[0,12,0],p:[0,-.4],t:[.3,0,-.06],c:[-.2,0],eD:[-.3,.3,1],eI:[-.3,.3,1]},Oe)],s1:[{p:[0,-.04],t:[.16,.05,0],c:[.3,0],D:[.46,1.34,.07],I:[.48,1.34,.07],...Zi},{p:[0,-.02],t:[-.08,.05,0],c:[-.2,0],D:[.48,1.56,.07],I:[.5,1.56,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]},{p:[0,-.04],t:[.02,.05,.1],c:[-.1,0],D:[.46,1.46,.07],I:[.5,1.4,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]}],s2:f=>{if(f>36)return i({});let d=In(f*Math.PI/6),u=Math.max(0,d),h=Math.max(0,-d),m=x=>Math.pow(x,.6);return i(W({p:[.16,-.17+.02*Math.abs(d)],t:[.26,d*.6,0],c:[-.1,-d*.4],D:[.14+.76*m(u),1.36+.14*m(u),.26-.28*m(u)],I:[.14+.76*m(h),1.36+.14*m(h),.26-.28*m(h)]},_e))},s3:f=>i(f<24?c:{}),s4:f=>f<17?i(f%6<3?c:{...c,t:[0,.12,0],D:[.04,1.58,.96]}):f<28?i(W(ut(.88,1.5,.06),{p:[.34,-.26],t:[.42,0,0],c:[-.2,0]},Cn)):i({}),U:f=>{if(f<14)return i({p:[0,-.03],t:[.14,.05,0],c:[.28,0],D:[.46,1.36,.07],I:[.48,1.36,.07],pD:[-.06,.125,.17,0],pI:[.08,.125,.17,0]});if(f<24)return i(W({p:[.04,-.1],t:[.1,.4,0],c:[-.1,-.2],D:[.9,1.64,.02],I:[.86,1.4,.08]},_e));if(f>66)return i({});let d=.04*In(f*.3);return i({p:[-.1,-.04],t:[-.2,.1,0],c:[-.12,-.2],D:[.3,1.3,.22],I:[.6,1.92+d,.2],eI:[0,-1,.4],pD:[-.18,.125,.18,0],pI:[.2,.18,.18,-.3]})}};return{agus:e,nacho:s,benja:a,alfre:o,mateo:l,...hd(i,t,{agus:e,nacho:s,benja:a,alfre:o,mateo:l},dv)}};var Kn=Math.sin,dd=Math.cos,tn=Math.PI*2,Me=(i,t,e)=>i+(t-i)*e,Yr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),xi=(i,t,e)=>{let n=Yr((e-i)/(t-i));return n*n*(3-2*n)},vd=Object.keys(Qa),Js=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s of vd)n[s]=i[s].map((r,a)=>Me(r,t[s][a],e));return n},n4=ft({p:[0,-.02],t:[.02,0,0],pD:[-.04,.125,.17,0],pI:[.05,.125,.17,0]}),Ml=ft({}),yf=i=>xi(1.45,2.75,i),yd=i=>({ap:Me(.6,.31,i),ad:Me(.4,.44,i),at:Me(-.42,-.6,i)}),_f=i=>Me(.8,1.24,xi(.35,2.6,i)),_d=i=>{let t=yd(yf(i));return(t.ad-t.at)/t.ap*gf*.94*Math.sin(_f(i))*Me(1.06,1.16,yf(i))};function pd(i,t,e){if(i=(i%1+1)%1,i<t.ap){let u=i/t.ap,h=xi(.62,1,u);return[Me(t.ad,t.at,u),.125+h*Me(.07,.12,e),Me(-.26,-.12,e)*(1-xi(0,.16,u))+h*Me(.55,.75,e)]}let n=(i-t.ap)/(1-t.ap),s=t.ad-t.at,r=-s/t.ap*(1-t.ap)*.55,a=n*n*(3-2*n),o=n*(1-n)*(1-n),c=-n*n*(1-n),l=t.at+s*a+r*o+r*c*.8,f=Me(.13,.44,e)*Math.pow(Kn(Math.PI*Math.pow(n,Me(.8,.72,e))),1.15),d=(1-n)*(1-n)*Me(.07,.12,e);return[l+Me(0,.1,e)*Kn(Math.PI*n)*(n>.5?1:.2),.125+f+d,Me(Me(.55,1.25,e)*(1-xi(.1,.62,n)),Me(-.26,-.12,e),xi(.5,1,n))]}function bf(i,t,e){let n=yf(t),s=yd(n),r=pd(i,s,n),a=pd(i+.5,s,n),o=dd(tn*(i-.02)),c=dd(2*tn*(i-s.ap/2)),l=Me(.55,1,xi(.2,1.2,t)),f=Me(-.055+.028*c,-.125-.062*c,n),d=Me(.145,.105,n),u=h=>n>.999?[.12+.42*h,1.33+.21*h*(h>0?1:.35),.24-.11*Math.max(0,h)]:[Me(.06+.25*h,.12+.42*h,n),Me(1.02+.07*Math.abs(h)+.03*h,1.33+.21*h*(h>0?1:.35),n),Me(.29,.24-.11*Math.max(0,h),n)];return ft({p:[Me(.02,.05,n),f],r:[0,0,0],t:[Me(.05,.27,n)+Yr(e,-.5,.4)*.45,-o*Me(.2,.4,n)*l,Kn(tn*i)*Me(.045,.03,n)],c:[Me(-.03,-.2,n)-Yr(e,-.4,.4)*.2,o*Me(.12,.3,n)*l],pD:[r[0]*l,r[1],d,r[2]],pI:[a[0]*l,a[1],d,a[2]],D:u(-o*l),I:u(o*l),eD:[-1,-.45,.35],eI:[-1,-.45,.35]})}var Mf=(i,t,e)=>{let n=Kn(i*2.3+t),s=Kn(i*.9+t*2),r=e?1:.6;return Js(Ml,ft({p:[.02*s,-.12+.014*n],t:[.13+.015*n,-.3+.05*s,0],c:[.02-.01*n,.05-.04*s],D:[.3+.02*Kn(i*2.3+t-.5),1.34+.024*n,.13],I:[.56+.025*Kn(i*2.3+t-.9),1.42+.026*n,.1]}),r)},mv=ft({p:[.02,.04],t:[.02,-.28,0],c:[-.16,0],D:[-.24,1.3,.38],I:[.36,1.98,.16],eI:[-.3,-.2,1],pD:[-.26,.2,.13,1.05],pI:[.3,.66,.13,.3]}),md=ft({p:[0,.02],t:[.14,-.1,0],c:[.02,0],D:[.02,1.66,.6],I:[.26,1.72,.54],eD:[-.5,-.5,1],eI:[-.5,-.5,1],pD:[-.1,.44,.15,.7],pI:[.26,.58,.14,.4]}),bd=ft({p:[0,.02],t:[.16,-.04,.02],c:[.2,0],D:[-.08,2.02,.5],I:[.16,2.08,.46],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[-.14,.14,.17,.35],pI:[.24,.24,.16,.12]});function Md(i,t,e){let n=i>1.2?Js(md,mv,xi(1.2,6.5,i)):Js(bd,md,xi(-5.2,.6,i)),s=Kn(t*11+e)*xi(-1,-5,i)*.05;return Js(n,ft({...n,D:[n.D[0],n.D[1]+s,n.D[2]],I:[n.I[0],n.I[1]-s,n.I[2]]}),1)}var rt=(i,t,e={})=>({t:i,q:t?ft(t):Ml,...e}),gi={r:[0,tn,0]},gd={r:[0,-tn,0]},gv={j1:[rt(0),rt(1.4,{p:[-.03,-.14],t:[.08,.34,0],c:[.02,-.2],D:[.16,1.42,.18],I:[.3,1.56,-.26],pI:[.3,.125,.17,0]}),rt(3.4,{p:[.14,-.14],t:[.2,-.7,.05],c:[0,.5],D:[.02,1.36,.26],I:[1,1.64,.02],pD:[-.38,.18,.18,.4],pI:[.44,.125,.16,0]}),rt(8,{p:[.12,-.13],t:[.16,-.92,.04],c:[0,.6],D:[.06,1.38,.24],I:[.7,1.6,.52],pI:[.42,.125,.16,0]}),rt(15)],j2:[rt(0),rt(1.5,{p:[-.02,-.16],t:[.1,-.72,0],c:[0,.4],D:[-.12,1.4,.44],I:[.4,1.5,.14]}),rt(3.6,{p:[.2,-.16],t:[.26,.86,-.04],c:[0,-.5],D:[1.06,1.74,-.12],I:[-.04,1.3,.34],pD:[-.42,.2,.18,.6],pI:[.46,.125,.18,0]}),rt(8,{p:[.18,-.15],t:[.24,1.16,-.05],c:[0,-.6],D:[.68,1.52,-.44],I:[-.06,1.34,.32],pD:[-.4,.19,.18,.5],pI:[.44,.125,.18,0]}),rt(16)],j3:[rt(0),rt(3,{r:[0,-1.1,0],p:[.02,-.24],t:[.24,-.5,0],D:[.2,1.36,-.05],I:[.24,1.4,-.05],pD:[-.1,.14,.16,.3],pI:[.22,.125,.14,0]}),rt(5.4,{r:[0,-4,0],p:[.06,-.06],t:[-.1,-.3,0],c:[.1,-.5],D:[.1,1.44,.3],I:[.3,1.46,.2],pD:[.36,.86,.2,.4],pI:[.04,.125,.1,0]}),rt(8,{r:[0,-5.9,0],p:[.06,0],t:[-.58,-.34,.12],c:[.36,.2],D:[-.4,1.34,.46],I:[.24,1.56,.34],pD:[1.08,1.34,.1,-.2],pI:[-.04,.15,.12,.35]}),rt(11,{r:[0,-6.6,0],p:[.05,-.02],t:[-.42,-.5,.08],c:[.26,.2],D:[-.3,1.36,.42],I:[.3,1.52,.26],pD:[.84,1.1,.46,0],pI:[-.02,.13,.12,.2]}),rt(17,{...gd,p:[.04,-.12],t:[.05,-.1,0],pD:[.2,.42,.24,.3]}),rt(26,{...gd})],t:[rt(0),rt(3.4,{p:[.02,-.06],t:[-.16,.62,0],c:[.05,-.4],D:[.1,1.4,.24],I:[.42,1.5,.12],pD:[.3,1,.08,.6],pI:[.06,.125,.12,0]}),rt(6.6,{p:[.18,.02],t:[-.7,1.02,.02],c:[.42,-.5],D:[-.42,1.26,.36],I:[.22,1.58,.36],pD:[1.2,1.22,0,-.35],pI:[-.08,.17,.1,.4]}),rt(11,{p:[.17,.01],t:[-.64,1,.02],c:[.38,-.5],D:[-.4,1.24,.36],I:[.22,1.56,.36],pD:[1.14,1.18,0,-.3],pI:[-.06,.16,.1,.3]}),rt(16.5,{p:[.06,-.06],t:[-.14,.5,0],D:[.1,1.36,.24],I:[.44,1.48,.14],pD:[.4,.74,.1,.5]}),rt(26)],u:[rt(0),rt(2,{p:[0,-.36],t:[.34,-.1,0],D:[-.3,1.02,.34],I:[-.24,1.04,.34],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),rt(5,{r:[-.85,0,0],p:[.02,.02],t:[-.3,0,0],c:[-.3,0],D:[-.1,2.2,.34],I:[-.06,2.22,.34],pD:[.96,1.18,.06,-.2],pI:[.12,.34,.12,.5]},{y:14}),rt(8.5,{r:[-2.05,0,0],p:[.02,.04],t:[-.16,0,0],c:[-.35,0],D:[-.16,2.1,.42],I:[-.12,2.12,.42],pD:[1.02,1,.06,-.1],pI:[.42,.52,.12,.4]},{y:36}),rt(13.5,{r:[-3.75,0,0],p:[0,0],t:[.36,0,0],c:[.2,0],D:[.36,1.36,.24],I:[.4,1.38,.24],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]},{y:38}),rt(19,{r:[-5.6,0,0],p:[0,.02],t:[.1,0,0],D:[.1,1.6,.5],I:[.2,1.6,.5],pD:[.04,.2,.16,.3],pI:[.2,.26,.16,.2]},{y:15}),rt(22.5,{r:[-tn,0,0],p:[0,-.36],t:[.4,-.1,0],D:[.2,1.2,.4],I:[.42,1.26,.36],pD:[-.16,.125,.18,0],pI:[.24,.125,.18,0]}),rt(30,{r:[-tn,0,0]})],d:[rt(0),rt(3,{p:[-.06,-.5],t:[.62,-.3,0],c:[-.3,0],D:[.16,.52,.34],I:[.4,.98,.2],pD:[-.2,.2,.22,.6],pI:[.14,.125,.14,.1]}),rt(5,{r:[0,.9,0],p:[-.08,-.56],t:[.52,.3,.18],c:[-.3,-.2],D:[-.1,.44,.44],I:[.2,1.02,.34],pD:[.98,.15,.06,-.2],pI:[-.02,.16,.1,.5]}),rt(9.5,{r:[0,3.9,0],p:[-.1,-.56],t:[.5,.2,.18],c:[-.3,0],D:[-.14,.44,.44],I:[.12,1.06,.4],pD:[1.02,.15,.04,-.2],pI:[-.04,.16,.1,.5]}),rt(14,{r:[0,6,0],p:[-.08,-.52],t:[.46,.3,.14],c:[-.3,0],D:[-.04,.56,.42],I:[.2,1.1,.34],pD:[.94,.16,.08,-.1],pI:[-.02,.15,.12,.4]}),rt(19,{...gi,p:[-.02,-.3],t:[.3,0,0],D:[.06,1.14,.3],I:[.46,1.3,.14],pD:[.3,.14,.2,0]}),rt(26,{...gi})],h:[rt(0),rt(3,{p:[0,-.3],t:[.16,-.2,0],D:[-.1,1.3,.34],I:[.4,1.5,.14],pD:[-.4,.3,.16,1],pI:[.3,.125,.14,0]}),rt(7,{p:[.1,-.5],t:[-.52,-.24,.06],c:[-.42,.2],D:[.3,1.02,.02],I:[.24,2.26,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),rt(13,{p:[.12,-.52],t:[-.66,.16,-.06],c:[-.55,-.2],D:[.3,1.14,.08],I:[.18,2.34,.3],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),rt(20,{p:[.1,-.5],t:[-.5,-.1,0],c:[-.45,.1],D:[.3,.98,.02],I:[.28,2.22,.26],eD:[-.6,-.2,1],pD:[-.32,.12,.2,1.45],pI:[-.24,.12,.2,1.45]}),rt(27,{p:[.02,-.34],t:[.26,-.1,0],D:[.12,1.12,.24],I:[.42,1.3,.16],pD:[-.3,.17,.2,.9],pI:[.26,.125,.16,0]}),rt(34)],n:[rt(0),rt(3,{r:[0,.8,0],p:[0,0],t:[.2,.3,0],D:[.2,1.5,.3],I:[.3,1.5,.3],pD:[.2,.6,.16,.5],pI:[.1,.6,.16,.5]}),rt(6,{r:[0,3.4,0],p:[0,.06],t:[.06,.2,.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.92,1.04,.1,0],pI:[-.8,.9,.14,1]}),rt(12,{r:[0,8.2,0],p:[0,.06],t:[.06,.2,-.05],D:[-.1,1.72,.62],I:[.1,1.72,.62],eD:[-.4,-.3,1],eI:[-.4,-.3,1],pD:[.94,1.06,.1,0],pI:[-.82,.92,.14,1]}),rt(18,{r:[0,12,0],p:[0,.04],t:[.1,.2,0],D:[0,1.66,.56],I:[.2,1.66,.56],pD:[.66,.78,.14,.2],pI:[-.5,.62,.14,.9]}),rt(27,{r:[0,tn*2,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.3,.16,.5],pI:[.24,.36,.15,.3]})],f:[rt(0),rt(3.4,{r:[.14,0,0],p:[-.02,.02],t:[-.06,-.8,0],c:[0,.5],D:[-.5,1.62,.4],I:[.62,1.58,.06],pD:[-.1,.5,.14,.9],pI:[.36,.66,.12,.4]}),rt(6,{r:[.78,0,0],p:[.06,.04],t:[.18,.92,0],c:[-.55,-.6],D:[.66,2.34,-.1],I:[-.2,1.24,.34],pD:[-.56,.4,.1,1],pI:[-.04,.58,.12,1]}),rt(11,{r:[.86,0,0],p:[.06,.04],t:[.18,.96,0],c:[-.6,-.6],D:[.62,2.36,-.12],I:[-.22,1.22,.34],pD:[-.58,.4,.1,1],pI:[-.02,.56,.12,1]}),rt(19,{r:[.34,0,0],p:[.02,.02],t:[.16,.3,0],D:[.52,1.46,.1],I:[.1,1.42,.32],pD:[-.24,.36,.15,.8],pI:[.14,.44,.14,.5]}),rt(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],b:[rt(0),rt(3.6,{r:[.4,0,0],p:[.02,.02],t:[.5,0,0],c:[-.2,.4],D:[.46,1.3,.2],I:[.5,1.3,.2],pD:[.2,.74,.12,.6],pI:[.24,.76,.12,.6]}),rt(6.2,{r:[.86,0,0],p:[.02,.06],t:[-.22,0,0],c:[-.5,.9],D:[.44,1.86,.4],I:[.48,1.88,.4],pD:[-.7,.44,.07,.7],pI:[-.66,.4,.1,.7]}),rt(11,{r:[.9,0,0],p:[.02,.06],t:[-.24,0,0],c:[-.5,.9],D:[.42,1.84,.42],I:[.46,1.86,.42],pD:[-.7,.45,.07,.7],pI:[-.66,.41,.1,.7]}),rt(19,{r:[.36,0,0],p:[0,.02],t:[.24,0,0],D:[.36,1.46,.36],I:[.42,1.48,.34],pD:[0,.48,.14,.6],pI:[.14,.52,.13,.5]}),rt(28,{p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.1,.26,.16,.5],pI:[.24,.34,.15,.3]})],a:[rt(0),rt(2,{r:[-.45,0,0],p:[0,.02],t:[-.1,0,0],D:[-.2,1.5,.5],I:[-.1,1.52,.5],pD:[.06,.34,.12,.7],pI:[.5,.98,.1,.3]}),rt(5.4,{r:[-1.55,0,0],p:[0,.04],t:[-.14,.2,0],c:[.3,0],D:[-.24,1.8,.62],I:[-.16,1.82,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.06,1.26,.04,-.5],pI:[.3,.44,.14,.7]}),rt(9,{r:[-2.45,0,0],p:[0,.04],t:[-.06,.2,0],c:[.35,0],D:[-.2,1.78,.62],I:[-.12,1.8,.62],eD:[-.3,-.4,1],eI:[-.3,-.4,1],pD:[1.04,.9,.05,-.2],pI:[.1,.34,.14,.8]}),rt(15,{r:[-4,0,0],t:[.34,0,0],c:[.1,0],D:[.36,1.36,.26],I:[.4,1.38,.26],pD:[.42,.7,.12,.3],pI:[.4,.66,.12,.3]}),rt(24,{r:[-tn,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.28,.16,.4],pI:[.24,.34,.15,.3]}),rt(30,{r:[-tn,0,0],p:[0,.02],t:[.14,-.05,0],D:[.02,1.7,.54],I:[.24,1.74,.5],pD:[-.06,.24,.16,.4],pI:[.24,.3,.15,.3]})],v:[rt(0),rt(5,{r:[0,.6,0],p:[0,.1],t:[.3,0,0],c:[.35,0],D:[.24,1.7,-.02],I:[.28,1.66,-.02],pD:[.22,.8,.1,.4],pI:[.26,.8,.1,.4]}),rt(9,{r:[0,4,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),rt(17,{r:[0,16,0],p:[0,.06],t:[.02,0,0],c:[.3,0],D:[.2,1.42,-.14],I:[.24,1.5,-.14],pD:[0,-.02,.05,1.1],pI:[.05,0,.05,1.1]}),rt(24,{r:[0,tn*3,0],p:[0,0],t:[.16,0,0],D:[.02,1.7,.54],I:[.2,1.72,.52],pD:[-.06,.16,.14,.5],pI:[.16,.2,.14,.3]}),rt(34,{r:[0,tn*3,0],p:[0,-.02],t:[.16,0,0],D:[.1,1.6,.46],I:[.3,1.62,.42],pD:[-.1,.2,.16,.4],pI:[.22,.28,.15,.2]})],x:[rt(0),rt(6,{r:[0,-.75,0],p:[-.18,-.3],t:[-.04,-.7,.05],c:[0,.9],D:[-.62,1.62,.34],I:[.44,1.46,.16],pD:[-.4,.125,.22,0],pI:[.34,.125,.18,-.1]}),rt(9,{r:[0,3.4,0],p:[.1,.02],t:[-.22,.1,0],c:[-.1,0],D:[0,2.36,.1],I:[.06,2.3,.14],pD:[-.1,.4,.14,.8],pI:[.24,.6,.13,.4]},{y:26}),rt(11.4,{...gi,p:[.24,0],t:[.1,.1,0],c:[-.2,0],D:[.52,2.22,.03],I:[.54,2.2,.05],pD:[-.3,.34,.16,.9],pI:[.46,.34,.17,-.1]},{y:16}),rt(13,{...gi,p:[.36,-.38],t:[.86,.05,0],c:[-.4,0],D:[1,.92,.02],I:[1.02,.92,.02],pD:[-.54,.19,.18,.6],pI:[.56,.125,.2,0]}),rt(19,{...gi,p:[.34,-.36],t:[.8,.05,0],c:[-.4,0],D:[.96,.86,.02],I:[.98,.86,.02],pD:[-.52,.19,.18,.6],pI:[.54,.125,.2,0]}),rt(30,{...gi,p:[.14,-.18],t:[.36,-.1,0],D:[.6,1.1,.08],I:[.62,1.12,.08],pD:[-.4,.16,.18,.3],pI:[.4,.125,.18,0]}),rt(44,{...gi})],y:[rt(0),rt(5,{p:[.02,-.44],t:[.46,-.8,.12],c:[-.1,.6],D:[-.22,.78,.32],I:[.46,1.3,.1],pD:[-.24,.14,.18,.2],pI:[.28,.125,.18,0]}),rt(8,{r:[0,.9,0],p:[.06,-.1],t:[.1,.3,0],c:[-.3,0],D:[.5,1.5,.04],I:[.1,1.3,.34],pD:[-.24,.18,.18,.6],pI:[.26,.14,.17,.2]},{y:4}),rt(11,{r:[0,3.6,0],p:[.06,.06],t:[-.16,.7,-.1],c:[-.5,-.2],D:[.24,2.58,0],I:[-.14,1.14,.32],eD:[.4,0,1],pD:[-.2,.18,.12,1.05],pI:[.4,1,.08,.4]},{y:36}),rt(17,{...gi,p:[.04,.06],t:[-.18,.8,-.1],c:[-.52,-.3],D:[.16,2.6,.02],I:[-.14,1.1,.32],eD:[.4,0,1],pD:[-.16,.16,.12,1.05],pI:[.36,.94,.08,.4]},{y:58}),rt(26,{...gi,p:[0,.02],t:[.06,.2,0],D:[.1,1.96,.44],I:[.16,1.6,.5],pD:[-.1,.2,.16,.5],pI:[.22,.34,.15,.3]},{y:26}),rt(32,{...gi,p:[0,-.34],t:[.36,0,0],D:[.2,1.2,.34],I:[.44,1.3,.28],pD:[-.18,.125,.19,0],pI:[.24,.125,.18,0]}),rt(42,{...gi})],z:[rt(0),rt(5,{p:[-.02,-.5],t:[.7,-.4,0],c:[-.3,0],D:[.24,.56,.3],I:[.34,.6,.26],pD:[-.3,.16,.22,.5],pI:[.1,.125,.16,.1]}),rt(8,{r:[-.95,1.6,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.58,-.2],pI:[.86,1.02,.58,-.2]},{y:-4}),rt(14,{r:[-1.05,7.4,0],p:[0,-.46],t:[-.1,0,0],c:[.35,0],D:[-.42,1.12,.44],I:[-.42,1.12,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.86,1.02,.6,-.2],pI:[.86,1.02,.6,-.2]},{y:-4}),rt(20,{r:[-.9,11.8,0],p:[0,-.44],t:[-.06,0,0],c:[.35,0],D:[-.4,1.1,.44],I:[-.4,1.1,.44],eD:[-.4,-.6,.8],eI:[-.4,-.6,.8],pD:[.8,.92,.44,-.1],pI:[.8,.92,.44,-.1]},{y:-4}),rt(27,{r:[-.2,tn*2,0],p:[0,-.42],t:[.4,0,0],D:[-.06,.8,.36],I:[.2,.96,.3],pD:[.1,.2,.2,0],pI:[.24,.18,.18,0]}),rt(34,{r:[0,tn*2,0],p:[0,-.24],t:[.24,-.1,0],D:[.2,1.2,.24],I:[.48,1.34,.14]}),rt(42,{r:[0,tn*2,0]})],s1:[rt(0),rt(4,{p:[-.02,-.05],t:[-.06,-.24,0],c:[.1,-.3],D:[.27,1.7,.06],I:[.05,1.02,.34],eD:[.2,-1,.7]}),rt(8,{p:[-.02,-.07],t:[-.14,-.28,.05],c:[-.1,-.3],D:[.25,1.76,.07],I:[.05,1.02,.34],eD:[.2,-1,.7]}),rt(11,{p:[-.1,-.14],t:[-.1,-.8,0],c:[0,.3],D:[-.34,1.7,.34],I:[.4,1.4,.16],pI:[.36,.2,.17,-.2]}),rt(14,{p:[.2,-.18],t:[.24,.8,0],c:[0,-.4],D:[1.06,1.72,-.08],I:[-.06,1.12,.36],pD:[-.44,.2,.18,.6],pI:[.48,.125,.18,0]}),rt(22,{p:[.17,-.15],t:[.16,.7,0],c:[-.1,-.4],D:[1,1.74,-.06],I:[-.02,1.08,.36],pD:[-.42,.19,.18,.5],pI:[.46,.125,.18,0]}),rt(40)],s3:[rt(0),rt(2,{p:[.02,-.4],t:[.4,-.6,.1],D:[-.14,.86,.28],I:[.44,1.3,.1]}),rt(5,{r:[0,2.4,0],p:[.04,.04],t:[-.12,.5,-.08],c:[-.5,-.2],D:[.2,2.6,0],I:[-.1,1.14,.32],eD:[.4,0,1],pD:[-.1,.1,.1,1.1],pI:[.4,1.04,.08,.4]}),rt(12,{r:[0,11.5,0],p:[.04,.05],t:[-.1,.5,-.08],c:[-.52,-.2],D:[.12,2.62,.02],I:[-.1,1.12,.32],eD:[.4,0,1],pD:[-.06,.08,.08,1.1],pI:[.38,1.02,.08,.4]}),rt(20,{r:[0,tn*3,0],p:[.04,.05],t:[-.14,.4,-.05],c:[-.5,-.2],D:[.14,2.6,.04],I:[-.06,1.16,.34],eD:[.4,0,1],pD:[-.08,.14,.1,1],pI:[.32,.84,.1,.4]}),rt(30,{r:[0,tn*3,0],p:[0,.02],t:[.08,.1,0],D:[.04,2.04,.46],I:[.14,1.8,.52],pD:[-.1,.24,.15,.6],pI:[.24,.42,.14,.3]}),rt(42,{r:[0,tn*3,0],p:[0,.02],t:[.14,-.05,0],D:[-.02,1.9,.5],I:[.18,1.94,.48],pD:[-.1,.2,.16,.4],pI:[.24,.28,.15,.2]})],s4:[rt(0),rt(6,{r:[0,-.5,0],p:[0,-.1],t:[.06,.3,0],D:[.24,1.3,.22],I:[.3,1.3,.24],pI:[.24,.18,.17,.1]}),rt(12,{p:[-.06,-.05],t:[-.26,.56,.16],c:[-.06,-.62],D:[.7,2.06,.04],I:[.26,1.86,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),rt(20,{p:[-.07,-.05],t:[-.3,.56,.18],c:[-.12,-.62],D:[.7,2.08,.04],I:[.28,1.9,.36],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.3,.2,.2,.5]}),rt(32,{p:[-.05,-.05],t:[-.22,.5,.14],c:[-.02,-.6],D:[.66,1.98,.06],I:[.22,1.6,.38],eD:[0,-1,.6],eI:[-.2,-1,.6],pD:[-.16,.125,.16,0],pI:[.28,.17,.19,.4]}),rt(42)],U:[rt(0),rt(5,{p:[0,-.24],t:[.3,0,0],c:[.1,0],D:[-.1,1,.52],I:[-.06,1,.52],pD:[-.18,.125,.2,0],pI:[.2,.125,.2,0]}),rt(12,{p:[0,.02],t:[-.16,0,0],c:[-.34,0],D:[.1,2.36,.44],I:[.12,2.36,.44],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.18,.17,.5],pI:[.16,.18,.17,.5]}),rt(18,{p:[-.02,.05],t:[-.3,0,0],c:[-.42,0],D:[.02,2.5,.3],I:[.04,2.5,.3],eD:[.1,-.2,1],eI:[.1,-.2,1],pD:[-.12,.22,.17,.7],pI:[.16,.22,.17,.7]}),rt(22,{p:[.14,-.4],t:[.72,0,0],c:[-.34,0],D:[.76,.86,.3],I:[.78,.86,.3],pD:[-.4,.18,.2,.5],pI:[.4,.125,.2,0]}),rt(46,{p:[.12,-.36],t:[.62,0,0],c:[-.4,0],D:[.7,.9,.32],I:[.72,.9,.32],pD:[-.38,.17,.2,.4],pI:[.38,.125,.2,0]}),rt(66,{p:[-.02,-.04],t:[-.04,-.2,0],c:[-.04,-.2],D:[.04,1.1,.26],I:[.3,1.44,.02],pD:[-.1,.125,.16,0],pI:[.14,.125,.16,0]}),rt(86)]},xv=i=>{let t=i/6.2,e=t*Math.PI,n=(t%2+2)%2,s=n<1?n:2-n,r=s*s*(3-2*s),a=.38,o=d=>Kn(Math.PI*d),c=n<1,l=Me(a,-a,r),f=-l;return ft({p:[-.02,-.05-.02*Math.abs(Kn(e))],t:[.2,Kn(e)*.14,0],c:[.14,0],D:[.1+Kn(e)*.05,1.06,.24],I:[.33,2.2+Kn(e)*.02,.06],eI:[.1,0,1],eD:[-1,-.2,.5],pD:[l,c?.125:.21,.12,c?0:.85*(1-.35*o(s))],pI:[f,c?.21:.125,.12,c?.85*(1-.35*o(s)):0]})},vv=[rt(28,{p:[0,-.06],t:[.1,0,0],c:[.1,0],D:[.12,1.1,.24],I:[.33,2.2,.06],eI:[.1,0,1]}),rt(33,{r:[0,-3.6,0],p:[0,.02],t:[0,0,0],D:[.14,1.44,-.06],I:[.18,1.46,-.06],pD:[-.02,.16,.06,.6],pI:[.05,.2,.06,.6]}),rt(37,{r:[0,-tn,0],p:[.04,.05],t:[-.3,.3,.08],c:[-.1,-.3],D:[-.24,1.3,.5],I:[.4,2.46,.06],eI:[.1,0,1],pD:[.9,.72,.06,.2],pI:[-.02,.22,.1,.9]}),rt(44,{r:[0,-tn,0]})];function vf(i,t){let e=0;for(;e<i.length-1&&t>=i[e+1].t;)e++;let n=i[e],s=i[Math.min(e+1,i.length-1)];if(n===s||t<=n.t)return[n.q,n.y||0];let r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s.t-n.t,c=(t-n.t)/o,l=c*c,f=l*c,d=2*f-3*l+1,u=f-2*l+c,h=3*l-2*f,m=f-l,x=(p,v,b,y)=>{let _=(b-p)/Math.max(.01,s.t-r.t)*o*.75,S=(y-v)/Math.max(.01,a.t-n.t)*o*.75,T=(b-v)*(v-p)<=0?0:_,M=(y-b)*(b-v)<=0?0:S;return d*v+u*T+h*b+m*M},g={};for(let p of vd)g[p]=n.q[p].map((v,b)=>x(r.q[p][b],v,s.q[p][b],a.q[p][b]));return[g,x(r.y||0,n.y||0,s.y||0,a.y||0)]}var yv=ud(ft,bf),xd={},_v=i=>Math.round(i/tn)*tn;function bv(i,t){let e=t.a,n=t.z,s=t.d,r=[{t:0,q:Ml}],[a,o,c,l]=i,f=(m,x)=>r.push({t:x.u||m,q:ft(x),y:x.y||0});a&&f(t.cg||Math.max(1.4,e*.55),a),o.pre&&r.push({t:(r[r.length-1].t+e)/2+.4,q:ft({...o,...o.pre}),y:o.y||0}),f(e+.4,o);let d=c||o;f(Math.max(n,e+1.6),d),l&&f(n+(s-n)*.5,l);let u=l||d,h=(u.r||[0,0,0]).map(_v);return r.push({t:s,q:t.aire||t.sube?{...bd,r:h}:ft({r:h}),y:0}),r}var Mv={juanse:gv};function Sl(i,t,e,n){let s=yv[i];if(s){let o=s[t];if(!o||!n)return null;if(typeof o=="function"){let c=o(e,n),l=e>(n.d||99)-8?xi(n.d-8,n.d,e):0;return[Js(c,Ml,l),(c.y||0)*(1-l)]}return vf(xd[i+t]||(xd[i+t]=bv(o,n)),e)}let r=Mv[i];if(!r)return null;if(i==="juanse"&&t==="s2")return e<28?[xv(e),0,1]:[...vf(vv,e),1];let a=r[t];return a?vf(a,e):null}var bl=class{constructor(t,e=10,n=13,s=3){this.N=n,this.S=s,this.m=e;let r=e*(n*s+1)*2;this.pos=new Float32Array(r*3),this.col=new Float32Array(r*4),this.g=new de,this.g.setAttribute("position",new ve(this.pos,3).setUsage(ji)),this.g.setAttribute("col",new ve(this.col,4).setUsage(ji)),this.ix=new Uint16Array(e*n*s*6),this.g.setIndex(new ve(this.ix,1).setUsage(ji)),this.q=new $t(this.g,new Re({transparent:!0,depthWrite:!1,side:Te,blending:Ri,blendSrc:ni,blendDst:Yi,vertexShader:"attribute vec4 col;varying vec4 k;varying float b;void main(){k=col;b=position.z;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 k;void main(){gl_FragColor=vec4(k.rgb*k.a,k.a*.35);}"})),this.q.frustumCulled=!1,this.q.renderOrder=7,t.add(this.q),this.h=new Map}punto(t,e,n,s,r){let a=this.h.get(t);a||this.h.set(t,a=[]);let o=a[0];o&&Math.hypot(e.x-o.x,e.y-o.y)>140&&(a.length=0),a.unshift({x:e.x,y:e.y,z:e.z,f:n,c:s,w:r,t:0}),a.length>this.N&&(a.length=this.N)}vacia(){this.h.clear()}pasa(t){let e=0,n=0,s=0;for(let[r,a]of this.h){for(let l of a)l.t+=t;for(;a.length&&a[a.length-1].t>.17;)a.pop();if(a.length<3||s>=this.m||!a.some(l=>l.f>.05))continue;s++;let o=(a.length-1)*this.S,c=e;for(let l=0;l<=o;l++){let f=l/this.S,d=Math.min(a.length-2,f|0),u=f-d,h=a[Math.max(0,d-1)],m=a[d],x=a[d+1],g=a[Math.min(a.length-1,d+2)],p=(R,O,L,k)=>.5*(2*O+(L-R)*u+(2*R-5*O+4*L-k)*u*u+(3*O-R-3*L+k)*u*u*u),v=(R,O,L,k)=>.5*(L-R+2*(2*R-5*O+4*L-k)*u+3*(3*O-R-3*L+k)*u*u),b=p(h.x,m.x,x.x,g.x),y=p(h.y,m.y,x.y,g.y),_=Me(m.z,x.z,u),S=v(h.x,m.x,x.x,g.x),T=v(h.y,m.y,x.y,g.y),M=Math.hypot(S,T)||1;S/=M,T/=M;let w=Me(m.t,x.t,u)/.17,E=Me(m.f,x.f,u)*Math.pow(1-Yr(w),1.4)*Yr(l/2.2),D=m.w*(1-Yr(w)*.75);for(let R of[-1,1]){let O=e*3,L=e*4;this.pos[O]=b-T*D*R,this.pos[O+1]=y+S*D*R,this.pos[O+2]=_;let k=m.c,G=R>0?.55:0;this.col[L]=k[0]*(1-G)+2.2*G,this.col[L+1]=k[1]*(1-G)+2.1*G,this.col[L+2]=k[2]*(1-G)+1.9*G,this.col[L+3]=E*(R>0?.85:.12),e++}if(l<o){let R=e-2;this.ix.set([R,R+1,R+2,R+1,R+3,R+2],n),n+=6}}}this.g.setDrawRange(0,n),n&&(this.g.attributes.position.needsUpdate=this.g.attributes.col.needsUpdate=this.g.index.needsUpdate=!0),this.q.visible=n>0}};var Sv=[{n:"baja",dpr:1,ms:0,fo:.6,mi:4,sm:1024},{n:"media",dpr:1.5,ms:2,fo:.7,mi:5,sm:1024},{n:"alta",dpr:2,ms:4,fo:.85,mi:6,sm:2048}],Ui=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bn=(i,t,e)=>Math.max(t,Math.min(e,i)),U=()=>Math.random(),Sd={juanse:"#ff9a3a",agus:"#ff4f9a",nacho:"#ffe2ae",benja:"#a6ff7a",alfre:"#ff6a2a",mateo:"#7fe0ff",colo:"#fff1c8",chori:"#ff7a2a",paqui:"#5ab8ff",gavo:"#8fffc0",huguito:"#ff3a5a",negro:"#ff5a9a",panchito:"#ffd84a",nardo:"#ff5a1a"},Tv=(i,t,e,n,s=[2.6,2.4,1.2])=>{for(let r=0;r<6;r++)i.nace({k:"rayo",x:t+n()*16-8,y:e+30+r*52,z:10,sx:34,sy:26,r:1.57+n()*.3-.15,d:.2+n()*.08,c:s,fa:"plano"})},Gn=null,$e=kr.chapa,Xe=null,vi={},Sf="chapa",Td={},we=null,jr=null,kn,xn,Qn,ie,Tl,B,no,qr,Tf,$s,wl=1,Al=1,io=1,Ks=1,Xt=0,wf="",wd,El=[],Ad="",wv={},ye=0,vn=0,Ji=0,$i=0,Av=null,so=[],ro=[],Ki=0,Ev={},Zr=[],Qs={n:0,s:0,q:0},Iv=[],Af=!1,Ef=!1,ao=new z(.05,.1,-1),If={listo:()=>Af&&!Ef,async prepara(i,t){Tf=t,Td=t.fondos||{},qr=i,wd=Tf.atlas;let e=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,n=+new URLSearchParams(location.search).get("q");n>=1&&n<=3||(n=e?2:3),$s={...Sv[n-1]},kn=new ll({canvas:qr,antialias:!1,alpha:!1,powerPreference:"high-performance"}),kn.toneMapping=qn,kn.shadowMap.enabled=!0,kn.shadowMap.type=ks,kn.info.autoReset=!1,qr.addEventListener("webglcontextlost",s=>{s.preventDefault(),Ef=!0}),qr.addEventListener("webglcontextrestored",()=>{Ef=!1}),xn=new Ns,Qn=new yn(50,1,20,16e3),Qn.matrixAutoUpdate=!0,this.cielo=N0(),this.cielo.layers.set(1),this.mar=U0(),this.mar.layers.set(1),xn.add(this.cielo,this.mar),of(kr.chapa),ie=B0(xn,$s),Tl=new ml(Tf.img,xn),B=new xl(xn),no=new yl(kn,$s);try{let s=new eo(xn);await eo.carga("mod/",Motor.IDS),we=s,jr=new bl(xn,14)}catch(s){console.warn("gente",s)}xn.fog=null,this.tema("chapa");{let s=new Ge;for(let r=0;r<7;r++){let a=r*.9;s.palo("liso",r%2?"#5b3a27":"#7a5033",4,3,46,Math.cos(a)*8,10,-26+Math.sin(a)*8,{rx:Math.sin(a)*1,rz:-Math.cos(a)*1})}for(let r=0;r<11;r++){let a=r*.571,o=new Ii(6.5,0);o.translate(Math.cos(a)*27,2,-26+Math.sin(a)*20),s.mete("chato",o,["#8a7a72","#6d6068","#a08c7c"][r%3])}ie.fogon=new ge,s.cierra(ie.M,0,ie.fogon),xn.add(ie.fogon)}this.mide(),Af=!0},mide(){if(!kn)return;let i=innerWidth,t=innerHeight;io=Math.min($s.dpr,devicePixelRatio||1)*Ks,wl=Math.max(2,Math.round(i*io)),Al=Math.max(2,Math.round(t*io)),kn.setPixelRatio(1),kn.setSize(wl,Al,!1),qr.style.width=i+"px",qr.style.height=t+"px",no.mide(wl,Al)},calidad:()=>$s.n+" "+Math.round(Ks*100)+"%",info:()=>({...kn.info.render,prog:kn.info.programs.length,geo:kn.info.memory.geometries,tex:kn.info.memory.textures,fx:B.v.length,w:wl,h:Al}),reinicia(){B&&(B.v.length=0),we&&we.vacia(),jr&&jr.vacia(),Gn&&Gn.saca(),Zr=[],Iv=[],ye=vn=Ji=$i=0,so=[],ro=[],Av=null,Ev={},wv={}},sacude(i){ye=Math.max(ye,i)},tema(i){if(Sf=i,$e=kr[i],of($e),ie.amb.color.set($e.amb[0]),ie.amb.groundColor.set($e.amb[1]),ie.sol.color.set($e.sol[0]),ie.sol0.color.set($e.sol[0]),ie.con.color.set($e.con[0]),B.pol=$e.pol,no.fi.uniforms.br.value=$e.br,i!=="chapa"&&!vi[i]){for(let n in vi){let s=vi[n];for(let r of[s.K.F,s.pg,...Object.values(s.is)])r&&(xn.remove(r),r.traverse(a=>{a.geometry&&a.geometry.dispose();let o=a.material?Array.isArray(a.material)?a.material:[a.material]:[];for(let c of o)Object.values(ie.M).includes(c)||(c.map&&c.map.dispose(),c.dispose())}));delete vi[n]}let e=vi[i]=lf[i](ie.M,Td.origen);e.is={},xn.add(e.K.F)}Xe=i==="chapa"?null:vi[i],ie.fondo.visible=!Xe;for(let e in vi)vi[e].K.F.visible=vi[e]===Xe;let t=Xe?Xe.K.luces:ie.luces;for(let e of t)e.y0=e.y0===void 0?e.p.y:e.y0;this.lu=t,oe.luces.value=Array.from({length:6},(e,n)=>t[n]?t[n].p:new ae),oe.luzC.value=Array.from({length:6},(e,n)=>t[n]?new z(t[n].c.r,t[n].c.g,t[n].c.b).multiplyScalar(2.2):new z)},pon(i,t,e="chapa"){e!=="chapa"&&!lf[e]&&(e="chapa");let n=e+i+(t?t.m+"/"+(t.pl||[]).length:"");if(wf===n)return;wf=n,Sf!==e&&this.tema(e);let s=i==="isla";for(let c in ie.islas)ie.islas[c].visible=!1;ie.playa.visible=!s&&!Xe,ie.fogon.visible=i==="menu";for(let c in vi){let l=vi[c];for(let f in l.is)l.is[f].visible=!1;l.pg&&(l.pg.visible=!1)}Xe?(s?(Xe.is[t.m]||xn.add(Xe.is[t.m]=Xe.isla(t.m)),Xe.is[t.m].visible=!0):Xe.pg||xn.add(Xe.pg=Xe.playa()),Xe.pg&&(Xe.pg.visible=!s)):s&&(ie.isla(t.m).visible=!0);let r=Xe?Xe.K.F:ie.fondo,a=s?-34:0;oe.mar.value=s?$e.mi:$e.mp,oe.playa.value=s||$e.modo?-9999:-253,r.position.y=a;for(let c of this.lu)c.p.y=c.y0+a;ie.velero.position.y=oe.mar.value-ie.fondo.position.y+4,ie.sol.shadow.needsUpdate=!0;let o=s?e+JSON.stringify(t.pl):"";if(o!==Ad){for(let c of El)xn.remove(c),c.traverse(l=>l.geometry&&l.geometry.dispose());El=s?t.pl.map((c,l)=>{let f=Xe?Xe.tabla(c.w,l):dl(ie.M,c.w,l);return f.position.set(c.x,c.y,-15),f.userData=c,xn.add(f),f}):[],Ad=o}},lente(i,t,e,n,s,r,a){let o=Bn((n-r)*.5/a,.062,.185);ao.set(.05,Ui(ao.y/-ao.z,o,ao.z?3:999,.03),-1),oe.LUNA.value.copy(ao).normalize();let c=20,l=16e3,f=c/a;Qn.position.set(s,r,a),Qn.rotation.set(0,0,0),Qn.updateMatrixWorld(!0),Qn.projectionMatrix.makePerspective((i-s)*f,(t-s)*f,(n-r)*f,(e-r)*f,c,l,Qn.coordinateSystem),Qn.projectionMatrixInverse.copy(Qn.projectionMatrix).invert();let d=this.cielo.material.uniforms;d.ip.value.multiplyMatrices(Qn.matrixWorld,Qn.projectionMatrixInverse),d.ojo.value.copy(Qn.position)},luz(i,t,e,n,s,r,a){ro.push({x:i,y:t,z:e,c:st(n),i:s,r,t:0,d:a||.25})},ficha(i,t,e,n,s,r,a={}){let o=(wd[i]||{})[t];if(!o)return;let c=o[(e%o.length+o.length)%o.length];Tl.pone(c,n,s,r,a)},aro(i,t,e){so.push({x:i,y:t,t:0,f:e})},termina(i,t){let e=t.lento?.35:1;Xt+=i,oe.t.value=Xt,B.paso(i*(t.lento?.45:1),t.suelo),ro=ro.filter(o=>(o.t+=i)<o.d);let n=[];for(let o of ro){let c=Math.pow(1-o.t/o.d,1.6);n.push([o.x,o.y,o.z,o.r,o.c,o.i*c])}for(let o of t.fijas||[])n.push(o);n.sort((o,c)=>c[5]-o[5]);for(let o=0;o<6;o++){let c=n[o];c?(qa.value[o].set(c[0],c[1],c[2],c[3]),Gr.value[o].set(c[4][0]*c[5]*.5,c[4][1]*c[5]*.5,c[4][2]*c[5]*.5)):Gr.value[o].set(0,0,0)}ie.pt.forEach((o,c)=>{let l=n[c];l?(o.position.set(l[0],l[1],l[2]+16),o.color.setRGB(l[4][0],l[4][1],l[4][2]),o.distance=l[3]*1.5,o.decay=1.1,o.intensity=l[5]*62):o.intensity=0});let s=Ji>0;$i=s?1:Ui($i,t.oscu||0,t.oscu?16:5,i);let r=s?.1:1-.74*$i;if(oe.dim.value=s?.05:1-.8*$i,ie.amb.intensity=$e.amb[2]*r,ie.sol.intensity=ie.sol0.intensity=$e.sol[1]*(1-.85*$i),ie.con.intensity=$e.con[1]*r,s?Vr.value.set(1.05,1.05,1.1,1):Vr.value.set(r*$e.to[0],r*$e.to[1],r*1.04*$e.to[2],1-.6*$i),Za.value=1+$i,Xe)Xe.anima(Xt,i,t,B,Xe.K.F.position.y);else{ie.bola.rotation.y=Xt*.3,ie.bola.material.emissiveIntensity=.75+.12*Math.sin(Xt*2.2);{let o=new le,c=new _n,l=new z,f=new z;Ki=Ui(Ki,t.fiesta||0,3,i);for(let d=0;d<8;d++){let u=d<2,h=d%2?1:-1,m=u?h*18:(d-4.5)*8.5,x=u?30:24,g=u?6:10+d%3*3,p=u?h*(1.15+.5*Ki*-1):0;for(let v=0;v<10;v++){let b=u?6.4-v*.42:6-v*.45;u?(p=h*(1.25-.95*Math.min(1,v*.16)*(1+.35*Ki))+Math.sin(Xt*(1.6+Ki*5)-v*.55+d)*(.35+.35*Ki),m+=Math.sin(p)*8.2,x+=Math.cos(p)*8.2):(m+=Math.sin(Xt*1.7+v*.7+d*1.3)*1.6,x-=6.4,g+=1.1+Math.sin(Xt*1.3+v*.5+d)*.8);let y=u&&v===9?2.1:1;l.setScalar(b*y),o.compose(f.set(m,x,g),c,l),ie.ten.setMatrixAt(d*10+v,o)}}ie.ten.instanceMatrix.needsUpdate=!0,ie.calG.rotation.z=Math.sin(Xt*1.1)*.05+Math.sin(Xt*9)*.05*Ki,ie.calG.position.y=ie.cal[1]+Math.abs(Math.sin(Xt*6))*9*Ki,ie.calG.scale.setScalar(1.12+.08*Ki)}{let o=new le,c=new _n,l=new wn,f=new z,d=new z;for(let u=0;u<9;u++){let h=Xt*(.1+.01*u)+u*1.7,m=300+u*46;l.set(0,-h+1.57,.2),c.setFromEuler(l);let x=.5+.12*(u%3);ie.gav.setMatrixAt(u,o.compose(f.set(-120+Math.cos(h)*m*1.5,300+u*17+Math.sin(h*2)*24,-900+Math.sin(h)*m),c,d.setScalar(x)))}ie.gav.instanceMatrix.needsUpdate=!0}ie.velero.position.x=-420+Xt*7%1500,ie.velero.rotation.z=Math.sin(Xt*.8)*.03,U()<i*3&&!t.quieto&&B.nace({k:"humo",no:1,x:ie.humo[0],y:ie.humo[1]+ie.fondo.position.y,z:ie.humo[2],sx:10,cr:3.4,vx:12,vy:26,d:4,c:[.32,.22,.3],a:.3})}for(let o of El){let c=o.userData;c.h=Ui(c.h||0,c.pi?-3.4:0,c.pi?22:7,i),o.position.y=c.y+c.h*0,o.rotation.z=c.gz=Ui(c.gz||0,(c.pi||0)*-.02,9,i),c.pi=0}Tl.sube(),B.sube(),jr&&jr.pasa(i),we&&we.termina(i),vn=Math.max(0,vn-i*4.5),Ji=Math.max(0,Ji-i),ye=Math.max(0,ye-i*40);let a=no.fi.uniforms;so=so.filter(o=>(o.t+=i)<.5);for(let o=0;o<3;o++){let c=so[o],l=a.on.value[o];if(c&&t.aPant){let f=t.aPant(c.x,c.y),d=c.t/.5;l.set(f[0],f[1],d*.62,c.f*(1-d))}else l.w=0}if(a.fl.value=vn,a.imp.value=Ji>0?1:0,a.cro.value=8e-4+Math.min(.012,ye*6e-4),a.ex.value=t.ex||$e.ex,kn.info.reset(),no.dibuja(xn,Qn,(t.bo===void 0?1.15:t.bo)*io+$i*1.6*io),Tl.limpia(),Qs.s+=i,Qs.n++,Qs.s>1.6){let o=Qs.n/Qs.s;document.visibilityState==="visible"&&!this.fija&&(wf!=="chapamenu"&&(this.corto=o<23&&Ks<=.56?(this.corto||0)+1:0),o<48&&Ks>.55&&(Ks=Math.max(.55,Ks-.12),Ks<.8&&$s.ms>2&&($s.ms=2),this.mide())),Qs.s=Qs.n=0}},cuadro(i,t){let{dt:e,M:n,cam:s}=t;we&&we.empieza(),this.pon(i.plano?"plano":"isla",t.mm,t.esc);let r=(m,x)=>{let g=i.plano||Math.abs(m)<t.mm.m?0:-9999;for(let p of t.mm.pl)x>=p.y-16&&Math.abs(m-p.x)<p.w/2&&(g=Math.max(g,p.y));return g};t.sue=r;let a=s.H/s.z,o=s.W/s.z,c=1.42*Math.max(o*.95,a*.62);this.lente(s.x0-s.sx/s.z,s.x0-s.sx/s.z+o,(s.Y0-s.H)/s.z,s.Y0/s.z,s.cx,Bn(s.cy+66,112,330),c);let l=[],f=i.cong>0,d=0,u=[...i.P].sort((m,x)=>(m.e==="a")-(x.e==="a")||x.i-m.i),h=0;u.forEach((m,x)=>{n.vivo(m)&&(m.jf?(h=1,this.jefe(i,m,t,l)):this.pers(i,m,t,x,l))}),!h&&Gn&&Gn.saca();for(let m of i.T)this.cosa(i,m,t,l);if(i.or){let m=i.or,x=m.y+Math.sin(Xt*3)*3,g=m.sl>0?1.25:1;B.ya("brillo",m.x,x,4,64*g,64*g,[.9,.35,1.3],.75),B.ya("orbe",m.x,x,5,20*g,20*g,[1,1,1],1,{no:1});for(let p=0;p<3;p++){let v=Xt*2.4+p*2.094;B.ya("brillo",m.x+Math.cos(v)*30,x+Math.sin(v)*13,5+Math.sin(v)*20,7,7,st(["#ff7ac0","#ffd44a","#6ef0ff"][p],2.4),1)}U()<e*22&&B.nace({k:"brillo",x:m.x+U()*50-25,y:x+U()*50-25,sx:3,vy:24,d:.7,c:st("#e0a8ff",2.6)}),l.push([m.x,x,24,300,st("#c98aff"),1.5])}(Ji>0||i.fase==="fronda")&&(d=1),f&&(d=.7),$e.modo!==3&&U()<e*($e.pol?3:9)&&B.nace({k:"humo",no:1,x:s.x0-40+U()*o*.6,y:(i.plano?4:2)+U()*8,z:-60*U(),sx:16,cr:2,vx:90,vy:5,d:1.6,c:[.85,.58,.42],a:.1}),this.termina(e,{oscu:f||t.cinta?1:0,fijas:l,suelo:r,fiesta:d,lento:t.lento,aPant:(m,x)=>[((m-s.x0)*s.z+s.sx)/s.W,1-(s.Y0-x*s.z)/s.H]})},jefe(i,t,e,n){let{dt:s,M:r}=e;Gn=Gn||new Ja(xn);let a=Zr[t.i]=Zr[t.i]||{x:t.x,y:t.y,t:-1},o=t.g,c=t.t,l=c!==a.t,f=t.x-a.x,d=t.y-a.y;l&&(a.vx=f,a.vy=d),a.x=t.x,a.y=t.y,a.t=c;let u=0;i.fase==="entra"&&(u=Math.max(0,1-i.tf/118));let h=t.y+Math.pow(u,1.6)*300,m=t.x,x=h+52,g=o==="bor"&&t.e==="ja"&&t.inv>0&&c<60;Gn.pon({x:m,y:h,e:t.e,g:t.e==="ja"?o:"",t:c,d:t.d,vx:a.vx||0,vy:a.vy||0,hi:t.hi|0,u:t.e==="jx"?Math.min(1,c/120):0,f2:t.f2,inv:g,pu:o==="lat"&&Math.abs(a.vx||0)+Math.abs(a.vy||0)>5},Xt,s,e.jef.c,e.jef.v);let p=st("#ff3a5a",1.6);if(n.push([m,x,46,360,st(t.f2?"#ff3a4a":"#ff5a7a"),g?.2:1+.25*Math.sin(Xt*5)]),g||B.ya("brillo",m,x,-44,260,220,[.55,.05,.12],.55+.12*Math.sin(Xt*3)),t.f2&&U()<s*24&&B.nace({k:"humo",no:1,x:m+U()*120-60,y:x+U()*70-20,z:-34,sx:18,cr:1.8,vy:46,d:.9,c:[.42,.12,.22],a:.45}),t.e==="jd")for(let v=0;v<4;v++){let b=Xt*5+v*1.57;B.ya("impacto",m+Math.cos(b)*62,x+66+Math.sin(b)*5,14+Math.sin(b)*24,13,13,st("#ffd24a",1.6),1,{u:.2,se:v})}if(t.e==="ja"){if(o==="cae"&&(a.vy||0)>-8){let v=.5+.5*Math.sin(Xt*14);B.ya("onda",m,2,0,96,60,[2.2,.35,.2],.5+.4*v,{fl:1,u:.35}),B.ya("brillo",m,3,2,90,16,[1.8,.3,.15],.6*v)}if(o==="cae"&&(a.vy||0)<-8)for(let v=0;v<3;v++)B.nace({k:"chispa",x:m+U()*110-55,y:x+70,z:0,sx:34,sy:2.4,vy:300,vx:0,d:.25,c:[2,.6,.5]});if(o==="emb")if(Math.abs(a.vx||0)>8){for(let b=0;b<3;b++)B.nace({k:"chispa",x:m-t.d*50,y:x+U()*90-45,z:4,sx:40,sy:2.4,vx:-t.d*260,d:.26,c:b%2?[2.4,.7,.5]:[2.4,2.2,2]});Math.abs(m)<e.mm.m&&l&&B.nace({k:"humo",no:1,x:m-t.d*30,y:5,z:10,sx:18,cr:2,vx:-t.d*70,vy:30,ro:.93,d:.6,c:[.82,.56,.4],a:.7})}else{let b=.5+.5*Math.sin(Xt*16);for(let y=1;y<6;y++)B.ya("brillo",m+t.d*(40+y*62),44,2,34,10,[2,.3,.2],b*(.6-y*.08))}if(o==="gri"){let v=Math.min(1,c/40);if(c<48&&U()<s*60){let b=U()*6.28;B.nace({k:"brillo",x:m+Math.cos(b)*150,y:x+Math.sin(b)*110,z:20,sx:5,vx:-Math.cos(b)*230,vy:-Math.sin(b)*170,d:.55,c:[.9,1.2,2.4]})}}if(o==="bor"&&g){for(let y=0;y<3;y++)B.ya("pedazo",m+U()*130-65,x+U()*100-50,10,4+U()*22,2,U()<.5?[2.2,.4,.5]:[.8,.8,.9],.9);let v=i.P[0],b=v.x-v.d*74;c>14&&B.ya("onda",b,v.y+30,8,60+Math.sin(Xt*20)*8,60,[2,.3,.35],.8,{u:.4})}if(o==="bor"&&!g&&t.t>30){let v=.5+.5*Math.sin(Xt*22);B.ya("onda",m,x-6,10,104,104,[2.2,.35,.25],.35+.4*v,{u:.42})}}if(Sf==="tormenta"){if(U()<s*.32){vn=Math.max(vn,.16),this.luz((U()-.5)*700,360,-300,"#c8b8ff",5,1400,.35);let v=(U()-.5)*900;for(let b=0;b<5;b++)B.nace({k:"rayo",x:v+U()*30,y:330-b*46,z:-900,sx:70,sy:60,r:1.57+U()*.4,d:.22,c:[2.4,2,3],fa:"plano"})}for(let v=0;v<2;v++)U()<s*46&&B.nace({k:"chispa",x:m+U()*760-380,y:330,z:U()*160-120,sx:15,sy:.9,vx:-60,vy:-620,d:.62,c:[.55,.6,.8],a:.5})}},pers(i,t,e,n,s){let{dt:r,M:a,pose:o,RID:c,LIN:l}=e,[f,d,u]=o(t),h=Zr[t.i]=Zr[t.i]||{sy:1,vy:0,le:0,d:t.d,e:"",g:"",aire:0,y:t.y,pa:0,hv:0},m=Math.hypot(t.vx,t.vy),x=c[t.id].c,g=t.x,p=t.y,v=e.sue(t.x,t.y),b=t.y<=v+1.5;h.aire&&b&&t.e!=="l"&&(h.vy=-Bn(Math.abs(h.uy||0)*.55,1.4,5.5)),!h.aire&&!b&&t.vy>3&&(h.vy=4.2),t.e==="a"&&(h.e!=="a"||h.g!==t.g||t.t<h.t)&&(h.vy=-2.2),t.sl>0&&t.e==="h"&&(h.vy=Math.min(h.vy,-1.4));let y=t.e==="s"||t.e==="cl"?1+Bn(Math.abs(t.vy)*.01,0,.09):t.e==="a"&&a.M(t,t.g)&&t.t>=a.M(t,t.g).a-1&&t.t<=a.M(t,t.g).z?1.03:1;h.vy+=((y-h.sy)*190-h.vy*15)*r,h.sy=Bn(h.sy+h.vy*r,.72,1.26),h.uy=t.vy,h.aire=b?0:1;let _=t.e==="c"?Bn(t.vx*.028*t.d,-.1,.13):t.e==="s"?Bn(t.vx*.016*t.d,-.1,.1):t.e==="h"||t.e==="ma"?-.1:0;h.le=Ui(h.le,_,14,r),h.d=Math.abs(t.d-h.d)<.03?t.d:Ui(h.d,t.d,t.e==="c"||t.e==="q"?15:26,r);let S=h.d,T,M,w=0,E=0,D=g,R=p+(t.e==="p"?-2:0),O=h.sy,L=h.le,k=(u||0)*t.d,G=t.e==="a"?a.M(t,t.g):null;if((t.e==="q"||t.e==="g")&&(O*=1+.011*Math.sin(Xt*3.1+t.i*1.7)),t.e==="q"&&(L+=.012*Math.sin(Xt*1.5+t.i*2)),t.e==="bo"||t.e,t.e==="c"&&b&&m>2.2&&(h.pa+=m*r*60,h.pa>(we?46:34))){h.pa=0;for(let P=0;P<2;P++)B.nace({k:"humo",no:1,x:g-t.d*12,y:p+3,z:8+U()*8,sx:7+U()*5,cr:1.5,vx:-t.d*(20+U()*40),vy:14+U()*20,ro:.95,d:.5,c:[.82,.56,.4],a:.5})}if(t.e==="a"&&G){if((h.e!=="a"||h.g!==t.g||t.t<h.t)&&(h.taj=0),G.gira&&t.t>G.a&&t.t<G.z){let C=Math.cos(t.t*.55);S=t.d*(Math.abs(C)<.06?.06*(C<0?-1:1):C),t.t%3===0&&B.nace({k:"tajo",x:g,y:p+44+U()*16-8,z:9,sx:56,sy:22,r:U()*.4-.2+(U()<.5?3.14:0),vx:t.vx*30,vy:t.vy*30,d:.22,c:st(x,1.6),a:.9})}if(t.g==="b"&&(S=-t.d),G.cg&&t.ca>0&&t.t<=G.cg){let C=t.ca/54;if(M="#ffd9a0",w=(t.ca>>2)%2?.35+C*.3:.12,B.ya("aura",g,p+58,-4,46+C*16,78+C*26,st(x,1.1+C*1.6),.85,{se:t.i}),B.ya("brillo",g,p+46,-6,70+C*50,70+C*50,st("#ffb04a",.8+C),.6),s.push([g,p+40,40,240,st("#ffb04a"),.7+C*1.4]),U()<.5){let F=U()*6.28;B.nace({k:"chispa",x:g+Math.cos(F)*70,y:p+46+Math.sin(F)*70,z:8,sx:9,sy:1.6,vx:-Math.cos(F)*240,vy:-Math.sin(F)*240,d:.24,c:st("#ffd9a0",2.4)})}}if(G.lag&&t.t<G.lag+3&&t.t>4){M=t.t%4<2?"#6ef0ff":"#ff4fd8",w=.7,T=.55;for(let C=0;C<2;C++)B.ya("pedazo",g+U()*70-35,p+U()*90,10,3+U()*14,2,st(C?"#6ef0ff":"#ff4fd8",2),.9)}if(!h.taj&&t.t>=G.a&&!G.gira&&!G.tira&&!G.lluvia&&!G.agarre&&G.x&&t.sl<=0){h.taj=1;let C=((G.lo||20)+(G.hi||80))/2,F=(G.dm||4)>=10,j=G.an||[1,.2],q=t.g==="b"?-t.d:t.d,V=j[1]>.92&&j[0]<.3,J=j[1]<-.5,mt=/^j[12]$/.test(t.g),zt=mt?30:F?82:58,qt=V?1.35:J?-1.5:t.g==="d"?-.35:.25,nt=g+q*(mt?28:V?8:F?20:18)+t.vx*2;B.nace({k:"tajo",x:nt,y:p+(V?70:J?18:C),z:11,sx:zt*q,sy:zt*(mt?.42:.72),r:qt*q,vx:t.vx*40,vy:t.vy*40,d:mt?.13:F?.26:.19,c:st(x,F?2.2:1.5),a:(mt?.7:1)*(we?F?.6:.28:1)}),F&&(B.nace({k:"tajo",x:nt-q*6,y:p+C,z:-6,sx:zt*1.2*q,sy:zt*.8,r:qt*q+.2,d:.32,c:st("#ff7a4a",1.2),a:.7}),this.luz(nt,p+C,30,x,1.4,220,.2),b&&B.estalla(7,0,0,()=>({k:"humo",no:1,x:g-q*10,y:p+4,sx:9,cr:1.6,vx:-q*(40+U()*90),vy:10+U()*30,ro:.93,d:.55,c:[.82,.56,.4],a:.55})))}if("x y z h s2 s3 f a b".split(" ").includes(t.g))if(we)t.t%3===0&&h.g3&&t.sl<=0&&t.t>2&&we.estela(h.g3,Es(t.t%6?"#ff7a4a":"#5ab4f0"),.34,.2);else for(let C=1;C<3;C++)this.ficha(t.id,f,d,g-(t.vx||t.d*3)*C*2.6,p-(t.vy||0)*C*2.4,-2-C,{d:S,r:k,t:Es(C===1?"#ff7a4a":"#5ab4f0"),ta:.8,a:.34-C*.09,sy:O,le:L});if(t.g==="s4"&&t.id==="nacho"&&t.t>6){this.ficha("_","ducha",0,g,p+112,3,{});for(let C=0;C<4;C++)B.nace({k:"chispa",x:g-20+U()*40,y:p+108,z:12,sx:9,sy:1.3,vx:U()*20-10,vy:-260,g:300,d:.4,c:st("#a8dcff",1.7),re:1});t.t%6===0&&B.nace({k:"humo",no:1,x:g+U()*50-25,y:p+12,sx:16,cr:1.6,vy:22,d:.8,c:[.62,.62,.72],a:.4})}if(t.g==="s4"&&t.id==="juanse"&&t.t>=14&&t.t<22){let C=(22-t.t)/9;for(let F=0;F<5;F++)B.ya("brillo",g+t.d*(34+F*22),p+62,9,20+F*17,18+F*18,[2.4,2.2,1.7],C*.55);s.push([g+t.d*70,p+60,40,320,[1,.94,.78],2.4*C])}}if(t.e==="a"&&G){let P=t.t,C=t.g,F=t.d,j=t.id;if(j==="gavo"&&C==="s2"&&P>1&&P<43){let q=Math.abs(Math.sin(P*.3))*5,V=Math.min(1,P/6);this.ficha("_","pony",0,g+F*4,p-2+q,-7,{d:F,s:1.62*(.5+.5*V),r:-Math.sin(P*.3)*.09*F})}if(j==="negro"&&(C==="s2"||C==="s3")&&P>1&&P<(C==="s2"?40:38)&&this.ficha("_","motito",0,g+F*(C==="s2"?4:-2),p+(C==="s2"?0:-14),-7,{d:F,s:1.36,r:C==="s3"?.62*F:Math.sin(P*1.7)*.02}),j==="colo"&&C==="s2"&&P>2&&P<36){let q=Math.abs(Math.sin(P*.34))*7;this.ficha("_","oveja",0,g+F*48,p+q,7,{d:F,s:.92,r:-.1*F+Math.sin(P*.34)*.08})}if(j==="colo"&&C==="s3"&&P>11&&P<30&&this.ficha("_","oveja",0,g,p-58-Math.max(0,P-18)*5,-4,{d:F,s:.8,sy:P<19?.78:1.1,a:P>25?.6:1}),j==="nardo"&&C==="s1"&&P>10&&P<24)for(let q=0;q<4;q++)B.ya("pedazo",g+F*(58+q*13),p+52,10,6,2.4,[.8,.84,.9],.9)}if(t.qm>0&&(t.t%5===0&&t.t!==h.t&&B.nace({k:"fuego",x:g+U()*26-13,y:p+14+U()*56,z:8,sx:8,sy:14,cr:-.3,vy:34,d:.34,c:[1,1,1],a:.75}),!M&&t.qm%30<8&&(M="#ff7a2a",w=.28),s.push([g,p+40,30,150,st("#ff7a2a"),.5])),t.iv>0)for(let P=0;P<3;P++){let C=-Xt*7+P*2.09;B.ya("onda",g+Math.cos(C)*16,p+112+Math.sin(C)*4,8+Math.sin(C)*14,8,8,st("#ff3a8a",1.7),.9,{u:.5})}if(t.di>0){let P=.5+.5*Math.sin(Xt*6);B.ya("onda",g,p+48,12,34+P*4,34+P*4,st("#5affb0",1.2),.55,{u:.62}),B.ya("pedazo",g,p+120,12,8,2.4,st("#ff4a4a",1.6),1),B.ya("pedazo",g,p+120,12,2.4,8,st("#ff4a4a",1.6),1)}if(t.id==="juanse"&&t.e==="a"&&G&&t.t!==h.t&&t.sl<=0){let P=t.t,C=t.g,F=t.d;if(C==="h"&&P>5&&P<21&&b&&(B.estalla(3,0,0,()=>({k:"chispa",x:g-F*6,y:p+3,z:10,sx:11,sy:1.6,vx:-F*(90+U()*220),vy:30+U()*150,g:520,d:.3+U()*.2,re:1,fa:"cola",c:U()<.4?[3,2.5,1.6]:st("#ffb04a",2.2)})),P%2&&B.nace({k:"humo",no:1,x:g-F*16,y:p+4,z:6,sx:9,cr:1.7,vx:-F*60,vy:18,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),C==="s2"&&b&&P%4===1&&P<36){let j=["#ff5fae","#6ef0ff","#ffd44a","#8fff9a","#b58aff"][(P>>2)%5];B.nace({k:"pedazo",fl:1,x:Math.round(g/22)*22,y:p+1.4,z:4,sx:10,sy:10,d:.55,c:st(j,1.7),a:.85,fa:"cola"}),B.nace({k:"brillo",x:g,y:p+4,z:0,sx:34,sy:12,d:.4,c:st(j,.9)})}if(C==="s2"&&P===36&&B.nace({k:"impacto",x:g+F*18,y:p+112,z:12,sx:26,d:.22,c:[2.4,2.2,1.6]}),C==="s3"&&P>3&&P<22&&(B.nace({k:"columna",x:g+Math.sin(P*.9)*16,y:p+20,z:Math.cos(P*.9)*16,sx:7,sy:42,d:.26,c:st("#ffb83a",1.1),a:.4}),B.estalla(2,0,0,()=>({k:"chispa",x:g+U()*40-20,y:p+U()*40,z:8,sx:12,sy:1.7,vx:0,vy:90+U()*200,d:.4,fa:"cola",c:st("#ffd86a",2.4)})),P%5===4&&B.nace({k:"onda",fl:1,x:g,y:p+20,z:0,sx:16,cr:2.6,sal:2,d:.35,c:st("#ffd04a",1.5)})),C==="x"&&P===13){for(let j=0;j<16;j++)B.nace({k:"pedazo",no:1,x:g+F*46+U()*20-10,y:p+30+U()*20,z:12,sx:4.2,sy:5.4,r:U()*6,vr:U()*14-7,vx:F*(20+U()*170)-40+U()*60,vy:120+U()*230,g:330,ro:.965,d:.9+U()*.6,c:[1.05,1,.9],fa:"cola"});b&&(B.nace({k:"onda",fl:1,x:g+F*50,y:p+2,z:4,sx:16,cr:4.4,sal:2.4,d:.4,c:st("#ffd9a0",1.6)}),ye=Math.max(ye,6))}(C==="u"||C==="a"||C==="y")&&P===G.a&&B.nace({k:"onda",x:g+F*8,y:p+(C==="u"?64:86),z:-4,sx:18,cr:2.1,sal:2.2,d:.26,c:st("#ffb04a",1)}),C==="v"&&P>7&&P<20&&P%3===0&&B.nace({k:"onda",fl:1,x:g,y:p+18+U()*26,z:0,sx:18,cr:1.4,sal:1.8,d:.26,c:[1.5,1.5,1.7]}),C==="j1"&&P===3&&B.nace({k:"brillo",x:g+F*40,y:p+64,z:14,sx:16,d:.16,c:st("#ffb04a",1.6)}),C==="U"&&P===22&&b&&B.nace({k:"onda",fl:1,x:g,y:p+2,z:4,sx:20,cr:7,sal:2.4,d:.5,c:st(x,1.8)})}if(t.id!=="juanse"&&t.e==="a"&&G&&t.t!==h.t&&t.sl<=0&&we){let P=t.t,C=t.g,F=t.d,j=t.id,q=P===G.a+1,V=P>=G.a&&P<=G.z,J=Sd[j],mt=(at,yt,kt,bt,Ht=1.1)=>B.nace({k:"onda",fl:bt,x:g,y:p+yt,z:bt?2:-4,sx:18,cr:kt,sal:2.2,d:.32,c:st(at,Ht)}),zt=(at,yt)=>B.estalla(at,0,0,()=>({k:"humo",no:1,x:g+yt+U()*30-15,y:p+4,z:6,sx:9+U()*6,cr:1.8,vx:(U()-.5)*150,vy:20+U()*30,ro:.93,d:.5,c:[.82,.56,.4],a:.6})),qt=(at,yt,kt,bt,Ht={})=>B.estalla(at,0,0,()=>({k:"pedazo",no:1,x:g+F*yt+U()*16-8,y:p+kt+U()*14,z:10,sx:3+U()*2,sy:3+U()*2,r:U()*6,vr:U()*14-7,vx:F*(30+U()*150),vy:90+U()*190,g:380,ro:.97,d:.6+U()*.4,c:typeof bt=="function"?bt():bt,fa:"cola",...Ht})),nt=(at,yt,kt,bt)=>B.estalla(at,0,0,()=>({k:"chispa",x:g+F*yt,y:p+kt,z:10,sx:12,sy:1.7,vx:(U()-.35)*F*320,vy:(U()-.2)*300,g:420,re:1,d:.32+U()*.2,fa:"cola",c:st(bt,2.2)}));if(j==="agus"&&((C==="n"||C==="z"||C==="s3")&&V&&P%4===0&&mt(P%8?"#ff4f9a":"#38c6f4",C==="z"?46:40,2,1),q&&(C==="y"||C==="a"||C==="u")&&mt("#ff4f9a",90,2.2,0),q&&C==="s4"&&(mt("#38c6f4",4,5,1,1.6),mt("#ff4f9a",44,3.2,0)),q&&C==="v"&&mt("#38c6f4",10,2.6,1),q&&(C==="t"||C==="d"||C==="s1")&&nt(8,48,C==="d"?14:58,"#ff4f9a"),C==="U"&&P>=20&&P<70&&P%15===5&&mt(P%2?"#ff4f9a":"#38c6f4",4,5,1,1.4)),j==="nacho"&&(q&&(C==="t"||C==="y")&&qt(14,C==="t"?48:10,C==="t"?48:110,[1.05,1.05,1],{sx:4.5,sy:2,g:60,ro:.92,d:1.2+U(),vy:40+U()*120}),q&&C==="z"&&b&&(mt("#ffd9a0",3,5.2,1,1.6),zt(9,0),ye=Math.max(ye,7)),q&&(C==="d"||C==="j3")&&b&&zt(4,F*26),(C==="h"||C==="s2")&&V&&P%3===0&&b&&zt(1,-F*14),C==="s3"&&V&&P%4===0&&mt("#ffe2ae",20,1.6,1),q&&(C==="v"||C==="f")&&mt("#ffe2ae",20,1.8,0,.9)),j==="benja"&&(q&&["j3","t","d","x","z","s1"].includes(C)&&b&&qt(C==="x"?14:7,40,6,()=>st(U()<.6?"#5fae3a":"#8a5a34",1.1)),q&&["f","n","a","v"].includes(C)&&B.nace({k:"brillo",x:g+F*(C==="f"?60:C==="a"?6:20),y:p+(C==="a"?118:C==="v"?6:66),z:16,sx:40,d:.16,c:[2.2,2.3,2.6]}),q&&C==="s4"&&(B.nace({k:"impacto",x:g+F*46,y:p+64,z:14,sx:40,d:.26,c:[2.4,2.4,2.2]}),mt("#ffffff",60,3.4,0)),(C==="z"||C==="y")&&V&&P%4===0&&mt(J,C==="z"?16:70,2,C==="z"?1:0,.9)),j==="alfre"&&(q&&["x","y","u","v","z"].includes(C)&&nt(12,C==="x"?56:C==="z"?40:16,C==="v"?8:C==="x"?60:110,J),(C==="h"||C==="s2")&&V&&P%4===0&&b&&zt(1,-F*16),q&&C==="s4"&&b&&(mt(J,3,5,1,1.6),zt(9,0),ye=Math.max(ye,7)),q&&C==="n"&&mt("#ffd44a",46,2.4,0),C==="s1"&&P===28&&mt("#8fff9a",60,2.4,0,1.3),C==="z"&&V&&P%4===0&&mt(J,44,2,1,.9)),j==="colo"&&(q&&C==="x"&&nt(10,50,60,"#fff1c8"),q&&C==="s3"&&mt("#fff1c8",4,3,1,1.2),(C==="s2"||C==="h")&&V&&P%3===0&&b&&zt(1,-F*14),q&&(C==="y"||C==="u")&&mt("#fff1c8",88,2,0),q&&C==="z"&&b&&(mt("#fff1c8",3,4.6,1,1.3),zt(7,0)),C==="s4"&&P>10&&P%9===0&&B.nace({k:"brillo",x:g+U()*30-15,y:p+40+U()*50,z:10,sx:6,vy:40,d:.5,c:st("#8fff9a",2)})),j==="chori"&&(C==="s2"&&V&&(B.estalla(2,0,0,()=>({k:"fuego",x:g-F*(10+U()*30),y:p+6,z:6,sx:13,sy:22,cr:-.35,vx:-F*50,vy:22,d:.4,c:[1,1,1],a:.9})),s.push([g,p+14,30,240,st("#ff7a2a"),1.4])),C==="s3"&&P<9&&B.estalla(4,0,0,()=>({k:"humo",no:1,x:g+U()*60-30,y:p-4,z:4,sx:17,cr:2.4,vx:(U()-.5)*180,vy:-40-U()*50,ro:.93,d:.75,c:[.72,.68,.66],a:.75})),q&&C==="s3"&&mt("#ffb04a",2,5,1,1.3),q&&["t","x","y","z","j3"].includes(C)&&qt(9,C==="y"?10:52,C==="y"?110:50,()=>U()<.5?st("#e0a64e",1.1):st("#b8402a",1.1)),C==="s4"&&P===26&&(mt("#ffd76a",70,3.4,0,1.5),B.estalla(8,0,0,()=>({k:"humo",no:1,x:g+F*22,y:p+92,z:12,sx:8,cr:2.4,vx:F*(40+U()*60),vy:20+U()*40,ro:.95,d:.8,c:[.95,.9,.7],a:.5})))),j==="paqui"&&(C==="s1"&&P>=G.a&&P<=G.z&&(P%4===0&&B.nace({k:"tajo",x:g+F*40,y:p+62,z:12,sx:26*F,sy:34,cr:2.6,vx:F*330,d:.42,c:st("#8fd4ff",1.3),a:.8,fa:"plano"}),P%5===0&&B.nace({k:"onda",x:g+F*50,y:p+60,z:8,sx:14,cr:4.4,vx:F*240,d:.4,c:st(J,1.4)})),C==="s2"&&V&&P%6===0&&B.nace({k:"onda",x:g+F*46,y:p+62,z:12,sx:10,cr:2.6,d:.26,c:st(J,1.6)}),C==="s3"&&P<24&&P%4===0&&(B.nace({k:"onda",fl:1,x:g,y:p-6,z:0,sx:18,cr:2.6,sal:2,d:.4,c:st(J,1.6)}),B.nace({k:"columna",x:g,y:p-20,z:-6,sx:20,sy:60,d:.3,c:st(J,.9),a:.5})),q&&C==="s4"&&(B.nace({k:"impacto",x:g+F*62,y:p+70,z:14,sx:52,d:.3,c:st("#bfe6ff",2)}),mt(J,66,3.6,0,1.4)),q&&["x","t","y","z","j3"].includes(C)&&mt(J,C==="y"?110:50,2.4,0,1.1)),j==="gavo"&&(q&&["j3","t","d","x","z","s1"].includes(C)&&b&&qt(C==="x"?14:7,44,5,()=>st(U()<.6?"#5fae3a":"#8a5a34",1.1)),C==="s2"&&V&&b&&P%2===0&&qt(1,-26,4,()=>st(U()<.6?"#5fae3a":"#8a5a34",1.1),{vx:-F*(40+U()*120)}),C==="s2"&&V&&P%5===0&&b&&zt(1,-F*24),C==="s3"&&V&&P%4===0&&(mt(J,30,2,0,1),B.nace({k:"brillo",x:g+U()*30-15,y:p+40+U()*40,z:10,sx:6,vy:40,d:.5,c:st("#8fff9a",2)})),q&&C==="s4"&&(mt("#5affb0",56,3.2,0,1.6),B.nace({k:"pedazo",x:g+F*58,y:p+70,z:16,sx:20,sy:6,d:.4,c:st("#ff4a4a",1.8)}),B.nace({k:"pedazo",x:g+F*58,y:p+70,z:16,sx:6,sy:20,d:.4,c:st("#ff4a4a",1.8)}))),j==="huguito"&&(C==="s2"&&V&&P%3===0&&B.nace({k:"tajo",x:g-F*6,y:p+30+U()*40,z:9,sx:(P%6?46:-46)*F,sy:20,d:.2,c:st(P%2?"#ff3a8a":"#38c6f4",1.6)}),C==="s3"&&P<22&&P%4===0&&B.nace({k:"onda",fl:1,x:g,y:p-4,z:0,sx:20,cr:3.2,sal:2,d:.4,c:st(P%8?J:"#38c6f4",1.6)}),C==="s4"&&P>=G.a&&P<=G.z&&(P-G.a)%10===1&&(mt(J,4,5.4,1,1.7),mt("#38c6f4",40,3.6,0,1.2),ye=Math.max(ye,6),this.luz(g,p+20,40,J,2.4,260,.24)),(C==="n"||C==="z")&&V&&P%4===0&&mt(P%8?J:"#38c6f4",C==="z"?46:40,2,1),q&&(C==="t"||C==="d"||C==="x")&&nt(8,48,C==="d"?14:58,J)),j==="negro"&&(C==="s2"&&V&&(B.nace({k:"brillo",x:g-F*40,y:p+16,z:4,sx:26,sy:7,vx:-F*60,d:.25,c:st("#ff7a3a",1.8)}),B.nace({k:"humo",no:1,x:g-F*44,y:p+9,z:8,sx:11,cr:2.2,vx:-F*90,vy:16+U()*20,ro:.94,d:.6,c:[.66,.62,.66],a:.65}),s.push([g+F*70,p+34,40,260,[1,.93,.8],1.3])),C==="s3"&&P<22&&B.estalla(2,0,0,()=>({k:"fuego",x:g-F*22+U()*10,y:p-10,z:2,sx:12,sy:26,cr:-.3,vy:-60,d:.32,c:[1,1,1],a:.9})),q&&C==="s4"&&(B.nace({k:"impacto",x:g+F*46,y:p+66,z:14,sx:56,d:.24,c:[2.2,2,1.8]}),ye=Math.max(ye,6)),C==="s4"&&P===14&&mt("#c8d4e4",100,2,0,1.4),q&&["x","j3","y","z"].includes(C)&&nt(10,C==="y"?10:52,C==="y"?112:50,"#ffd9a0")),j==="panchito"){if(q&&C==="s1"){B.nace({k:"tajo",x:g+F*36,y:p+54,z:12,sx:60*F,sy:58,d:.3,c:st(J,2)});for(let at=0;at<2;at++)B.nace({k:"onda",x:g+F*46,y:p+54,z:8,t:-at*.06,sx:16,cr:4,vx:F*150,d:.34,c:st(J,1.7)});ye=Math.max(ye,6)}C==="s2"&&V&&P%5===1&&b&&(mt("#ffd9a0",2,2.6,1,1.2),zt(2,F*10)),C==="s3"&&P<24&&P%4===0&&B.nace({k:"onda",fl:1,x:g,y:p+P*1.2,z:0,sx:20,cr:2.4,sal:2,d:.36,c:st(P%8?J:"#ff5a5a",1.4)}),q&&["x","t","y","z","j3"].includes(C)&&qt(8,C==="y"?8:58,C==="y"?116:46,()=>st("#c8843a",1.1),{sx:5,sy:1.6}),C==="s4"&&P>14&&P%8===0&&(B.nace({k:"brillo",x:g+U()*30-15,y:p+40+U()*50,z:10,sx:6,vy:40,d:.5,c:st("#8fff9a",2)}),B.nace({k:"humo",no:1,x:g+F*22,y:p+76,z:12,sx:5,cr:2,vy:26,d:.7,c:[.9,.9,.9],a:.35})),C==="U"&&P>=20&&P<100&&P%14===6&&mt(J,3,6,1,1.5)}j==="nardo"&&(q&&(C==="x"||C==="z"||C==="s4")&&b&&(mt("#ff7a2a",3,C==="x"?4:6,1,1.7),zt(8,C==="x"?F*46:0),ye=Math.max(ye,9)),q&&C==="s4"&&B.estalla(26,0,0,()=>({k:"fuego",x:g+(U()-.5)*170,y:p+4,z:U()*20-6,sx:12,sy:26+U()*18,cr:-.3,vy:40+U()*50,d:.5,c:[1,1,1],a:.95})),(C==="s2"||C==="h")&&V&&(P%2===0&&b&&zt(2,-F*16),B.ya("aura",g,p+58,-4,54,84,st("#ff7a2a",1.2),.7,{se:t.i})),C==="s3"&&P<24&&B.estalla(3,0,0,()=>({k:U()<.5?"fuego":"humo",no:U()<.5?0:1,x:g+U()*44-22,y:p-8-U()*30,z:2,sx:16,sy:26,cr:1.2,vy:-50,ro:.95,d:.55,c:[.6,.52,.5],a:.8})),q&&["t","x","y"].includes(C)&&nt(10,C==="y"?10:56,C==="y"?114:44,"#ff8a3a")),j==="mateo"&&(C==="h"&&V&&b&&qt(2,-20,2,()=>U()<.6?[1.2,1.25,1.35]:st("#9fdcff",1.3),{vx:-F*(40+U()*170),vy:50+U()*150}),(C==="n"||C==="z")&&V&&P%4===0&&mt(J,C==="z"?22:62,2.6,1,.9),q&&(C==="v"||C==="t"||C==="j3")&&nt(7,C==="v"?10:60,C==="v"?4:58,J),q&&(C==="u"||C==="a")&&B.nace({k:"impacto",x:g+F*10,y:p+148,z:12,sx:24,d:.2,c:[2,2.3,2.6]}),(C==="s3"&&P<14||C==="s4"&&P<18)&&qt(2,0,20+U()*70,()=>st(["#ff3a6a","#3affd0","#5a7bff","#ffffff"][U()*4|0],1.5),{sx:3+U()*9,sy:2+U()*3,r:0,vr:0,vx:(U()-.5)*160,vy:0,g:0,d:.22}))}if(t.fu>0&&(B.ya("aura",g,p+58,-4,44,76,st("#ffc23a",1.5),.8,{se:3+t.i}),s.push([g,p+40,40,200,st("#ffc23a"),.7])),t.m>=100&&(B.ya("aura",g,p+60,-5,42,72,[.62,.2,1.15],.5,{se:7+t.i}),U()<r*26&&B.nace({k:"brillo",x:g+U()*46-23,y:p+U()*50,z:9,sx:2.6,vy:60+U()*50,d:.7,c:st("#d79aff",3)}),U()<r*7&&B.nace({k:"rayo",x:g+U()*30-15,y:p+20+U()*70,z:10,sx:26,sy:15,r:U()*6,d:.1,c:st("#d9a8ff",1.5),fa:"plano",a:.8}),s.push([g,p+46,36,210,st("#b066ff"),.8+.25*Math.sin(Xt*10)])),t.sl>3&&(t.e==="h"||t.e==="l")?(M="#ffffff",w=we?.38:.8,E=we?.12:.5):t.inv>0&&(t.inv>>2)%2&&t.e!=="a"?T=.5:i.P.some(P=>P.i<t.i&&P.id===t.id)&&!M&&(M="#4a5cff",w=.3),t.sl>0&&(t.e==="h"||t.e==="ma")&&(k+=t.sl%2?.04:-.04,t.e==="h"&&(D+=t.sl%2?2:-2)),t.e==="l"&&m>7){let P=Math.min(3,1+(m>13)+(m>18));for(let C=0;C<P;C++)B.nace({k:"humo",no:1,x:g+U()*20-10-t.vx*C*.4,y:p+44+U()*22-11-t.vy*C*.4,z:-3,sx:10+U()*9,cr:1.7,vx:-t.vx*8,vy:-t.vy*8+16,ro:.94,d:.6,c:m>13?[.75,.42,.34]:[.72,.6,.62],a:.5});if(m>11){if(B.nace({k:"fuego",x:g,y:p+40,z:-4,sx:18,sy:26,cr:-.5,r:Math.atan2(t.vy,t.vx)+1.57,d:.22,c:[1,1,1],a:.8}),we)t.t%3===0&&h.g3&&we.estela(h.g3,Es(x),.5,.26);else for(let C=1;C<3;C++)this.ficha(t.id,f,d,g-t.vx*C*1.7,p-t.vy*C*1.7,-3-C,{d:S,r:k,t:Es(x),ta:.75,a:.36-C*.1});s.push([g,p+44,30,200,st("#ff7a3a"),1])}}if(t.e==="g"||t.e==="eg"){let P=t.es/100,C=P>.35?l[t.i%6]:"#ff6a4a";B.ya("burbuja",g,p+45,14,24+P*28,28+P*32,st(C,1.15),1),s.push([g,p+45,40,170,st(C),.45])}if(t.e==="re"&&(B.ya("brillo",g,p-4,0,60,16,[2,1.7,1.2],1),B.ya("columna",g,p+90,-6,30,110,[1.6,1.1,.6],.7,{u:.3})),t.e==="ma")for(let P=0;P<4;P++){let C=Xt*5+P*1.57;B.ya("impacto",g+Math.cos(C)*22,p+102+Math.sin(C)*4,8+Math.sin(C)*16,8,8,st("#ffd24a",1.6),1,{u:.2,se:P})}(h.y>oe.mar.value&&t.y<=oe.mar.value||h.y<oe.mar.value&&t.y>=oe.mar.value)&&this.splash(g,oe.mar.value,Math.min(1.6,.5+m*.06)),h.y=t.y,h.e=t.e,h.g=t.g,h.t=t.t,we?t.e!=="bo"&&(h.g3=this.cuerpo(t,h,a,[f,d,u],D,p,n*5-4,r,{suelo:b,ci:x,sy:Bn(1+(O-1)*(b?.35:.6),.86,1.15),t:M&&Es(M),ta:w,fl:E,a:T===void 0?1:Math.max(.86,T)})):t.e!=="bo"&&this.ficha(t.id,f,d,D,R,n*2-2,{d:S,r:k,sy:Bn(O,.7,1.3),le:L,t:M&&Es(M),ta:w,a:T===void 0?void 0:Math.max(.86,T),fl:E})},cuerpo(i,t,e,[n,s,r],a,o,c,l,f){let d=[n,s],u=20,h=0,m=0,x=t.d,g=1.25,p=0,v,b,y,_=0,S=i.e,T=S==="a"?e.M(i,i.g):null,M=Math.hypot(i.vx,i.vy),w=i.sl>0;(t.e3!==S||S==="a"&&t.g3k!==i.g||i.t<t.t3)&&(t.nh=(t.nh||0)+1,t.e3=S,t.g3k=i.g),t.t3=i.t;let E=t.vl=t.vl||{v:0,a:0,f:0,w:0,y:.8,dip:0,dv:0},D=S==="c"||S==="q",R=D?Math.max(0,i.vx*i.d):0,O=E.v;w||(E.v=Ui(E.v,R,R>E.v?13:9,l),E.a=Ui(E.a,l>0?(E.v-O)/l/60*2.2:0,10,l),D?E.f=(E.f+E.v*60*l/_d(E.v))%1:(S==="s"||S==="cl")&&(E.f=0),E.w=D?Bn((E.v-.1)/.75,0,1):0),t.pt3&&f.suelo&&(E.dv=-Bn(Math.abs(t.uy3||0)*.42,.6,3.2)),t.pt3=!f.suelo,t.uy3=i.vy,w||(E.dv+=(-E.dip*230-E.dv*21)*l,E.dip=Bn(E.dip+E.dv*l,-.34,.06));let L=D?_f(E.v*E.w):.8;if(E.y=Ui(E.y,L,9,l),D){let G=Mf(Xt,i.i*1.9,1);d=E.w>0?Js(G,bf(E.f,Math.max(.25,E.v),E.a),E.w*E.w*(3-2*E.w)):G,b="anda",u=t.pr3==="a"?13:18,v=E.y}else if(S==="s"||S==="cl")i.dj&&i.t<20?(d=["aba",0],h=i.t*.33,u=30):(d=Md(i.vy,Xt,i.i),b="aire",u=i.t<5&&!i.dj?26:17);else if(S==="g"||S==="eg")d=["cub",0],u=32;else if(S==="ro")d=["aba",0],h=-i.t*.3,g=.95,u=34,o-=8;else if(S==="ed")d=["aba",0],h=i.t*.27,u=34,g=1;else if(S==="h")d=i.t<6?[t.nh%2?"ah":"ahb",0]:["ah",1],u=i.t<6?60:14;else if(S==="l")M>8?(d=["vue",0],h=-i.t*.42,g=1):i.vy>1.5?(d=["ah",0],h=-.4):d=["at",0],u=24;else if(S==="p")d=["at",0],o-=27,u=26;else if(S==="lv"||S==="at")d=["al",i.t<8?0:1],u=16;else if(S==="ma")d=["hu",0],u=8,h=Math.sin(Xt*3)*.08;else if(S==="re")d=Mf(Xt,i.i,1),b="anda",u=15;else if(S==="w")d=["aw",(i.t>>3)%2],u=13,x=t.d*.45;else if(S==="a"&&T){u=38,_=i.t>=(T.a||9)-3&&i.t<=(T.z||12)+3?1:0;let G=Sl(i.id,i.g,i.t,T);if(G)d=G[0],o+=G[1],b=i.g+t.nh,u=i.t<3?46:30,y=_l(i.id,i.g,i.t),G[2]&&i.t<28&&(x=-i.d),T.cg&&i.ca>0&&i.t<=T.cg&&(a+=Math.sin(Xt*70)*(i.ca/54)*1.4);else{if(i.g==="d")d=["barr",s];else if(T.an&&T.an[1]<-.5)d=["aba",i.t<T.a-1?0:i.t<=T.z?1:2];else if(T.gira){let P=Bn((i.t-T.a+3)/(T.z-T.a+4),0,1);m=-(P>=1?0:P*6.283*(T.z-T.a>16?2:1))*Math.sign(i.d),P>0&&P<1&&(d=["ar1",1])}else i.g==="b"?x=-i.d:T.gi&&i.t>=T.a-2&&i.t<=T.z+3&&(h=T.gi);T.cg&&i.ca>0&&i.t<=T.cg?(d=[n,0],a+=Math.sin(Xt*70)*(i.ca/54)*1.4,u=26):i.t>=T.a-3&&i.t<=T.z?u=62:i.t>T.z+3&&(u=14)}}t.pr3=D?t.pr3==="a"&&E.w<1&&i.t<14?"a":"q":S,E.dip&&f.suelo&&(D||S==="a")&&(b=b||n+s,d=Array.isArray(d)?to[d[0]][Math.min(d[1],to[d[0]].length-1)]:d,d={...d,p:[d.p[0],d.p[1]+E.dip]}),w&&!(S==="h"||S==="l")&&(u=0);let k=we.pone("p"+i.i,i.id,a,o,c,{po:d,k:u,d:x,r:h?h*i.d:0,y0:g,gira:m,vivo:p,yaw:v,pe:1,clip:b,lle:y,fa:i.i*1.9,sinm:n==="moc",...f},l);if(!w){let G=st(Sd[i.id]||f.ci||"#fff",1.4),P=T&&T.dm>=10?8.5:5.5;for(let C=0;C<4;C++){let F=t.pu3&&t.pu3[C],j=k.pu[C],q=F?Math.hypot(j.x-F.x-i.vx,j.y-F.y-i.vy):0;jr.punto(i.i*4+C,j,_*Bn((q-2.6)/6,0,1)*.9,G,P),(t.pu3=t.pu3||[])[C]={x:j.x,y:j.y}}}return k},splash(i,t,e){let n=$e.gota,s=r=>[r[0]*n[0],r[1]*n[1],r[2]*n[2]];if($e.modo===1){for(let r=0;r<14;r++)B.nace({k:"humo",no:1,x:i+U()*70-35,y:t+U()*20,z:U()*30-10,sx:22,cr:2.4,vx:(U()-.5)*170,vy:90*U()*e,ro:.94,d:1.1,c:[1.2,.95,.72],a:.75});return}B.estalla(Math.round(26*e),0,0,()=>({k:"chispa",x:i+U()*36-18,y:t+2,z:U()*20-6,sx:9,sy:2.2,vx:(U()-.5)*240*e,vy:(150+U()*320)*e,g:760,d:.9,c:s([.95,.68,.62]),fa:"cola"}));for(let r=0;r<8;r++)B.nace({k:"humo",no:1,x:i+U()*60-30,y:t+8,sx:18,cr:2,vx:(U()-.5)*90,vy:60*U()*e,ro:.94,d:.8,c:s([.85,.62,.6]),a:.5});B.nace({k:"onda",fl:1,x:i,y:t+1,z:0,sx:16,cr:7*e,sal:2,d:1,c:s([1,.75,.68]),a:.9})},cosa(i,t,e,n){let s=t.y;switch(t.k){case"vinilo":B.ya("brillo",t.x,s,2,44,44,st("#8fc4ff",.8),.7),B.ya("onda",t.x,s,5,32,32,[1.6,1.5,1.3],.8,{u:.55}),t.t%2===0&&B.nace({k:"brillo",x:t.x,y:s,z:-2,sx:20,cr:-.7,d:.24,c:st("#8fc4ff",1),a:.8}),this.ficha("_","vinilo",t.t>>1,t.x,s,4,{s:1.45,r:t.t*.3*t.d}),n.push([t.x,s,30,190,st("#8fc4ff"),.9]);break;case"perro":t.t%7===0&&B.nace({k:"humo",no:1,x:t.x-t.d*18,y:4,z:8,sx:8,cr:1.6,vx:-t.d*50,vy:16,d:.45,c:[.82,.56,.4],a:.6}),this.ficha("_","drun",t.t>>2,t.x,Math.abs(Math.sin(t.t*.25))*6,6,{d:t.d,s:1.15});break;case"papel":this.ficha("_","papel",0,t.x,s-Math.sin(t.t*.15+t.n)*4,4,{r:Math.sin(t.t*.12+t.n)*.7,d:Math.cos(t.t*.13+t.n)});break;case"golf":B.nace({k:"brillo",x:t.x,y:s,z:2,sx:9,cr:-.8,d:.26,c:[2.2,2,1.6],a:.9}),this.ficha("_","golf",0,t.x,s,5,{}),n.push([t.x,s,20,120,[1,.9,.7],.7]);break;case"audio":{let r=t.t/60;for(let a=0;a<4;a++){let o=(r*2.2+a/4)%1;B.ya("tajo",t.x-t.d*10,s,5,(20+o*34)*t.d,24+o*38,a%2?[1.9,1.1,.3]:[1.7,1.6,1.4],1-o,{u:.42,se:a})}for(let a=0;a<5;a++){let o=3+Math.abs(Math.sin(r*14+a*1.3))*11;B.ya("pedazo",t.x-12+a*6,s,7,2.2,o+1.4,[.02,.02,.04],1,{no:1}),B.ya("pedazo",t.x-12+a*6,s,8,1.7,o,[.5,2.2,.45],1)}n.push([t.x,s,30,170,st("#74e06a"),.8]);break}case"punto":{let r=Math.min(1,t.t/8);B.nace({k:"brillo",x:t.x,y:s,z:0,sx:15,cr:-.8,d:.22,c:[1.8,.35,.4],a:.8}),B.ya("orbe",t.x,s,8,17*r,17*r,[1,1,1],1,{no:1}),B.ya("brillo",t.x,s,9,36,36,[2.4,.5,.5],.9),n.push([t.x,s,28,180,st("#ff5a5a"),1]);break}case"dron":if(this.ficha("_","dron",t.t>>1,t.x,s-Math.sin(t.t*.08)*3,5,{}),B.ya("brillo",t.x,s-4,6,9,9,(t.t>>3)%2?[2.6,.3,.2]:[.2,1.8,2.4],1),t.ti>0){let r=t.ti/8;B.ya("columna",t.x,s-58,7,13,54,[.5,2.2,2.6],r,{u:.25}),B.ya("brillo",t.x,s-110,8,34,14,[.6,2.4,2.8],r),n.push([t.x,s-60,30,260,st("#6ef0ff"),2.2*r])}break;case"huanaco":(t.t+t.n*3)%5===0&&B.nace({k:"humo",no:1,x:t.x-t.d*22,y:t.y-24,z:10,sx:15,cr:1.9,vx:-t.d*40,vy:26,d:.75,c:[.86,.6,.42],a:.7}),this.ficha("_","hcorre",(t.t/5|0)+t.n,t.x,t.y-30,t.n%3*7-7,{d:t.d,s:1.15});break;case"auto":{for(let r of[14,40])B.nace({k:"brillo",x:t.x-t.d*76,y:r,z:-3,sx:30,sy:7,cr:.2,vx:-t.d*40,d:.3,c:r<20?st("#ff4fd8",1.6):st("#6ef0ff",1.6)});for(let r=0;r<6;r++)B.ya("brillo",t.x+t.d*(96+r*26),30-r*2,8,30+r*12,14+r*6,[1.1,1,.8],.3-r*.045);n.push([t.x+t.d*190,40,50,330,[1,.93,.8],1.5]),t.t%2===0&&B.nace({k:"humo",no:1,x:t.x-t.d*60,y:5,z:12,sx:14,cr:2.4,vx:-t.d*90,vy:22,d:.7,c:[.8,.56,.44],a:.7}),this.ficha("_","jacob",0,t.x,-2,8,{d:t.d,s:1.6,fl:-.3});break}case"lana":{for(let r=0;r<5;r++){let a=t.t*.16+r*1.257;B.ya("humo",t.x+Math.cos(a)*9,s+Math.sin(a)*9,5+r,15,15,[1,.97,.9],1,{no:1,se:r*.3,u:.05})}B.ya("humo",t.x,s,9,15,15,[1.08,1.05,.98],1,{no:1,se:.9,u:.02}),t.t%6===0&&B.nace({k:"humo",no:1,x:t.x,y:s,z:2,sx:6,cr:1.2,vy:-14,d:.5,c:[1,.97,.9],a:.7});break}case"chimi":B.ya("brillo",t.x,s,6,20,14,st("#7ad83a",1.4),.9,{r:Math.atan2(t.vy,t.vx)});for(let r=0;r<2;r++)B.nace({k:"pedazo",no:1,x:t.x-t.vx*r*2+U()*8-4,y:s-t.vy*r*2+U()*8-4,z:6,sx:2+U()*2.6,vy:-20,g:160,d:.4,c:U()<.6?st("#5fae2a",1.1):st("#c8321a",1.2),fa:"cola"});n.push([t.x,s,20,120,st("#9aff4a"),.6]);break;case"bocha":B.nace({k:"brillo",x:t.x,y:s,z:2,sx:10,cr:-.8,d:.28,c:[2.2,2.2,2],a:.9}),B.ya("brillo",t.x,s,6,11,11,[2.4,2.4,2.2],1),B.ya("pedazo",t.x,s,7,4.6,4.6,[1.2,1.2,1.15],1,{no:1,r:t.t*.5}),t.t%3===0&&B.nace({k:"pedazo",no:1,x:t.x,y:4,z:8,sx:2.4,vx:-t.d*60,vy:80,g:300,d:.4,c:st("#5fae3a",1.1),fa:"cola"});break;case"corte":B.ya("brillo",t.x,s,2,44,44,st("#ff3a5a",.9),.8),B.ya("onda",t.x,s,5,30,30,[1.8,1.4,1.4],.9,{u:.5}),t.t%2===0&&B.nace({k:"brillo",x:t.x,y:s,z:-2,sx:18,cr:-.7,d:.24,c:st("#ff5a7a",1.1),a:.8}),this.ficha("_","vinilo",t.t>>1,t.x,s,4,{s:1.35,r:-t.t*.42*t.d}),n.push([t.x,s,30,180,st("#ff5a7a"),.9]);break;case"like":{let r=1+.14*Math.sin(t.t*.5);t.t%2===0&&B.nace({k:"brillo",x:t.x,y:s,z:-2,sx:16,cr:-.6,d:.34,c:st("#ff4f8a",1.1),a:.8}),B.ya("brillo",t.x,s,3,34*r,34*r,st("#ff3a7a",1.1),.8);let a=(o,c,l)=>{for(let f of[-1,1])B.ya("orbe",t.x+f*4.6*o,s+3.6*o,6+c,.1,.1,l,0);for(let[f,d,u]of[[-4.6,3.4,5.6],[4.6,3.4,5.6]])B.ya("humo",t.x+f*o,s+d*o,6+c,u*o*1.3,u*o*1.3,l,1,{no:1,u:0});B.ya("pedazo",t.x,s-.6*o,6+c,5.6*o,5.6*o,l,1,{no:1,r:.785})};a(1.5*r,0,[.1,0,.03]),a(1.25*r,1,[1.5,.1,.34]),n.push([t.x,s,26,170,st("#ff4f8a"),1]);break}case"estela":B.nace({k:"fuego",x:t.x+U()*14-7,y:s-10,z:5,sx:9,sy:18*(1-t.t/30)+4,cr:-.3,vy:20,d:.3,c:[1,1,1],a:.9}),n.push([t.x,s,20,120,st("#ff7a2a"),.6]);break;case"oveja":(t.t+t.n*3)%6===0&&B.nace({k:"humo",no:1,x:t.x-t.d*18,y:4,z:10,sx:12,cr:1.8,vx:-t.d*40,vy:22,d:.6,c:[.86,.6,.42],a:.6}),this.ficha("_","oveja",0,t.x,t.y-30,t.n%3*8-8,{d:t.d,s:.86,r:(-.05+Math.sin((t.t+t.n*9)*.21)*.12)*t.d});break;case"caballo":(t.t+t.n*3)%4===0&&B.nace({k:"humo",no:1,x:t.x-t.d*30,y:5,z:10,sx:17,cr:2,vx:-t.d*50,vy:28,d:.75,c:[.8,.62,.42],a:.7}),this.ficha("_","pony",0,t.x,t.y-32,t.n%3*8-8,{d:t.d,s:1.75,r:Math.sin((t.t+t.n*9)*.21)*.13*t.d});break;case"moto":{for(let r of[14,34])B.nace({k:"brillo",x:t.x-t.d*52,y:r,z:-3,sx:34,sy:7,cr:.2,vx:-t.d*40,d:.34,c:r<20?st("#ff4fd8",1.7):st("#ff7a3a",1.7)});for(let r=0;r<5;r++)B.ya("brillo",t.x+t.d*(70+r*24),44-r*2,8,26+r*11,12+r*6,[1.2,1.05,.8],.32-r*.05);n.push([t.x+t.d*130,40,50,330,[1,.93,.8],1.6]),t.t%2===0&&B.nace({k:"humo",no:1,x:t.x-t.d*46,y:5,z:12,sx:14,cr:2.4,vx:-t.d*90,vy:22,d:.7,c:[.7,.62,.66],a:.7}),this.ficha("_","motito",0,t.x,-2,8,{d:t.d,s:1.8,r:.03*Math.sin(t.t),fl:-.15}),we&&we.pone("mo"+t.n,i.P[t.p].id,t.x-t.d*2,34,10,{po:Sl("negro","s2",20,Motor.M({id:"negro"},"s2"))[0],pe:1,clip:"moto",d:t.d,lle:["cput"],yaw:.8},1/60);break}case"drop":{let r=t.t,a=Math.min(1,r/112),o=r%28/28,c=26+a*34+(1-o)*10;if(r<113){if(this.ficha("_","vinilo",0,t.x,86,2,{s:3.2+a*2.2,r:r*(.1+a*.5)}),B.ya("brillo",t.x,86,-6,120+a*150,120+a*150,st("#ff3a5a",.5+a),.7),B.ya("onda",t.x,86,8,c*2.2,c*2.2,st("#ff5a7a",1.6),1-o,{u:.3+o*.4}),B.ya("onda",t.x,2,0,235*(1.25-.25*a),110,st("#ff3a5a",1.2),.25+.5*a*(1-o),{fl:1,u:.35}),r%28===1&&(B.nace({k:"onda",fl:1,x:t.x,y:3,z:2,sx:30,cr:7,sal:2.2,d:.45,c:st(r%56<28?"#38c6f4":"#ff3a5a",1.8)}),ye=Math.max(ye,5+a*5)),U()<.7){let l=U()*6.28;B.nace({k:"chispa",x:t.x+Math.cos(l)*170,y:86+Math.sin(l)*140,z:10,sx:18,sy:1.8,vx:-Math.cos(l)*380*(.4+a),vy:-Math.sin(l)*300*(.4+a),d:.4,c:st("#ff8aa0",2)})}n.push([t.x,80,60,420,st("#ff3a5a"),1+a*2*(1-o)])}break}case"parri":{let r=t.t,a=Math.min(1,r/16),o=Math.min(1,r/92);if(r<112){let c=r>40?(U()-.5)*o*7:0;this.ficha("_","parri",0,t.x+c,(1-Math.pow(1-a,3))*4-60*(1-a),4,{s:1.5,sy:1+.06*Math.sin(r*.5)});for(let l=0;l<2;l++)B.nace({k:"fuego",x:t.x+U()*110-55,y:62*a,z:2,sx:16+o*16,sy:28+o*62,cr:-.3,vy:46+o*70,d:.42,c:[1,1,1],a:.95});r%4===0&&B.nace({k:"humo",no:1,x:t.x+U()*70-35,y:110,z:-10,sx:18,cr:2.4,vy:60,d:1.1,c:[.42,.34,.34],a:.45}),B.ya("brillo",t.x,60,-10,150+o*170,120+o*130,[1.3,.42,.1],.5+o*.4),B.ya("onda",t.x,2,0,150+o*140,84,[2.2,.6,.15],.35+.35*Math.sin(r*.5),{fl:1,u:.35}),n.push([t.x,80,60,460,[1,.45,.14],1.6+o*2.2])}break}case"cae":if(t.q==="trueno"&&(t.t===21&&!t.vi&&(t.vi=1,Tv(B,t.x,t.y0||0,U),this.luz(t.x,(t.y0||0)+80,60,"#fff0a0",5,460,.22),vn=Math.max(vn,.12)),t.t>=0&&t.t<22&&t.t%5===0&&B.nace({k:"rayo",x:t.x+U()*30-15,y:(t.y0||0)+300,z:-10,sx:40,sy:16,r:U()*6,d:.12,c:[1.6,1.5,.8],fa:"plano",a:.7})),t.t<22&&t.t>=0){let r=t.t/22;B.ya("onda",t.x,(t.y0||0)+1,0,46*(1.5-.5*r),46*(1.5-.5*r)*.62,[2.2,.35,.2],.5+.5*r,{fl:1,u:.35}),B.ya("brillo",t.x,(t.y0||0)+3,2,40*r+8,12,[1.8,.3,.15],r*.7)}break}},T3:i=>Es(i),fichaT(i,t,e,n,s,r){this.ficha(i,t,e,n,-s,r.z===void 0?6:r.z,{d:r.d,s:r.s,r:r.r,a:r.a,t:r.t&&Es(r.t),ta:r.ta,fl:-.34})},evento(i,t,e){let[n,s,r,a]=i,o=s>=0?t.P[s]:null,c=o?o.x:r,l=o?o.y:0,f=o?e.RID[o.id].c:"#fff",d=e.calma?.45:1;if(Af)if(n==="pega"){let u=r/10,h=u>7,m=u>13,x=o.ul!==void 0&&t.P[o.ul]?t.P[o.ul]:null,g=x?Math.sign(c-x.x)||1:-o.d,p=c-g*8,v=l+56,b=Math.round((h?m?46:28:14)*d);B.nace({k:"impacto",x:p,y:v,z:16,sx:h?m?112:74:36,d:h?.18:.11,c:h?[1.7,.7,.24]:[1.1,.85,.5],r:U()*6}),B.nace({k:"brillo",x:p,y:v,z:14,sx:h?110:46,d:.14,c:h?[1.1,.42,.16]:[.55,.4,.25]}),h&&(B.nace({k:"onda",x:p,y:v,z:15,sx:20,cr:m?6:4,sal:3,d:.32,c:[2,1.3,.8]}),this.aro(p,v,m?.034:.022));let y=x&&x.e==="a"?1:0;B.estalla(b,0,0,()=>{let S=(U()-.5)*(h?1.7:2.6)+(o.vy>4?.7:.15),T=(h?300:190)*(.35+U()*1.2);return{k:"chispa",x:p,y:v,z:14+U()*10,sx:h?16:10,sy:h?2.3:1.7,vx:Math.cos(S)*T*g,vy:Math.sin(S)*T+60,g:520,ro:.97,d:.28+U()*.4,re:1,fa:"cola",c:U()<.3?[3,2.6,2]:U()<.5?st("#ffb04a",2.2):st(f,1.9)}}),h&&B.estalla(Math.round(9*d),0,0,()=>({k:"pedazo",no:1,x:p,y:v,z:12,sx:1.6+U()*2.4,vx:g*(60+U()*260),vy:80+U()*240,g:640,vr:U()*20-10,d:.7+U()*.4,re:1,fa:"cola",c:st(f,.9)})),this.luz(p,v,34,h?"#ffb070":"#ffe0b8",h?m?5.5:3.6:1.8,h?330:190,h?.28:.16);let _=Zr[o.i];_&&(_.vy=-2.6),h&&(ye=Math.max(ye,m?13:7))}else if(n==="cubre")B.nace({k:"onda",x:r,y:a,z:16,sx:16,cr:2.2,sal:2,d:.22,c:[.8,1.5,2.2]}),B.estalla(10,0,0,()=>({k:"chispa",x:r,y:a,z:14,sx:9,sy:1.5,vx:(U()-.5)*360,vy:(U()-.3)*280,g:300,d:.26,c:[1,1.8,2.5]})),this.luz(r,a,30,"#8fd0ff",1.6,180);else if(n==="super"){vn=.35,this.luz(c,l+50,50,f,5,420,.7),B.nace({k:"columna",x:c,y:l+190,z:-8,sx:52,sy:260,d:.7,c:st(f,1)});for(let u=0;u<2;u++)B.nace({k:"onda",x:c,y:l+48,z:-6,t:-u*.12,sx:24,cr:7,sal:2.2,d:.55,c:st(f,.75)});B.estalla(44,0,0,u=>{let h=u*6.28;return{k:"chispa",x:c+Math.cos(h)*190,y:l+50+Math.sin(h)*190,z:6,sx:20,sy:2,vx:-Math.cos(h)*430,vy:-Math.sin(h)*430,d:.42,c:st(f,2.6)}}),this.aro(c,l+50,-.05)}else if(n==="lag")B.estalla(30,0,0,()=>({k:"pedazo",x:r+U()*50-25,y:l+U()*90,z:10,sx:2+U()*13,sy:1.6,vx:(U()-.5)*200,d:.3+U()*.2,fa:"cola",c:U()<.5?st("#6ef0ff",2):st("#ff4fd8",2)}));else if(n==="grito"){for(let u=0;u<4;u++)B.nace({k:"onda",x:c,y:l+60,z:10,t:-u*.1,sx:26,cr:8.5,sal:1.8,d:.6,c:st(f,1.9)});this.aro(c,l+60,.06),this.luz(c,l+60,40,f,4,420,.5)}else if(n==="onda"){for(let u=0;u<2;u++)B.nace({k:"onda",fl:1,x:c,y:l+2,z:4,t:-u*.08,sx:20,cr:r/22,sal:2.4,d:.5,c:st(f,2)});B.estalla(22,0,0,u=>({k:"humo",no:1,x:c+Math.cos(u*6.28)*20,y:l+5,z:Math.sin(u*6.28)*20,sx:12,cr:1.8,vx:Math.cos(u*6.28)*190,vz:Math.sin(u*6.28)*70,vy:20+U()*30,ro:.92,d:.6,c:[.85,.6,.42],a:.7})),this.aro(c,l+12,.035),this.luz(c,l+20,40,f,3,300,.35)}else if(n==="exdrop"||n==="exparri"){let u=n==="exdrop",h=u?"#ff3a5a":"#ff8a2a",m=u?"#38c6f4":"#ffd24a",x=u?80:40;vn=e.calma?.15:.55,ye=Math.max(ye,u?20:14);for(let g=0;g<3;g++)B.nace({k:"onda",x:r,y:x,z:6,t:-g*.06,sx:40,cr:a/34,sal:2.2,d:.6,c:st(g%2?m:h,1.9)});B.nace({k:"onda",fl:1,x:r,y:3,z:2,sx:40,cr:a/30,sal:2.2,d:.6,c:st(h,2)}),B.nace({k:"impacto",x:r,y:x,z:16,sx:a*1.1,d:.3,c:st(m,2)}),B.estalla(Math.round(70*d),0,0,()=>{let g=U()*6.28,p=200+U()*620;return{k:"chispa",x:r,y:x,z:12,sx:24,sy:2.6,vx:Math.cos(g)*p,vy:Math.abs(Math.sin(g))*p,g:360,ro:.98,d:.5+U()*.6,re:1,fa:"cola",c:U()<.35?[3,2.7,2.2]:st(U()<.5?h:m,2.3)}}),u||B.estalla(Math.round(30*d),0,0,()=>({k:"fuego",x:r+(U()-.5)*a*1.5,y:4,z:U()*30-10,sx:18,sy:50+U()*50,cr:-.3,vy:70+U()*90,d:.6,c:[1,1,1],a:.95})),this.aro(r,x,.08),this.luz(r,x,60,h,6,760,.6)}else if(n==="absorbe")B.nace({k:"onda",x:r,y:a,z:8,sx:26,cr:-.5,d:.3,c:st("#fff1c8",1.8)}),B.estalla(12,0,0,u=>({k:"humo",no:1,x:r+Math.cos(u*6.28)*24,y:a+Math.sin(u*6.28)*24,z:6,sx:7,vx:-Math.cos(u*6.28)*60,vy:-Math.sin(u*6.28)*60,d:.35,c:[1,.97,.9],a:.9}));else if(n==="bota")B.nace({k:"onda",fl:1,x:r,y:a-14,z:2,sx:10,cr:2,sal:2,d:.25,c:[1.4,1.3,1.1]});else if(n==="salpica")B.estalla(16,0,0,()=>({k:"pedazo",no:1,x:r,y:a,z:8,sx:2+U()*3,vx:(U()-.5)*300,vy:60+U()*200,g:600,re:1,d:.6,fa:"cola",c:U()<.6?st("#5fae2a",1.1):st("#c8321a",1.2)})),B.nace({k:"onda",fl:1,x:r,y:3,z:2,sx:10,cr:2.6,d:.3,c:st("#7ad83a",1.2)});else if(n==="rebota")B.estalla(14,0,0,()=>({k:"humo",no:1,x:c+U()*30-15,y:l-14,z:4,sx:10,cr:1.6,vx:(U()-.5)*190,vy:-20-U()*40,ro:.93,d:.6,c:[1,.97,.9],a:.85})),B.nace({k:"onda",fl:1,x:c,y:l-8,z:0,sx:16,cr:3,sal:2,d:.3,c:st("#fff1c8",1.5)});else if(n==="sopla")B.nace({k:"onda",x:c-8*(o.d||1),y:l+56,z:12,sx:10,cr:2,d:.2,c:st("#8fd4ff",1.3)});else if(n==="dulce")B.nace({k:"impacto",x:c,y:l+56,z:18,sx:90,d:.26,c:[2.6,2.3,1.2]}),ye=Math.max(ye,8);else if(n==="mareo"||n==="diag")B.nace({k:"onda",x:c,y:l+56,z:14,sx:20,cr:3.4,sal:2,d:.34,c:st(n==="diag"?"#5affb0":"#ff3a8a",1.8)});else if(n==="fuerza")B.nace({k:"columna",x:c,y:l+70,z:-6,sx:34,sy:110,d:.5,c:st("#ffc23a",1.2)}),this.aro(c,l+50,-.03);else if(n==="cayo"){let u=a;a=0,u==="choripan"&&(B.estalla(Math.round(18*d),0,0,()=>({k:"fuego",x:r+U()*70-35,y:4,z:8,sx:16,sy:34,cr:-.3,vy:60+U()*70,d:.45,c:[1,1,1],a:.95})),B.estalla(12,0,0,()=>({k:"pedazo",no:1,x:r,y:14,z:10,sx:3+U()*4,vx:(U()-.5)*420,vy:140+U()*280,g:650,vr:12,re:1,d:.9,fa:"cola",c:U()<.5?st("#e0a64e",1.1):st("#b8402a",1.1)})),this.luz(r,30,60,"#ff8a3a",4,360,.35)),u==="trueno"&&B.estalla(14,0,0,()=>({k:"chispa",x:r,y:8,z:10,sx:18,sy:2,vx:(U()-.5)*620,vy:80+U()*320,g:520,d:.4,re:1,fa:"cola",c:[3,2.8,1.4]})),B.nace({k:"impacto",x:r,y:10+(a||0),z:16,sx:88,d:.2,c:[2.2,1.3,.6]}),B.nace({k:"onda",fl:1,x:r,y:(a||0)+2,z:4,sx:18,cr:5,sal:2.4,d:.45,c:[1.8,1.2,.8]}),B.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:6+(a||0),z:8,sx:13,cr:1.9,vx:(U()-.5)*320,vy:20+U()*90,ro:.92,d:.65,c:[.86,.62,.44],a:.75})),B.estalla(12,0,0,()=>({k:"pedazo",no:1,x:r,y:10+(a||0),z:10,sx:2+U()*3,vx:(U()-.5)*300,vy:120+U()*220,g:650,vr:12,re:1,d:.9,fa:"cola",c:[.45,.26,.14]})),this.luz(r,24,60,"#ffb070",1.8,280,.3),this.aro(r,10,.03)}else if(n==="pisa"||n==="cae"){let u=n==="cae";B.estalla(u?14:7,0,0,h=>({k:"humo",no:1,x:c+(h-.5)*22,y:l+3,z:6+U()*8,sx:u?12:8,cr:1.7,vx:(h-.5)*(u?320:180),vy:10+U()*24,ro:.91,d:.5,c:[.84,.6,.43],a:.62}));for(let h of El)Math.abs(h.userData.x-c)<h.userData.w/2&&Math.abs(h.userData.y-l)<3&&(h.userData.gz=(c-h.userData.x)*-.0016)}else if(n==="salta")B.estalla(6,0,0,u=>({k:"humo",no:1,x:c+(u-.5)*16,y:l+3,z:8,sx:8,cr:1.5,vx:(u-.5)*150,vy:6,ro:.92,d:.4,c:[.84,.6,.43],a:.55}));else if(n==="salta2")B.nace({k:"onda",fl:1,x:c,y:l+4,z:0,sx:14,cr:2.4,sal:2,d:.35,c:[1.8,1.7,1.6]}),B.nace({k:"onda",fl:1,x:c,y:l-6,z:0,t:-.05,sx:12,cr:1.8,sal:2,d:.35,c:st(f,1.6)});else if(n==="persigue")B.estalla(12,0,0,()=>({k:"chispa",x:c-o.vx*U()*10,y:l+20+U()*60,z:-4,sx:26,sy:2,vx:o.vx*30,vy:o.vy*30,d:.24,c:st(f,2)}));else if(n==="fuerte")B.nace({k:"onda",x:c,y:l+54,z:12,sx:24,cr:7,sal:3,d:.4,c:[2.4,1.2,.6]}),this.aro(c,l+54,.036),r>130&&(Ji=e.calma?0:.1,this.luz(c,l+54,50,"#ff8a4a",7,520,.4));else if(n==="rompe"||n==="orberompe")B.estalla(34,0,0,()=>({k:"chispa",x:c,y:l+50,z:12,sx:14,sy:2,vx:(U()-.5)*620,vy:(U()-.3)*560,g:420,d:.6,fa:"cola",c:n==="rompe"?st("#ff8a5a",2.4):st(["#ff7ac0","#ffd44a","#6ef0ff"][U()*3|0],2.2)})),this.aro(c,l+50,.05),this.luz(c,l+50,40,n==="rompe"?"#ff7a4a":"#c98aff",5,420,.45);else if(n==="llena"||n==="perfecto"){let u=n==="llena"?[1.5,.7,2.5]:[1.1,1.9,2.6];for(let h=0;h<2;h++)B.nace({k:"onda",x:c,y:l+46,z:10,t:-h*.1,sx:20,cr:5,sal:2.4,d:.5,c:u});this.luz(c,l+46,36,n==="llena"?"#c98aff":"#bfe6ff",3.4,300,.4),n==="perfecto"&&(vn=.12)}else if(n==="fuera"||n==="nocaut"){let u=n==="fuera"?r:c,h=n==="fuera"?a:l+50,m=Math.atan2(80-h,-u),x=e.LIN[s%6];for(let g=0;g<9;g++)B.nace({k:"columna",x:u+Math.cos(m+(g-4)*.1)*250,y:h+Math.sin(m+(g-4)*.1)*250,z:14-g,r:m+(g-4)*.1-1.571,sx:20+U()*32,sy:270,d:.5+U()*.3,c:g%3===0?[2.6,2.4,2.2]:g%3===1?st(x,2):st("#ffb04a",1.8)});B.nace({k:"onda",x:u,y:h,z:14,sx:40,cr:9,sal:2.5,d:.7,c:st(x,2)}),B.estalla(60,0,0,()=>{let g=m+(U()-.5)*1.3,p=260+U()*760;return{k:"chispa",x:u,y:h,z:14,sx:26,sy:2.8,vx:Math.cos(g)*p,vy:Math.sin(g)*p,g:260,ro:.98,d:.6+U()*.7,fa:"cola",c:U()<.4?[3,2.7,2.2]:st(x,2.4)}}),this.luz(u*.8,h,60,x,8,700,.7),this.aro(u,h,.07),vn=e.calma?0:.35,ye=20,n==="nocaut"&&(Ji=e.calma?0:.14),!t.plano&&n==="fuera"&&a<0&&this.splash(u,oe.mar.value,2)}else if(n==="pared")B.nace({k:"onda",x:r,y:a+50,z:10,sx:18,cr:5,sal:2.4,d:.4,c:[2,1.6,1.2]}),B.estalla(16,0,0,()=>({k:"humo",no:1,x:r,y:a+50+U()*60-30,z:6,sx:13,cr:1.7,vx:-Math.sign(r)*(40+U()*160),vy:(U()-.4)*120,ro:.92,d:.6,c:[.84,.62,.46],a:.7})),this.aro(r,a+50,.035);else if(n==="ko")vn=e.calma?0:.5;else if(n==="come")B.estalla(12,0,0,()=>({k:"brillo",x:c+U()*50-25,y:l+U()*70,z:12,sx:4,vy:60+U()*40,d:.8,c:st("#7fe89a",2.6)}));else if(n==="jgolpe"){let u=a?100:150;B.nace({k:"onda",fl:1,x:r,y:o.y+2,z:4,sx:26,cr:u/17,sal:2.4,d:.5,c:[2.4,.9,.6]}),B.nace({k:"impacto",x:r,y:o.y+(a?50:14),z:18,sx:150,d:.22,c:[2.2,.8,.5]}),B.estalla(26,0,0,h=>({k:"humo",no:1,x:r+(h-.5)*90,y:o.y+6,z:10,sx:18,cr:2,vx:(h-.5)*620,vy:20+U()*70,ro:.92,d:.7,c:[.86,.62,.44],a:.75})),B.estalla(18,0,0,()=>({k:"pedazo",no:1,x:r+U()*80-40,y:o.y+10,z:12,sx:3+U()*4,vx:(U()-.5)*460,vy:150+U()*300,g:700,vr:12,re:1,d:1,fa:"cola",c:[.5,.14,.22]})),this.aro(r,o.y+20,.05),this.luz(r,40,60,"#ff6a5a",4,420,.35),ye=Math.max(ye,14)}else if(n==="jonda"){for(let u=0;u<3;u++)B.nace({k:"onda",x:c,y:l+50,z:12,t:-u*.09,sx:20,cr:r/19,sal:1.6,d:r/6.4/60+.1,c:u?[.5,.8,1.7]:[1,1.5,2.8]});this.aro(c,l+50,.05),this.luz(c,l+50,40,"#8fb0ff",3,420,.6)}else if(n==="jfase"){for(let u=0;u<4;u++)B.nace({k:"onda",x:c,y:l+50,z:10,t:-u*.1,sx:30,cr:9,sal:2,d:.6,c:[2.4,.4,.4]});this.aro(c,l+50,.08),this.luz(c,l+50,60,"#ff3a3a",7,700,.8),vn=e.calma?0:.3,ye=18}else if(n==="jvuelve")B.estalla(26,0,0,()=>({k:"pedazo",x:c+U()*130-65,y:l+U()*110,z:10,sx:3+U()*18,sy:2,vx:(U()-.5)*240,d:.3+U()*.2,fa:"cola",c:U()<.5?[2.4,.5,.5]:[2,2,2]})),this.luz(c,l+50,40,"#ff5a5a",3,300,.3);else if(n==="jpun"||n==="jtira")this.luz(c,l+40,50,"#ff6a6a",2.4,260,.2);else if(n==="jroto"){let u=c+U()*110-55,h=l+52+U()*80-40;B.nace({k:"impacto",x:u,y:h,z:26,sx:80+a*.4,d:.2,c:[2.2,1.2,.5]}),B.nace({k:"fuego",x:u,y:h,z:22,sx:34,sy:50,cr:.6,d:.4,c:[1,1,1]}),B.estalla(12,0,0,()=>({k:"chispa",x:u,y:h,z:24,sx:16,sy:2,vx:(U()-.5)*560,vy:(U()-.3)*520,g:420,d:.5,fa:"cola",c:[3,1.4,.8]})),this.luz(u,h,50,"#ffb070",3,380,.2),ye=Math.max(ye,5+a*.06)}else if(n==="jmuere")Ji=e.calma?0:.22,ye=24,vn=e.calma?0:.5,this.aro(c,l+50,.09);else if(n==="jfin"){vn=e.calma?.2:.9,ye=26;for(let u=0;u<5;u++)B.nace({k:"onda",x:c,y:l+50,z:10,t:-u*.08,sx:40,cr:14,sal:2.2,d:.9,c:u%2?[2.6,2.2,1.4]:[2.4,.7,.5]});B.estalla(110,0,0,()=>{let u=U()*6.28,h=120+U()*760;return{k:U()<.5?"chispa":"pedazo",no:0,x:c,y:l+50,z:14,sx:U()<.5?22:5,sy:3,vx:Math.cos(u)*h,vy:Math.sin(u)*h+80,g:420,ro:.98,r:U()*6,vr:U()*16-8,d:.8+U()*1.1,re:1,fa:"cola",c:[[2.6,.6,.6],[2.6,2.4,2],[.5,2.2,1.6],[2.4,1.7,.4]][U()*4|0]}}),this.luz(c,l+50,80,"#ffd9a0",10,900,1),this.aro(c,l+50,.12)}else n==="manada"&&this.luz(0,60,80,"#ffb070",2,700,1)},menu(i){Gn&&Gn.saca();let{dt:t,W:e,H:n,ids:s,port:r}=i;we&&we.empieza(),this.pon("menu");let a=r?e/400:Math.min(n/330,e/700),o=r?n*.392:n*.7,c=Math.sin(Xt*.13)*(r?16:46),l=-e/2/a+c*.3,f=e/a,d=n/a,u=1.3*Math.max(f*.95,d*.62);this.lente(l,l+f,(o-n)/a,o/a,c,112+Math.sin(Xt*.2)*6,u);let h=[-158,-104,-58,60,108,160],m=[-14,-46,-64,-60,-40,-8];s.forEach((g,p)=>{let v=p<3?1:-1,b=(Xt*.23+p*.37)%3<.34;we?we.pone("m"+p,g,h[p],0,m[p],{po:b?["aw",(Xt*5|0)%2]:g==="benja"&&(Xt*.2|0)%3===0?["gri",(Xt*3|0)%2]:g==="alfre"&&(Xt*.17|0)%3===1?["com",(Xt*2|0)%2]:g==="juanse"&&(Xt*.15|0)%3===2?["sel",1]:g==="nacho"?["hu",0]:["pie",0],d:v,yaw:[.95,.75,.55,.55,.75,.95][p],k:9,vivo:1,fa:p*1.7,s:1},t):this.ficha(g,b?"aw":"gd",b?Xt*7|0:Xt*3.4+p*1.3|0,h[p],0,m[p],{d:v,sy:1+.012*Math.sin(Xt*3+p*1.9)})}),U()<t*30&&B.nace({k:"fuego",x:U()*16-8,y:26,z:-26+U()*8,sx:15,sy:30,cr:-.25,vy:26,d:.6,c:[1,1,1],a:.85}),U()<t*16&&B.nace({k:"chispa",x:U()*24-12,y:40,z:-20,sx:4,sy:1.3,vx:(U()-.4)*40,vy:60+U()*90,d:1.6,ro:.99,c:[2.8,1.1,.3],fa:"cola"}),U()<t*4&&B.nace({k:"humo",no:1,x:0,y:70,z:-30,sx:16,cr:2.6,vx:14,vy:44,d:2.6,c:[.3,.2,.26],a:.22});let x=.85+.2*Math.sin(Xt*13)+.12*Math.sin(Xt*29);B.ya("brillo",0,30,-20,110,96,[1.1,.42,.12],.6*x),this.termina(t,{fijas:[[0,34,10,330,[1,.48,.16],2.5*x]],suelo:()=>0,ex:i.ex||.94,bo:1.4,fiesta:.15})}};If.vista=function(i,t){let{dt:e}=t;we&&we.empieza(),this.pon("isla",t.mm,i);let n=t.l.length,s=t.H>t.W*1.05,r=n<=2?s?172:300:n>6?s?345:440:s?272:380,a=(s?t.H*.56:t.H*.6)/(n<=2?150:t.jefe?250:175),o=Math.min(t.W/r,a),c=s?t.H*.56:t.H*.66,l=Math.sin(Xt*.22)*(n<=2?9:14),f=t.W/o,d=t.H/o,u=-f/2+l*.35,h=1.42*Math.max(f*.95,d*.62);if(this.lente(u,u+f,(c-t.H)/o,c/o,l,(t.jefe?120:96)+Math.sin(Xt*.3)*3,Math.max(330,h)),t.l.forEach((x,g)=>{let p=x.habla?Math.max(0,Math.sin(Xt*8.5))*1.6:0,v=x.p?["aw","gri","com"].includes(x.p)?[x.p,(Xt*(x.p==="aw"?5:3)|0)%2]:[x.p,x.p==="sel"?1:0]:["pie",0];we&&we.pone("e"+g,x.id,x.x,p,x.z||0,{po:v,d:x.d,yaw:x.yaw,k:11,vivo:1,fa:g*1.7,clip:(x.p||"q")+(x.p==="aw"||x.p==="gri"?(Xt*(x.p==="aw"?5:3)|0)%2:""),s:1},e)}),t.jefe){Gn=Gn||new Ja(xn);let x=Math.min(1,t.jefe.u),g=1-Math.pow(1-x,3);Gn.pon({x:0,y:(s?122:108)+(1-g)*260+Math.sin(Xt*1.3)*6,e:"jq",g:"",t:0,d:Math.sin(Xt*.4)>0?1:-1,k:.92,hi:0,f2:t.jefe.en},Xt,e,t.jefe.c,t.jefe.v),B.ya("brillo",0,170,-60,300,240,[.55,.05,.12],.6*g)}else Gn&&Gn.saca();i==="tormenta"&&(U()<e*.4&&(vn=Math.max(vn,.18),this.luz((U()-.5)*700,360,-300,"#c8b8ff",5,1400,.35)),U()<e*70&&B.nace({k:"chispa",x:U()*760-380,y:330,z:U()*160-120,sx:15,sy:.9,vx:-60,vy:-620,d:.62,c:[.55,.6,.8],a:.5})),t.fin&&U()<e*16&&B.nace({k:"pedazo",x:U()*360-180,y:250,z:U()*80-40,sx:3,sy:4.5,r:U()*6,vr:U()*10-5,vx:U()*30-15,vy:-70-U()*40,d:3.4,c:[[2,1.6,.3],[.3,1.8,.9],[.4,.9,2.4],[2.4,.6,.5]][U()*4|0],a:.95}),t.estalla&&B.estalla(40,0,0,()=>({k:"chispa",x:0,y:170,z:20,sx:18,sy:2,vx:(U()-.5)*700,vy:(U()-.4)*560,g:300,d:.6,fa:"cola",c:[2.6,.7,.6]}));let m=Xe?Xe.K.F.position.y:ie.fondo.position.y;this.termina(e,{suelo:()=>0,fiesta:t.fin?.6:0,bo:1.35})};var Ed={},Es=i=>Ed[i]||(Ed[i]=new Vt(i));If.foto=function(i,t){we&&we.empieza(),this.pon(t.pl?"plano":"isla",t.mm,i);let e=t.z,n=innerWidth/e,s=innerHeight/e,r=-n/2+(t.x||0),a=t.Y;this.lente(r,r+n,a/e-s,a/e,t.ex||0,t.ey||150,1.42*Math.max(n*.95,s*.62)),(t.g||[]).forEach((o,c)=>{if(o.a){let l=Motor.M({id:o.id},o.a[0]),f=Sl(o.id,o.a[0],o.a[1],l);f&&(o.po=f[0],o.y=(o.y0||0)+f[1],o.lle=_l(o.id,o.a[0],o.a[1]),o.pe=1)}we.pone("f"+c,o.id,o.x,o.y||0,o.z||0,{po:o.po,d:o.d,r:o.r||0,yaw:o.yaw===void 0?.8:o.yaw,k:0,sinm:o.sinm,pe:o.pe,lle:o.lle,gira:o.gira||0,suelo:o.su,s:1},1/60)}),t.imp&&B.ya("impacto",t.imp[0],t.imp[1],16,t.imp[2],t.imp[2],[2,1,.4],1,{u:.15,se:.3}),this.termina(t.dt===void 0?1/60:t.dt,{suelo:()=>0})};window.Escena3D=If;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
