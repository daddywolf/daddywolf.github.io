(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const sd="modulepreload",rd=function(n,t){return new URL(n,t).href},_c={},od=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(e.map(h=>{if(h=rd(h,i),h in _c)return;_c[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":sd,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((g,_)=>{u.addEventListener("load",g),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};const Ml="180",gs={ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,vc=1,ld=2,Yh=1,$h=2,Kn=3,gi=0,Xe=1,Ke=2,ti=0,_s=1,xc=2,yc=3,Mc=4,cd=5,Ci=100,hd=101,ud=102,dd=103,fd=104,pd=200,md=201,gd=202,_d=203,ba=204,Ea=205,vd=206,xd=207,yd=208,Md=209,Sd=210,bd=211,Ed=212,wd=213,Td=214,wa=0,Ta=1,Aa=2,Ms=3,Ra=4,Ca=5,Pa=6,Da=7,Sl=0,Ad=1,Rd=2,pi=0,Cd=1,Pd=2,Dd=3,Zh=4,Ld=5,Id=6,Ud=7,Kh=300,Ss=301,bs=302,La=303,Ia=304,_o=306,er=1e3,Di=1001,Ua=1002,dn=1003,Nd=1004,yr=1005,On=1006,Do=1007,Li=1008,Vn=1009,Jh=1010,Qh=1011,nr=1012,bl=1013,Ni=1014,Fn=1015,Bi=1016,El=1017,wl=1018,ir=1020,tu=35902,eu=35899,nu=1021,iu=1022,An=1023,sr=1026,rr=1027,Tl=1028,Al=1029,su=1030,Rl=1031,Cl=1033,Qr=33776,to=33777,eo=33778,no=33779,Na=35840,Oa=35841,Fa=35842,Ba=35843,za=36196,ka=37492,Ha=37496,Va=37808,Ga=37809,Wa=37810,Xa=37811,ja=37812,qa=37813,Ya=37814,$a=37815,Za=37816,Ka=37817,Ja=37818,Qa=37819,tl=37820,el=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,al=36285,ll=36286,Zx=2300,Kx=2301,Od=3200,Fd=3201,Pl=0,Bd=1,di="",$e="srgb",Es="srgb-linear",lo="linear",ue="srgb",Xi=7680,Sc=519,zd=512,kd=513,Hd=514,ru=515,Vd=516,Gd=517,Wd=518,Xd=519,bc=35044,Ec="300 es",Bn=2e3,co=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wc=1234567;const vs=Math.PI/180,or=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function Dl(n,t){return(n%t+t)%t}function jd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ks(n,t,e){return(1-e)*n+e*t}function Yd(n,t,e,i){return Ks(n,t,1-Math.exp(-e*i))}function $d(n,t=1){return t-Math.abs(Dl(n,t*2)-t)}function Zd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qd(n,t){return n+Math.random()*(t-n)}function tf(n){return n*(.5-Math.random())}function ef(n){n!==void 0&&(wc=n);let t=wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(n){return n*vs}function sf(n){return n*or}function rf(n){return(n&n-1)===0&&n!==0}function of(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function af(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lf(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ar={DEG2RAD:vs,RAD2DEG:or,generateUUID:ki,clamp:Jt,euclideanModulo:Dl,mapLinear:jd,inverseLerp:qd,lerp:Ks,damp:Yd,pingpong:$d,smoothstep:Zd,smootherstep:Kd,randInt:Jd,randFloat:Qd,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:of,floorPowerOfTwo:af,setQuaternionFromProperEuler:lf,normalize:qe,denormalize:ls};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let p=1-a;const m=l*f+c*u+h*g+d*_,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const w=Math.sqrt(y),T=Math.atan2(w,m*v);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}const x=a*v;if(l=l*p+f*x,c=c*p+u*x,h=h*p+g*x,d=d*p+_*x,p===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,i=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new C,Tc=new Oi;class Kt{constructor(t,e,i,s,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],_=s[0],p=s[3],m=s[6],v=s[1],y=s[4],x=s[7],w=s[2],T=s[5],D=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*p+a*y+l*T,r[6]=o*m+a*x+l*D,r[1]=c*_+h*v+d*w,r[4]=c*p+h*y+d*T,r[7]=c*m+h*x+d*D,r[2]=f*_+u*v+g*w,r[5]=f*p+u*y+g*T,r[8]=f*m+u*x+g*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new Kt;function ou(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){const n=lr("canvas");return n.style.display="block",n}const Ac={};function cr(n){n in Ac||(Ac[n]=!0,console.warn(n))}function hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Rc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){const n={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Es]:{primaries:t,whitePoint:i,transfer:lo,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}const re=uf();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class df{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=lr("canvas")),ji.width=t.width,ji.height=t.height;const s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ff=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?df.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pf=0;const No=new C;class He extends zi{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,i=Di,s=Di,r=On,o=Li,a=An,l=Vn,c=He.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ki(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Kh;He.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,i=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(u+1)/2,w=(m+1)/2,T=(h+f)/4,D=(d+_)/4,P=(g+p)/4;return y>x&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=D/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=P/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=D/r,s=P/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mf extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new He(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends mf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class au extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gf extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Sr.subVectors(this.max,Us),qi.subVectors(t.a,Us),Yi.subVectors(t.b,Us),$i.subVectors(t.c,Us),si.subVectors(Yi,qi),ri.subVectors($i,Yi),Si.subVectors(qi,$i);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Si.z,Si.y,si.z,0,-si.x,ri.z,0,-ri.x,Si.z,0,-Si.x,-si.y,si.x,0,-ri.y,ri.x,0,-Si.y,Si.x,0];return!Oo(e,qi,Yi,$i,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,qi,Yi,$i,Sr))?!1:(br.crossVectors(si,ri),e=[br.x,br.y,br.z],Oo(e,qi,Yi,$i,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new C,new C,new C,new C,new C,new C,new C,new C],bn=new C,Mr=new vi,qi=new C,Yi=new C,$i=new C,si=new C,ri=new C,Si=new C,Us=new C,Sr=new C,br=new C,bi=new C;function Oo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bi.fromArray(n,r);const a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),h=i.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const _f=new vi,Ns=new C,Fo=new C;class Ps{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_f.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Fo)),this.expandByPoint(Ns.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new C,Bo=new C,Er=new C,oi=new C,zo=new C,wr=new C,ko=new C;class vo{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Bo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=oi.dot(this.direction),l=-oi.dot(Er),c=oi.lengthSq(),h=Math.abs(1-o*o);let d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bo).addScaledVector(Er,f),u}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){zo.subVectors(e,t),wr.subVectors(i,t),ko.crossVectors(zo,wr);let o=this.direction.dot(ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);const l=a*this.direction.dot(wr.crossVectors(oi,wr));if(l<0)return null;const c=a*this.direction.dot(zo.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,g,_,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,g,_,p)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,xf)}lookAt(t,e,i){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(i,ln),ai.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(i,ln)),ai.normalize(),Tr.crossVectors(ln,ai),s[0]=ai.x,s[4]=Tr.x,s[8]=ln.x,s[1]=ai.y,s[5]=Tr.y,s[9]=ln.y,s[2]=ai.z,s[6]=Tr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],y=i[7],x=i[11],w=i[15],T=s[0],D=s[4],P=s[8],b=s[12],S=s[1],I=s[5],F=s[9],X=s[13],k=s[2],W=s[6],$=s[10],ft=s[14],K=s[3],pt=s[7],Et=s[11],Ct=s[15];return r[0]=o*T+a*S+l*k+c*K,r[4]=o*D+a*I+l*W+c*pt,r[8]=o*P+a*F+l*$+c*Et,r[12]=o*b+a*X+l*ft+c*Ct,r[1]=h*T+d*S+f*k+u*K,r[5]=h*D+d*I+f*W+u*pt,r[9]=h*P+d*F+f*$+u*Et,r[13]=h*b+d*X+f*ft+u*Ct,r[2]=g*T+_*S+p*k+m*K,r[6]=g*D+_*I+p*W+m*pt,r[10]=g*P+_*F+p*$+m*Et,r[14]=g*b+_*X+p*ft+m*Ct,r[3]=v*T+y*S+x*k+w*K,r[7]=v*D+y*I+x*W+w*pt,r[11]=v*P+y*F+x*$+w*Et,r[15]=v*b+y*X+x*ft+w*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+_*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+p*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+m*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=d*p*c-_*f*c+_*l*u-a*p*u-d*l*m+a*f*m,y=g*f*c-h*p*c-g*l*u+o*p*u+h*l*m-o*f*m,x=h*_*c-g*d*c+g*a*u-o*_*u-h*a*m+o*d*m,w=g*d*l-h*_*l-g*a*f+o*_*f+h*a*p-o*d*p,T=e*v+i*y+s*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/T;return t[0]=v*D,t[1]=(_*f*r-d*p*r-_*s*u+i*p*u+d*s*m-i*f*m)*D,t[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*m+i*l*m)*D,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*D,t[4]=y*D,t[5]=(h*p*r-g*f*r+g*s*u-e*p*u-h*s*m+e*f*m)*D,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*D,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*D,t[8]=x*D,t[9]=(g*d*r-h*_*r-g*i*u+e*_*u+h*i*m-e*d*m)*D,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*m+e*a*m)*D,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*D,t[12]=w*D,t[13]=(h*_*s-g*d*s+g*i*f-e*_*f-h*i*p+e*d*p)*D,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*p-e*a*p)*D,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,_=o*h,p=o*d,m=a*d,v=l*c,y=l*h,x=l*d,w=i.x,T=i.y,D=i.z;return s[0]=(1-(_+m))*w,s[1]=(u+x)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(u-x)*T,s[5]=(1-(f+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+y)*D,s[9]=(p-v)*D,s[10]=(1-(f+_))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/r,h=1/o,d=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bn,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Bn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zi=new C,En=new oe,vf=new C(0,0,0),xf=new C(1,1,1),ai=new C,Tr=new C,ln=new C,Pc=new oe,Dc=new Oi;class Cn{constructor(t=0,e=0,i=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";let Il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yf=0;const Lc=new C,Ki=new Oi,qn=new oe,Ar=new C,Os=new C,Mf=new C,Sf=new Oi,Ic=new C(1,0,0),Uc=new C(0,1,0),Nc=new C(0,0,1),Oc={type:"added"},bf={type:"removed"},Ji={type:"childadded",child:null},Ho={type:"childremoved",child:null};class Pe extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new C,e=new Cn,i=new Oi,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ar.copy(t):Ar.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Os,Ar,this.up):qn.lookAt(Ar,Os,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(qn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bf),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new C(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new C,Yn=new C,Vo=new C,$n=new C,Qi=new C,ts=new C,Fc=new C,Go=new C,Wo=new C,Xo=new C,jo=new le,qo=new le,Yo=new le;class vn{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wn.subVectors(s,e),Yn.subVectors(i,e),Vo.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Yn),l=wn.dot(Vo),c=Yn.dot(Yn),h=Yn.dot(Vo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),jo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Yo,r.z),o}static isFrontFacing(t,e,i,s){return wn.subVectors(i,e),Yn.subVectors(t,e),wn.cross(Yn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Qi.subVectors(s,i),ts.subVectors(r,i),Go.subVectors(t,i);const l=Qi.dot(Go),c=ts.dot(Go);if(l<=0&&c<=0)return e.copy(i);Wo.subVectors(t,s);const h=Qi.dot(Wo),d=ts.dot(Wo);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Qi,o);Xo.subVectors(t,r);const u=Qi.dot(Xo),g=ts.dot(Xo);if(g>=0&&u<=g)return e.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ts,a);const p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Fc.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Fc,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(i).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function $o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Dl(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return re.workingToColorSpace(We.copy(this),t),Math.round(Jt(We.r*255,0,255))*65536+Math.round(Jt(We.g*255,0,255))*256+Math.round(Jt(We.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(We.copy(this),e);const i=We.r,s=We.g,r=We.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=$e){re.workingToColorSpace(We.copy(this),t);const e=We.r,i=We.g,s=We.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Rr);const i=Ks(li.h,Rr.h,e),s=Ks(li.s,Rr.s,e),r=Ks(li.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Gt;Gt.NAMES=lu;let Ef=0;class Hi extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=_s,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ea,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ba&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xo extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new C,Cr=new ct;let wf=0;class yn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class cu extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class hu extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Tf=0;const gn=new oe,Zo=new Pe,es=new C,cn=new vi,Fs=new vi,ze=new C;class Be extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?hu:cu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(cn.min,Fs.min),cn.expandByPoint(ze),ze.addVectors(cn.max,Fs.max),cn.expandByPoint(ze)):(cn.expandByPoint(Fs.min),cn.expandByPoint(Fs.max))}cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(t,c),ze.add(es)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;const c=new C,h=new C,d=new C,f=new ct,u=new ct,g=new ct,_=new C,p=new C;function m(P,b,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(I),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(_),a[b].add(_),a[S].add(_),l[P].add(p),l[b].add(p),l[S].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){const S=v[P],I=S.start,F=S.count;for(let X=I,k=I+F;X<k;X+=3)m(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const y=new C,x=new C,w=new C,T=new C;function D(P){w.fromBufferAttribute(s,P),T.copy(w);const b=a[P];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(T,b);const I=x.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,b=v.length;P<b;++P){const S=v[P],I=S.start,F=S.count;for(let X=I,k=I+F;X<k;X+=3)D(t.getX(X+0)),D(t.getX(X+1)),D(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new yn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new oe,Ei=new vo,Pr=new Ps,zc=new C,Dr=new C,Lr=new C,Ir=new C,Ko=new C,Ur=new C,kc=new C,Nr=new C;class Ee extends Pe{constructor(t=new Be,e=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Ko.fromBufferAttribute(d,t),o?Ur.addScaledVector(Ko,h):Ur.addScaledVector(Ko.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Pr,zc)===null||Ei.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Bc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=v,w=y;x<w;x+=3){const T=a.getX(x),D=a.getX(x+1),P=a.getX(x+2);s=Or(this,m,t,i,c,h,d,T,D,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const v=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=Or(this,o,t,i,c,h,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=v,w=y;x<w;x+=3){const T=x,D=x+1,P=x+2;s=Or(this,m,t,i,c,h,d,T,D,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const v=p,y=p+1,x=p+2;s=Or(this,o,t,i,c,h,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Af(n,t,e,i,s,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:n}}function Or(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Dr),n.getVertexPosition(l,Lr),n.getVertexPosition(c,Ir);const h=Af(n,t,e,i,Dr,Lr,Ir,kc);if(h){const d=new C;vn.getBarycoord(kc,Dr,Lr,Ir,d),s&&(h.uv=vn.getInterpolatedAttribute(s,a,l,c,d,new ct)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,l,c,d,new ct)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,l,c,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};vn.getNormal(Dr,Lr,Ir,f.normal),h.face=f,h.barycoord=d}return h}class Mn extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(_,p,m,v,y,x,w,T,D,P,b){const S=x/D,I=w/P,F=x/2,X=w/2,k=T/2,W=D+1,$=P+1;let ft=0,K=0;const pt=new C;for(let Et=0;Et<$;Et++){const Ct=Et*I-X;for(let B=0;B<W;B++){const yt=B*S-F;pt[_]=yt*v,pt[p]=Ct*y,pt[m]=k,c.push(pt.x,pt.y,pt.z),pt[_]=0,pt[p]=0,pt[m]=T>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(B/D),d.push(1-Et/P),ft+=1}}for(let Et=0;Et<P;Et++)for(let Ct=0;Ct<D;Ct++){const B=f+Ct+W*Et,yt=f+Ct+W*(Et+1),bt=f+(Ct+1)+W*(Et+1),Dt=f+(Ct+1)+W*Et;l.push(B,yt,Dt),l.push(yt,bt,Dt),K+=6}a.addGroup(u,K,b),u+=K,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){const t={};for(let e=0;e<n.length;e++){const i=ws(n[e]);for(const s in i)t[s]=i[s]}return t}function Rf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const du={clone:ws,merge:Ye};var Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}let fu=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const ci=new C,Hc=new ct,Vc=new ct;class nn extends fu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Vc),e.subVectors(Vc,Hc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Df extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new nn(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new nn(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new nn(ns,is,t,e);a.layers=this.layers,this.add(a);const l=new nn(ns,is,t,e);l.layers=this.layers,this.add(l);const c=new nn(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class pu extends He{constructor(t=[],e=Ss,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lf extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ti});r.uniforms.tEquirect.value=e;const o=new Ee(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=On),new Df(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Xs extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const If={type:"move"};class Jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(If)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Uf extends He{constructor(t=null,e=1,i=1,s,r,o,a,l,c=dn,h=dn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends yn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new oe,Wc=new oe,Fr=[],Xc=new vi,Nf=new oe,Bs=new Ee,zs=new Ps;class mu extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ss),Xc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ss),zs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(i),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Wc.multiplyMatrices(i,ss),Bs.matrixWorld=Wc,Bs.raycast(t,Fr);for(let o=0,a=Fr.length;o<a;o++){const l=Fr[o];l.instanceId=r,l.object=this,e.push(l)}Fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uf(new Float32Array(s*this.count),s,this.count,Tl,Fn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qo=new C,Of=new C,Ff=new Kt;class sn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qo.subVectors(i,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ff.getNormalMatrix(t),s=this.coplanarPoint(Qo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Ps,Bf=new ct(.5,.5),Br=new C;class Ol{constructor(t=new sn,e=new sn,i=new sn,s=new sn,r=new sn,o=new sn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,m-g,w-v).normalize(),s[1].setComponents(c+o,u+h,m+g,w+v).normalize(),s[2].setComponents(c+a,u+d,m+_,w+y).normalize(),s[3].setComponents(c-a,u-d,m-_,w-y).normalize(),i)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(c-l,u-f,m-p,w-x).normalize();else if(s[4].setComponents(c-l,u-f,m-p,w-x).normalize(),e===Bn)s[5].setComponents(c+l,u+f,m+p,w+x).normalize();else if(e===co)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Bf.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gu extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ho=new C,uo=new C,jc=new oe,ks=new vo,zr=new Ps,ta=new C,qc=new C;class zf extends Pe{constructor(t=new Be,e=new gu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ho.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;jc.copy(s).invert(),ks.copy(t.ray).applyMatrix4(jc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){const m=h.getX(_),v=h.getX(_+1),y=kr(this,t,ks,l,m,v,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(u),m=kr(this,t,ks,l,_,p,g-1);m&&e.push(m)}}else{const u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){const m=kr(this,t,ks,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=kr(this,t,ks,l,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(ho.fromBufferAttribute(a,s),uo.fromBufferAttribute(a,r),e.distanceSqToSegment(ho,uo,ta,qc)>i)return;ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ta);if(!(c<t.near||c>t.far))return{distance:c,point:qc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Yc=new C,$c=new C;class kf extends zf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Yc.fromBufferAttribute(e,s),$c.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yc.distanceTo($c);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class t2 extends He{constructor(t,e,i,s,r,o,a,l,c,h,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class yo extends He{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fl extends He{constructor(t,e,i=Ni,s,r,o,a=dn,l=dn,c,h=sr,d=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _u extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mo extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bl extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const _=[],p=i/2;let m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function v(){const x=new C,w=new C;let T=0;const D=(e-t)/i;for(let P=0;P<=r;P++){const b=[],S=P/r,I=S*(e-t)+t;for(let F=0;F<=s;F++){const X=F/s,k=X*l+a,W=Math.sin(k),$=Math.cos(k);w.x=I*W,w.y=-S*i+p,w.z=I*$,d.push(w.x,w.y,w.z),x.set(W,D,$).normalize(),f.push(x.x,x.y,x.z),u.push(X,1-S),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const S=_[b][P],I=_[b+1][P],F=_[b+1][P+1],X=_[b][P+1];(t>0||b!==0)&&(h.push(S,I,X),T+=3),(e>0||b!==r-1)&&(h.push(I,F,X),T+=3)}c.addGroup(m,T,0),m+=T}function y(x){const w=g,T=new ct,D=new C;let P=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*S,0),f.push(0,S,0),u.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const k=F/s*l+a,W=Math.cos(k),$=Math.sin(k);D.x=b*$,D.y=p*S,D.z=b*W,d.push(D.x,D.y,D.z),f.push(0,S,0),T.x=W*.5+.5,T.y=$*.5*S+.5,u.push(T.x,T.y),g++}for(let F=0;F<s;F++){const X=w+F,k=I+F;x===!0?h.push(k,k+1,X):h.push(k+1,k,X),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zl extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new C,x=new C,w=new C;for(let T=0;T<e.length;T+=3)u(e[T+0],y),u(e[T+1],x),u(e[T+2],w),l(y,x,w,v)}function l(v,y,x,w){const T=w+1,D=[];for(let P=0;P<=T;P++){D[P]=[];const b=v.clone().lerp(x,P/T),S=y.clone().lerp(x,P/T),I=T-P;for(let F=0;F<=I;F++)F===0&&P===T?D[P][F]=b:D[P][F]=b.clone().lerp(S,F/I)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){const S=Math.floor(b/2);b%2===0?(f(D[P][S+1]),f(D[P+1][S]),f(D[P][S])):(f(D[P][S+1]),f(D[P+1][S+1]),f(D[P+1][S]))}}function c(v){const y=new C;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=p(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(x,1-w)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],w=o[v+4],T=Math.max(y,x,w),D=Math.min(y,x,w);T>.9&&D<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new C,y=new C,x=new C,w=new C,T=new ct,D=new ct,P=new ct;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),D.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),w.copy(v).add(y).add(x).divideScalar(3);const I=p(w);_(T,S+0,v,I),_(D,S+2,y,I),_(P,S+4,x,I)}}function _(v,y,x,w){w<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.vertices,t.indices,t.radius,t.details)}}const Hr=new C,Vr=new C,ea=new C,Gr=new vn;class Hf extends Be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(vs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:m}=Gr;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Gr.getNormal(ea),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=d[v],w=d[y],T=Gr[h[v]],D=Gr[h[y]],P=`${x}_${w}`,b=`${w}_${x}`;b in f&&f[b]?(ea.dot(f[b].normal)<=r&&(u.push(T.x,T.y,T.z),u.push(D.x,D.y,D.z)),f[b]=null):P in f||(f[P]={index0:c[v],index1:c[y],normal:ea.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:p}=f[g];Hr.fromBufferAttribute(a,_),Vr.fromBufferAttribute(a,p),u.push(Hr.x,Hr.y,Hr.z),u.push(Vr.x,Vr.y,Vr.z)}this.setAttribute("position",new ne(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,s=[],r=[],o=[],a=new C,l=new oe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Jt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Jt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kl extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vf extends kl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Wr=new C,na=new Hl,ia=new Hl,sa=new Hl;class Vl extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),c=Wr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),na.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,p),ia.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,p),sa.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ia.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),sa.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(na.calc(l),ia.calc(l),sa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Gf(n,t){const e=1-n;return e*e*t}function Wf(n,t){return 2*(1-n)*n*t}function Xf(n,t){return n*n*t}function Js(n,t,e,i){return Gf(n,t)+Wf(n,e)+Xf(n,i)}function jf(n,t){const e=1-n;return e*e*e*t}function qf(n,t){const e=1-n;return 3*e*e*n*t}function Yf(n,t){return 3*(1-n)*n*n*t}function $f(n,t){return n*n*n*t}function Qs(n,t,e,i,s){return jf(n,t)+qf(n,e)+Yf(n,i)+$f(n,s)}class vu extends Gn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zf extends Gn{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xu extends Gn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kf extends Gn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends Gn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends Gn{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y),Js(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Zc(a,l.x,c.x,h.x,d.x),Zc(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var fo=Object.freeze({__proto__:null,ArcCurve:Vf,CatmullRomCurve3:Vl,CubicBezierCurve:vu,CubicBezierCurve3:Zf,EllipseCurve:kl,LineCurve:xu,LineCurve3:Kf,QuadraticBezierCurve:yu,QuadraticBezierCurve3:Mu,SplineCurve:Su});class Jf extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new fo[s.type]().fromJSON(s))}return this}}class Kc extends Jf{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new xu(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new yu(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new vu(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Su(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new kl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class So extends Kc{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Kc().fromJSON(s))}return this}}function Qf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=bu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=s0(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const u=n[f],g=n[f+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return hr(r,o,e,a,l,c,0),o}function bu(n,t,e,i,s){let r;if(s===m0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Jc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Jc(o/i|0,n[o],n[o+1],r);return r&&Ts(r,r.next)&&(dr(r),r=r.next),r}function Fi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ts(e,e.next)||we(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&c0(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?e0(n,i,s,r):t0(n)){t.push(l.i,n.i,c.i),dr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=n0(Fi(n),t),hr(n,t,e,i,s,r,2)):o===2&&i0(n,t,e,i,s,r):hr(Fi(n),t,e,i,s,r,1);break}}}function t0(n){const t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&js(s,a,r,l,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e0(n,t,e,i){const s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),g=Math.min(h,d,f),_=Math.max(a,l,c),p=Math.max(h,d,f),m=cl(u,g,t,e,i),v=cl(_,p,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=m&&x&&x.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&js(a,h,l,d,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&js(a,h,l,d,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&js(a,h,l,d,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&js(a,h,l,d,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function n0(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Ts(i,s)&&wu(i,e,e.next,s)&&ur(i,s)&&ur(s,i)&&(t.push(i.i,e.i,s.i),dr(e),dr(e.next),e=n=s),e=e.next}while(e!==n);return Fi(e)}function i0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d0(o,a)){let l=Tu(o,a);o=Fi(o,o.next),l=Fi(l,l.next),hr(o,t,e,i,s,r,0),hr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function s0(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=bu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)e=o0(s[r],e);return e}function r0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function o0(n,t){const e=a0(n,t);if(!e)return t;const i=Tu(e,n);return Fi(i,i.next),Fi(e,e.next)}function a0(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Ts(n,e))return e;do{if(Ts(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Eu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);ur(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&l0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function l0(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function c0(n,t,e,i){let s=n;do s.z===0&&(s.z=cl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function u0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Eu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function js(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Eu(n,t,e,i,s,r,o,a)}function d0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!f0(n,t)&&(ur(n,t)&&ur(t,n)&&p0(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Ts(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ts(n,t){return n.x===t.x&&n.y===t.y}function wu(n,t,e,i){const s=jr(we(n,t,e)),r=jr(we(n,t,i)),o=jr(we(e,i,n)),a=jr(we(e,i,t));return!!(s!==r&&o!==a||s===0&&Xr(n,e,t)||r===0&&Xr(n,i,t)||o===0&&Xr(e,n,i)||a===0&&Xr(e,t,i))}function Xr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jr(n){return n>0?1:n<0?-1:0}function f0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ur(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function p0(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Tu(n,t){const e=hl(n.i,n.x,n.y),i=hl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jc(n,t,e,i){const s=hl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class g0{static triangulate(t,e,i=2){return Qf(t,e,i)}}class Jn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Qc(t),th(i,t);let o=t.length;e.forEach(Qc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,th(i,e[l]);const a=g0.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Qc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function th(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Gl extends Be{constructor(t=new So([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:_0;let y,x=!1,w,T,D,P;m&&(y=m.getSpacedPoints(h),x=!0,f=!1,w=m.computeFrenetFrames(h,!1),T=new C,D=new C,P=new C),f||(p=0,u=0,g=0,_=0);const b=a.extractPoints(c);let S=b.shape;const I=b.holes;if(!Jn.isClockWise(S)){S=S.reverse();for(let ht=0,it=I.length;ht<it;ht++){const st=I[ht];Jn.isClockWise(st)&&(I[ht]=st.reverse())}}function X(ht){const st=10000000000000001e-36;let nt=ht[0];for(let xt=1;xt<=ht.length;xt++){const mt=xt%ht.length,Mt=ht[mt],$t=Mt.x-nt.x,jt=Mt.y-nt.y,A=$t*$t+jt*jt,M=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(nt.x),Math.abs(nt.y)),V=st*M*M;if(A<=V){ht.splice(mt,1),xt--;continue}nt=Mt}}X(S),I.forEach(X);const k=I.length,W=S;for(let ht=0;ht<k;ht++){const it=I[ht];S=S.concat(it)}function $(ht,it,st){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(it,st)}const ft=S.length;function K(ht,it,st){let nt,xt,mt;const Mt=ht.x-it.x,$t=ht.y-it.y,jt=st.x-ht.x,A=st.y-ht.y,M=Mt*Mt+$t*$t,V=Mt*A-$t*jt;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(M),ut=Math.sqrt(jt*jt+A*A),Q=it.x-$t/J,Ot=it.y+Mt/J,U=st.x-A/ut,O=st.y+jt/ut,rt=((U-Q)*A-(O-Ot)*jt)/(Mt*A-$t*jt);nt=Q+Mt*rt-ht.x,xt=Ot+$t*rt-ht.y;const G=nt*nt+xt*xt;if(G<=2)return new ct(nt,xt);mt=Math.sqrt(G/2)}else{let J=!1;Mt>Number.EPSILON?jt>Number.EPSILON&&(J=!0):Mt<-Number.EPSILON?jt<-Number.EPSILON&&(J=!0):Math.sign($t)===Math.sign(A)&&(J=!0),J?(nt=-$t,xt=Mt,mt=Math.sqrt(M)):(nt=Mt,xt=$t,mt=Math.sqrt(M/2))}return new ct(nt/mt,xt/mt)}const pt=[];for(let ht=0,it=W.length,st=it-1,nt=ht+1;ht<it;ht++,st++,nt++)st===it&&(st=0),nt===it&&(nt=0),pt[ht]=K(W[ht],W[st],W[nt]);const Et=[];let Ct,B=pt.concat();for(let ht=0,it=k;ht<it;ht++){const st=I[ht];Ct=[];for(let nt=0,xt=st.length,mt=xt-1,Mt=nt+1;nt<xt;nt++,mt++,Mt++)mt===xt&&(mt=0),Mt===xt&&(Mt=0),Ct[nt]=K(st[nt],st[mt],st[Mt]);Et.push(Ct),B=B.concat(Ct)}let yt;if(p===0)yt=Jn.triangulateShape(W,I);else{const ht=[],it=[];for(let st=0;st<p;st++){const nt=st/p,xt=u*Math.cos(nt*Math.PI/2),mt=g*Math.sin(nt*Math.PI/2)+_;for(let Mt=0,$t=W.length;Mt<$t;Mt++){const jt=$(W[Mt],pt[Mt],mt);Nt(jt.x,jt.y,-xt),nt===0&&ht.push(jt)}for(let Mt=0,$t=k;Mt<$t;Mt++){const jt=I[Mt];Ct=Et[Mt];const A=[];for(let M=0,V=jt.length;M<V;M++){const J=$(jt[M],Ct[M],mt);Nt(J.x,J.y,-xt),nt===0&&A.push(J)}nt===0&&it.push(A)}}yt=Jn.triangulateShape(ht,it)}const bt=yt.length,Dt=g+_;for(let ht=0;ht<ft;ht++){const it=f?$(S[ht],B[ht],Dt):S[ht];x?(D.copy(w.normals[0]).multiplyScalar(it.x),T.copy(w.binormals[0]).multiplyScalar(it.y),P.copy(y[0]).add(D).add(T),Nt(P.x,P.y,P.z)):Nt(it.x,it.y,0)}for(let ht=1;ht<=h;ht++)for(let it=0;it<ft;it++){const st=f?$(S[it],B[it],Dt):S[it];x?(D.copy(w.normals[ht]).multiplyScalar(st.x),T.copy(w.binormals[ht]).multiplyScalar(st.y),P.copy(y[ht]).add(D).add(T),Nt(P.x,P.y,P.z)):Nt(st.x,st.y,d/h*ht)}for(let ht=p-1;ht>=0;ht--){const it=ht/p,st=u*Math.cos(it*Math.PI/2),nt=g*Math.sin(it*Math.PI/2)+_;for(let xt=0,mt=W.length;xt<mt;xt++){const Mt=$(W[xt],pt[xt],nt);Nt(Mt.x,Mt.y,d+st)}for(let xt=0,mt=I.length;xt<mt;xt++){const Mt=I[xt];Ct=Et[xt];for(let $t=0,jt=Mt.length;$t<jt;$t++){const A=$(Mt[$t],Ct[$t],nt);x?Nt(A.x,A.y+y[h-1].y,y[h-1].x+st):Nt(A.x,A.y,d+st)}}}j(),tt();function j(){const ht=s.length/3;if(f){let it=0,st=ft*it;for(let nt=0;nt<bt;nt++){const xt=yt[nt];Lt(xt[2]+st,xt[1]+st,xt[0]+st)}it=h+p*2,st=ft*it;for(let nt=0;nt<bt;nt++){const xt=yt[nt];Lt(xt[0]+st,xt[1]+st,xt[2]+st)}}else{for(let it=0;it<bt;it++){const st=yt[it];Lt(st[2],st[1],st[0])}for(let it=0;it<bt;it++){const st=yt[it];Lt(st[0]+ft*h,st[1]+ft*h,st[2]+ft*h)}}i.addGroup(ht,s.length/3-ht,0)}function tt(){const ht=s.length/3;let it=0;Tt(W,it),it+=W.length;for(let st=0,nt=I.length;st<nt;st++){const xt=I[st];Tt(xt,it),it+=xt.length}i.addGroup(ht,s.length/3-ht,1)}function Tt(ht,it){let st=ht.length;for(;--st>=0;){const nt=st;let xt=st-1;xt<0&&(xt=ht.length-1);for(let mt=0,Mt=h+p*2;mt<Mt;mt++){const $t=ft*mt,jt=ft*(mt+1),A=it+nt+$t,M=it+xt+$t,V=it+xt+jt,J=it+nt+jt;te(A,M,V,J)}}}function Nt(ht,it,st){l.push(ht),l.push(it),l.push(st)}function Lt(ht,it,st){ce(ht),ce(it),ce(st);const nt=s.length/3,xt=v.generateTopUV(i,s,nt-3,nt-2,nt-1);L(xt[0]),L(xt[1]),L(xt[2])}function te(ht,it,st,nt){ce(ht),ce(it),ce(nt),ce(it),ce(st),ce(nt);const xt=s.length/3,mt=v.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);L(mt[0]),L(mt[1]),L(mt[3]),L(mt[1]),L(mt[2]),L(mt[3])}function ce(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function L(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return v0(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fo[s.type]().fromJSON(s)),new Gl(i,t.options)}}const _0={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-d),new ct(f,1-g),new ct(_,1-m)]:[new ct(a,1-l),new ct(h,1-d),new ct(u,1-g),new ct(p,1-m)]}};function v0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wl extends zl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wl(t.radius,t.detail)}}class Xl extends Be{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new C,f=new ct,u=new C,g=new C,_=new C;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=e;v++){const y=i+v*h*s,x=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*x,d.y=t[T].y,d.z=t[T].x*w,o.push(d.x,d.y,d.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);const D=l[3*T+0]*x,P=l[3*T+1],b=l[3*T+0]*w;c.push(D,P,b)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const x=y+v*t.length,w=x,T=x+t.length,D=x+t.length+1,P=x+1;r.push(w,T,P),r.push(D,P,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.points,t.segments,t.phiStart,t.phiLength)}}class fn extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const v=m*f-o;for(let y=0;y<c;y++){const x=y*d-r;g.push(x,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const y=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),T=v+1+c*m;u.push(y,x,T),u.push(x,w,T)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class jl extends Be{constructor(t=new So([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const g=f.holes;Jn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Jn.isClockWise(v)===!0&&(g[p]=v.reverse())}const _=Jn.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){const v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){const v=_[p],y=v[0]+d,x=v[1]+d,w=v[2]+d;i.push(y,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return x0(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new jl(i,t.curveSegments)}}function x0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class bo extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new C,f=new C,u=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const v=[],y=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const T=w/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(T+x,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const y=h[m][v+1],x=h[m][v],w=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&u.push(y,x,T),(m!==i-1||l<Math.PI)&&u.push(x,w,T)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ql extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new C,d=new C,f=new C;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const _=g/s*r,p=u/i*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,v=(s+1)*u+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yl extends Be{constructor(t=new Mu(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new ct;let h=new C;const d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),m()}function p(y){h=t.getPointAt(y/e,h);const x=o.normals[y],w=o.binormals[y];for(let T=0;T<=s;T++){const D=T/s*Math.PI*2,P=Math.sin(D),b=-Math.cos(D);l.x=b*x.x+P*w.x,l.y=b*x.y+P*w.y,l.z=b*x.z+P*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const w=(s+1)*(y-1)+(x-1),T=(s+1)*y+(x-1),D=(s+1)*y+x,P=(s+1)*(y-1)+x;g.push(w,T,P),g.push(T,D,P)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yl(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class As extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class y0 extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class M0 extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S0 extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class b0{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ul=new b0;class $l{constructor(t){this.manager=t!==void 0?t:ul,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class E0 extends $l{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=rs.get(o);d===void 0&&(d=[],rs.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=lr("img");function l(){h(),e&&e(this);const d=rs.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ra.remove(`image:${t}`);const f=rs.get(this)||[];for(let u=0;u<f.length;u++){const g=f[u];g.onError&&g.onError(d)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ra.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class w0 extends $l{constructor(t){super(t)}load(t,e,i,s){const r=new He,o=new E0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Zl extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class T0 extends Zl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oa=new oe,eh=new C,nh=new C;class Au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ih=new oe,Hs=new C,aa=new C;class A0 extends Au{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Hs),aa.copy(i.position),aa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(aa),i.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),ih.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih,i.coordinateSystem,i.reversedDepth)}}class io extends Zl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new A0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Eo extends fu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class R0 extends Au{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class C0 extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new R0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class P0 extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Kl="\\[\\]\\.:\\/",D0=new RegExp("["+Kl+"]","g"),Jl="[^"+Kl+"]",L0="[^"+Kl.replace("\\.","")+"]",I0=/((?:WC+[\/:])*)/.source.replace("WC",Jl),U0=/(WCOD+)?/.source.replace("WCOD",L0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),F0=new RegExp("^"+I0+U0+N0+O0+"$"),B0=["material","materials","bones","map"];class z0{constructor(t,e,i){const s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class de{constructor(t,e,i){this.path=e,this.parsedPath=i||de.parseTrackName(e),this.node=de.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new de.Composite(t,e,i):new de(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){const e=F0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=de.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}de.Composite=z0;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const sh=new oe;class k0{constructor(t,e,i=0,s=1/0){this.ray=new vo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(t,e=!0,i=[]){return dl(t,this,i,e),i.sort(rh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)dl(t[s],this,i,e);return i.sort(rh),i}}function rh(n,t){return n.distance-t.distance}function dl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)dl(r[o],t,e,!0)}}class oh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class H0 extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ah(n,t,e,i){const s=V0(i);switch(e){case nu:return n*t;case Tl:return n*t/s.components*s.byteLength;case Al:return n*t/s.components*s.byteLength;case su:return n*t*2/s.components*s.byteLength;case Rl:return n*t*2/s.components*s.byteLength;case iu:return n*t*3/s.components*s.byteLength;case An:return n*t*4/s.components*s.byteLength;case Cl:return n*t*4/s.components*s.byteLength;case Qr:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ba:return Math.max(n,16)*Math.max(t,8)/4;case Na:case Fa:return Math.max(n,8)*Math.max(t,8)/2;case za:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*8;case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V0(n){switch(n){case Vn:case Jh:return{byteLength:1,components:1};case nr:case Qh:case Bi:return{byteLength:2,components:1};case El:case wl:return{byteLength:2,components:4};case Ni:case bl:case Fn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);function Ru(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function G0(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fp=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ag=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:j0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:K0,batching_pars_vertex:J0,batching_vertex:Q0,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ep,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Op,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Up,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:$p,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Dm,skinnormal_vertex:Lm,specularmap_fragment:Im,specularmap_pars_fragment:Um,tonemapping_fragment:Nm,tonemapping_pars_fragment:Om,transmission_fragment:Fm,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:jm,cube_vert:qm,cube_frag:Ym,depth_vert:$m,depth_frag:Zm,distanceRGBA_vert:Km,distanceRGBA_frag:Jm,equirect_vert:Qm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:_g,points_frag:vg,shadow_vert:xg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},At={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ye([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ye([At.lights,At.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Nn.physical={uniforms:Ye([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const qr={r:0,b:0,g:0},Ti=new Cn,bg=new oe;function Eg(n,t,e,i,s,r,o){const a=new Gt(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const w=g(y);w===null?m(a,l):w&&w.isColor&&(m(w,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===_o)?(h===void 0&&(h=new Ee(new Mn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ws(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(x.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Ti)),h.material.toneMapped=re.getTransfer(w.colorSpace)!==ue,(d!==w||f!==w.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ee(new fn(2,2),new Pn({name:"BackgroundMaterial",uniforms:ws(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=re.getTransfer(w.colorSpace)!==ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(qr,uu(n)),i.buffers.color.setClear(qr.r,qr.g,qr.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p,dispose:v}}function wg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,I,F,X,k){let W=!1;const $=d(X,F,I);r!==$&&(r=$,c(r.object)),W=u(S,X,F,k),W&&g(S,X,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(S,I,F,X),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,I,F){const X=F.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let W=k[I.id];W===void 0&&(W={},k[I.id]=W);let $=W[X];return $===void 0&&($=f(l()),W[X]=$),$}function f(S){const I=[],F=[],X=[];for(let k=0;k<e;k++)I[k]=0,F[k]=0,X[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:X,object:S,attributes:{},index:null}}function u(S,I,F,X){const k=r.attributes,W=I.attributes;let $=0;const ft=F.getAttributes();for(const K in ft)if(ft[K].location>=0){const Et=k[K];let Ct=W[K];if(Ct===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),Et===void 0||Et.attribute!==Ct||Ct&&Et.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==X}function g(S,I,F,X){const k={},W=I.attributes;let $=0;const ft=F.getAttributes();for(const K in ft)if(ft[K].location>=0){let Et=W[K];Et===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor));const Ct={};Ct.attribute=Et,Et&&Et.data&&(Ct.data=Et.data),k[K]=Ct,$++}r.attributes=k,r.attributesNum=$,r.index=X}function _(){const S=r.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function p(S){m(S,0)}function m(S,I){const F=r.newAttributes,X=r.enabledAttributes,k=r.attributeDivisors;F[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),k[S]!==I&&(n.vertexAttribDivisor(S,I),k[S]=I)}function v(){const S=r.newAttributes,I=r.enabledAttributes;for(let F=0,X=I.length;F<X;F++)I[F]!==S[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function y(S,I,F,X,k,W,$){$===!0?n.vertexAttribIPointer(S,I,F,k,W):n.vertexAttribPointer(S,I,F,X,k,W)}function x(S,I,F,X){_();const k=X.attributes,W=F.getAttributes(),$=I.defaultAttributeValues;for(const ft in W){const K=W[ft];if(K.location>=0){let pt=k[ft];if(pt===void 0&&(ft==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),ft==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){const Et=pt.normalized,Ct=pt.itemSize,B=t.get(pt);if(B===void 0)continue;const yt=B.buffer,bt=B.type,Dt=B.bytesPerElement,j=bt===n.INT||bt===n.UNSIGNED_INT||pt.gpuType===bl;if(pt.isInterleavedBufferAttribute){const tt=pt.data,Tt=tt.stride,Nt=pt.offset;if(tt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<K.locationSize;Lt++)m(K.location+Lt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Lt=0;Lt<K.locationSize;Lt++)p(K.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Lt=0;Lt<K.locationSize;Lt++)y(K.location+Lt,Ct/K.locationSize,bt,Et,Tt*Dt,(Nt+Ct/K.locationSize*Lt)*Dt,j)}else{if(pt.isInstancedBufferAttribute){for(let tt=0;tt<K.locationSize;tt++)m(K.location+tt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let tt=0;tt<K.locationSize;tt++)p(K.location+tt);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let tt=0;tt<K.locationSize;tt++)y(K.location+tt,Ct/K.locationSize,bt,Et,Ct*Dt,Ct/K.locationSize*tt*Dt,j)}}else if($!==void 0){const Et=$[ft];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(K.location,Et);break;case 3:n.vertexAttrib3fv(K.location,Et);break;case 4:n.vertexAttrib4fv(K.location,Et);break;default:n.vertexAttrib1fv(K.location,Et)}}}}v()}function w(){P();for(const S in i){const I=i[S];for(const F in I){const X=I[F];for(const k in X)h(X[k].object),delete X[k];delete I[F]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const F in I){const X=I[F];for(const k in X)h(X[k].object),delete X[k];delete I[F]}delete i[S.id]}function D(S){for(const I in i){const F=i[I];if(F[S.id]===void 0)continue;const X=F[S.id];for(const k in X)h(X[k].object),delete X[k];delete F[S.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Tg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ag(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==An&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const P=D===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Vn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Fn&&!P)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function Rg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new sn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:i,y=v*4;let x=m.clippingState||null;l.value=x,x=h(g,f,y,u);for(let w=0;w!==y;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=u+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(d[y]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Cg(n){let t=new WeakMap;function e(o,a){return a===La?o.mapping=Ss:a===Ia&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===La||a===Ia)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ds=4,lh=[.125,.215,.35,.446,.526,.582],Pi=20,la=new Eo,ch=new Gt;let ca=null,ha=0,ua=0,da=!1;const Ri=(1+Math.sqrt(5))/2,os=1/Ri,hh=[new C(-Ri,os,0),new C(Ri,os,0),new C(-os,0,Ri),new C(os,0,Ri),new C(0,Ri,-os),new C(0,Ri,os),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Pg=new C;class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Pg}=r;ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,ha,ua),this._renderer.xr.enabled=da,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Bi,format:An,colorSpace:Es,depthBuffer:!1},s=uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(r)),this._blurMaterial=Lg(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,i,s,r){const l=new nn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(ch),d.toneMapping=pi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new xo({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new Ee(new Mn,_);let m=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,m=!0):(_.color.copy(ch),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const w=this._cubeSize;Yr(s,x*w,y>2?w:0,w,w),d.setRenderTarget(s),m&&d.render(p,l),d.render(t,l)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,la)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hh[(s-r-1)%hh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ee(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Pi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Pi;p>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const m=[];let v=0;for(let D=0;D<Pi;++D){const P=D/_,b=Math.exp(-P*P/2);m.push(b),D===0?v+=b:D<p&&(v+=2*b)}for(let D=0;D<m.length;D++)m[D]=m[D]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[s],w=3*x*(s>y-ds?s-y+ds:0),T=4*(this._cubeSize-x);Yr(e,w,T,3*x,2*x),l.setRenderTarget(e),l.render(d,la)}}function Dg(n){const t=[],e=[],i=[];let s=n;const r=n-ds+1+lh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ds?l=lh[o-n+ds-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*u),y=new Float32Array(p*g*u),x=new Float32Array(m*g*u);for(let T=0;T<u;T++){const D=T%3*2/3-1,P=T>2?0:-1,b=[D,P,0,D+2/3,P,0,D+2/3,P+1,0,D,P,0,D+2/3,P+1,0,D,P+1,0];v.set(b,_*g*T),y.set(f,p*g*T);const S=[T,T,T,T,T,T];x.set(S,m*g*T)}const w=new Be;w.setAttribute("position",new yn(v,_)),w.setAttribute("uv",new yn(y,p)),w.setAttribute("faceIndex",new yn(x,m)),t.push(w),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uh(n,t,e){const i=new ni(n,t,e);return i.texture.mapping=_o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lg(n,t,e){const i=new Float32Array(Pi),s=new C(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function dh(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function fh(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Ig(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===La||l===Ia,h=l===Ss||l===bs;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new fl(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new fl(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ug(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ng(n,t,e,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const v=u.array;_=u.version;for(let y=0,x=v.length;y<x;y+=3){const w=v[y+0],T=v[y+1],D=v[y+2];f.push(w,T,T,D,D,w)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const w=y+0,T=y+1,D=y+2;f.push(w,T,T,D,D,w)}}else return;const p=new(ou(f)?hu:cu)(f,1);p.version=_;const m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Og(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,f*o,g),e.update(u,i,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];e.update(p,i,1)}function d(f,u,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,u[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=u[v]*_[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Fg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,t,e){const i=new WeakMap,s=new le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let b=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;u===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*w*4*d),D=new au(T,x,w,d);D.type=Fn,D.needsUpdate=!0;const P=y*4;for(let S=0;S<d;S++){const I=p[S],F=m[S],X=v[S],k=x*w*4*S;for(let W=0;W<I.count;W++){const $=W*P;u===!0&&(s.fromBufferAttribute(I,W),T[k+$+0]=s.x,T[k+$+1]=s.y,T[k+$+2]=s.z,T[k+$+3]=0),g===!0&&(s.fromBufferAttribute(F,W),T[k+$+4]=s.x,T[k+$+5]=s.y,T[k+$+6]=s.z,T[k+$+7]=0),_===!0&&(s.fromBufferAttribute(X,W),T[k+$+8]=s.x,T[k+$+9]=s.y,T[k+$+10]=s.z,T[k+$+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new ct(x,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function zg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Cu=new He,ph=new Fl(1,1),Pu=new au,Du=new gf,Lu=new pu,mh=[],gh=[],_h=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function Ds(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=gh[t];e===void 0&&(e=new Int32Array(t),gh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function Gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function Wg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,i))return;xh.set(i),n.uniformMatrix2fv(this.addr,!1,xh),Fe(e,i)}}function Xg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,i))return;vh.set(i),n.uniformMatrix3fv(this.addr,!1,vh),Fe(e,i)}}function jg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,i))return;_h.set(i),n.uniformMatrix4fv(this.addr,!1,_h),Fe(e,i)}}function qg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function Zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function Kg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function e1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=ru,r=ph):r=Cu,e.setTexture2D(t||r,s)}function n1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Du,s)}function i1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Lu,s)}function s1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pu,s)}function r1(n){switch(n){case 5126:return kg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return jg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return Jg;case 36295:return Qg;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function o1(n,t){n.uniform1fv(this.addr,t)}function a1(n,t){const e=Ds(t,this.size,2);n.uniform2fv(this.addr,e)}function l1(n,t){const e=Ds(t,this.size,3);n.uniform3fv(this.addr,e)}function c1(n,t){const e=Ds(t,this.size,4);n.uniform4fv(this.addr,e)}function h1(n,t){const e=Ds(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u1(n,t){const e=Ds(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function d1(n,t){const e=Ds(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f1(n,t){n.uniform1iv(this.addr,t)}function p1(n,t){n.uniform2iv(this.addr,t)}function m1(n,t){n.uniform3iv(this.addr,t)}function g1(n,t){n.uniform4iv(this.addr,t)}function _1(n,t){n.uniform1uiv(this.addr,t)}function v1(n,t){n.uniform2uiv(this.addr,t)}function x1(n,t){n.uniform3uiv(this.addr,t)}function y1(n,t){n.uniform4uiv(this.addr,t)}function M1(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cu,r[o])}function S1(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Du,r[o])}function b1(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lu,r[o])}function E1(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function w1(n){switch(n){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return v1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return E1}}class T1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r1(e.type)}}class A1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}}class R1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function yh(n,t){n.seq.push(t),n.map[t.id]=t}function C1(n,t,e){const i=n.name,s=i.length;for(fa.lastIndex=0;;){const r=fa.exec(i),o=fa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yh(e,c===void 0?new T1(a,n,t):new A1(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new R1(a),yh(e,d)),e=d}}}class so{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);C1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Mh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const P1=37297;let D1=0;function L1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Sh=new Kt;function I1(n){re._getMatrix(Sh,re.workingColorSpace,n);const t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case lo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L1(n.getShaderSource(t),a)}else return r}function U1(n,t){const e=I1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N1(n,t){let e;switch(t){case Cd:e="Linear";break;case Pd:e="Reinhard";break;case Dd:e="Cineon";break;case Zh:e="ACESFilmic";break;case Id:e="AgX";break;case Ud:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new C;function O1(){re.getLuminanceCoefficients($r);const n=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function B1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qs(n){return n!==""}function Eh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(k1,V1)}const H1=new Map;function V1(n,t){let e=Qt[t];if(e===void 0){const i=H1.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(n){return n.replace(G1,W1)}function W1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Y1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function $1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Z1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=X1(e),c=j1(e),h=q1(e),d=Y1(e),f=$1(e),u=F1(e),g=B1(r),_=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(p=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==pi?N1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,U1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=pl(o),o=Eh(o,e),o=wh(o,e),a=pl(a),a=Eh(a,e),a=wh(a,e),o=Th(o),a=Th(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+o,x=v+m+a,w=Mh(s,s.VERTEX_SHADER,y),T=Mh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(I){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(T)||"",W=F.trim(),$=X.trim(),ft=k.trim();let K=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,T);else{const Et=bh(s,w,"vertex"),Ct=bh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+Et+`
`+Ct)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):($===""||ft==="")&&(pt=!1);pt&&(I.diagnostics={runnable:K,programLog:W,vertexShader:{log:$,prefix:p},fragmentShader:{log:ft,prefix:m}})}s.deleteShader(w),s.deleteShader(T),P=new so(s,_),b=z1(s,_)}let P;this.getUniforms=function(){return P===void 0&&D(this),P};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,P1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}let K1=0;class J1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Q1(t),e.set(t,i)),i}}class Q1{constructor(t){this.id=K1++,this.code=t,this.usedTimes=0}}function t_(n,t,e,i,s,r,o){const a=new Il,l=new J1,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,I,F,X){const k=F.fog,W=X.geometry,$=b.isMeshStandardMaterial?F.environment:null,ft=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),K=ft&&ft.mapping===_o?ft.image.height:null,pt=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=Et!==void 0?Et.length:0;let B=0;W.morphAttributes.position!==void 0&&(B=1),W.morphAttributes.normal!==void 0&&(B=2),W.morphAttributes.color!==void 0&&(B=3);let yt,bt,Dt,j;if(pt){const ae=Nn[pt];yt=ae.vertexShader,bt=ae.fragmentShader}else yt=b.vertexShader,bt=b.fragmentShader,l.update(b),Dt=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);const tt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Nt=X.isInstancedMesh===!0,Lt=X.isBatchedMesh===!0,te=!!b.map,ce=!!b.matcap,L=!!ft,ht=!!b.aoMap,it=!!b.lightMap,st=!!b.bumpMap,nt=!!b.normalMap,xt=!!b.displacementMap,mt=!!b.emissiveMap,Mt=!!b.metalnessMap,$t=!!b.roughnessMap,jt=b.anisotropy>0,A=b.clearcoat>0,M=b.dispersion>0,V=b.iridescence>0,J=b.sheen>0,ut=b.transmission>0,Q=jt&&!!b.anisotropyMap,Ot=A&&!!b.clearcoatMap,U=A&&!!b.clearcoatNormalMap,O=A&&!!b.clearcoatRoughnessMap,rt=V&&!!b.iridescenceMap,G=V&&!!b.iridescenceThicknessMap,q=J&&!!b.sheenColorMap,dt=J&&!!b.sheenRoughnessMap,ot=!!b.specularMap,lt=!!b.specularColorMap,zt=!!b.specularIntensityMap,N=ut&&!!b.transmissionMap,gt=ut&&!!b.thicknessMap,St=!!b.gradientMap,It=!!b.alphaMap,_t=b.alphaTest>0,at=!!b.alphaHash,Bt=!!b.extensions;let Zt=pi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const ve={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:yt,fragmentShader:bt,defines:b.defines,customVertexShaderID:Dt,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Lt,batchingColor:Lt&&X._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&X.instanceColor!==null,instancingMorph:Nt&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Es,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:ce,envMap:L,envMapMode:L&&ft.mapping,envMapCubeUVHeight:K,aoMap:ht,lightMap:it,bumpMap:st,normalMap:nt,displacementMap:f&&xt,emissiveMap:mt,normalMapObjectSpace:nt&&b.normalMapType===Bd,normalMapTangentSpace:nt&&b.normalMapType===Pl,metalnessMap:Mt,roughnessMap:$t,anisotropy:jt,anisotropyMap:Q,clearcoat:A,clearcoatMap:Ot,clearcoatNormalMap:U,clearcoatRoughnessMap:O,dispersion:M,iridescence:V,iridescenceMap:rt,iridescenceThicknessMap:G,sheen:J,sheenColorMap:q,sheenRoughnessMap:dt,specularMap:ot,specularColorMap:lt,specularIntensityMap:zt,transmission:ut,transmissionMap:N,thicknessMap:gt,gradientMap:St,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:It,alphaTest:_t,alphaHash:at,combine:b.combine,mapUv:te&&_(b.map.channel),aoMapUv:ht&&_(b.aoMap.channel),lightMapUv:it&&_(b.lightMap.channel),bumpMapUv:st&&_(b.bumpMap.channel),normalMapUv:nt&&_(b.normalMap.channel),displacementMapUv:xt&&_(b.displacementMap.channel),emissiveMapUv:mt&&_(b.emissiveMap.channel),metalnessMapUv:Mt&&_(b.metalnessMap.channel),roughnessMapUv:$t&&_(b.roughnessMap.channel),anisotropyMapUv:Q&&_(b.anisotropyMap.channel),clearcoatMapUv:Ot&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:U&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:G&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:q&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:dt&&_(b.sheenRoughnessMap.channel),specularMapUv:ot&&_(b.specularMap.channel),specularColorMapUv:lt&&_(b.specularColorMap.channel),specularIntensityMapUv:zt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:gt&&_(b.thicknessMap.channel),alphaMapUv:It&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(nt||jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!W.attributes.uv&&(te||It),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:X.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:mt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let I;if(S){const F=Nn[S];I=du.clone(F.uniforms)}else I=b.uniforms;return I}function w(b,S){let I;for(let F=0,X=h.length;F<X;F++){const k=h[F];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Z1(n,S,b,r),h.push(I)),I}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function D(b){l.remove(b)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:P}}function e_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function n_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ch(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,g,_,p){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,f,u,g,_,p){const m=o(d,f,u,g,_,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function l(d,f,u,g,_,p){const m=o(d,f,u,g,_,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,f){e.length>1&&e.sort(d||n_),i.length>1&&i.sort(f||Rh),s.length>1&&s.sort(f||Rh)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function i_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ch,n.set(i,[o])):s>=r.length?(o=new Ch,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function s_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Gt};break;case"SpotLight":e={position:new C,direction:new C,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function r_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let o_=0;function a_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function l_(n){const t=new s_,e=r_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const s=new C,r=new oe,o=new oe;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,_=0,p=0,m=0,v=0,y=0,x=0,w=0,T=0,D=0;c.sort(a_);for(let b=0,S=c.length;b<S;b++){const I=c[b],F=I.color,X=I.intensity,k=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*X,d+=F.g*X,f+=F.b*X;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],X);D++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ft=I.shadow,K=e.get(I);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=I.shadow.matrix,v++}i.directional[u]=$,u++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(F).multiplyScalar(X),$.distance=k,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[_]=$;const ft=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,ft.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=ft.matrix,I.castShadow){const K=e.get(I);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=W,x++}_++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(F).multiplyScalar(X),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=$,p++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const ft=I.shadow,K=e.get(I);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,K.shadowCameraNear=ft.camera.near,K.shadowCameraFar=ft.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(X),$.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[m]=$,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==D)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=D,P.directionalLength=u,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=D,i.version=o_++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Ph(n){const t=new l_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function c_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ph(n),t.set(s,[a])):r>=o.length?(a=new Ph(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d_(n,t,e){let i=new Ol;const s=new ct,r=new ct,o=new le,a=new M0({depthPacking:Fd}),l=new S0,c={},h=e.maxTextureSize,d={[gi]:Xe,[Xe]:gi,[Ke]:Ke},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ee(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let m=this.type;this.render=function(T,D,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const X=m!==Kn&&this.type===Kn,k=m===Kn&&this.type!==Kn;for(let W=0,$=T.length;W<$;W++){const ft=T[W],K=ft.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const pt=K.getFrameExtents();if(s.multiply(pt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,K.mapSize.y=r.y)),K.map===null||X===!0||k===!0){const Ct=this.type!==Kn?{minFilter:dn,magFilter:dn}:{};K.map!==null&&K.map.dispose(),K.map=new ni(s.x,s.y,Ct),K.map.texture.name=ft.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();const Et=K.getViewportCount();for(let Ct=0;Ct<Et;Ct++){const B=K.getViewport(Ct);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o),K.updateMatrices(ft,Ct),i=K.getFrustum(),x(D,P,K.camera,ft,this.type)}K.isPointLightShadow!==!0&&this.type===Kn&&v(K,P),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,I)};function v(T,D){const P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(D,null,P,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(D,null,P,u,_,null)}function y(T,D,P,b){let S=null;const I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const F=S.uuid,X=D.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let W=k[X];W===void 0&&(W=S.clone(),k[X]=W,D.addEventListener("dispose",w)),S=W}if(S.visible=D.visible,S.wireframe=D.wireframe,b===Kn?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:d[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=P}return S}function x(T,D,P,b,S){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Kn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const X=t.update(T),k=T.material;if(Array.isArray(k)){const W=X.groups;for(let $=0,ft=W.length;$<ft;$++){const K=W[$],pt=k[K.materialIndex];if(pt&&pt.visible){const Et=y(T,pt,b,S);T.onBeforeShadow(n,T,D,P,X,Et,K),n.renderBufferDirect(P,null,X,Et,T,K),T.onAfterShadow(n,T,D,P,X,Et,K)}}}else if(k.visible){const W=y(T,k,b,S);T.onBeforeShadow(n,T,D,P,X,W,null),n.renderBufferDirect(P,null,X,W,T,null),T.onAfterShadow(n,T,D,P,X,W,null)}}const F=T.children;for(let X=0,k=F.length;X<k;X++)x(F[X],D,P,b,S)}function w(T){T.target.removeEventListener("dispose",w);for(const P in c){const b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const f_={[wa]:Ta,[Aa]:Pa,[Ra]:Da,[Ms]:Ca,[Ta]:wa,[Pa]:Aa,[Da]:Ra,[Ca]:Ms};function p_(n,t){function e(){let N=!1;const gt=new le;let St=null;const It=new le(0,0,0,0);return{setMask:function(_t){St!==_t&&!N&&(n.colorMask(_t,_t,_t,_t),St=_t)},setLocked:function(_t){N=_t},setClear:function(_t,at,Bt,Zt,ve){ve===!0&&(_t*=Zt,at*=Zt,Bt*=Zt),gt.set(_t,at,Bt,Zt),It.equals(gt)===!1&&(n.clearColor(_t,at,Bt,Zt),It.copy(gt))},reset:function(){N=!1,St=null,It.set(-1,0,0,0)}}}function i(){let N=!1,gt=!1,St=null,It=null,_t=null;return{setReversed:function(at){if(gt!==at){const Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),gt=at;const Zt=_t;_t=null,this.setClear(Zt)}},getReversed:function(){return gt},setTest:function(at){at?tt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(at){St!==at&&!N&&(n.depthMask(at),St=at)},setFunc:function(at){if(gt&&(at=f_[at]),It!==at){switch(at){case wa:n.depthFunc(n.NEVER);break;case Ta:n.depthFunc(n.ALWAYS);break;case Aa:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Ca:n.depthFunc(n.GEQUAL);break;case Pa:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=at}},setLocked:function(at){N=at},setClear:function(at){_t!==at&&(gt&&(at=1-at),n.clearDepth(at),_t=at)},reset:function(){N=!1,St=null,It=null,_t=null,gt=!1}}}function s(){let N=!1,gt=null,St=null,It=null,_t=null,at=null,Bt=null,Zt=null,ve=null;return{setTest:function(ae){N||(ae?tt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!N&&(n.stencilMask(ae),gt=ae)},setFunc:function(ae,Wn,In){(St!==ae||It!==Wn||_t!==In)&&(n.stencilFunc(ae,Wn,In),St=ae,It=Wn,_t=In)},setOp:function(ae,Wn,In){(at!==ae||Bt!==Wn||Zt!==In)&&(n.stencilOp(ae,Wn,In),at=ae,Bt=Wn,Zt=In)},setLocked:function(ae){N=ae},setClear:function(ae){ve!==ae&&(n.clearStencil(ae),ve=ae)},reset:function(){N=!1,gt=null,St=null,It=null,_t=null,at=null,Bt=null,Zt=null,ve=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,w=null,T=null,D=new Gt(0,0,0),P=0,b=!1,S=null,I=null,F=null,X=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ft=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=ft>=1):K.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=ft>=2);let pt=null,Et={};const Ct=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),yt=new le().fromArray(Ct),bt=new le().fromArray(B);function Dt(N,gt,St,It){const _t=new Uint8Array(4),at=n.createTexture();n.bindTexture(N,at),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<St;Bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(gt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return at}const j={};j[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Ms),st(!1),nt(vc),tt(n.CULL_FACE),ht(ti);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Tt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Nt(N,gt){return d[N]!==gt?(n.bindFramebuffer(N,gt),d[N]=gt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=gt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Lt(N,gt){let St=u,It=!1;if(N){St=f.get(gt),St===void 0&&(St=[],f.set(gt,St));const _t=N.textures;if(St.length!==_t.length||St[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Bt=_t.length;at<Bt;at++)St[at]=n.COLOR_ATTACHMENT0+at;St.length=_t.length,It=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,It=!0);It&&n.drawBuffers(St)}function te(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ce={[Ci]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};ce[dd]=n.MIN,ce[fd]=n.MAX;const L={[pd]:n.ZERO,[md]:n.ONE,[gd]:n.SRC_COLOR,[ba]:n.SRC_ALPHA,[Sd]:n.SRC_ALPHA_SATURATE,[yd]:n.DST_COLOR,[vd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[Md]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(N,gt,St,It,_t,at,Bt,Zt,ve,ae){if(N===ti){_===!0&&(Tt(n.BLEND),_=!1);return}if(_===!1&&(tt(n.BLEND),_=!0),N!==cd){if(N!==p||ae!==b){if((m!==Ci||x!==Ci)&&(n.blendEquation(n.FUNC_ADD),m=Ci,x=Ci),ae)switch(N){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,w=null,T=null,D.set(0,0,0),P=0,p=N,b=ae}return}_t=_t||gt,at=at||St,Bt=Bt||It,(gt!==m||_t!==x)&&(n.blendEquationSeparate(ce[gt],ce[_t]),m=gt,x=_t),(St!==v||It!==y||at!==w||Bt!==T)&&(n.blendFuncSeparate(L[St],L[It],L[at],L[Bt]),v=St,y=It,w=at,T=Bt),(Zt.equals(D)===!1||ve!==P)&&(n.blendColor(Zt.r,Zt.g,Zt.b,ve),D.copy(Zt),P=ve),p=N,b=!1}function it(N,gt){N.side===Ke?Tt(n.CULL_FACE):tt(n.CULL_FACE);let St=N.side===Xe;gt&&(St=!St),st(St),N.blending===_s&&N.transparent===!1?ht(ti):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const It=N.stencilWrite;a.setTest(It),It&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function nt(N){N!==ad?(tt(n.CULL_FACE),N!==I&&(N===vc?n.cullFace(n.BACK):N===ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),I=N}function xt(N){N!==F&&($&&n.lineWidth(N),F=N)}function mt(N,gt,St){N?(tt(n.POLYGON_OFFSET_FILL),(X!==gt||k!==St)&&(n.polygonOffset(gt,St),X=gt,k=St)):Tt(n.POLYGON_OFFSET_FILL)}function Mt(N){N?tt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function $t(N){N===void 0&&(N=n.TEXTURE0+W-1),pt!==N&&(n.activeTexture(N),pt=N)}function jt(N,gt,St){St===void 0&&(pt===null?St=n.TEXTURE0+W-1:St=pt);let It=Et[St];It===void 0&&(It={type:void 0,texture:void 0},Et[St]=It),(It.type!==N||It.texture!==gt)&&(pt!==St&&(n.activeTexture(St),pt=St),n.bindTexture(N,gt||j[N]),It.type=N,It.texture=gt)}function A(){const N=Et[pt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(N){yt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),yt.copy(N))}function dt(N){bt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),bt.copy(N))}function ot(N,gt){let St=c.get(gt);St===void 0&&(St=new WeakMap,c.set(gt,St));let It=St.get(N);It===void 0&&(It=n.getUniformBlockIndex(gt,N.name),St.set(N,It))}function lt(N,gt){const It=c.get(gt).get(N);l.get(gt)!==It&&(n.uniformBlockBinding(gt,It,N.__bindingPointIndex),l.set(gt,It))}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pt=null,Et={},d={},f=new WeakMap,u=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,w=null,T=null,D=new Gt(0,0,0),P=0,b=!1,S=null,I=null,F=null,X=null,k=null,yt.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Tt,bindFramebuffer:Nt,drawBuffers:Lt,useProgram:te,setBlending:ht,setMaterial:it,setFlipSided:st,setCullFace:nt,setLineWidth:xt,setPolygonOffset:mt,setScissorTest:Mt,activeTexture:$t,bindTexture:jt,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:rt,texImage3D:G,updateUBOMapping:ot,uniformBlockBinding:lt,texStorage2D:U,texStorage3D:O,texSubImage2D:J,texSubImage3D:ut,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ot,scissor:q,viewport:dt,reset:zt}}function m_(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return u?new OffscreenCanvas(A,M):lr("canvas")}function _(A,M,V){let J=1;const ut=jt(A);if((ut.width>V||ut.height>V)&&(J=V/Math.max(ut.width,ut.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(J*ut.width),Ot=Math.floor(J*ut.height);d===void 0&&(d=g(Q,Ot));const U=M?g(Q,Ot):d;return U.width=Q,U.height=Ot,U.getContext("2d").drawImage(A,0,0,Q,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Q+"x"+Ot+")."),U}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,M,V,J,ut=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=M;if(M===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),M===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){const Ot=ut?lo:re.getTransfer(J);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Ot===ue?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,M){let V;return A?M===null||M===Ni||M===ir?V=n.DEPTH24_STENCIL8:M===Fn?V=n.DEPTH32F_STENCIL8:M===nr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===ir?V=n.DEPTH_COMPONENT24:M===Fn?V=n.DEPTH_COMPONENT32F:M===nr&&(V=n.DEPTH_COMPONENT16),V}function w(A,M){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function D(A){const M=A.target;M.removeEventListener("dispose",D),S(M)}function P(A){const M=i.get(A);if(M.__webglInit===void 0)return;const V=A.source,J=f.get(V);if(J){const ut=J[M.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(A),Object.keys(J).length===0&&f.delete(V)}i.remove(A)}function b(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const V=A.source,J=f.get(V);delete J[M.__cacheKey],o.memory.textures--}function S(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ut=0;ut<M.__webglFramebuffer[J].length;ut++)n.deleteFramebuffer(M.__webglFramebuffer[J][ut]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=A.textures;for(let J=0,ut=V.length;J<ut;J++){const Q=i.get(V[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(A)}let I=0;function F(){I=0}function X(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function k(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){const V=i.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,A,M);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function $(A,M){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){j(V,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function ft(A,M){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){j(V,A,M);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function K(A,M){const V=i.get(A);if(A.version>0&&V.__version!==A.version){tt(V,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}const pt={[er]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},Et={[dn]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Ct={[zd]:n.NEVER,[Xd]:n.ALWAYS,[kd]:n.LESS,[ru]:n.LEQUAL,[Hd]:n.EQUAL,[Wd]:n.GEQUAL,[Vd]:n.GREATER,[Gd]:n.NOTEQUAL};function B(A,M){if(M.type===Fn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===On||M.magFilter===Do||M.magFilter===yr||M.magFilter===Li||M.minFilter===On||M.minFilter===Do||M.minFilter===yr||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,pt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,pt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,pt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Et[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Et[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==yr&&M.minFilter!==Li||M.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function yt(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const J=M.source;let ut=f.get(J);ut===void 0&&(ut={},f.set(J,ut));const Q=k(M);if(Q!==A.__cacheKey){ut[Q]===void 0&&(ut[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ut[Q].usedTimes++;const Ot=ut[A.__cacheKey];Ot!==void 0&&(ut[A.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(M)),A.__cacheKey=Q,A.__webglTexture=ut[Q].texture}return V}function bt(A,M,V){return Math.floor(Math.floor(A/V)/M)}function Dt(A,M,V,J){const Q=A.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,J,M.data);else{Q.sort((G,q)=>G.start-q.start);let Ot=0;for(let G=1;G<Q.length;G++){const q=Q[Ot],dt=Q[G],ot=q.start+q.count,lt=bt(dt.start,M.width,4),zt=bt(q.start,M.width,4);dt.start<=ot+1&&lt===zt&&bt(dt.start+dt.count-1,M.width,4)===lt?q.count=Math.max(q.count,dt.start+dt.count-q.start):(++Ot,Q[Ot]=dt)}Q.length=Ot+1;const U=n.getParameter(n.UNPACK_ROW_LENGTH),O=n.getParameter(n.UNPACK_SKIP_PIXELS),rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let G=0,q=Q.length;G<q;G++){const dt=Q[G],ot=Math.floor(dt.start/4),lt=Math.ceil(dt.count/4),zt=ot%M.width,N=Math.floor(ot/M.width),gt=lt,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,zt,N,gt,St,V,J,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,U),n.pixelStorei(n.UNPACK_SKIP_PIXELS,O),n.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function j(A,M,V){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);const ut=yt(A,M),Q=M.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+V);const Ot=i.get(Q);if(Q.version!==Ot.__version||ut===!0){e.activeTexture(n.TEXTURE0+V);const U=re.getPrimaries(re.workingColorSpace),O=M.colorSpace===di?null:re.getPrimaries(M.colorSpace),rt=M.colorSpace===di||U===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let G=_(M.image,!1,s.maxTextureSize);G=$t(M,G);const q=r.convert(M.format,M.colorSpace),dt=r.convert(M.type);let ot=y(M.internalFormat,q,dt,M.colorSpace,M.isVideoTexture);B(J,M);let lt;const zt=M.mipmaps,N=M.isVideoTexture!==!0,gt=Ot.__version===void 0||ut===!0,St=Q.dataReady,It=w(M,G);if(M.isDepthTexture)ot=x(M.format===rr,M.type),gt&&(N?e.texStorage2D(n.TEXTURE_2D,1,ot,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,ot,G.width,G.height,0,q,dt,null));else if(M.isDataTexture)if(zt.length>0){N&&gt&&e.texStorage2D(n.TEXTURE_2D,It,ot,zt[0].width,zt[0].height);for(let _t=0,at=zt.length;_t<at;_t++)lt=zt[_t],N?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,lt.width,lt.height,q,dt,lt.data):e.texImage2D(n.TEXTURE_2D,_t,ot,lt.width,lt.height,0,q,dt,lt.data);M.generateMipmaps=!1}else N?(gt&&e.texStorage2D(n.TEXTURE_2D,It,ot,G.width,G.height),St&&Dt(M,G,q,dt)):e.texImage2D(n.TEXTURE_2D,0,ot,G.width,G.height,0,q,dt,G.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,ot,zt[0].width,zt[0].height,G.depth);for(let _t=0,at=zt.length;_t<at;_t++)if(lt=zt[_t],M.format!==An)if(q!==null)if(N){if(St)if(M.layerUpdates.size>0){const Bt=ah(lt.width,lt.height,M.format,M.type);for(const Zt of M.layerUpdates){const ve=lt.data.subarray(Zt*Bt/lt.data.BYTES_PER_ELEMENT,(Zt+1)*Bt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,Zt,lt.width,lt.height,1,q,ve)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,G.depth,q,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,ot,lt.width,lt.height,G.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,G.depth,q,dt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,ot,lt.width,lt.height,G.depth,0,q,dt,lt.data)}else{N&&gt&&e.texStorage2D(n.TEXTURE_2D,It,ot,zt[0].width,zt[0].height);for(let _t=0,at=zt.length;_t<at;_t++)lt=zt[_t],M.format!==An?q!==null?N?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,lt.width,lt.height,q,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,ot,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,lt.width,lt.height,q,dt,lt.data):e.texImage2D(n.TEXTURE_2D,_t,ot,lt.width,lt.height,0,q,dt,lt.data)}else if(M.isDataArrayTexture)if(N){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,ot,G.width,G.height,G.depth),St)if(M.layerUpdates.size>0){const _t=ah(G.width,G.height,M.format,M.type);for(const at of M.layerUpdates){const Bt=G.data.subarray(at*_t/G.data.BYTES_PER_ELEMENT,(at+1)*_t/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,G.width,G.height,1,q,dt,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,q,dt,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,G.width,G.height,G.depth,0,q,dt,G.data);else if(M.isData3DTexture)N?(gt&&e.texStorage3D(n.TEXTURE_3D,It,ot,G.width,G.height,G.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,q,dt,G.data)):e.texImage3D(n.TEXTURE_3D,0,ot,G.width,G.height,G.depth,0,q,dt,G.data);else if(M.isFramebufferTexture){if(gt)if(N)e.texStorage2D(n.TEXTURE_2D,It,ot,G.width,G.height);else{let _t=G.width,at=G.height;for(let Bt=0;Bt<It;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,ot,_t,at,0,q,dt,null),_t>>=1,at>>=1}}else if(zt.length>0){if(N&&gt){const _t=jt(zt[0]);e.texStorage2D(n.TEXTURE_2D,It,ot,_t.width,_t.height)}for(let _t=0,at=zt.length;_t<at;_t++)lt=zt[_t],N?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,q,dt,lt):e.texImage2D(n.TEXTURE_2D,_t,ot,q,dt,lt);M.generateMipmaps=!1}else if(N){if(gt){const _t=jt(G);e.texStorage2D(n.TEXTURE_2D,It,ot,_t.width,_t.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,q,dt,G)}else e.texImage2D(n.TEXTURE_2D,0,ot,q,dt,G);p(M)&&m(J),Ot.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function tt(A,M,V){if(M.image.length!==6)return;const J=yt(A,M),ut=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);const Q=i.get(ut);if(ut.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+V);const Ot=re.getPrimaries(re.workingColorSpace),U=M.colorSpace===di?null:re.getPrimaries(M.colorSpace),O=M.colorSpace===di||Ot===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const rt=M.isCompressedTexture||M.image[0].isCompressedTexture,G=M.image[0]&&M.image[0].isDataTexture,q=[];for(let at=0;at<6;at++)!rt&&!G?q[at]=_(M.image[at],!0,s.maxCubemapSize):q[at]=G?M.image[at].image:M.image[at],q[at]=$t(M,q[at]);const dt=q[0],ot=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),zt=y(M.internalFormat,ot,lt,M.colorSpace),N=M.isVideoTexture!==!0,gt=Q.__version===void 0||J===!0,St=ut.dataReady;let It=w(M,dt);B(n.TEXTURE_CUBE_MAP,M);let _t;if(rt){N&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,zt,dt.width,dt.height);for(let at=0;at<6;at++){_t=q[at].mipmaps;for(let Bt=0;Bt<_t.length;Bt++){const Zt=_t[Bt];M.format!==An?ot!==null?N?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Zt.width,Zt.height,ot,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,zt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Zt.width,Zt.height,ot,lt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,zt,Zt.width,Zt.height,0,ot,lt,Zt.data)}}}else{if(_t=M.mipmaps,N&&gt){_t.length>0&&It++;const at=jt(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,zt,at.width,at.height)}for(let at=0;at<6;at++)if(G){N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,q[at].width,q[at].height,ot,lt,q[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,zt,q[at].width,q[at].height,0,ot,lt,q[at].data);for(let Bt=0;Bt<_t.length;Bt++){const ve=_t[Bt].image[at].image;N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,ve.width,ve.height,ot,lt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,zt,ve.width,ve.height,0,ot,lt,ve.data)}}else{N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ot,lt,q[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,zt,ot,lt,q[at]);for(let Bt=0;Bt<_t.length;Bt++){const Zt=_t[Bt];N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,ot,lt,Zt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,zt,ot,lt,Zt.image[at])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),Q.__version=ut.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Tt(A,M,V,J,ut,Q){const Ot=r.convert(V.format,V.colorSpace),U=r.convert(V.type),O=y(V.internalFormat,Ot,U,V.colorSpace),rt=i.get(M),G=i.get(V);if(G.__renderTarget=M,!rt.__hasExternalTextures){const q=Math.max(1,M.width>>Q),dt=Math.max(1,M.height>>Q);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Q,O,q,dt,M.depth,0,Ot,U,null):e.texImage2D(ut,Q,O,q,dt,0,Ot,U,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),mt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ut,G.__webglTexture,0,xt(M)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ut,G.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(A,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const J=M.depthTexture,ut=J&&J.isDepthTexture?J.type:null,Q=x(M.stencilBuffer,ut),Ot=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=xt(M);mt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,Q,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,A)}else{const J=M.textures;for(let ut=0;ut<J.length;ut++){const Q=J[ut],Ot=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),O=y(Q.internalFormat,Ot,U,Q.colorSpace),rt=xt(M);V&&mt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,O,M.width,M.height):mt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,O,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,O,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const ut=J.__webglTexture,Q=xt(M);if(M.depthTexture.format===sr)mt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(M.depthTexture.format===rr)mt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function te(A){const M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const ut=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ut)};J.addEventListener("dispose",ut),M.__depthDisposeCallback=ut}M.__boundDepthTexture=J}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=A.texture.mipmaps;J&&J.length>0?Lt(M.__webglFramebuffer[0],A):Lt(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),Nt(M.__webglDepthbuffer[J],A,!1);else{const ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Q)}}else{const J=A.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Nt(M.__webglDepthbuffer,A,!1);else{const ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(A,M,V){const J=i.get(A);M!==void 0&&Tt(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&te(A)}function L(A){const M=A.texture,V=i.get(A),J=i.get(M);A.addEventListener("dispose",D);const ut=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Ot=ut.length>1;if(Ot||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let U=0;U<6;U++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[U]=[];for(let O=0;O<M.mipmaps.length;O++)V.__webglFramebuffer[U][O]=n.createFramebuffer()}else V.__webglFramebuffer[U]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let U=0;U<M.mipmaps.length;U++)V.__webglFramebuffer[U]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let U=0,O=ut.length;U<O;U++){const rt=i.get(ut[U]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&mt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let U=0;U<ut.length;U++){const O=ut[U];V.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[U]);const rt=r.convert(O.format,O.colorSpace),G=r.convert(O.type),q=y(O.internalFormat,rt,G,O.colorSpace,A.isXRRenderTarget===!0),dt=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,V.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),B(n.TEXTURE_CUBE_MAP,M);for(let U=0;U<6;U++)if(M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)Tt(V.__webglFramebuffer[U][O],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,O);else Tt(V.__webglFramebuffer[U],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);p(M)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let U=0,O=ut.length;U<O;U++){const rt=ut[U],G=i.get(rt);let q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,G.__webglTexture),B(q,rt),Tt(V.__webglFramebuffer,A,rt,n.COLOR_ATTACHMENT0+U,q,0),p(rt)&&m(q)}e.unbindTexture()}else{let U=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,J.__webglTexture),B(U,M),M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)Tt(V.__webglFramebuffer[O],A,M,n.COLOR_ATTACHMENT0,U,O);else Tt(V.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,U,0);p(M)&&m(U),e.unbindTexture()}A.depthBuffer&&te(A)}function ht(A){const M=A.textures;for(let V=0,J=M.length;V<J;V++){const ut=M[V];if(p(ut)){const Q=v(A),Ot=i.get(ut).__webglTexture;e.bindTexture(Q,Ot),m(Q),e.unbindTexture()}}}const it=[],st=[];function nt(A){if(A.samples>0){if(mt(A)===!1){const M=A.textures,V=A.width,J=A.height;let ut=n.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(A),U=M.length>1;if(U)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const O=A.texture.mipmaps;O&&O.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[rt]);const G=i.get(M[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,ut,n.NEAREST),l===!0&&(it.length=0,st.length=0,it.push(n.COLOR_ATTACHMENT0+rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push(Q),st.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[rt]);const G=i.get(M[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,G,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function mt(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function $t(A,M){const V=A.colorSpace,J=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Es&&V!==di&&(re.getTransfer(V)===ue?(J!==An||ut!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function jt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=ft,this.setTextureCube=K,this.rebindTextures=ce,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=mt}function g_(n,t){function e(i,s=di){let r;const o=re.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===An)return n.RGBA;if(i===sr)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===Tl)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===su)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===Qr||i===to||i===eo||i===no)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Oa||i===Fa||i===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===ka||i===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===ka)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ha)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Va||i===Ga||i===Wa||i===Xa||i===ja||i===qa||i===Ya||i===$a||i===Za||i===Ka||i===Ja||i===Qa||i===tl||i===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Va)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ga)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$a)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Za)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ja)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===il||i===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rl||i===ol||i===al||i===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`;class x_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new _u(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Pn({vertexShader:__,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y_ extends zi{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",p=new x_,m={},v=e.getContextAttributes();let y=null,x=null;const w=[],T=[],D=new ct;let P=null;const b=new nn;b.viewport=new le;const S=new nn;S.viewport=new le;const I=[b,S],F=new P0;let X=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=w[j];return tt===void 0&&(tt=new Jo,w[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=w[j];return tt===void 0&&(tt=new Jo,w[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=w[j];return tt===void 0&&(tt=new Jo,w[j]=tt),tt.getHandSpace()};function W(j){const tt=T.indexOf(j.inputSource);if(tt===-1)return;const Tt=w[tt];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,c||o),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ft);for(let j=0;j<w.length;j++){const tt=T[j];tt!==null&&(T[j]=null,w[j].disconnect(tt))}X=null,k=null,p.reset();for(const j in m)delete m[j];t.setRenderTarget(y),u=null,f=null,d=null,s=null,x=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ft),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,Lt=null;v.depth&&(Lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?rr:sr,Nt=v.stencil?ir:Ni);const te={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ni(f.textureWidth,f.textureHeight,{format:An,type:Vn,depthTexture:new Fl(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new ni(u.framebufferWidth,u.framebufferHeight,{format:An,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ft(j){for(let tt=0;tt<j.removed.length;tt++){const Tt=j.removed[tt],Nt=T.indexOf(Tt);Nt>=0&&(T[Nt]=null,w[Nt].disconnect(Tt))}for(let tt=0;tt<j.added.length;tt++){const Tt=j.added[tt];let Nt=T.indexOf(Tt);if(Nt===-1){for(let te=0;te<w.length;te++)if(te>=T.length){T.push(Tt),Nt=te;break}else if(T[te]===null){T[te]=Tt,Nt=te;break}if(Nt===-1)break}const Lt=w[Nt];Lt&&Lt.connect(Tt)}}const K=new C,pt=new C;function Et(j,tt,Tt){K.setFromMatrixPosition(tt.matrixWorld),pt.setFromMatrixPosition(Tt.matrixWorld);const Nt=K.distanceTo(pt),Lt=tt.projectionMatrix.elements,te=Tt.projectionMatrix.elements,ce=Lt[14]/(Lt[10]-1),L=Lt[14]/(Lt[10]+1),ht=(Lt[9]+1)/Lt[5],it=(Lt[9]-1)/Lt[5],st=(Lt[8]-1)/Lt[0],nt=(te[8]+1)/te[0],xt=ce*st,mt=ce*nt,Mt=Nt/(-st+nt),$t=Mt*-st;if(tt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX($t),j.translateZ(Mt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const jt=ce+Mt,A=L+Mt,M=xt-$t,V=mt+(Nt-$t),J=ht*L/A*jt,ut=it*L/A*jt;j.projectionMatrix.makePerspective(M,V,J,ut,jt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ct(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let tt=j.near,Tt=j.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),F.near=S.near=b.near=tt,F.far=S.far=b.far=Tt,(X!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,k=F.far),F.layers.mask=j.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const Nt=j.parent,Lt=F.cameras;Ct(F,Nt);for(let te=0;te<Lt.length;te++)Ct(Lt[te],Nt);Lt.length===2?Et(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),B(j,F,Nt)};function B(j,tt,Tt){Tt===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(j){return m[j]};let yt=null;function bt(j,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){const Tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Nt=!1;Tt.length!==F.cameras.length&&(F.cameras.length=0,Nt=!0);for(let L=0;L<Tt.length;L++){const ht=Tt[L];let it=null;if(u!==null)it=u.getViewport(ht);else{const nt=d.getViewSubImage(f,ht);it=nt.viewport,L===0&&(t.setRenderTargetTextures(x,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(x))}let st=I[L];st===void 0&&(st=new nn,st.layers.enable(L),st.viewport=new le,I[L]=st),st.matrix.fromArray(ht.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ht.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),L===0&&(F.matrix.copy(st.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Nt===!0&&F.cameras.push(st)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const L=d.getDepthInformation(Tt[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(Lt&&Lt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let L=0;L<Tt.length;L++){const ht=Tt[L].camera;if(ht){let it=m[ht];it||(it=new _u,m[ht]=it);const st=d.getCameraImage(ht);it.sourceTexture=st}}}}for(let Tt=0;Tt<w.length;Tt++){const Nt=T[Tt],Lt=w[Tt];Nt!==null&&Lt!==void 0&&Lt.update(Nt,tt,c||o)}yt&&yt(j,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Dt=new Ru;Dt.setAnimationLoop(bt),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}}const Ai=new Cn,M_=new oe;function S_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,uu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),p.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(Ai)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b_(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",p));const w=y.program;i.updateUBOMapping(v,w);const T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){const y=d();v.__bindingPointIndex=y;const x=n.createBuffer(),w=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=s[v.id],x=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,D=x.length;T<D;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=P.length;b<S;b++){const I=P[b];if(u(I,T,b,w)===!0){const F=I.__offset,X=Array.isArray(I.value)?I.value:[I.value];let k=0;for(let W=0;W<X.length;W++){const $=X[W],ft=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,F+k,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,k),k+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,x,w){const T=v.value,D=y+"_"+x;if(w[D]===void 0)return typeof T=="number"||typeof T=="boolean"?w[D]=T:w[D]=T.clone(),!0;{const P=w[D];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[D]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(v){const y=v.uniforms;let x=0;const w=16;for(let D=0,P=y.length;D<P;D++){const b=Array.isArray(y[D])?y[D]:[y[D]];for(let S=0,I=b.length;S<I;S++){const F=b[S],X=Array.isArray(F.value)?F.value:[F.value];for(let k=0,W=X.length;k<W;k++){const $=X[k],ft=_($),K=x%w,pt=K%ft.boundary,Et=K+pt;x+=pt,Et!==0&&w-Et<ft.storage&&(x+=w-Et),F.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=ft.storage}}}const T=x%w;return T>0&&(x+=w-T),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class E_{constructor(t={}){const{canvas:e=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=$e;let T=0,D=0,P=null,b=-1,S=null;const I=new le,F=new le;let X=null;const k=new Gt(0);let W=0,$=e.width,ft=e.height,K=1,pt=null,Et=null;const Ct=new le(0,0,$,ft),B=new le(0,0,$,ft);let yt=!1;const bt=new Ol;let Dt=!1,j=!1;const tt=new oe,Tt=new C,Nt=new le,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function ce(){return P===null?K:1}let L=i;function ht(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){const z="webgl2";if(L=ht(z,E),L===null)throw ht(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,st,nt,xt,mt,Mt,$t,jt,A,M,V,J,ut,Q,Ot,U,O,rt,G,q,dt,ot,lt,zt;function N(){it=new Ug(L),it.init(),ot=new g_(L,it),st=new Ag(L,it,t,ot),nt=new p_(L,it),st.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),xt=new Fg(L),mt=new e_,Mt=new m_(L,it,nt,mt,st,ot,xt),$t=new Cg(x),jt=new Ig(x),A=new G0(L),lt=new wg(L,A),M=new Ng(L,A,xt,lt),V=new zg(L,M,A,xt),G=new Bg(L,st,Mt),U=new Rg(mt),J=new t_(x,$t,jt,it,st,lt,U),ut=new S_(x,mt),Q=new i_,Ot=new c_(it),rt=new Eg(x,$t,jt,nt,V,u,l),O=new d_(x,V,st),zt=new b_(L,xt,st,nt),q=new Tg(L,it,xt),dt=new Og(L,it,xt),xt.programs=J.programs,x.capabilities=st,x.extensions=it,x.properties=mt,x.renderLists=Q,x.shadowMap=O,x.state=nt,x.info=xt}N();const gt=new y_(x,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize($,ft,!1))},this.getSize=function(E){return E.set($,ft)},this.setSize=function(E,z,Y=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,ft=z,e.width=Math.floor(E*K),e.height=Math.floor(z*K),Y===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set($*K,ft*K).floor()},this.setDrawingBufferSize=function(E,z,Y){$=E,ft=z,K=Y,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,z,Y,Z){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,z,Y,Z),nt.viewport(I.copy(Ct).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(B)},this.setScissor=function(E,z,Y,Z){E.isVector4?B.set(E.x,E.y,E.z,E.w):B.set(E,z,Y,Z),nt.scissor(F.copy(B).multiplyScalar(K).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){nt.setScissorTest(yt=E)},this.setOpaqueSort=function(E){pt=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let Z=0;if(E){let H=!1;if(P!==null){const vt=P.texture.format;H=vt===Cl||vt===Rl||vt===Al}if(H){const vt=P.texture.type,Rt=vt===Vn||vt===Ni||vt===nr||vt===ir||vt===El||vt===wl,Ft=rt.getClearColor(),Ut=rt.getClearAlpha(),Wt=Ft.r,qt=Ft.g,Ht=Ft.b;Rt?(g[0]=Wt,g[1]=qt,g[2]=Ht,g[3]=Ut,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=Ht,_[3]=Ut,L.clearBufferiv(L.COLOR,0,_))}else Z|=L.COLOR_BUFFER_BIT}z&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),rt.dispose(),Q.dispose(),Ot.dispose(),mt.dispose(),$t.dispose(),jt.dispose(),V.dispose(),lt.dispose(),zt.dispose(),J.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",In),gt.removeEventListener("sessionend",uc),yi.stop()};function St(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=xt.autoReset,z=O.enabled,Y=O.autoUpdate,Z=O.needsUpdate,H=O.type;N(),xt.autoReset=E,O.enabled=z,O.autoUpdate=Y,O.needsUpdate=Z,O.type=H}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function at(E){const z=E.target;z.removeEventListener("dispose",at),Bt(z)}function Bt(E){Zt(E),mt.remove(E)}function Zt(E){const z=mt.get(E).programs;z!==void 0&&(z.forEach(function(Y){J.releaseProgram(Y)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,Z,H,vt){z===null&&(z=Lt);const Rt=H.isMesh&&H.matrixWorld.determinant()<0,Ft=Ju(E,z,Y,Z,H);nt.setMaterial(Z,Rt);let Ut=Y.index,Wt=1;if(Z.wireframe===!0){if(Ut=M.getWireframeAttribute(Y),Ut===void 0)return;Wt=2}const qt=Y.drawRange,Ht=Y.attributes.position;let ee=qt.start*Wt,he=(qt.start+qt.count)*Wt;vt!==null&&(ee=Math.max(ee,vt.start*Wt),he=Math.min(he,(vt.start+vt.count)*Wt)),Ut!==null?(ee=Math.max(ee,0),he=Math.min(he,Ut.count)):Ht!=null&&(ee=Math.max(ee,0),he=Math.min(he,Ht.count));const Ae=he-ee;if(Ae<0||Ae===1/0)return;lt.setup(H,Z,Ft,Y,Ut);let xe,pe=q;if(Ut!==null&&(xe=A.get(Ut),pe=dt,pe.setIndex(xe)),H.isMesh)Z.wireframe===!0?(nt.setLineWidth(Z.wireframeLinewidth*ce()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(H.isLine){let Vt=Z.linewidth;Vt===void 0&&(Vt=1),nt.setLineWidth(Vt*ce()),H.isLineSegments?pe.setMode(L.LINES):H.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else H.isPoints?pe.setMode(L.POINTS):H.isSprite&&pe.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Vt=H._multiDrawStarts,Se=H._multiDrawCounts,se=H._multiDrawCount,on=Ut?A.get(Ut).bytesPerElement:1,Wi=mt.get(Z).currentProgram.getUniforms();for(let an=0;an<se;an++)Wi.setValue(L,"_gl_DrawID",an),pe.render(Vt[an]/on,Se[an])}else if(H.isInstancedMesh)pe.renderInstances(ee,Ae,H.count);else if(Y.isInstancedBufferGeometry){const Vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Se=Math.min(Y.instanceCount,Vt);pe.renderInstances(ee,Ae,Se)}else pe.render(ee,Ae)};function ve(E,z,Y){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,xr(E,z,Y),E.side=gi,E.needsUpdate=!0,xr(E,z,Y),E.side=Ke):xr(E,z,Y)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),m=Ot.get(Y),m.init(z),y.push(m),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const Z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const vt=H.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const Ft=vt[Rt];ve(Ft,Y,H),Z.add(Ft)}else ve(vt,Y,H),Z.add(vt)}),m=y.pop(),Z},this.compileAsync=function(E,z,Y=null){const Z=this.compile(E,z,Y);return new Promise(H=>{function vt(){if(Z.forEach(function(Rt){mt.get(Rt).currentProgram.isReady()&&Z.delete(Rt)}),Z.size===0){H(E);return}setTimeout(vt,10)}it.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ae=null;function Wn(E){ae&&ae(E)}function In(){yi.stop()}function uc(){yi.start()}const yi=new Ru;yi.setAnimationLoop(Wn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(E){ae=E,gt.setAnimationLoop(E),E===null?yi.stop():yi.start()},gt.addEventListener("sessionstart",In),gt.addEventListener("sessionend",uc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(z),z=gt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,P),m=Ot.get(E,y.length),m.init(z),y.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),bt.setFromProjectionMatrix(tt,Bn,z.reversedDepth),j=this.localClippingEnabled,Dt=U.init(this.clippingPlanes,j),p=Q.get(E,v.length),p.init(),v.push(p),gt.enabled===!0&&gt.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&Co(vt,z,-1/0,x.sortObjects)}Co(E,z,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(pt,Et),te=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,te&&rt.addToRenderList(p,E),this.info.render.frame++,Dt===!0&&U.beginShadows();const Y=m.state.shadowsArray;O.render(Y,E,z),Dt===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,H=p.transmissive;if(m.setupLights(),z.isArrayCamera){const vt=z.cameras;if(H.length>0)for(let Rt=0,Ft=vt.length;Rt<Ft;Rt++){const Ut=vt[Rt];fc(Z,H,E,Ut)}te&&rt.render(E);for(let Rt=0,Ft=vt.length;Rt<Ft;Rt++){const Ut=vt[Rt];dc(p,E,Ut,Ut.viewport)}}else H.length>0&&fc(Z,H,E,z),te&&rt.render(E),dc(p,E,z);P!==null&&D===0&&(Mt.updateMultisampleRenderTarget(P),Mt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,z),lt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],Dt===!0&&U.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Co(E,z,Y,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||bt.intersectsSprite(E)){Z&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);const Rt=V.update(E),Ft=E.material;Ft.visible&&p.push(E,Rt,Ft,Y,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||bt.intersectsObject(E))){const Rt=V.update(E),Ft=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Nt.copy(Rt.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Ft)){const Ut=Rt.groups;for(let Wt=0,qt=Ut.length;Wt<qt;Wt++){const Ht=Ut[Wt],ee=Ft[Ht.materialIndex];ee&&ee.visible&&p.push(E,Rt,ee,Y,Nt.z,Ht)}}else Ft.visible&&p.push(E,Rt,Ft,Y,Nt.z,null)}}const vt=E.children;for(let Rt=0,Ft=vt.length;Rt<Ft;Rt++)Co(vt[Rt],z,Y,Z)}function dc(E,z,Y,Z){const H=E.opaque,vt=E.transmissive,Rt=E.transparent;m.setupLightsView(Y),Dt===!0&&U.setGlobalState(x.clippingPlanes,Y),Z&&nt.viewport(I.copy(Z)),H.length>0&&vr(H,z,Y),vt.length>0&&vr(vt,z,Y),Rt.length>0&&vr(Rt,z,Y),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function fc(E,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new ni(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Bi:Vn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const vt=m.state.transmissionRenderTarget[Z.id],Rt=Z.viewport||I;vt.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Ut=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(vt),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),te&&rt.render(Y);const qt=x.toneMapping;x.toneMapping=pi;const Ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),Dt===!0&&U.setGlobalState(x.clippingPlanes,Z),vr(E,Y,Z),Mt.updateMultisampleRenderTarget(vt),Mt.updateRenderTargetMipmap(vt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Ae=z.length;he<Ae;he++){const xe=z[he],pe=xe.object,Vt=xe.geometry,Se=xe.material,se=xe.group;if(Se.side===Ke&&pe.layers.test(Z.layers)){const on=Se.side;Se.side=Xe,Se.needsUpdate=!0,pc(pe,Y,Z,Vt,Se,se),Se.side=on,Se.needsUpdate=!0,ee=!0}}ee===!0&&(Mt.updateMultisampleRenderTarget(vt),Mt.updateRenderTargetMipmap(vt))}x.setRenderTarget(Ft,Ut,Wt),x.setClearColor(k,W),Ht!==void 0&&(Z.viewport=Ht),x.toneMapping=qt}function vr(E,z,Y){const Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,vt=E.length;H<vt;H++){const Rt=E[H],Ft=Rt.object,Ut=Rt.geometry,Wt=Rt.group;let qt=Rt.material;qt.allowOverride===!0&&Z!==null&&(qt=Z),Ft.layers.test(Y.layers)&&pc(Ft,z,Y,Ut,qt,Wt)}}function pc(E,z,Y,Z,H,vt){E.onBeforeRender(x,z,Y,Z,H,vt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,z,Y,Z,E,vt),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,H,E,vt),H.side=gi,H.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,H,E,vt),H.side=Ke):x.renderBufferDirect(Y,z,Z,H,E,vt),E.onAfterRender(x,z,Y,Z,H,vt)}function xr(E,z,Y){z.isScene!==!0&&(z=Lt);const Z=mt.get(E),H=m.state.lights,vt=m.state.shadowsArray,Rt=H.state.version,Ft=J.getParameters(E,H.state,vt,z,Y),Ut=J.getProgramCacheKey(Ft);let Wt=Z.programs;Z.environment=E.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(E.isMeshStandardMaterial?jt:$t).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",at),Wt=new Map,Z.programs=Wt);let qt=Wt.get(Ut);if(qt!==void 0){if(Z.currentProgram===qt&&Z.lightsStateVersion===Rt)return gc(E,Ft),qt}else Ft.uniforms=J.getUniforms(E),E.onBeforeCompile(Ft,x),qt=J.acquireProgram(Ft,Ut),Wt.set(Ut,qt),Z.uniforms=Ft.uniforms;const Ht=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=U.uniform),gc(E,Ft),Z.needsLights=td(E),Z.lightsStateVersion=Rt,Z.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.lightProbe.value=H.state.probe,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.directionalShadowMap.value=H.state.directionalShadowMap,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotShadowMap.value=H.state.spotShadowMap,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMap.value=H.state.pointShadowMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=qt,Z.uniformsList=null,qt}function mc(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function gc(E,z){const Y=mt.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Ju(E,z,Y,Z,H){z.isScene!==!0&&(z=Lt),Mt.resetTextureUnits();const vt=z.fog,Rt=Z.isMeshStandardMaterial?z.environment:null,Ft=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Es,Ut=(Z.isMeshStandardMaterial?jt:$t).get(Z.envMap||Rt),Wt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,he=!!Y.morphAttributes.color;let Ae=pi;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ae=x.toneMapping);const xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pe=xe!==void 0?xe.length:0,Vt=mt.get(Z),Se=m.state.lights;if(Dt===!0&&(j===!0||E!==S)){const je=E===S&&Z.id===b;U.setState(Z,E,je)}let se=!1;Z.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Se.state.version||Vt.outputColorSpace!==Ft||H.isBatchedMesh&&Vt.batching===!1||!H.isBatchedMesh&&Vt.batching===!0||H.isBatchedMesh&&Vt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Vt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Vt.instancing===!1||!H.isInstancedMesh&&Vt.instancing===!0||H.isSkinnedMesh&&Vt.skinning===!1||!H.isSkinnedMesh&&Vt.skinning===!0||H.isInstancedMesh&&Vt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Vt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Vt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Vt.instancingMorph===!1&&H.morphTexture!==null||Vt.envMap!==Ut||Z.fog===!0&&Vt.fog!==vt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==U.numPlanes||Vt.numIntersection!==U.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ht||Vt.morphNormals!==ee||Vt.morphColors!==he||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==pe)&&(se=!0):(se=!0,Vt.__version=Z.version);let on=Vt.currentProgram;se===!0&&(on=xr(Z,z,H));let Wi=!1,an=!1,Is=!1;const be=on.getUniforms(),pn=Vt.uniforms;if(nt.useProgram(on.program)&&(Wi=!0,an=!0,Is=!0),Z.id!==b&&(b=Z.id,an=!0),Wi||S!==E){nt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(L,"projectionMatrix",E.projectionMatrix),be.setValue(L,"viewMatrix",E.matrixWorldInverse);const Qe=be.map.cameraPosition;Qe!==void 0&&Qe.setValue(L,Tt.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&be.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,an=!0,Is=!0)}if(H.isSkinnedMesh){be.setOptional(L,H,"bindMatrix"),be.setOptional(L,H,"bindMatrixInverse");const je=H.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),be.setValue(L,"boneTexture",je.boneTexture,Mt))}H.isBatchedMesh&&(be.setOptional(L,H,"batchingTexture"),be.setValue(L,"batchingTexture",H._matricesTexture,Mt),be.setOptional(L,H,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",H._indirectTexture,Mt),be.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",H._colorsTexture,Mt));const mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&G.update(H,Y,on),(an||Vt.receiveShadow!==H.receiveShadow)&&(Vt.receiveShadow=H.receiveShadow,be.setValue(L,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pn.envMap.value=Ut,pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),an&&(be.setValue(L,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&Qu(pn,Is),vt&&Z.fog===!0&&ut.refreshFogUniforms(pn,vt),ut.refreshMaterialUniforms(pn,Z,K,ft,m.state.transmissionRenderTarget[E.id]),so.upload(L,mc(Vt),pn,Mt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(so.upload(L,mc(Vt),pn,Mt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&be.setValue(L,"center",H.center),be.setValue(L,"modelViewMatrix",H.modelViewMatrix),be.setValue(L,"normalMatrix",H.normalMatrix),be.setValue(L,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const je=Z.uniformsGroups;for(let Qe=0,Po=je.length;Qe<Po;Qe++){const Mi=je[Qe];zt.update(Mi,on),zt.bind(Mi,on)}}return on}function Qu(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function td(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,Y){const Z=mt.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),mt.get(E.texture).__webglTexture=z,mt.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const Y=mt.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const ed=L.createFramebuffer();this.setRenderTarget=function(E,z=0,Y=0){P=E,T=z,D=Y;let Z=!0,H=null,vt=!1,Rt=!1;if(E){const Ut=mt.get(E);if(Ut.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Ut.__webglFramebuffer===void 0)Mt.setupRenderTarget(E);else if(Ut.__hasExternalTextures)Mt.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ht=E.depthTexture;if(Ut.__boundDepthTexture!==Ht){if(Ht!==null&&mt.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);const qt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?H=qt[z][Y]:H=qt[z],vt=!0):E.samples>0&&Mt.useMultisampledRTT(E)===!1?H=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[Y]:H=qt,I.copy(E.viewport),F.copy(E.scissor),X=E.scissorTest}else I.copy(Ct).multiplyScalar(K).floor(),F.copy(B).multiplyScalar(K).floor(),X=yt;if(Y!==0&&(H=ed),nt.bindFramebuffer(L.FRAMEBUFFER,H)&&Z&&nt.drawBuffers(E,H),nt.viewport(I),nt.scissor(F),nt.setScissorTest(X),vt){const Ut=mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,Y)}else if(Rt){const Ut=z;for(let Wt=0;Wt<E.textures.length;Wt++){const qt=mt.get(E.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,Y,Ut)}}else if(E!==null&&Y!==0){const Ut=mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ut.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(E,z,Y,Z,H,vt,Rt,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){nt.bindFramebuffer(L.FRAMEBUFFER,Ut);try{const Wt=E.textures[Ft],qt=Wt.format,Ht=Wt.type;if(!st.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&Y>=0&&Y<=E.height-H&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(z,Y,Z,H,ot.convert(qt),ot.convert(Ht),vt))}finally{const Wt=P!==null?mt.get(P).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,Z,H,vt,Rt,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut)if(z>=0&&z<=E.width-Z&&Y>=0&&Y<=E.height-H){nt.bindFramebuffer(L.FRAMEBUFFER,Ut);const Wt=E.textures[Ft],qt=Wt.format,Ht=Wt.type;if(!st.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.bufferData(L.PIXEL_PACK_BUFFER,vt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(z,Y,Z,H,ot.convert(qt),ot.convert(Ht),0);const he=P!==null?mt.get(P).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,he);const Ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hf(L,Ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,vt),L.deleteBuffer(ee),L.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){const Z=Math.pow(2,-Y),H=Math.floor(E.image.width*Z),vt=Math.floor(E.image.height*Z),Rt=z!==null?z.x:0,Ft=z!==null?z.y:0;Mt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Rt,Ft,H,vt),nt.unbindTexture()};const nd=L.createFramebuffer(),id=L.createFramebuffer();this.copyTextureToTexture=function(E,z,Y=null,Z=null,H=0,vt=null){vt===null&&(H!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=H,H=0):vt=0);let Rt,Ft,Ut,Wt,qt,Ht,ee,he,Ae;const xe=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(Y!==null)Rt=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,Ut=Y.isBox3?Y.max.z-Y.min.z:1,Wt=Y.min.x,qt=Y.min.y,Ht=Y.isBox3?Y.min.z:0;else{const mn=Math.pow(2,-H);Rt=Math.floor(xe.width*mn),Ft=Math.floor(xe.height*mn),E.isDataArrayTexture?Ut=xe.depth:E.isData3DTexture?Ut=Math.floor(xe.depth*mn):Ut=1,Wt=0,qt=0,Ht=0}Z!==null?(ee=Z.x,he=Z.y,Ae=Z.z):(ee=0,he=0,Ae=0);const pe=ot.convert(z.format),Vt=ot.convert(z.type);let Se;z.isData3DTexture?(Mt.setTexture3D(z,0),Se=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Mt.setTexture2DArray(z,0),Se=L.TEXTURE_2D_ARRAY):(Mt.setTexture2D(z,0),Se=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const se=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Wi=L.getParameter(L.UNPACK_SKIP_PIXELS),an=L.getParameter(L.UNPACK_SKIP_ROWS),Is=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);const be=E.isDataArrayTexture||E.isData3DTexture,pn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const mn=mt.get(E),je=mt.get(z),Qe=mt.get(mn.__renderTarget),Po=mt.get(je.__renderTarget);nt.bindFramebuffer(L.READ_FRAMEBUFFER,Qe.__webglFramebuffer),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Po.__webglFramebuffer);for(let Mi=0;Mi<Ut;Mi++)be&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,H,Ht+Mi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get(z).__webglTexture,vt,Ae+Mi)),L.blitFramebuffer(Wt,qt,Rt,Ft,ee,he,Rt,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||mt.has(E)){const mn=mt.get(E),je=mt.get(z);nt.bindFramebuffer(L.READ_FRAMEBUFFER,nd),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,id);for(let Qe=0;Qe<Ut;Qe++)be?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,H,Ht+Qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,H),pn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,vt,Ae+Qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,vt),H!==0?L.blitFramebuffer(Wt,qt,Rt,Ft,ee,he,Rt,Ft,L.COLOR_BUFFER_BIT,L.NEAREST):pn?L.copyTexSubImage3D(Se,vt,ee,he,Ae+Qe,Wt,qt,Rt,Ft):L.copyTexSubImage2D(Se,vt,ee,he,Wt,qt,Rt,Ft);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else pn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Se,vt,ee,he,Ae,Rt,Ft,Ut,pe,Vt,xe.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Se,vt,ee,he,Ae,Rt,Ft,Ut,pe,xe.data):L.texSubImage3D(Se,vt,ee,he,Ae,Rt,Ft,Ut,pe,Vt,xe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,vt,ee,he,Rt,Ft,pe,Vt,xe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,vt,ee,he,xe.width,xe.height,pe,xe.data):L.texSubImage2D(L.TEXTURE_2D,vt,ee,he,Rt,Ft,pe,Vt,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,an),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Is),vt===0&&z.generateMipmaps&&L.generateMipmap(Se),nt.unbindTexture()},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&Mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Mt.setTextureCube(E,0):E.isData3DTexture?Mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Mt.setTexture2DArray(E,0):Mt.setTexture2D(E,0),nt.unbindTexture()},this.resetState=function(){T=0,D=0,P=null,nt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Vs=new C;function _n(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Vs.copy(t),Vs[i]=0,Vs.normalize();const c=.5*o/(o+a),h=1-Vs.angleTo(n)/l;return Math.sign(Vs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class tc extends Mn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new C,c=new C,h=new C(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new C,p=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),u[v+0]=_n(_,c,"z","y",r,i),u[v+1]=1-_n(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-_n(_,c,"z","y",r,i),u[v+1]=1-_n(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-_n(_,c,"x","z",r,t),u[v+1]=_n(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[v+0]=1-_n(_,c,"x","z",r,t),u[v+1]=1-_n(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[v+0]=1-_n(_,c,"x","y",r,t),u[v+1]=1-_n(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=_n(_,c,"x","y",r,t),u[v+1]=1-_n(_,c,"y","x",r,e);break}}static fromJSON(t){return new tc(t.width,t.height,t.depth,t.segments,t.radius)}}function w_(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Be;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Dh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);const g=Dh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new yn(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const xn=n=>n*Math.PI/180,ye=n=>Math.round(n*1e3),Me={};function xi(n,t,e,i,s,r=2.5){const[o,a]=[0,1].map(u=>e.map(g=>g[u])),l=Math.min(...o),c=Math.min(...a),h=Math.max(...o)-l,d=Math.max(...a)-c,f=Math.abs(e.reduce((u,[g,_],p)=>{const m=e[(p+1)%e.length];return u+g*m[1]-_*m[0]},0))/2;Me[n]={id:n,name:t,poly:e,eye:i,aim:s,height:r,area:f,w:h,d,x:l,z:c,cx:l+h/2,cz:c+d/2}}xi("living","客餐厅|Living & dining",[[.65,0],[6.02,0],[6.02,.206],[6.595,.206],[6.595,2.935],[4.715,2.935],[4.715,3.67],[0,3.67],[0,3.53],[-.09,3.53],[-.09,.72],[0,.72],[0,.52],[.46,.52],[.46,.2],[.65,.2]],[4.325,2.775],[.18,1.67]);xi("guest","次卧 / 书房|Guest & study",[[.2,3.77],[3.02,3.77],[3.02,4.07],[3.305,4.07],[3.305,6.495],[1.675,6.495],[1.675,7.15],[0,7.15],[0,4.345],[.2,4.345]],[3.04,4.97],[.53,5.67]);xi("main","主卧|Main bedroom",[[.285,7.25],[1.775,7.25],[1.775,6.595],[3.305,6.595],[3.305,11.65],[.505,11.65],[.505,11.47],[.285,11.47],[.285,11.47-.22],[0,11.25],[0,8.18],[.285,8.18]],[3.08,8.45],[1.01,10.21]);xi("hall","玄关与走廊|Entrance & hall",[[3.405,3.77],[4.815,3.77],[4.815,3.38],[6.515,3.38],[6.515,5.98],[4.685,5.98],[4.685,9.01],[3.405,9.01]],[6.14,5.19],[3.6,5.34],2.3);xi("utility","洗衣房|Laundry",[[4.785,6.08],[6.515,6.08],[6.515,6.52],[6.25,6.52],[6.25,6.87],[4.785,6.87]],[5.55,5.06],[5.55,6.5],2.3);xi("store","储藏室|Store",[[4.785,6.97],[5.27,6.97],[5.27,7.24],[5.545,7.24],[5.545,9.01],[4.785,9.01]],[3.656,7.953],[5.37,8.12],2.28);xi("bath","卫生间|Bathroom",[[3.405,9.11],[5.585,9.11],[5.585,10.98],[5.32,10.98],[5.32,11.65],[3.405,11.65]],[3.78,9.29],[4.81,11.18],2.3);xi("terrace","阳台|Balcony",[[-1.87,.12],[-.16,.12],[-.16,4.12],[-1.87,4.12]],[-.56,3.59],[-1,1.4]);const fs={...Me,kitchen:{...Me.living,id:"kitchen",name:"厨房|Kitchen",eye:[3.06,1.71],aim:[6.2,1.49],cx:5.28,cz:1.6,w:2.3,d:2.935}},Vi=[],_i=[],_r=[];function Iu(n,t,e,i,s,r,o=[],a){let l=i;const c=(h,d,f,u,g="solid")=>{if(d-h<1e-4||u<1e-4)return;const _=(h+d)/2,p=e+r/2;Vi.push({r:n,v:t,x:t?p:_,z:t?_:p,w:t?Math.abs(r):d-h,d:t?d-h:Math.abs(r),y:f,h:u,part:g,finish:a})};for(const[h,d,f,u,g,_,p,m]of o){if(d<l-1e-5||d+f>s+1e-4)throw Error(h);c(l,d,0,Me[n].height),c(d,d+f,0,u,"sill"),c(d,d+f,u+g,Me[n].height-u-g,"head");const v=d+(_?f:0),y=e+r/2,x={id:h,r:n,x:t?y:v,z:t?v:y,v:t,length:f,y:u,h:g,base:(t?90:0)+(_?180:0),delta:p,name:m,t:Math.abs(r)};(u||h==="juliet"||h==="fixed"?_r:_i).push(x),l=d+f}c(l,s,0,Me[n].height)}const Dn=(n,...t)=>Iu(n,!1,...t),_e=(n,...t)=>Iu(n,!0,...t),Sn="living",Gi="guest",Ls="main",Uu="hall",To="bath",ec="store",Ao="utility";Dn(Sn,0,.49,6.18,-.18,[["north",1.07,1.58,.7,1.58,0,-13,"客厅窗|Living window"]]);_e(Sn,6.02,0,.206,.575);Dn(Sn,.206,6.02,6.76,-.18);_e(Sn,6.595,.206,3.38,.165);Dn(Sn,2.935,4.715,6.595,.445,[],"sinkReturn");_e(Sn,4.715,3.38,3.77,.1);Dn(Sn,3.67,-.16,4.715,.1,[["lounge",3.7,.915,0,1.98,1,90,"客厅门|Living door"]]);_e(Sn,.65,0,.2,-.81);_e(Sn,.46,.2,.52,-.62);_e(Sn,0,.52,.72,-.16);_e(Sn,-.09,.72,3.53,-.07,[["fixed",.72,1.87,.025,2.25,0,0,"阳台玻璃|Glazing"],["balcony",2.59,.94,0,2.275,1,90,"阳台门|Balcony door"]]);_e(Sn,0,3.53,3.67,-.16);_e(Gi,.2,3.77,4.345,-.36);_e(Gi,0,4.345,7.25,-.16,[["guestWin",5.46,1.585,.7,1.575,0,-13,"次卧窗|Guest window"]]);_e(Gi,3.02,3.77,4.07,.285);_e(Gi,3.305,3.77,6.595,.1,[["study",4.21,.915,0,1.98,0,90,"次卧门|Guest door"]]);Dn(Gi,7.15,0,1.775,.1);_e(Gi,1.675,6.495,7.15,.1);Dn(Gi,6.495,1.775,3.305,.1);_e(Ls,.285,7.25,8.18,-.445);_e(Ls,0,8.18,11.25,-.16,[["juliet",8.94,1.585,.022,2.25,0,0,"主卧落地窗|Juliet doors"]]);_e(Ls,.285,11.25,11.47,-.445);_e(Ls,.505,11.47,11.65,-.665);Dn(Ls,11.65,-.16,3.405,.18);_e(Ls,3.305,6.595,11.65,.1,[["master",7.37,.915,0,1.98,0,90,"主卧门|Bedroom door"]]);_e(Uu,6.515,3.38,5.98,.245,[["entry",4.855,.915,0,1.98,1,-90,"入户门|Front door"]]);Dn(Uu,5.98,4.685,6.76,.1,[["laundryL",4.91,.74,0,2.06,0,-90,"洗衣房左门|Laundry left"],["laundryR",5.65,.74,0,2.06,1,90,"洗衣房右门|Laundry right"]]);_e(Ao,4.685,6.08,6.97,.1);_e(Ao,6.515,6.08,6.52,.245);_e(Ao,6.25,6.52,6.97,.51);Dn(Ao,6.87,4.785,6.25,.1);_e(ec,4.685,6.97,9.01,.1,[["storeL",7.21,.74,0,2.03,0,90,"储藏室左门|Store left"],["storeR",7.95,.74,0,2.03,1,-90,"储藏室右门|Store right"]]);_e(ec,5.27,6.97,7.24,.49);_e(ec,5.545,7.24,9.01,.215);Dn(To,9.11,3.405,5.76,-.1,[["wash",3.67,.915,0,1.98,1,90,"卫生间门|Bathroom door"]]);_e(To,5.585,9.11,10.98,.175);_e(To,5.32,10.98,11.65,.44);Dn(To,11.65,3.405,5.76,.18);function T_([n,t],e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const[o,a]=e[s],[l,c]=e[r];a>t!=c>t&&n<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i}function mi(n,t=0){const e=n.base+n.delta*t;return{a:e,x:n.x+Math.cos(xn(e))*n.length/2,z:n.z+Math.sin(xn(e))*n.length/2,w:n.length,d:.042,h:n.h,y:n.y,id:n.id}}const fi=(n,t)=>Object.values(Me).find(e=>T_([n,t],e.poly))?.id,pa=new Map,ma=new Map,Zr={white:"#faf9f6",socket:"#e9e9e7",recess:"#898a87",indicator:"#6abda9",gasket:"#4b4944",cladding:"#744537",entryOak:"#564849",doorWhite:"#f2f1ed",cabinetGrey:"#b3b1aa",smokedOak:"#886f60",cream:"#fff6e7",pearl:"#dbd7cf",sand:"#c6a780",sage:"#7b9151",pine:"#344429",olive:"#57662e",clay:"#b96440",blue:"#444e75",ink:"#232528",black:"#17181b",frame:"#f7f5ef",slate:"#445066",trim:"#faf8f1",edge:"#aa9f91",cut:"#998d7e",paint:"#f2f1ee",graphite:"#474543",silver:"#ccccca",nickel:"#c6c4bc",brass:"#be8952",rust:"#693e32",ceiling:"#fcfaf5",linen:"#fff9eb",walnut:"#895c41",ash:"#cda474",espresso:"#493427",carpet:"#aca9a7",rug:"#ecd9b6",curtain:"#afa18f",fabric:"#ddceb8",accent:"#728372",velvet:"#775646",wood:"#b28862",shade:"#fff0d0",stone:"#faf9f7",marble:"#e3dbd0"};function ga(n,t,e=1,i=0){const s=[n,t,e,i].join();if(!ma.has(s)){const r="./maps/"+n+"_"+t+".jpg",o=new w0().load(window.HEARTH_MAPS?.[r]||r);t==="diff"&&(o.colorSpace=$e),o.wrapS=o.wrapT=er,o.repeat.setScalar(e),o.rotation=i,o.anisotropy=4,ma.set(s,o)}return ma.get(s)}function Gs(n){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");if(n==="pile"||n==="grain"||n==="lacquer"){let s=4381;const r=()=>(s=s*16807%2147483647)/2147483647,o=e.createImageData(512,512),a=n!=="pile",l=(a?[[32,2,12],[112,4,18],[256,7,13],[512,13,9]]:[[7,7,25],[18,18,19],[38,38,14],[88,88,8],[200,200,8]]).map(([c,h,d])=>{const f=Float32Array.from({length:c*h},()=>r()-.5),u=(g,_)=>f[g%c+_%h*c];return(g,_)=>{const p=g*c,m=_*h,v=Math.floor(p),y=Math.floor(m),x=p-v,w=m-y;return d*((1-w)*((1-x)*u(v,y)+x*u(v+1,y))+w*((1-x)*u(v,y+1)+x*u(v+1,y+1)))}});for(let c=0;c<512;c++)for(let h=0;h<512;h++){const d=c/512,f=h/512+(a?.0019*Math.sin(d*12.56637+h*.05):0)+1,u=221+(n==="lacquer"?.17:1)*l.reduce((_,p)=>_+p(f,d),0)+(r()-.5)*(a?7:34),g=(512*c+h)*4;o.data[g]=o.data[g+1]=o.data[g+2]=u,o.data[g+3]=255}e.putImageData(o,0,0)}else if(n==="jute"){let s=362;const r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<64;o++){const a=r();for(let l=0;l<64;l++){const c=130+a*56+r()*68;e.fillStyle="rgb("+c+","+c+","+c+")";const h=(o+l)%2;e.fillRect(o*8,l*8,h?9:7,h?7:9)}}}else if(n==="weave"){e.strokeStyle="#6b4933";for(let s=0;s<21;s++)e.lineWidth=s%3===0?3:1,e.beginPath(),e.ellipse(142,159,70+s*11,100+s*14,.78,0,6.29),e.stroke(),e.beginPath(),e.ellipse(460,468,60+s*12,106+s*14,.39,0,6.29),e.stroke()}else if(n.startsWith("art")||n==="display"){const s=n==="art2"?["#ddd2c8","#824634","#bd9471","#383934"]:n==="art3"?["#eee0ce","#c19e7c","#bbb8a6","#746359"]:["#f3e6cf","#ce7846","#a4a98c","#33433c"];e.fillStyle=s[0],e.fillRect(0,0,512,512),e.fillStyle=s[1],e.beginPath(),e.arc(307,163,93,0,Math.PI*2),e.fill();for(let r=0;r<2;r++)e.fillStyle=s[r+2],e.beginPath(),e.moveTo(0,512),e.lineTo(0,152+232*r),e.bezierCurveTo(198,119+289*r,271,448-236*r,512,306-r*81),e.lineTo(512,512),e.fill();e.strokeStyle="#eee7d7",e.lineWidth=2;for(let r=0;r<14;r++)e.beginPath(),e.ellipse(163,354,86+r*6,183+r*6,.69,0,6.29),e.stroke()}else{const s=n==="brick";e.fillStyle=s?"#c3a898":"#484849",e.fillRect(0,0,512,512);for(let r=0;r<16;r++)for(let o=-1;o<(s?5:1);o++)e.fillStyle=s?"hsl("+(14+(r*7+o*13)%11)+" 39% "+(42+(r*53+o*29)%17)+"%)":"#999896",e.fillRect(s?o*128+r%2*64:0,r*32,s?125:512,29)}const i=new yo(t);return i.colorSpace=$e,i.wrapS=i.wrapT=er,n==="deck"&&i.repeat.setScalar(.49),n==="brick"&&i.repeat.set(1,2),i}function ys(n,t){if(typeof document>"u")return new As;const e=n+(t||"");if(pa.has(e))return pa.get(e);const i=new Gt(t||(n.startsWith("shade-")?Zr.shade:Zr[n])||"#ffffff"),s=new As({color:i,roughness:.78});s.name=e;const r=(o,a,l,c=.16,h=0)=>{s.map=ga(o,"diff",l,h),s.roughnessMap=ga(o,"rough",l,h),c&&(s.normalMap=ga(o,"nor_gl",l,h),s.normalScale.setScalar(c)),a&&s.color.multiply(new Gt(a).setRGB(...new Gt(a).toArray().map(d=>1/d)))};return n.endsWith("Floor")?(r("wood_floor",null,.46,.31,Math.PI/2),s.color.setRGB(.62,.89,1.25),s.roughness=.97):["doorWhite","entryOak","smokedOak"].includes(n)?(s.map=Gs(n==="doorWhite"?"lacquer":"grain"),s.bumpMap=s.map,s.bumpScale=n==="entryOak"?.001:22e-5,s.color.multiplyScalar(1.31),n==="smokedOak"&&(s.map.rotation=Math.PI/2),s.roughness=.57):["wood","ash","walnut","espresso"].includes(n)?(r("wood_table_001",null,1,.16),s.roughness=.78,s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
        #ifdef USE_MAP
        float grain=texture2D(map,vMapUv).r;
        diffuseColor.rgb*=clamp(.77+grain*3.55,.68,1.33);
        #endif`)}):["fabric","linen","velvet","carpet","rug","curtain","accent"].includes(n)?(r("terlenka","#c5af99",n==="carpet"?2.7:2,n==="rug"||n==="carpet"?1.8:.54),n==="carpet"&&(s.map=Gs("pile"),s.map.repeat.setScalar(.46),s.color.set(Zr.carpet).multiplyScalar(1.28),s.normalScale.setScalar(.87)),n==="rug"&&(s.map=Gs("jute"),s.map.repeat.set(6,4),s.color.copy(i).set(t||Zr.rug).multiplyScalar(1.31)),s.roughnessMap=null,s.roughness=.96):["stone","marble"].includes(n)?(r("white_marble","#d7d0ca",n==="stone"?.33:1.33,0),n==="marble"&&(s.color.setRGB(1.04,1.01,.95),s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
          #ifdef USE_MAP
          vec3 sampleColor=texture2D(map,vMapUv).rgb;
          float tone=dot(sampleColor,vec3(.28,.58,.14));
          diffuseColor.rgb*=vec3(.344+.51*tone);
          #endif`)}),n==="stone"&&(s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
        #ifdef USE_MAP
        float luminance=dot(texture2D(map,vMapUv).rgb,vec3(.3,.5,.2));
        diffuseColor.rgb*=max(.27,.32+.5*luminance);
        #endif`)}),s.roughness=.88):["nickel","silver","brass","mirror"].includes(n)?(s.metalness=.86,s.roughness=n==="mirror"?.024:.28):n==="slate"||n==="ink"?s.roughness=.46:n==="glass"||n==="smoke"?(s.transparent=!0,s.color.set(n==="glass"?13164775:2634297),s.opacity=n==="glass"?.16:.7,s.roughness=.08,s.metalness=.32,s.depthWrite=!1):n==="meshBack"?(s.transparent=!0,s.opacity=.58,s.side=Ke,s.depthWrite=!1):n==="weave"?(s.map=Gs(n),s.transparent=!0,s.opacity=.255,s.depthWrite=!1):n==="display"||n.startsWith("art")||["deck","brick"].includes(n)?(s.map=Gs(n),n==="display"&&(s.emissiveMap=s.map,s.emissive.setScalar(.79),s.roughness=.19)):(n==="glow"||n==="shade")&&s.emissive.set(16763779),pa.set(e,s),s}const Qn=n=>ys(n),_a=new Map,Ro=(n,t)=>{if(!_a.has(n)){const e=t();e.userData.shared=!0,_a.set(n,e)}return _a.get(n)};function kt(n,t=0,e=0,i=0,s=0){const r=new Xs;return n.add(r),r.position.set(t,e,i),r.rotation.y=-xn(s),r}function Ve(n,t,e,i=0,s=0,r=0){const o=new Ee(t,typeof e=="string"?Qn(e):e);return o.position.set(i,s,r),n.add(o),o.castShadow=!o.material.transparent,o.receiveShadow=!0,o}function R(n,t,e,i,s,r,o,a,l=0){l=Math.min(l,r*.495,o*.495,a*.495);const c=Ro(["b",r,o,a,l].join(),()=>l?new tc(r,o,a,l>.025?3:1,l):new Mn(r,o,a));return Ve(n,c,t,e,i,s)}function Pt(n,t,e,i,s,r,o,a=r,l=24){return Ve(n,Ro(["c",r,o,a,l].join(),()=>new Bl(r,a,o,l)),t,e,i,s)}function zn(n,t,e,i,s,r,o=r,a=r){const l=Ve(n,Ro("ball",()=>new bo(.5,20,14)),t,e,i,s);return l.scale.set(r,o,a),l}function Yt(n,t,e,i,s=.012,r=s){const o=new C(...e),a=new C(...i),l=o.clone().lerp(a,.5),c=Pt(n,t,...l,r,o.distanceTo(a),s,12);return c.quaternion.setFromUnitVectors(new C(0,1,0),a.sub(o).normalize()),c}function Rn(n,t,e,i=.009,s=!1){const r=new Vl(e.map(o=>new C(...o)),s);return Ve(n,new Yl(r,e.length*5,i,8,s),t)}function Ui(n,t,e,i,s,r,o){return Ve(n,Ro(["t",r,o].join(),()=>new ql(r,o,8,48)),t,e,i,s)}function rn(n){const t=new Map,e=new oe;n.updateWorldMatrix(!0,!0),e.copy(n.matrixWorld).invert();function i(s){if(!(s.userData.mobile||s.userData.keep))if(s.isMesh&&!s.material.transparent){const r=t.get(s.material)||[];t.set(s.material,r),r.push(s)}else s.children.forEach(i)}n.children.forEach(i);for(const[s,r]of t){if(r.length<2)continue;const o=r.map(l=>{const c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();return c.applyMatrix4(new oe().multiplyMatrices(e,l.matrixWorld)),l.removeFromParent(),c}),a=w_(o);a.userData.merged=!0,Ve(n,a,s)}return n}function Lh(n){n.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()}),n.removeFromParent()}function Ys(n,t,e,i,s=!1){const r=new So(e.map(([l,c])=>new ct(l,-c))),o=new jl(r);o.rotateX(-Math.PI/2);const a=Ve(n,o,t,0,i,0);return s&&(a.material.side=Ke),a.castShadow=!1,a}const A_=[["living","S",3570,3670,900,"triple","living"],["living","S",3540,3670,750,"double"],["living","S",3370,3670,880,"intercom"],["living","S",3140,3670,900,"thermostat"],["living","S",1930,3670,750,"media"],["living","N",2760,0,900,"control"],["living","N",2760,0,750,"double"],["main","E",3305,8440,900,"switch","main"],["main","E",3305,8810,900,"control"],["main","E",3305,8810,750,"double"],["main","E",3305,11010,900,"control"],["main","E",3305,11010,750,"double"],["main","W",0,8610,750,"media"],["main","W",285,7980,1110,"cover"],["guest","W",0,5210,750,"double"],["guest","N",2400,3770,750,"double"],["guest","E",3305,5320,900,"switch","guest"],["guest","E",3305,5580,750,"data"],["guest","E",3305,5740,750,"double"],["hall","N",5675,3380,750,"single"],["hall","E",6515,4615,900,"switch","hall"],["hall","S",4785,5980,900,"switch","utility"],["hall","E",4685,6560,750,"double"],["hall","E",4685,7020,900,"switch","store"],["hall","S",3510,9010,900,"switch","bath"],["hall","S",3510,9010,740,"spur"],["utility","W",4785,6745,905,"spur"],["utility","W",4785,6575,905,"control"],["utility","W",4785,6745,750,"data"],["utility","W",4785,6575,750,"double"],["utility","W",4785,6745,595,"double"],["utility","W",4785,6575,595,"double"],["utility","S",6005,6870,1460,"control"]],R_=A_.map(([n,t,e,i,s,r,o])=>{const[a,l,c]={intercom:[212,124,25],thermostat:[158,69,24],double:[146,86,10],media:[285,173,10],cover:[205,205,8]}[r]||[86,86,10],h={N:0,E:90,S:180,W:-90}[t],d=Math.abs(h)===90,f=e/1e3,u=s/1e3,g=i/1e3,_=Vi.find(p=>p.v===d&&!p.y&&p.h>u+l/2e3&&Math.abs((d?p.x-f:p.z-g)+(d?p.w:p.d)*(["N","W"].includes(t)?1:-1)/2)<1e-4&&Math.abs(d?p.z-g:p.x-f)+a/2e3<=(d?p.d:p.w)/2+1e-4);if(!_)throw Error("Missing support: "+[n,r,e,i]);return{room:n,side:t,x:f,y:u,z:g,a:h,type:r,circuit:o,w:a/1e3,h:l/1e3,d:c/1e3,wall:_}});function Ih(n,t,e,i,s,r){const o=document.createElement("canvas");o.width=512,o.height=Math.round(512*s/i);const a=o.getContext("2d"),l=new yo(o);l.colorSpace=$e;const c=new As({map:l,emissiveMap:l,roughness:.23,metalness:.1});R(n,c,t,0,e,i,s,.001);let h;return d=>{const f=r?d.intercom:d.heating;if(f!==h){if(h=f,a.fillStyle=r?f?"#293e4c":"#101316":"#323e3d",a.fillRect(0,0,512,o.height),a.fillStyle=r?"#d0edea":"#c1d1c0",a.textAlign="center",r&&f){a.lineWidth=6,a.strokeStyle="#e2efe9",a.strokeRect(214,42,84,110),a.fillRect(231,93,11,6),a.font="500 25px sans-serif",a.fillText("ENTRY   /   PREVIEW",256,201);for(let u=0;u<3;u++)a.fillRect(206+u*38,239,24,4)}else r||(a.font="500 45px monospace",a.fillText("SET    °C",256,75),a.font="bold 164px monospace",a.fillText(f.toFixed(1),256,242));c.emissive.setScalar(r?f?.78:0:.29),l.needsUpdate=!0}}}function C_(n,t){const e=[],i=R_.map(({x:s,y:r,z:o,a,w:l,h:c,d:h,wall:d,type:f,circuit:u})=>{const g=kt(n,s,r,o,a),_=t.find(w=>w.w===d).g,p=h+.001,m=(w,T,D,P,b,S=.001,I=p,F=0)=>R(g,w,T,D,I+S/2,P,b,S,F),v=(w,T,D,P,b=p)=>{Pt(g,w,T,D,b+7e-4,P,.0014,P,16).rotation.x=Math.PI/2};m("recess",0,0,l,c,.002,0),m("socket",0,0,l,c,h,.001,.003);function y(w,T,D=.018,P=.032){m("recess",w,T,D+.002,P+.002);const b=m("white",w,T,D,P,.006,p+.001,.001);u&&(b.userData.keep=!0,e.push(S=>b.rotation.x=S.lights[u]?.145:-.145))}function x(w,T,D){m("graphite",w,T+.006,.005,.01);for(const P of[-1,1])m("graphite",w+P*.011,T-.016,.009,.005);y(w+D*.021,T+.02,.012,.019)}switch(f){case"intercom":g.userData.open="intercom",m("ink",-.01,0,.182,.115,.003,p,.0015),e.push(Ih(g,-.01,p+.0037,.152,.086,!0));for(let w=-3;w<=3;w++)m("graphite",.093,w*.004,.012,.0013);v("indicator",.093,-.041,.0018);break;case"thermostat":e.push(Ih(g,-.023,p+8e-4,.061,.037,!1));for(const w of[-1,1]){const T=kt(g,.043+w*.012,0,p);T.userData={keep:!0,open:w<0?"cooler":"warmer"},R(T,"pearl",0,0,.002,.021,.028,.005,.002),R(T,"graphite",0,0,.005,.009,.001,.001),w>0&&R(T,"graphite",0,0,.005,.001,.009,.001)}break;case"triple":case"switch":g.userData.open="light-"+u;for(const w of f==="triple"?[-.021,0,.021]:[0])y(w,0);break;case"single":x(0,0,1);break;case"double":for(const w of[-1,1])x(w*.034,0,-w);break;case"media":m("silver",.017,0,.001,.166),m("silver",-.06,0,.148,.001);for(const w of[-.042,.042]){x(-.096,w,1),x(-.028,w,-1);for(const T of[.05,.096])w>0&&v("nickel",T,w,.008),m("graphite",T,w,w>0?.005:.014,w>0?.005:.009,.001,p+.0014)}break;case"data":m("recess",0,0,.02,.016),m("graphite",0,-.002,.014,.007,.002);break;case"spur":y(.012,0),m("clay",.012,.024,.01,.003),m("pearl",-.014,0,.021,.037,.004);break;case"control":m("trim",0,0,.051,.051,.002);break;case"cover":m("recess",0,0,.177,.177),m("socket",0,0,.174,.174,.002);break}if(l<.15)for(const w of[-1,1])v("recess",w*(l/2-.01),0,.0016);return rn(g),{g,support:_}});return{sync:s=>e.forEach(r=>r(s)),cut:()=>{for(const{g:s,support:r}of i)s.visible=r.visible&&r.scale.y===1}}}class fr extends Ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new nn;const i=this,s=e.color!==void 0?new Gt(e.color):new Gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||fr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new sn,d=new C,f=new C,u=new C,g=new oe,_=new C(0,0,-1),p=new le,m=new C,v=new C,y=new le,x=new oe,w=this.camera,T=new ni(r,o,{samples:c,type:Bi}),D=new Pn({name:l.name!==void 0?l.name:"unspecified",uniforms:du.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=T.texture,D.uniforms.color.value=s,D.uniforms.textureMatrix.value=x,this.material=D,this.onBeforeRender=function(P,b,S){if(f.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(f,u),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(f),g.extractRotation(S.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(u),v.subVectors(f,_),v.reflect(d).negate(),v.add(f),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(d),w.lookAt(v),w.far=S.far,w.updateMatrixWorld(),w.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(w.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const F=w.projectionMatrix;y.x=(Math.sign(p.x)+F.elements[8])/F.elements[0],y.y=(Math.sign(p.y)+F.elements[9])/F.elements[5],y.z=-1,y.w=(1+F.elements[10])/F.elements[14],p.multiplyScalar(2/p.dot(y)),F.elements[2]=p.x,F.elements[6]=p.y,F.elements[10]=p.z+1-a,F.elements[14]=p.w,i.visible=!1;const X=P.getRenderTarget(),k=P.xr.enabled,W=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(T),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(b,w),P.xr.enabled=k,P.shadowMap.autoUpdate=W,P.setRenderTarget(X);const $=S.viewport;$!==void 0&&P.state.viewport($),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}}fr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Uh={type:"change"},nc={type:"start"},Nu={type:"end"},Kr=new vo,Nh=new sn,P_=Math.cos(70*ar.DEG2RAD),De=new C,tn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},va=1e-6;class D_ extends H0{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Oi,this._lastTargetPosition=new C,this._quat=new Oi().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new oh,this._sphericalDelta=new oh,this._scale=1,this._panOffset=new C,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new C,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I_.bind(this),this._onPointerDown=L_.bind(this),this._onPointerUp=U_.bind(this),this._onContextMenu=H_.bind(this),this._onMouseWheel=F_.bind(this),this._onKeyDown=B_.bind(this),this._onTouchStart=z_.bind(this),this._onTouchMove=k_.bind(this),this._onMouseDown=N_.bind(this),this._onMouseMove=O_.bind(this),this._interceptControlDown=V_.bind(this),this._interceptControlUp=G_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uh),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=tn:i>Math.PI&&(i-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=De.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kr.origin.copy(this.object.position),Kr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kr.direction))<P_?this.object.lookAt(this.target):(Nh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kr.intersectPlane(Nh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>va||8*(1-this._lastQuaternion.dot(this.object.quaternion))>va||this._lastTargetPosition.distanceToSquared(this.target)>va?(this.dispatchEvent(Uh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function L_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function I_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function U_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nu),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function N_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case gs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case gs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(nc)}function O_(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function F_(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(nc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Nu))}function B_(n){this.enabled!==!1&&this._handleKeyDown(n)}function z_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(nc)}function k_(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function H_(n){this.enabled!==!1&&n.preventDefault()}function V_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const W_=[{x:-1.845,z:2.12,w:.05,d:4},{x:-1.015,z:.145,w:1.71,d:.05},{x:-1.015,z:4.095,w:1.71,d:.05}];function ro(n,t,e,i,s){const r=kt(n,t,0,e,i);for(const a of[.06,1.115])R(r,"rust",0,a,0,s,.042,.065);const o=Math.ceil(s/.106);for(let a=0;a<=o;a++)R(r,"rust",s*(a/o-.5),.59,0,.021,1.05,.055)}function xa(n,t,e,i=!1,s=1){for(const r of[-1,1]){const o=r*(t/2-.024),a=e/2+r*(e/2-.024);R(n,"frame",o,e/2,0,.048,e,.066,.003),R(n,"frame",0,a,0,t-.094,.048,.066,.003),R(n,"gasket",r*(t/2-.049),e/2,0,.007,e-.092,.029),R(n,"gasket",0,e/2+r*(e/2-.049),0,t-.092,.007,.029),R(n,"trim",r*(t/2-.041),e/2,-s*.027,.013,e-.084,.016,.002),R(n,"trim",0,e/2+r*(e/2-.041),-s*.027,t-.084,.013,.016,.002),R(n,"cladding",o,e/2,s*.035,.046,e,.006),R(n,"cladding",0,a,s*.035,t-.092,.046,.006)}R(n,"glass",0,e/2,0,t-.096,e-.096,.014),i&&(R(n,"frame",0,1.015,0,t,.071,.068,.004),R(n,"cladding",0,1.015,.036,t,.07,.005),R(n,"nickel",0,1.036,-.049,.134,.016,.032,.005))}function Oh(n,t,e,i,s=!1,r=!1){const o=s?.034:.021;s||r?R(n,"nickel",t,e-.031,i*(o+.005),.034,.161,.012,.005):Yt(n,"nickel",[t,e,i*o],[t,e,i*(o+.01)],.026),(s||r)&&(Yt(n,"graphite",[t,e-.073,i*(o+.011)],[t,e-.073,i*(o+.015)],.008),R(n,"nickel",t,e-.073,i*(o+.019),.012,.023,.011,.003)),Yt(n,"nickel",[t,e,i*(o+.007)],[t,e,i*(o+.053)],.011),R(n,"nickel",t-.055,e,i*(o+.051),.134,.017,.021,.007)}function X_(n,t,e,i,s){R(n,"nickel",.18,i-.067,-.048,.209,.069,.053,.005),R(n,"graphite",.24,i-.021,-.043,.369,.011,.014);for(const r of[-1,1])Yt(n,"nickel",[e/2,1.49,r*.021],[e/2,1.49,r*.027],.012);Yt(n,"ink",[e/2,1.49,-.026],[e/2,1.49,-.029],.007),R(n,"nickel",e-.081,1.255,-.027,.092,.032,.012,.003),R(n,"graphite",e-.081,1.255,-.035,.074,.006,.004),R(t,"nickel",e+.025,1.26,-s/2-.023,.022,.059,.009,.003);for(let r=0;r<11;r++){const o=zn(t,"nickel",e+.025+r%2*.003,1.249-r*.011,-s/2-.031,.007,.017,.007);o.rotation.z=r%2?.32:-.32}}function j_(n,t,e){const i=kt(n,t.x,t.y,t.z,t.base),s=t.length,r=t.h,o=t.id==="entry",a=_i.includes(t),l=t.id==="balcony",c=o?"entryOak":"doorWhite",h=/^(store|laundry)/.test(t.id),d=kt(i);for(const f of h?[0]:[0,s])if(R(d,"frame",f,r/2,0,.035,r,t.t+.009,.003),a&&!l)for(const u of[-1,1]){const g=f===0?-.022:s+.022;R(d,"trim",g,r/2,u*(t.t/2+.009),.063,r,.018,.002),R(d,"frame",g+(f===0?.022:-.022),r/2,u*(t.t/2+.018),.012,r,.005,.001)}if(R(d,"frame",s/2,r,0,s,.035,t.t+.01,.003),a&&!l)for(const f of[-1,1])R(d,"trim",s/2-(h?.027:0),r+.023,f*(t.t/2+.009),s+(h?.054:.108),.062,.018,.002);if((a||t.id==="juliet"||t.id==="fixed")&&R(d,l||!a?"cladding":"nickel",s/2,.006,0,s,.012,t.t+.014),e.push({o:t,g:i,frame:d}),a){const f=kt(i);if(l)xa(kt(f,s/2,.013,0),s-.031,r-.032,!1,-1);else{const u=h?.0016:.02;h&&t.id.endsWith("R")&&R(f,"recess",s-.001,r/2-.004,0,.002,r-.03,.041),R(f,c,(s+.02-u)/2,r/2-.004,0,s-.02-u,r-.03,.042,.002);const g=-Math.sign(t.delta)*.031;for(const _ of h?[.018]:[.018,s-.018])R(d,"trim",_,r/2,g,.022,r,.017);R(d,"trim",s/2,r-.017,g,s,.022,.017),o&&X_(f,d,s,r,t.t)}for(const u of[.21,r*.51,r-.202]){const g=Math.sign(t.delta)*(l?.036:.023);Pt(f,"nickel",.019,u,g,.006,.086);for(const _ of[-1,1])Pt(f,"graphite",.019,u+_*.018,g,.0063,.0018)}if(!h||t.id.endsWith("R"))for(const u of[-1,1])Oh(f,s-(l?.041:h?.056:.084),l?1.08:.94,u,l,o);rn(f),e.at(-1).pivot=f,Ys(n,"oakFloor",[[0,-1],[1,-1],[1,1],[0,1]].map(([u,g])=>t.v?[t.x+g*t.t/2,t.z+u*(t.base===90?s:-s)]:[t.x+u*(t.base===0?s:-s),t.z+g*t.t/2]),-.002)}else{const f=t.id==="juliet"||t.id==="fixed",u=f?0:r*.25,g=t.v?1:-1;u&&(xa(kt(d,s/2,0,0),s,u,!1,g),R(d,"white",s/2,-.018,0,s+.045,.036,.226));for(let _=0;_<2;_++){const p=t.id==="juliet"?_===0:t.id!=="fixed",m=kt(i,_*s/2,f?0:r,0),v=kt(m,s/4,f?0:u-r,0);xa(v,s/2,r-u,t.id==="fixed"&&_===0,g),p&&(f?Oh(v,s/4-.029,1.064,-1,!0):(R(v,"nickel",0,.027,-g*.038,.046,.023,.012,.003),R(v,"nickel",.046,.027,-g*.054,.132,.016,.027,.006)),(e.at(-1).sashes??=[]).push(m)),rn(m)}t.id==="juliet"&&ro(d,s/2,.178,0,s)}rn(d)}const q_=n=>({main:"carpet",guest:"carpet",bath:"marble",terrace:"deck"})[n]||"oakFloor";function Y_(n){const t=kt(n),e=kt(n),i=[],s=[],r={},o={},a=kt(n),l=kt(n);for(const h of Object.values(Me)){r[h.id]=Ys(t,q_(h.id),h.poly,0),Ys(l,"edge",h.poly,-.145);for(let d=0;d<h.poly.length;d++){const[f,u]=h.poly[d],[g,_]=h.poly[(d+1)%h.poly.length];R(l,"edge",(f+g)/2,-.075,(u+_)/2,Math.abs(g-f)+.012,.147,Math.abs(_-u)+.012)}h.id!=="terrace"&&(Ys(e,"ceiling",h.poly,h.height,!0).castShadow=!0,h.height<2.5&&Ys(e,"ceiling",h.poly,2.5,!0)),o[h.id]=Qn("paint").clone()}for(const h of Vi){const{x:d,z:f,w:u,d:g,h:_,y:p,r:m}=h,v=kt(n,d,0,f),y=R(v,m==="bath"?"marble":o[m],0,p+_/2,0,u,_,g),x=fi(d+(h.v?u/2+.031:0),f+(h.v?0:g/2+.031)),w=fi(d-(h.v?u/2+.031:0),f-(h.v?0:g/2+.031));if(x&&w&&x!==w){const T=Array(6).fill(y.material);T[h.v?0:4]=x==="bath"&&h.v===!1?Qn("marble"):o[x],T[h.v?1:5]=w==="bath"?Qn("marble"):o[w],y.material=T}R(v,"cut",0,p+_+.001,0,u+.001,.005,g+.001),p||((h.part!=="sill"||h.h>.1)&&R(a,"trim",d,.053,f,u+.026,.106,g+.026,.003),R(l,"edge",d,-.077,f,u,.155,g)),i.push({g:v,w:h,solid:y})}for(const h of[..._r,..._i])j_(n,h,s);ro(a,-1.845,2.12,90,4),ro(a,-1.015,.145,0,1.71),ro(a,-1.015,4.095,0,1.71);for(const h of[.415,3.875])R(a,"brick",-.16,1.25,h,.05,0+2.5,h<1?.59:.49);const c=kt(n);R(c,"edge",7.655,-.03,5.31,1.8,.06,4.4),R(c,"paint",8.53,1.15,5.31,.075,2.3,4.4),R(c,"trim",8.48,.062,5.31,.02,.124,4.4),R(c,"ceiling",7.655,2.33,5.31,1.8,.06,4.4);for(const h of[-1,1])R(c,"paint",7.655,1.15,5.31+h*2.19,1.8,2.3,.075),Pt(c,"glow-hall",7.64,2.29,5.31+h*.86,.128,.024);return rn(c),rn(a),rn(l),{landing:c,base:t,high:i,openings:s,floors:r,paints:o,tops:e,trim:a,slab:l}}const Ue={};function Te(n,t,e,i,s,r="",o=null,a="",l="wood",c="IKEA"){Ue[n]={name:t,w:e,d:i,h:s,model:r,price:o,brand:r?c:"",finish:l,url:a&&!a.startsWith("https")?"https://www.ikea.com/gb/en/p/"+a+"/":a}}Te("sofa","三人沙发|Three-seat sofa",2.04,.89,.78,"LANDSKRONA",599,"landskrona-3-seat-sofa-gunnared-light-green-metal-s09270323","fabric");Te("arm","休闲椅|Armchair",.64,.78,.76,"EKENÄSET",179,"ekenaeset-armchair-kilanda-light-beige-50533492","accent");Te("coffee","圆茶几|Coffee table",.7,.7,.42,"BORGEBY",129,"borgeby-coffee-table-birch-veneer-70389356");Te("dining","四人圆桌|Dining table",1.05,1.05,.74,"LISABO",149,"lisabo-table-ash-veneer-40416498");Te("seat","餐椅|Dining chair",.45,.51,.81,"ODGER",69,"odger-chair-white-beige-60359996","accent");Te("rug","编织地毯|Woven rug",2.3,1.6,.014,"LOHALS",129,"lohals-rug-flatwoven-natural-50277393","rug");Te("console","电视柜|Media console",1.784,.372,.549,"TONSTAD",249,"tonstad-tv-bench-oak-veneer-00489302");Te("tv","75″ Mini LED|75″ Mini LED",1.6706,.0471,.9583,"QN80F",null,"https://www.samsung.com/uk/tvs/qled-tv/qn80f-75-inch-neo-qled-4k-mini-led-smart-tv-qe75qn80fauxxu/","black","Samsung");Te("oled","77″ OLED|77″ OLED",1.711,.0471,.982,"OLED77C56LB",null,"https://www.lg.com/uk/tvs-soundbars/oled-evo/oled77c56lb/","black","LG");Te("roundMirror","圆镜|Round mirror",.8,.03,.8,"LINDBYN",65,"lindbyn-mirror-black-50458614","black");Te("lamp","落地灯|Floor lamp",.39,.39,1.46,"LAUTERS",50,"lauters-floor-lamp-ash-white-40405046");Te("desk","升降桌|Standing desk",1.4,.6,.74,"MITTZON",395,"mittzon-desk-sit-stand-electric-birch-veneer-white-s09528243");Te("work","书桌|Study desk",1.05,.5,.75,"MICKE",79,"micke-desk-white-80213074");Te("chair","办公椅|Office chair",.62,.6,1.29,"MARKUS",159,"markus-office-chair-vissle-light-grey-50521861","fabric");Te("wardrobe","三门衣柜|Three-door wardrobe",1.5,.6,2.364,"PAX / FORSAND",585,"pax-forsand-wardrobe-combination-white-white-s29529294","white");Te("shoe","鞋柜 × 2|Shoe storage × 2",.52,.18,.78,"TRONES",25,"trones-shoe-cabinet-storage-white-00397307");Te("rack","金属货架|Steel shelves",.85,.4,1.9,"BROR",105,"bror-shelving-unit-black-s09619403","black");Te("dryer","热泵烘干机|Heat pump dryer",.598,.545,.846,"BM3T3713",null,"https://www.beko.co.uk/appliances/laundry/tumble-dryers/product/7kg-tumble-dryer-bm3t3713-white","white","Beko");for(const[n,t,e,i,s]of[["bed",1.8,2,"Super King","size-super-king-divan-bases"],["double",1.35,1.9,"Double","low-divans"],["king",1.5,2,"King","size-king-size-divan-bases"]])Te(n,i+" 床|"+i+" bed",t+.04,e+.095,1.16,i,null,"https://divanbasedirect.co.uk/collections/"+s,"fabric","Divan Base Direct");for(const[n,t,e,i,s,r="wood",o]of[["pendant","织物吊灯|Pendant shade",.62,.62,.49,"wood","pendant lamp"],["side","床头柜与灯|Bedside & lamp",.39,.36,.94,"wood","bedside table"],["hallunit","走廊矮柜|Hall console",.73,.171,.79,"wood","console table"],["hook","挂衣钩|Coat hooks",.55,.07,.15,"wood","coat hooks"],["plant","绿植|Indoor plant",.4,.4,1.52,"clay","potted plant"],["art","装饰画|Wall art",.84,.036,.95,"wood","wall art"],["drape","落地窗帘|Drapes",1.83,.14,2.44,"curtain","curtains"],["patio","户外折叠桌椅|Bistro set",.62,1.63,.8,"wood","TÄRNÖ"],["linen","浴巾架|Towel stand",.45,.24,1.44,"wood","towel stand"],["bin","垃圾桶|Waste bin",.18,.18,.28,"white","bathroom bin"],["hamper","洗衣篮|Laundry basket",.34,.34,.51,"rug","laundry basket"],["kettle","热水壶|Kettle",.19,.21,.25,"black"],["rice","电饭煲|Rice cooker",.24,.27,.24,"white"],["fryer","空气炸锅|Air fryer",.27,.315,.32,"black"],["micro","微波炉|Microwave",.445,.33,.262,"black"],["vac","吸尘器|Vacuum",.23,.2,1.16,"graphite","stick vacuum"]])Te(n,t,e,i,s,"",null,o?"https://www.ikea.com/gb/en/search/?q="+encodeURIComponent(o):"https://www.currys.co.uk/search?q="+encodeURIComponent(t.split("|")[1]),r);const pr=[{name:"交付原貌|As delivered"},{name:"温馨原木|Warm oak",wood:"#9d704f",fabric:"#e3d4be",accent:"#758376",rug:"#e7d8be",curtain:"#d2c5b2"},{name:"深灰暖木|Smoked walnut",wood:"#774c36",fabric:"#525352",accent:"#bd734b",rug:"#c7b6a1",curtain:"#565b59"},{name:"燕麦暖白|Oat & ivory",wood:"#d7b58e",fabric:"#f6ebda",accent:"#b19381",rug:"#d0bba8",curtain:"#f3e9d5"}];Object.assign(Ue.patio,{model:"TÄRNÖ",brand:"IKEA",price:50,url:"https://www.ikea.com/gb/en/p/taernoe-table-2-chairs-outdoor-black-light-brown-stained-s69898415/"});Te("hamper","洗衣篮|Laundry basket",.4,.4,.64,"SALUDING",45,"saluding-laundry-basket-handmade-bamboo-70503583","rug");Te("hook","挂衣钩|Coat hooks",.5,.08,.13,"LANDKRABBA",15,"landkrabba-rack-with-5-hooks-white-60531893");Te("bin","垃圾桶|Waste bin",.17,.17,.26,"EKOLN",10,"ekoln-waste-bin-beige-10623475","white");function ic(n,t,e,i,s,r=0,o=0,a={}){const{w:l,d:c,h}=Ue[t];return{id:n,type:t,r:e,x:i,z:s,a:r,y:o,w:l,h,d:c,...a}}function po(n){const t=[];function e(l,c,h,d,f,u,g=l,_){t.push(ic(g,l,c,h,d,f,u,_))}const i="living",s="main",r="guest",o="terrace",a="bath";e("pendant",i,3.25,1.79,0,2.01,"livingLight"),e("pendant",s,1.65,9.11,0,2.01,"mainLight",{w:.51,d:.51}),e("pendant",r,1.64,5.46,0,2.01,"guestLight",{w:.5,d:.5}),n!==2&&e("roundMirror",i,3.76,.023,0,1.122),e("sofa",i,1.847,.669),e("rug",i,1.965,1.865),e("coffee",i,1.925,1.913),e("arm",i,.529,1.956,-65),e("console",i,2.11,3.453,180),e("tv",i,2.11,3.6,180,.728),e("lamp",i,1.062,2.973),e("plant",i,.41,1.056,0,0,"tree"),e("dining",i,3.953,1.592);for(let l=0;l<4;l++)e("seat",i,3.953+Math.sin(l*Math.PI/2)*.634,1.592-Math.cos(l*Math.PI/2)*.634,l*90,0,"seat"+l);e("drape",i,-.002,2.125,-90,0,"balconyDrape",{w:2.81}),e("drape",i,1.86,.091,0,0,"loungeDrape"),e("art",i,3.368,3.64,180,1.24,"picture",{w:.49,h:.72});for(const[l,c,h]of[["rice",6.31,.432],["micro",6.32,2.046],["fryer",6.29,.88],["kettle",4.994,2.733]])e(l,i,c,h,l==="kettle"?180:l==="rice"?0:90,.9);return e("bed",s,2.231,9.863,90),e("side",s,3.082,8.704,90,0,"side1"),e("side",s,3.082,11.015,90,0,"side2"),e("desk",s,1.044,7.587),e("chair",s,1.1,8.22,180,0,"chair1"),e("drape",s,.106,9.75,-90,0,"masterDrape"),e("art",s,1.844,11.613,180,1.174,"masterArt",{h:.87}),e("rug",s,1.409,9.91,90,0,"masterRug"),e("double",r,.985,4.812,0,0,"guestBed"),e("wardrobe",r,.89,6.821,180),e("work",r,3.015,5.79,90),e("chair",r,2.452,5.76,-90,0,"chair2"),e("drape",r,.065,6.24,-90,0,"studyDrape",{w:1.74,d:.086}),e("art",r,.985,3.81,0,1.28,"studyArt",{h:.72}),e("shoe","hall",5.81,3.513),e("hook","hall",6.44,3.98,90,1.58),e("hallunit","hall",3.513,6.832,-90),e("dryer","utility",5.238,6.492,180),e("rack","store",5.303,7.688,90),e("vac","store",5.401,8.79,90),e("linen",a,3.56,10.672,-90),e("hamper",a,3.67,9.405),e("bin",a,5.142,9.994),e("patio",o,-1.007,1.665),e("plant",o,-1.458,3.616,0,0,"patioPlant",{h:1.11}),n===2&&e("plant","hall",5.082,3.698,0,0,"extraPlant"),n===3&&e("art","hall",3.441,6.778,-90,1.19,"hallArt",{w:.59,h:.77}),t}for(const[n,t,e,i]of[["roundMirror","#272728","黑框 · 厚度估算|Black frame · estimated depth"],["sofa","#aab499","Gunnared 浅绿 · 金属腿|Gunnared light green · metal"],["arm","#d5c8b8","Kilanda 浅米 · 深色山毛榉|Kilanda light beige · dark beech","fabric"],["seat","#dfcdbb","白米色木塑|White/beige composite","white"],["coffee","#e6d3ad","桦木贴皮|Birch veneer"],["dining","#e6ceab","白蜡木贴皮|Ash veneer"],["lamp","#b9946b","白蜡木 · 白灯罩|Ash · white shade"],["console","#b99a74","橡木贴皮|Oak veneer"],["rug","#96785b","原色黄麻|Natural jute"],["desk","#ecdbb8","桦木贴皮 · 白架|Birch veneer · white"],["work","#f6f6f5","白色|White","white"],["chair","#b8b8ba","Vissle 浅灰 · 白架|Vissle light grey · white"],["wardrobe","#f5f5ef","白色 · 三扇平板门|White · three flat doors"],["shoe","#f5f3eb","白色|White","white"],["rack","#212123","黑色钢架|Black steel"],["hook","#f8f6f1","白底 · 黑钩|White · black hooks","white"],["bin","#b9aa9f","米色 · 金属盖|Beige · metal lid"],["hamper","#e3c88b","手编竹材|Woven bamboo"],["patio","#99734c","浅棕着色 · 黑架|Light brown stain · black"],["dryer","#f9f9f7","白色|White"],["tv","#181818","黑色|Black"],["oled","#171719","深色|Dark"]])Object.assign(Ue[n],{colour:t,label:e,finish:i||Ue[n].finish});const $_={...Ue.sofa,colour:"#565559",label:"Gunnared 深灰 · 金属腿|Gunnared dark grey · metal",url:"https://www.ikea.com/gb/en/p/landskrona-3-seat-sofa-gunnared-dark-grey-metal-s19270308/"},sc=(n,t)=>n.type==="sofa"&&t===2?$_:Ue[n.type],ml=(n,t)=>n.colour||pr[t]?.[n.finish],Ou=(n,t)=>!!(n.color||n.finish||n.w!==t.w||n.d!==t.d||n.h!==t.h),Fu=n=>["seat","desk"].includes(n.type)?"英国页标注清仓，购买前请查库存。|Last chance to buy. Check UK stock.":"",ii=[];function Ln(n,t,e,i,s,r,o,a,l=0,c=0){ii.push({id:n,r:t,name:e,x:i,z:s,w:r,d:o,h:a,a:l,y:c,fixed:!0})}Ln("bank","living","冰箱 · 烤箱|Fridge · oven",5.39,.31,1.26,.62,2.19);Ln("corner","living","转角台面|Corner worktop",6.3075,.413,.414,.575,.9,90);Ln("hob","living","灶台|Hob",6.285,1.46,1.68,.62,.9,90);Ln("sink","living","洗碗机 · 水槽|Dishwasher · sink",5.7,2.6175,1.79,.635,.9,180);Ln("built","main","嵌入衣柜|Built-in wardrobe",2.54,6.91,1.51,.626,2.28);Ln("washer","utility","原配洗衣机|Washer",5.91,6.495,.6,.615,.85,180);Ln("tub","bath","浴缸|Bath",4.46,11.298,1.71,.7,.55,180);Ln("ledge","bath","木饰面台|Vanity ledge",5.45,10.045,1.87,.27,.89,90);Ln("wc","bath","坐便器|Toilet",5.04,9.554,.38,.55,.45,90);Ln("basin","bath","台盆|Basin",5.11,10.475,.59,.4,.87,90);for(const[n,t,e,i,s]of[["living",3.76,.073,1.25,0],["guest",2.21,6.425,.76,180],["main",1.84,11.579,.95,180],["hall",3.475,6.12,.6,-90],["bath",3.475,10.05,.54,-90]])Ln("heat"+n,n,"暖气片|Radiator",t,e,i,.105,n==="bath"?1.12:.66,s,.145);const Xt="nickel",ie="white",hn="slate",ps="black",Un="stone";function Z_(n,t,e,i,s=.27){const r=kt(n,t,e,i);Pt(r,Xt,0,s*.38,0,.019,s*.76),Rn(r,Xt,[[0,.14,0],[0,s,0],[0,s+.05,.08],[0,s,.16],[0,s-.055,.16]],.014),Yt(r,Xt,[.02,.035,0],[.06,.124,.03])}function Bu(n,t=!1){R(n,ie,0,.436,-.02,.595,.817,.559,.015),R(n,"trim",0,.78,.268,.59,.118,.018,.005),R(n,ps,.146,.775,.279,.208,.061,.006);for(let e=0;e<4;e++)R(n,"silver",.07+e*.046,.725,.28,.027,.008,.005);R(n,Xt,-.184,.808,.28,.143,.009,.009),Yt(n,ie,[-.024,.778,.27],[-.024,.778,.306],.044);for(const[e,i,s]of[[Xt,.224,.267],[t?ps:ie,.214,.278],["ink",.167,.291],["smoke",.15,.296]])Yt(n,e,[0,.416,s-.02],[0,.416,s+.018],i);Ui(n,Xt,0,.416,.317,.165,.004),t&&R(n,"silver",-.112,.096,.262,.305,.083,.012)}function K_(n,t,e){if(t==="bank"){R(n,"paint",0,2.345,-.015,e,.31,.59),R(n,hn,.619,1.095,-.002,.022,2.19,.615),R(n,hn,0,.054,-.02,e,.108,.518),R(n,"ink",.009,1.122,-.02,e-.024,2.13,.56);for(const[s,r,o]of[[-.312,.423,.669],[-.312,1.475,1.42],[.31,.469,.762],[.31,1.824,.718]])R(n,hn,s,r,.284,.615,o,.044,.005);R(n,hn,-.62,1.095,0,.02,2.19,.62,.003),R(n,"ink",.31,1.155,.282,.603,.604,.043,.006),R(n,"graphite",.31,1.4,.307,.598,.115,.008,.002),R(n,"black",.31,1.41,.313,.144,.054,.008);for(let s=0;s<7;s++)R(n,"silver",.223+s*.029,1.365,.315,.008,.004,.004);for(const s of[.985,1.032,1.164])R(n,Xt,.31,s,.306,.489,.004,.003);R(n,"smoke",.31,1.105,.31,.51,.35,.009);for(const s of[.12,.49])Yt(n,Xt,[s,1.405,.3],[s,1.405,.333],.023);Yt(n,Xt,[.058,1.33,.355],[.565,1.33,.355],.014),R(n,ps,-.315,.06,.245,.34,.038,.016);for(let s=0;s<10;s++)R(n,hn,-.47+s*.034,.06,.255,.003,.039,.006);return}if(t==="corner"){R(n,"paint",1.1575,2.345,-.1125,2.729,.31,.35),R(n,hn,0,.43,0,e,.86,.571),R(n,Un,0,.881,0,e,.038,.575),R(n,Un,0,1.18,-.2755,e,.56,.024),R(n,Un,-e/2+.012,1.18,.012,.024,.56,.551),R(n,hn,0,1.825,-.123,e-.004,.73,.328,.004),R(n,hn,-.137,1.825,.163,.14,.73,.245,.004);return}const i=t==="hob";i?R(n,"ink",0,.485,-.025,e,.772,.54):R(n,"ink",0,.485,.23,e,.772,.03),R(n,"graphite",0,.06,-.066,e,.12,.46);for(let s=0;s<3;s++){const r=e*((s+.5)/3-.5);if(i&&s===1){for(const[o,a]of[[.292,.37],[.599,.186],[.786,.158]])R(n,hn,r,o,.276,e/3-.006,a,.05,.003);R(n,Xt,r,.49,.306,.544,.022,.016)}else R(n,hn,r,.483,.276,e/3-.006,.75,.05,.004);i&&R(n,hn,r,s===1?1.9:1.825,-.144,e/3-.006,s===1?.58:.73,.328,.005)}if(R(n,Un,0,1.18,i?-.298:-.3055,e,.56,.024),i){R(n,Un,0,1.53,-.298,.56,.14,.024),R(n,Un,0,.881,0,e,.038,.62),R(n,ps,0,.905,0,.59,.009,.511,.006);for(const s of[-1,1])for(const r of[-1,1])Ui(n,"ink",.145*s,.9095,.117*r,.093,65e-5).rotation.x=Math.PI/2;R(n,Xt,0,1.59,-.13,.547,.036,.32);for(const s of[-1,1]){R(n,"glow-living",s*.56,1.457,-.108,.545,.009,.012),R(n,ie,s*.49,1.054,-.277,.149,.089,.017,.005);for(const r of[-1,1])for(const[o,a]of[[-.012,-.009],[.012,-.009],[0,.012]])R(n,ps,s*.49+r*.034+o,1.054+a,-.267,.004,.007,.003)}}else{R(n,Un,-.58,1.18,-.141,.63,.56,.31),R(n,"paint",-.58,1.98,-.157,.63,1.04,.321),R(n,Un,-.883,1.18,.164,.024,.56,.307),R(n,hn,-.729,1.825,.166,.328,.73,.301,.004),R(n,"glow-living",-.614,1.457,.161,.012,.009,.291);const s=.003,r=.036;for(const o of[-1,1]){const a=e/2-.17-o*s;R(n,Un,s+o*(.17+a/2),.881,0,a,.038,.635);const l=.3175-.2-o*r;R(n,Un,s,.881,r+o*(.2+l/2),.34,.038,l),R(n,Xt,s+o*.181,.903,r,.023,.006,.446,.002),R(n,Xt,s,.903,r+o*.211,.34,.006,.023,.002),R(n,Xt,s+o*.169,.812,r,.004,.184,.4),R(n,Xt,s,.812,r+o*.199,.34,.184,.004)}R(n,"silver",s,.726,r,.34,.009,.4),Pt(n,"graphite",s,.733,r-.064,.046,.005),Pt(n,Xt,s,.736,r-.064,.038,.004),R(n,ps,s,.856,r-.195,.054,.009,.004);for(let o=0;o<7;o++)R(n,"pearl",.445,.901,r+(o-3)*.043,.376,.003,.006,.001);Z_(n,s,.9,-.225),R(n,hn,e/2,.447,0,.018,.89,.627)}}function zu(n,t,e,i,s,r,o=ie){if(r!=="built"){const c=t/3;R(n,o,0,i/2,-e/2+.004,t,i,.008);for(const h of[-.741,.232,.25,.741])R(n,o,h,i/2,-.011,.018,i,e-.022);for(const h of[.075,1.989,i-.009])R(n,o,0,h,-.011,t,.018,e-.022);R(n,o,0,.034,.251,t,.068,.018);for(const[h,d]of[[-.25,.943],[.5,.448]])Yt(n,Xt,[h-d/2,1.855,0],[h+d/2,1.855,0],.014);R(n,"glass",.5,.94,-.014,.446,.014,.535);for(let h=0;h<3;h++)R(n,o,.5,.348+h*.178,-.022,.433,.153,.507,.004);for(let h=0;h<6;h++)R(n,Xt,.5,.106+h*.021,.22,.422,.004,.005);for(const h of[.825,.889])R(n,o,.5,h,-.02,.44,.039,.516);for(let h=0;h<3;h++){const d=h?1:-1,f=kt(n,(h-1)*c+d*(c/2-.012),0,e/2-.01);f.userData.mobile=!0,R(f,o,-d*(c/2-.012),i/2+.031,0,c-.004,i-.069,.02,.002);for(const u of[.2,.85,1.52,2.21])R(f,Xt,-d*.02,u,-.027,.039,.054,.035,.004);rn(f),s.push({key:r,g:f,axis:"y",angle:d*1.501,width:c-.014})}return}const a="cabinetGrey",l=t/3;R(n,a,0,i+(2.5-i)/2,0,t,2.5-i,e),R(n,a,0,.036,0,t,.072,e-.038),R(n,a,0,i/2,-e/2+.012,t,i,.024);for(const c of[-t/2+.012,l/2,t/2-.012])R(n,a,c,i/2,-.013,.024,i,e-.026);for(const c of[.08,1.811,i-.016])R(n,a,0,c,-.015,t,.032,e-.031);for(let c=1;c<5;c++)R(n,"pearl",l,.083+c*.345,-.025,l-.021,.02,e-.061);Yt(n,Xt,[-t/2+.017,1.727,0],[l/2,1.727,0],.014);for(let c=0;c<3;c++){const h=c?1:-1,d=(c-1)*l,f=kt(n,d+h*(l/2-.012),0,e/2-.013);f.userData.mobile=!0;const u=kt(f,-h*(l/2-.012),0,0);R(u,a,0,(i+.071)/2,0,l-.004,i-.08,.019,.002);for(const _ of[-1,1])R(u,a,_*(l/2-.033),(i+.071)/2,.013,.061,i-.082,.009,.001);for(const _ of[.105,.754,1.421,i-.042])R(u,a,0,_,.013,l-.126,.063,.009,.001);const g=-h*(l/2-.033);for(const _ of[.862,1.209])R(u,"graphite",g,_,.032,.012,.014,.03,.002);R(u,"graphite",g,1.0355,.048,.015,.362,.014,.002);for(let _=-1;_<=1;_++)R(u,Xt,g+_*.004,1.0355,.056,.0014,.359,.002);for(const _ of[.22,1.04,i-.19])R(u,Xt,-g,_,-.021,.055,.051,.024,.005);rn(f),s.push({key:r,g:f,axis:"y",angle:h*1.501,width:l-.014})}}function J_(n,t,e){if(t==="tub"){R(n,"smokedOak",0,.246,.32,e,.454,.022),R(n,"recess",0,.018,.318,e,.036,.018),R(n,Xt,0,.469,.333,e,.009,.009),Pt(n,Xt,-.562,.157,0,.04,.007);for(const i of[-1,1])R(n,ie,i*.807,.47,0,.092,.151,.697,.038),R(n,ie,0,.47,i*.312,e,.15,.077,.025),R(n,ie,0,.301,.255*i,1.57,.391,.056,.022).rotation.x=i*.18,R(n,ie,i*.748,.293,0,.075,.421,.59,.028).rotation.z=-i*.16;R(n,ie,0,.129,0,1.523,.05,.58),R(n,"glass",-.441,1.34,.326,.802,1.588,.012),R(n,Xt,-.04,1.34,.326,.012,1.59,.018);for(const i of[.71,1.96])R(n,Xt,-.052,i,.326,.043,.089,.03,.006);Yt(n,Xt,[-.769,1.528,.106],[-.714,1.744,.103],.016),Yt(n,Xt,[-.735,1.752,.103],[-.7,1.745,.103],.054);for(const i of[-.088,.088])R(n,Xt,-.783,.578,i,.069,.071,.042,.008);R(n,Xt,-.738,.599,0,.119,.022,.041,.005),R(n,Xt,-.844,1.34,.326,.024,1.588,.036),Yt(n,Xt,[-.812,.788,0],[-.812,2.092,0],.014),Yt(n,Xt,[-.815,2.06,0],[-.55,2.06,0],.013),Pt(n,Xt,-.55,2.032,0,.115,.033),Yt(n,Xt,[-.773,.824,-.16],[-.773,.824,.16],.029),Rn(n,Xt,[[-.77,.82,0],[-.57,.59,.04],[-.72,1.37,.105],[-.771,1.77,.102]],.009),R(n,"marble",.956,.3,0,.198,.6,.7)}else if(t==="ledge"){for(const[i,s,r,o]of[[-.385,.44,1.1,.88],[.8225,.44,.225,.88],[.4375,.1675,.545,.335],[.4375,.738,.545,.284]])R(n,"marble",i,s,0,r,o,.27);R(n,"espresso",.4375,.465,-.064,.545,.261,.014);for(const i of[-1,1])R(n,"smokedOak",.4375+i*.26,.465,.041,.027,.261,.2),R(n,"smokedOak",.4375,.465+i*.118,.041,.493,.026,.2);R(n,"smokedOak",0,1.055,-.114,e,.446,.041);for(const[i,s]of[[-.4025,1.065],[.8325,.205]])R(n,"smokedOak",i,.869,0,s,.018,.28);R(n,"smokedOak",.43,.869,-.074,.6,.018,.132);for(const i of[-.31,.31])R(n,"graphite",i,1.683,.118,.005,.881,.006);R(n,Xt,-.487,.679,.139,.236,.143,.01);for(const i of[-.53,-.45])R(n,"silver",i,.679,.15,.071,.07,.014);for(const i of[-.62,0,.62])R(n,"smokedOak",i,1.683,-.018,.618,.89,.231),R(n,"mirror",i,1.683,.105,.615,.884,.01);R(n,"glow-bath",0,1.232,.085,e,.012,.014)}else if(t==="wc")R(n,ie,0,.26,-.023,.351,.289,.477,.115),R(n,"trim",0,.408,.018,.37,.04,.525,.019),R(n,ie,0,.44,.018,.377,.032,.53,.016);else{R(n,ie,0,.746,0,.518,.042,.338,.02);for(const i of[-1,1])R(n,ie,i*.265,.802,0,.038,.124,.386,.014).rotation.z=-i*.24,R(n,ie,0,.801,i*.168,.548,.124,.036,.012).rotation.x=i*.28;R(n,ie,0,.842,-.149,.565,.055,.109,.014);for(const i of[-1,1])R(n,ie,i*.277,.861,0,.033,.019,.403,.007),R(n,ie,0,.861,i*.188,.559,.019,.032,.007);Pt(n,Xt,0,.77,.017,.032,.007),Pt(n,"graphite",0,.77,.017,.023,.01),R(n,"graphite",0,.814,-.146,.024,.006,.01),R(n,Xt,0,.935,-.143,.039,.13,.042,.005),R(n,Xt,0,.972,-.084,.04,.028,.143,.004),R(n,Xt,0,1.015,-.107,.032,.012,.113,.003)}}function Q_(n,t){const e=kt(n),i=kt(n);for(const{id:o,x:a,z:l,w:c,d:h,h:d,a:f,y:u,r:g}of ii){const _=kt(e,a,u,l,f);if(o.startsWith("heat"))if(g==="bath"){for(const p of[-1,1])Yt(_,Xt,[p*.251,0,0],[p*.251,d,0],.018);for(let p=0;p<23;p++)p%8<6&&Yt(_,Xt,[-.25,p*.05,0],[.25,p*.05,0],.012)}else{R(_,"pearl",0,d/2,0,c,d,.068,.009);for(let p=-c/2+.017;p<c/2;p+=.036)R(_,ie,p,d/2,.037,.026,d-.012,.025,.008);for(let p=-c/2+.02;p<c/2-.012;p+=.019)R(_,"recess",p,d+4e-4,0,.009,.002,.053);for(const p of[-1,1]){const m=p*(c/2+.028);Yt(_,Xt,[m,.026,-.073],[m,.026,0],.012),Yt(_,Xt,[m,.026,0],[p*c/2,.026,0],.014),Pt(_,Xt,m,.036,0,.013,.039),Pt(_,ie,m,.071,0,.019,.042),Pt(_,"recess",m,.053,0,.019,.005)}}else o==="built"?zu(_,c,h,d,t,o):o==="washer"?Bu(_):g==="living"?K_(_,o,c):J_(_,o,c)}const s=kt(e,5.515,0,6.86,180);R(s,ie,-.404,1.856,.216,.596,.607,.42,.009),R(s,"pearl",-.404,1.856,.429,.59,.603,.012,.005);for(const o of[-.681,-.126])for(const a of[1.573,2.132])Yt(s,Xt,[o,a,.434],[o,a,.438],.005);R(s,"silver",-.404,1.638,.437,.087,.087,.01,.004),R(s,"blue",-.404,1.658,.443,.061,.018,.005);for(let o=0;o<3;o++)R(s,ie,-.424+o*.02,1.625,.444,.014,.013,.005);for(const o of[-.54,-.273])Pt(s,"silver",o,2.23,.186,.077,.14);Yt(s,ie,[-.452,.908,.142],[-.452,1.556,.142],.017);for(let o=0;o<20;o++)Pt(s,ie,-.452,1.06+o*.009,.142,.021,.005);Yt(s,"silver",[-.706,.947,.104],[.36,.947,.104],.024);for(let o=0;o<2;o++){const a=-.847+.09*o;Pt(s,"silver",a,1.15,.538,.043,2.29);for(const l of[.46,1.28,2.136])Pt(s,Xt,a,l,.538,.047,.021)}R(s,"graphite",.336,1.71,.216,.541,.624,.401,.012),R(s,"socket",.336,1.712,.22,.55,.42,.412,.009),R(s,"recess",.33,1.958,.421,.144,.052,.012),R(s,ie,.33,1.958,.429,.115,.036,.009),R(s,"graphite",.33,1.958,.435,.062,.019,.005);for(let o=0;o<6;o++){const a=.123+o*.086;Pt(s,"brass",a,1.282,.18,.016,.24),Pt(s,"ink",a,2.156,.18,.026,.28),Pt(s,Xt,a,1.342,.18,.023,.036),Pt(s,"ink",a,1.187,.18,.026,.092),R(s,o%2?"blue":"clay",a,1.295,.219,.019,.081,.024,.003).rotation.z=o%2?.37:-.37}Yt(s,"brass",[.123,.949,.104],[.123,1.193,.183],.012),R(s,"socket",.684,1.777,.186,.085,.432,.338,.006);for(let o=0;o<6;o++)R(s,"graphite",.638,1.787,.061+o*.048,.01,.055,.034);for(const[o,a,l]of[[.56,2.19,2.5],[5.33,1.66,2.5],[.62,9.84,2.5],[.55,6.09,2.5],[4.045,6,2.3],[4.695,9.6,2.3]])Pt(i,ie,o,l-.005,a,.093,.01),Pt(i,"recess",o,l-.012,a,.079,.005),Pt(i,ie,o,l-.017,a,.067,.011);for(const[o,a]of Object.entries(Me)){if(o==="terrace")continue;const l=kt(i,a.cx,a.height,a.cz);if(["living","guest","main","hall"].includes(o)){Pt(l,ie,.23,-.013,.41,.069,.026);for(let c=0;c<4;c++)Pt(l,c%2?"white":"recess",.23,-.027-c*.004,.41,.052,.004);Pt(l,ie,.23,-.048,.41,.054,.01)}["main","living","guest"].includes(o)&&(Pt(l,ie,0,-.012,0,.048,.024),Yt(l,ie,[0,0,0],[0,-.264,0],.004),Pt(l,ie,0,-.274,0,.023,.08),zn(l,"glow-"+o,0,-.329,0,.077,.099,.077))}const r=kt(i,4.83,2.5,1.51);Pt(r,ie,0,-.012,0,.048,.024),Yt(r,ie,[0,0,0],[0,-.23,0],.004),Pt(r,ie,0,-.231,0,.023,.078),zn(r,"glow-living",0,-.313,0,.068,.089,.068);for(const[o,a,l]of[[5.26,1,2.5],[5.26,2.14,2.5],[5,9.61,2.3],[4.5,10.96,2.3],[5.715,3.86,2.3],[4.045,5.34,2.3],[4.05,6.76,2.3],[4.05,8.25,2.3]])Pt(i,"trim",o,l-.004,a,.052,.008),Pt(i,"recess",o,l-.009,a,.04,.004),Pt(i,"glow-"+(a<3?"living":a>9?"bath":"hall"),o,l-.011,a,.034,.004);return rn(e),rn(i),{fixed:e,over:i}}const mr="brass",en="ink",Ze="white",tr="linen",tv="clay",me=[-1,1];function rc(n,t,e,i,s,r=.023,o=.04){for(const a of me)for(const l of me)Yt(n,t,[a*e/2,0,l*i/2],[a*(e/2-o),s,l*(i/2-o)],r*.68,r)}function ya(n,t,e,i){for(let s=0;s<3;s++)R(n,[tv,"pearl","pine"][s],t,e+.014+s*.027,i,.23,.026,.161,.003).rotation.y=s*.16}function ms(n,t,e="sand"){const i=kt(n);i.scale.setScalar(t),Pt(i,e,0,.16,0,.183,.32,.139,36),Pt(i,"espresso",0,.32,0,.167,.009),Ui(i,e,0,.319,0,.18,.009).rotation.x=Math.PI/2;for(let s=0;s<9;s++){const r=s*2.399,o=1.366-s*.116,a=Math.cos(r)*(.11+s*.021),l=Math.sin(r)*(.11+s*.021);Yt(i,"pine",[0,.318,0],[a,o,l],.008,.003);for(let c=0;c<7;c++){const h=1-c*.084+Math.sin(c*7+s*3)*.045,d=r+c*2.39,f=new fn(1,1,6,10),u=f.attributes.position;for(let _=0;_<u.count;_++){const p=u.getX(_),m=u.getY(_)+.5,v=Math.pow(Math.sin(Math.PI*m),.83);u.setXYZ(_,.116*p*v,.044*Math.sin(3.85*m)+.034*Math.abs(p)*v,.228*m)}f.computeVertexNormals();const g=Ve(i,f,["pine","olive","sage"][c%3],a*h,.3+(o-.3)*h,l*h);g.material.side=Ke,g.rotation.order="YXZ",g.rotation.set(-.68+c*.144,d,.21*Math.sin(c))}}return i}function $s(n,t,e,i,s,r,o,a,l=.003){const c=new Mn(r,o,a,30,9,22),h=c.attributes.position,d=Math.min(r,o,a)*.398;for(let f=0;f<h.count;f++){const u=new C().fromBufferAttribute(h,f),g=u.x/r;u.y/o;const _=u.z/a,p=u.clone().clamp(new C(-r/2+d,-o/2+d,-a/2+d),new C(r/2-d,o/2-d,a/2-d)),m=Math.sin(g*45+_*8+Math.sin(_*11))*Math.sin(_*14+g*8)+.52*Math.sin(g*87+_*14);u.sub(p).normalize().multiplyScalar(d+l*m+.16*d*(1-4*g*g)*(1-4*_*_)).add(p),h.setXYZ(f,...u)}return c.computeVertexNormals(),Ve(n,c,t,e,i,s)}function ev(n,t,e,i,s,r,o){const a=r/2,l=o/2,c=.035;Rn(n,t,[[-a+c,i,-l],[0,i,-l],[a-c,i,-l],[a,i,-l+c],[a,i,0],[a,i,l-c],[a-c,i,l],[0,i,l],[-a+c,i,l],[-a,i,l-c],[-a,i,0],[-a,i,-l+c]].map(([h,d,f])=>[e+h,d,s+f]),.003,!0)}function nv(n,t,e,i,s,r,o){rc(n,"espresso",t-.14,e-.14,.13,.043,0),R(n,s,0,.231,.019,t-.017,.31,e-.06,.044),R(n,s,0,i/2,-e/2+.047,t,i,.093,.041);const a=o===3?8:4;for(const h of me)Yt(n,"brass",[h*(t/2-.015),.36,-e/2+.089],[h*(t/2-.015),i-.031,-e/2+.089],.005);for(let h=0;h<a;h++)R(n,s,(h+.5-a/2)*(t-.04)/a,.733,-e/2+.092,(t-.04)/a-.004,.827,.069,.034);R(n,tr,0,.464,.04,t-.052,.267,e-.096,.077),ev(n,"pearl",0,.543,.04,t-.055,e-.101),$s(n,tr,0,.621,.28,t,.134,e-.54,.011),$s(n,"cream",0,.696,-e/2+.698,t-.018,.093,.286,.008);for(const h of me)$s(n,tr,h*t*.246,.743,-e/2+.355,t*.446,.213,.509,.008).rotation.x=.49,$s(n,o===2?r:s,h*t*.195,.799,-e/2+.521,.4,.42,.158,.006).rotation.set(-.27,h*.119,h*.06);const l=new fn(1,1,104,24),c=l.attributes.position;for(let h=0;h<c.count;h++){const d=c.getX(h)*2,f=c.getY(h)*2,u=Math.abs(d)*(t/2+.31),g=t/2-.047,_=ar.clamp((u-g)/.077,0,1)*Math.PI/2,p=Math.max(0,u-g-.077),m=.006*Math.sin(11*d+f*2)+.003*Math.sin(74*d+f*3)+.003*Math.cos(34*d+5*f),v=Math.sign(d)*(Math.min(g,u)+.064*Math.sin(_)+p*(.042+.03*Math.sin(f*7))),y=e*.3-f*.25+.012*Math.sin(7*d)+.016*d+.008*Math.cos(f*4+d);c.setXYZ(h,v,.72-.053*(1-Math.cos(_))-p+m,y)}l.computeVertexNormals(),r.side=Ke,Ve(n,l,r);for(const h of[0,24]){const d=[];for(let f=0;f<=104;f+=2)d.push(new C().fromBufferAttribute(c,h*105+f).toArray());Rn(n,r,d,.004)}}function Fh(n,t,e,i,s,r,o,a,l,c){const h=new Mn(r,o,a,60,l*14,6),d=h.attributes.position,f=ar.clamp,u=.056;for(let g=0;g<d.count;g++){const _=new C().fromBufferAttribute(d,g),p=_.clone().clamp(new C(-r/2+u,-o/2+u,-a/2+u),new C(r/2-u,o/2-u,a/2-u)),m=_.x/r+.5,v=_.y/o+.5,y=Math.abs(m*5-f(Math.round(m*5),1,4)),x=Math.abs(v*l-f(Math.round(v*l),1,l-1)),w=_.z>0;if(_.sub(p).normalize().multiplyScalar(u).add(p),w){const T=f(Math.min(m,v,1-m,1-v)*12,0,1);_.z+=T*(.009-.006*Math.exp(-y*y*38)-.006*Math.exp(-x*x*38)-.014*Math.exp(-28*(y*y+x*x)))}d.setXYZ(g,..._)}h.computeVertexNormals(),Ve(n,h,t,e,i,s).rotation.x=c}function iv(n,t,e,i,s){for(const r of me){for(const o of me)Pt(n,"nickel",r*.923,.075,o*.367,.021,.15),Pt(n,t,r*.923,.113,o*.367,.022,.075);R(n,t,r*.96,.395,0,.12,.49,.89,.032),R(n,t,r*.45,.223,0,.899,.146,.883,.014),R(n,t,r*.45,.46,-.384,.899,.353,.122,.034),Fh(n,t,r*.45,.365,.071,.897,.743,.143,4,-Math.PI/2),Fh(n,t,r*.45,.582,-.266,.897,.39,.151,3,-.218),(s!==1||r===1)&&$s(n,r<0?tr:i,r*.689,.553,.023,.313,.302,.13,.005).rotation.set(-.38,-r*.48,-r*.19)}}function sv(n,t,e,i=!1){if(i){const a=ys("wood","#422d26");R(n,a,0,.255,.017,.55,.064,.539,.009),R(n,t,0,.339,.067,.55,.128,.62,.046).rotation.x=-.04,R(n,t,0,.547,-.254,.55,.418,.125,.051).rotation.x=-.32;for(const l of me){const c=l*.296;R(n,a,c,.313,.263,.034,.634,.038,.006).rotation.x=-.134,R(n,a,c,.3,-.278,.036,.612,.041,.007).rotation.x=.25,R(n,a,c,.586,.042,.047,.025,.554,.011).rotation.x=-.111,R(n,a,c,.261,0,.035,.057,.56,.008)}return}const s=new Vl([[0,.426,.235],[0,.432,.19],[0,.424,.017],[0,.442,-.115],[0,.506,-.184],[0,.676,-.223],[0,.808,-.245]].map(a=>new C(...a))),r=new fn(1,1,32,36),o=r.attributes.position;for(let a=0;a<o.count;a++){const l=o.getX(a)*2,c=o.getY(a)+.5,h=s.getPoint(c),d=Math.pow(Math.abs(l),3),f=Math.max(0,1-c*7),u=Math.max(0,1-(1-c)*6);o.setXYZ(a,l*(.224-.014*c-.039*(f*f+u*u)*d),h.y+d*(.016*(1-c)-.027*u),h.z+d*(.049*c-.057*f))}r.computeVertexNormals(),t.side=Ke,Ve(n,r,t);for(const a of[-1,1]){const l=[];for(let c=0;c<=36;c+=2)l.push(new C().fromBufferAttribute(o,c*33+(a>0?32:0)).toArray());Rn(n,t,l,.004);for(const c of me)R(n,t,a*.159,.21,c*.164,.028,.425,.033,.009).rotation.set(-c*.233,0,a*.174),zn(n,t,a*.125,.402,c*.121,.079,.055,.081)}R(n,t,0,.401,0,.304,.033,.301,.016)}function rv(n,t){for(let s=0;s<5;s++){const r=kt(n,0,0,0,s*72);Yt(r,Ze,[0,.148,0],[0,.068,.268],.024),Yt(r,en,[-.033,.038,.268],[.033,.038,.268],.038)}Pt(n,"nickel",0,.284,0,.037,.393),R(n,t,0,.491,.019,.494,.128,.471,.056);const e=new fn(.413,.673,22,18),i=e.attributes.position;for(let s=0;s<i.count;s++){const r=i.getY(s)/.673+.5;i.setZ(s,.035*Math.sin(r*4)+.022*(i.getX(s)/.21)**2-.051*r)}e.computeVertexNormals(),Ve(n,e,ys("meshBack","#929397"),0,.847,-.188);for(const s of me){const r=[];for(let o=0;o<=18;o+=2)r.push(new C().fromBufferAttribute(i,o*23+(s>0?22:0)).add(new C(0,.847,-.188)).toArray());Rn(n,Ze,r,.013)}R(n,t,0,1.204,-.221,.44,.171,.116,.053);for(const s of me)Rn(n,Ze,[[s*.22,.451,0],[s*.291,.501,.135],[s*.291,.693,.135],[s*.291,.705,-.127],[s*.232,.461,-.117]],.021)}function ov(n,t,e,i,s,r,o,a){const l=kt(n,0,s,0);if(a){l.userData.mobile=!0,o.push({key:r,g:l,lift:s});for(const c of me){const h=c*(e/2-.109);R(n,Ze,h,.022,0,.073,.044,i-.015,.007),R(n,Ze,h,.337,0,.073,.647,.083,.005),R(l,"pearl",h,-.294,0,.064,.557,.074)}R(l,t,0,-.013,.058,e,.026,i-.116,.005),R(l,Ze,0,-.014,-i/2+.057,e,.028,.114,.004),R(l,Ze,.492,-.04,.257,.092,.027,.05,.006);for(const c of[0,.47])R(l,"pearl",c,0,-.233,.173,.002,.037,.001)}else{R(l,t,0,-.016,0,e,.032,i,.003),Pt(l,"pearl",0,0,-.191,.032,.002);for(const c of[-.51,-.199])R(n,t,c,.359,0,.03,.718,i,.002);R(n,t,-.355,.302,.237,.272,.545,.023,.002),R(n,t,-.355,.015,0,.28,.03,i),R(n,"pearl",-.355,.588,.163,.28,.039,.017);for(const c of me)R(n,Ze,.51,.359,c*.235,.03,.718,.03,.003);R(n,Ze,.51,.015,0,.03,.03,i),R(n,t,0,.661,-.048,e-.04,.096,.386);for(const[c,h]of[[-.355,.271],[.155,.668]])R(n,t,c,.661,.235,h,.099,.026,.003)}R(l,"graphite",0,.013,-.118,.233,.025,.156,.01),Yt(l,"nickel",[0,0,-.136],[0,.28,-.136],.023),R(l,en,0,.311,-.146,.594,.346,.041,.018),R(l,"display",0,.31,-.123,.581,.325,.007,.003),R(l,"graphite",-.04,.012,.111,.345,.022,.117,.009);for(let c=0;c<12;c++)for(let h=0;h<4;h++)R(l,"black",c*.027-.19,.024,h*.026+.072,.024,.007,.022,.003);zn(l,Ze,.216,.022,.119,.057,.045,.099),ms(kt(l,e*.39,0,-.082),.164),rn(l)}function Bh(n,t,e,i){if(e)Pt(n,mr,0,.514,0,.091,.029),Pt(n,mr,0,.684,0,.014,.346),zn(n,t,0,.61,0,.158,.209,.158);else{for(let r=0;r<3;r++)R(kt(n,0,0,0,r*120),t,0,.38,.104,.029,.77,.029,.004).rotation.x=-.183;Pt(n,t,0,.765,0,.066,.032),Pt(n,t,0,.845,0,.013,.783);for(const r of[.452,.491])Pt(n,t,0,r,0,.032,.013);Rn(n,Ze,[[.01,1.2,0],[.032,.824,.013],[.049,.57,.012],[.11,.011,.053]],.002)}const s=e?.148:.194;Pt(n,"shade-"+i,0,e?.838:1.318,0,e?s*.92:s,e?.197:.284,s,48)}function av(n,t,e,i,s,r,o){rc(n,"espresso",e-.084,i-.068,.139,.023,0),R(n,t,0,(s+.121)/2,-.015,e,s-.122,i-.037,.018);const a=e>1?3:1;for(let l=0;l<a;l++){const c=kt(n,e*((l+.5)/a-.5),0,0);R(c,t,0,(s+.116)/2,i/2-.018,e/a-.012,s-.151,.033,.008),R(c,mr,0,s-.075,i/2+.014,.098,.011,.025,.005),l===0&&(R(c,"ash",0,s-.204,i/2-.133,e/a-.063,.139,.2),c.userData.mobile=!0,o.push({key:r,g:c,slide:.209}))}}function lv(n,t,e,i,s,r){for(const o of me){const a=kt(n,o*e/2,0,0);a.userData.mobile=!0;const l=new fn(e/2,i,108,12),c=l.attributes.position;for(let d=0;d<c.count;d++){const f=c.getX(d)/e*2+.5,u=c.getY(d)/i+.5,g=f*Math.PI*(s==="balconyDrape"?21:13)+Math.sin(u*5+f*7)*.29;c.setXYZ(d,-o*f*e*.5*(1-.005*u),u*i+.009+.006*Math.sin(g),.051*Math.sin(g)+.008*Math.sin(g*2))}l.computeVertexNormals();const h=Ve(a,l,t);h.material.side=Ke,l.userData.merged=!0,r.push({g:a,key:s,pleat:!0,side:o,span:e})}}function cv(n,t){for(let e=-3;e<=3;e++)R(n,t,e*.088,.707,0,.082,.032,.558,.004);for(const e of me)for(const i of me)Yt(n,en,[e*.242,0,i*.23],[e*.242,.69,-i*.23],.013);for(const e of me){const i=kt(n,0,0,e*.573,e>0?180:0);for(let s=-2;s<=2;s++)R(i,t,0,.443,s*.07,.39,.027,.061,.004),s>=1&&R(i,t,0,.591+s*.088,-.194,.39,.049,.019,.004);Yt(i,en,[-.177,.091,.115],[.177,.091,.115],.007);for(const s of me)Yt(i,en,[s*.18,0,.178],[s*.18,.79,-.216]),Yt(i,en,[s*.18,0,-.184],[s*.18,.441,.185])}ms(kt(n,0,.726,0),.169)}function hv(n,t,e){const i=kt(n),s=[],r=sc(t,e),{w:o,d:a,h:l}=r,c=t.id,h=pr[e]||pr[1],d=ys("wood",h.wood),f=ys(e===2?"velvet":"fabric",h.accent),u=t.finish||r.finish,g=ys(u,t.color||(t.finish?h[u]:ml(r,e))),_=kt(i);switch(i.userData.id=c,t.type){case"roundMirror":Yt(_,g,[0,.4,-.015],[0,.4,.009],.4),Ve(_,new Mo(.391,80),Qn("mirror"),0,.4,.011),Ui(_,g,0,.4,.01,.395,.005);break;case"pendant":dv(kt(_,0,l,0),g,e,!1,t.r);break;case"bed":case"double":case"king":nv(_,o,a,l,g,f,e);break;case"sofa":iv(_,g,d,f,e);break;case"seat":case"arm":sv(_,g,d,t.type==="arm");break;case"desk":case"work":ov(_,g,o,a,l,c,s,t.type==="desk");break;case"chair":rv(_,g);break;case"patio":cv(_,g);break;case"plant":ms(_,1,g);break;case"drape":lv(_,g,o,l,c,s);break;case"wardrobe":zu(_,o,a,l,s,c,g);break;case"lamp":Bh(_,g,!1,t.r);break;case"dryer":Bu(_,!0),_.scale.z=.85;break;case"console":{R(_,g,0,.046,0,o,.085,a-.012,.005),R(_,g,0,.305,-a/2+.008,o-.02,.448,.016);for(const p of[.098,l-.012])R(_,g,0,p,0,o,.024,a,.005);for(const p of[-.878,0,.878])R(_,g,p,.317,p?0:-.029,.024,.42,p?a:a-.058,.005);R(_,g,0,.312,-.033,o-.04,.019,a-.073),R(_,"ink",-.36,.137,0,.38,.052,.211,.006);for(const p of me){const m=kt(_);p===-1&&(m.userData.mobile=!0,s.push({key:c,g:m,slideX:.824}));const v=p>0?.168:.146;R(m,g,p*.429,.318,v,.865,.407,.019,.004),R(m,g,p*.833,.318,v+.014,.013,.115,.012,.006)}ya(_,-.656,l,0),ms(kt(_,.741,l,0),.244);break}case"shoe":for(let p=0;p<2;p++){const m=kt(_,0,.39*p,0);R(m,g,0,.194,-.08,.52,.384,.02,.005);for(const y of me)R(m,g,y*.253,.194,-.011,.014,.386,.157,.004);R(m,g,0,.366,-.011,.5,.014,.158,.004);const v=kt(m,0,.015,.079);v.userData.mobile=!0,s.push({key:c,g:v,tilt:.45}),R(v,g,0,.161,-.059,.484,.319,.096,.013),R(v,g,0,.18,0,.496,.36,.021,.008),zn(v,g,0,.344,.006,.255,.04,.021)}break;case"hallunit":case"side":av(_,g,o,a,t.type==="side"?.493:l,c,s),t.type==="side"&&Bh(_,g,!0,t.r),t.type==="hallunit"&&(ya(_,.179,l,0),ms(kt(_,-.251,l,0),.373));break;case"tv":case"oled":{R(_,g,0,l/2,0,o,l,a,.012),R(_,en,0,l/2,a/2,o-.016,l-.016,.002);const p=R(_,"display",0,l/2,a/2+.003,o-.023,l-.023,.003);p.userData.mobile=!0,s.push({key:c,g:p,screen:!0});break}case"art":R(_,g,0,l/2,0,o,l,a,.009),R(_,"art"+e,0,l/2,a*.51,o-.038,l-.039,.005);break;case"rug":R(_,g,0,.009,0,o,.013,a,.006);for(const p of me)R(_,g,p*(o/2-.009),.011,0,.018,.01,a,.004);break;case"coffee":{Pt(_,g,0,.397,0,.349,.018,.349,80),Pt(_,g,0,.071,0,.327,.021,.327,80);for(const[p,m,v]of[[.346,.406,.014],[.323,.075,.112]]){const y=[[p-.004,m],[p-.004,m+v-.002],[p,m+v],[p+.004,m+v-.002],[p+.004,m],[p-.004,m]];Ve(_,new Xl(y.map(x=>new ct(...x)),80),g)}for(let p=0;p<4;p++){const m=kt(_,0,0,0,45+p*90);R(m,g,0,.171,.336,.054,.342,.016,.007);const v=new So;v.moveTo(.328,.335),v.quadraticCurveTo(.328,.38,.284,.38),v.lineTo(.284,.396),v.quadraticCurveTo(.344,.396,.344,.335),v.closePath(),Ve(m,new Gl(v,{depth:.054,bevelEnabled:!1}),g,.027).rotation.y=-Math.PI/2}ya(_,-.098,.407,.032),Pt(_,"sand",.167,.444,-.035,.068,.076,.045);break}case"dining":Pt(_,g,0,.725,0,.525,.03,.497,64),rc(_,g,.633,.633,.719,.031,.061);for(let p=0;p<4;p++){const m=kt(_,0,0,0,p*90);Pt(m,"cream",0,.752,.346,.117,.017,.091),Pt(m,"pearl",0,.761,.346,.085,.006),Yt(m,mr,[.147,.748,.246],[.147,.748,.441],.005),Pt(m,"glass",-.154,.801,.245,.037,.119,.028)}ms(kt(_,0,.74,0),.254,"pearl");break;case"rack":for(const p of me)for(const m of me)R(_,g,p*.41,.95,m*.184,.028,1.9,.028);for(const p of me)Yt(_,g,[p*.406,1.332,-.181],[-p*.406,1.81,-.181],.007);for(let p=0;p<4;p++)if(R(_,g,0,.059+p*.601,0,.85,.038,.4),p<3)for(const m of me)R(_,p%2?"sand":"pearl",m*.19,.217+p*.601,0,.35,.261,.344,.017),R(_,Ze,m*.19,.356+p*.601,0,.359,.024,.35,.008),R(_,en,m*.19,.27+p*.601,.174,.096,.026,.008);break;case"vac":R(_,en,0,.048,0,.23,.085,.19,.035),Yt(_,"clay",[0,.076,0],[0,1.16,0],.023),Pt(_,"graphite",0,.968,0,.076,.247);break;case"hook":R(_,g,0,.057,0,o,.084,.024,.01);for(let p=-2;p<=2;p++){const m=p*.103;Rn(_,en,[[m,.039,.058],[m,.014,.047],[m,.051,.017],[m,.089,.02],[m,.097,.057],[m,.115,.057]],.004),zn(_,Ze,m,.119,.057,.031,.021,.031),zn(_,en,m,.057,.016,.031,.03,.009)}break;case"linen":for(const p of me)R(_,g,p*.202,.714,0,.026,1.428,.205);for(let p=0;p<4;p++){R(_,g,0,.198+p*.396,0,.421,.029,.23);for(const m of me)Yt(_,p===1?f:tr,[m*.083,.294+p*.396,-.094],[m*.083,.294+p*.396,.094],.073)}break;case"hamper":Pt(_,g,0,.274,0,.197,.546,.169,44),Pt(_,Ze,0,.521,0,.198,.022,.198,48),Ui(_,g,0,.551,0,.192,.008).rotation.x=Math.PI/2,Ui(_,g,0,.628,0,.109,.008).rotation.x=Math.PI/2;for(let p=0;p<32;p++)for(const m of me){const v=p*Math.PI/16;Rn(_,g,[[Math.sin(v)*.19,.55,Math.cos(v)*.19],[Math.sin(v+m*.175)*.164,.607,Math.cos(v+m*.175)*.164],[Math.sin(v+m*.354)*.109,.628,Math.cos(v+m*.354)*.109]],.004)}break;case"bin":Pt(_,g,0,.12,0,.085,.218,.085,40),Pt(_,"nickel",0,.246,0,.082,.027,.085,40);for(const p of[.009,.231])Pt(_,en,0,p,0,.085,.008);R(_,en,0,.019,.081,.065,.02,.044,.008);break;case"rice":{const p=kt(_);p.scale.z=1.105,Pt(p,"graphite",0,.017,0,.103,.028,.097,40),Pt(p,g,0,.105,0,.12,.166,.11,40),Pt(p,"nickel",0,.187,0,.12,.009,.12,40),Pt(p,g,0,.206,0,.105,.034,.12,40),Pt(p,"pearl",0,.225,0,.037,.005,.037),R(p,g,0,.231,-.043,.132,.018,.034,.008),R(p,"graphite",0,.115,.112,.094,.067,.014,.007),R(p,"ink",0,.126,.121,.053,.022,.004);for(let m=-1;m<2;m++)R(p,Ze,m*.024,.099,.121,.014,.007,.004);break}case"kettle":Pt(_,g,0,.116,0,.067,.232,.085),zn(_,mr,0,.24,0,.042),Rn(_,en,[[.05,.206,0],[.112,.207,0],[.122,.067,0],[.067,.041,0]]),Yt(_,g,[-.055,.141,0],[-.121,.221,0],.038,.021);break;default:if(R(_,g,0,l/2,0,o,l,a,t.type==="micro"?.014:.07),R(_,"smoke",0,l*.573,a/2,o*.89,l*.71,.009,.009),t.type==="micro")for(const p of[.084,.169])Yt(_,"nickel",[.164,p,a/2],[.164,p,a/2+.019],.018);else R(_,"nickel",0,l*.456,a/2+.014,.031,l*.443,.038,.012)}return rn(i),{g:i,actions:s}}function uv(n,t){const e=Ue[t.type];n.position.set(t.x,t.y,t.z),n.rotation.y=-t.a*Math.PI/180,n.scale.set(t.w/e.w,t.h/e.h,t.d/e.d)}function dv(n,t,e,i,s){const r=kt(n),o=.306,a=.242,l=kt(r,0,-.364,0),c=e===2?28:48,h=e===2?"brass":t;for(const d of[-1,1])Ui(l,h,0,d*a/2,0,o,.006).rotation.x=Math.PI/2;for(let d=0;d<c;d++){const f=kt(l,0,0,0,360*d/c);e===3?Yt(f,"brass",[0,-.109,o],[0,.09,o],.004):R(f,h,0,0,o,.015,a,.029,.006).rotation.y=.46}return Pt(l,"shade-"+s,0,0,0,o-.017,a-.016,o-.017,52),Yt(l,"brass",[0,.116,0],[0,.356,0],.007),Pt(l,h,0,.347,0,.087,.025),rn(r)}class fv extends Nl{constructor(){super();const t=new Mn;t.deleteAttribute("uv");const e=new As({side:Xe}),i=new As,s=new io(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new mu(t,i,6),a=new Pe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Ee(t,as(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Ee(t,as(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new Ee(t,as(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Ee(t,as(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const f=new Ee(t,as(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const u=new Ee(t,as(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function as(n){return new y0({color:0,emissive:16777215,emissiveIntensity:n})}function pv(n){const t=kt(n),e=[],i=[];let s=253;const r=()=>(s=s*16807%2147483647)/2147483647,o=f=>f[Math.floor(r()*f.length)],a=(f,u,g,_,p,m,v,y=0,x=0)=>e.push({colour:f,x:u,y:g,z:_,w:p,h:m,d:v,rx:y,rz:x});function l(f,u,g){a(4797472,f,g*.4,u,.27,g*.8,.27);const _=new Gt(o([5399096,5532978,3560243,6714940,3229988]));for(let p=0;p<10;p++){const m=p*2.4,v=g*.143,y=g*(.155+.132*r());i.push({colour:_.clone().multiplyScalar(.67+r()*.59),x:f+Math.cos(m)*v,y:g*(.69+r()*.22),z:u+Math.sin(m)*v,w:y,h:y*1.24,d:y,rx:m,rz:p})}}a(5399109,0,-.12,0,320,.2,320);for(let f=-4;f<=3;f++){const u=f*32-15;a(6775650,u,.02,0,7,.04,299);for(const g of[-1,1]){a(11314071,u+g*4.17,.05,0,1.32,.06,300);for(let _=-19;_<21;_++){const p=_*7.05,m=u+g*9.75;if(Math.abs(m)<12&&Math.abs(p)<19)continue;const v=5.6+.45*r(),y=o([7754569,5590349,9064513,6180932,4737616]);a(o([13548714,9984322,13016965,12891288]),m,v/2,p,7.9,v,6.81);for(const x of[-1,1]){a(y,m+x*2.02,v+.83,p,4.63,.22,7.01,0,-x*.425);for(const w of[-1,1])a(4412517,m+x*3.97,v-.99,p+w*1.61,.06,1.39,1.25)}a(9917762,m+.85,v+1.66,p+2.73,.85,1.95,.51);for(const x of[.64,1.07])a(11164741,m+x,v+2.83,p+2.73,.22,.47,.22);r()<.49&&l(m+g*5,p+3,5+r()*6),r()<.31&&l(u+g*4.9,p-2,6+r()*5)}}}for(let f=-13;f<12;f++)l(-11,5+f*3.7,8+r()*5);for(let f=-9;f<10;f++)l(f*4,-14,7+r()*6);function c(f,u){const g=new mu(f,new As({roughness:1}),u.length);u===i&&(g.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float leaf=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
        diffuseColor.rgb*=.62+.71*leaf;`)});const _=new Pe;u.forEach(({colour:p,x:m,y:v,z:y,w:x,h:w,d:T,rx:D,rz:P},b)=>{_.position.set(m,v,y),_.scale.set(x,w,T),_.rotation.set(D,0,P),_.updateMatrix(),g.setMatrixAt(b,_.matrix),g.setColorAt(b,new Gt(p))}),t.add(g)}c(new Mn,e),c(new Wl(.66,0),i),t.position.y=-20;const h={skyTop:{value:new Gt},horizon:{value:new Gt},cloud:{value:new Gt}},d=new Ee(new bo(182,36,20),new Pn({side:Xe,depthWrite:!1,uniforms:h,vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform vec3 skyTop,horizon,cloud;
   float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
   float field(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
   void main(){
    vec3 d=normalize(dir); float y=max(d.y,0.);
    vec3 c=mix(horizon,skyTop,smoothstep(0.,.50,y));
    vec2 p=d.xz/(y+.07)*vec2(.74,1.36);
    float n=.52*field(p)+.26*field(2.1*p)+.14*field(4.5*p)+.08*field(11.*p);
    c=mix(c,cloud,smoothstep(.52,.79,n)*smoothstep(.02,.19,y));
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));return d.position.y=21.5,d.renderOrder=10,t.add(d),(f,u)=>{t.visible=f;const[g,_,p]=[[3569863,13755388,16382975],[10202815,15068144,16054013],[6779817,16759425,16765856],[594991,3490142,2373210]][u];h.skyTop.value.set(g),h.horizon.value.set(_),h.cloud.value.set(p)}}const mv=[[16774370,15200255,13089202,1.58,1.92,11589631],[16053759,14806527,13812404,2.48,.49,15133166],[16756324,14398895,11502196,1.22,1.51,16762521],[10071023,10861565,9664376,.32,.29,2240588]];function gv(n,t){const e=new fl(t),i=new fv;n.environment=e.fromScene(i,.035).texture,i.dispose(),e.dispose();const s=new T0,r=new C0;n.add(s,r,r.target),r.target.position.set(2.2,0,5.65),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:38}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.016,r.shadow.bias=-19e-5,r.shadow.radius=3;const o={};for(const[f,u]of Object.entries(Me)){const g=new io(16764049,0,Math.min(4,u.w*.57+1.78),1.72);g.position.set(u.cx,Math.min(2.07,u.height-.32),u.cz),f==="hall"&&g.position.set(4.19,2,5.2),f==="main"&&(g.position.z=9.42),o[f]=g,n.add(g)}const a=[[-.68,1.58,2.06],[1.86,1.64,-.71],[-.64,1.61,6.25],[-.68,1.64,9.71]].map(([f,u,g])=>{const _=new io(15134975,0,4.85,1.64);return _.position.set(f,u,g),n.add(_),_}),l=[];for(const[f,u,g,_]of[[3.06,.78,8.7,"main"],[3.06,.78,11,"main"],[1.062,1.29,2.973,"living"],[5.92,1.38,1.46,"living"],[5.85,1.376,.895,"living"],[5.85,1.376,2.022,"living"],[4.99,1.3,10.55,"bath"],[5.4,2,4.31,"hall"]]){const p=new io(16763521,0,1.65,1.67);p.position.set(f,u,g),f>5.8&&(p.distance=1.14),n.add(p),l.push([_,p])}const c=pv(n),h=kt(n);for(const[f,u,g,_]of[[3.2,3.11,6.85,6.5],[2.75,9.07,5.96,5.5],[-1,2.12,1.76,4]]){const p=document.createElement("canvas");p.width=p.height=512;const m=p.getContext("2d");m.filter="blur(17px)",m.fillStyle="#402c1d",m.fillRect(61,61,390,390);const v=Ve(h,new fn(g*1.32,_*1.32),new xo({map:new yo(p),transparent:!0,opacity:.32,depthWrite:!1}),f+.09,-.18,u+.115);v.rotation.x=-Math.PI/2}function d(f,u,g,_=!1){const[p,m,v,y,x,w]=mv[f.time];s.color.set(m),s.groundColor.set(v),s.intensity=y*(u?.68:1);for(const S of a)S.color.set(m),S.intensity=u?[2.67,2.25,1.27,.29][f.time]:0;const T=(f.temp-2200)/4300,D=new Gt(16756579).lerp(new Gt(16775934),T),P=f.brightness/100;for(const[S,I]of Object.entries(o))I.color.copy(D),I.intensity=f.lights[S]?P*(S==="living"?2.91:1.89):0;for(const[S,I]of l)I.color.copy(D),I.intensity=f.lights[S]&&(f.schemes[S]&&!_||S==="bath"||S==="hall"||I.position.x>5.8)?(I.position.x>5.8?.215:.38)*P:0;Qn("glow").emissive.copy(D).multiplyScalar(Object.values(f.lights).some(Boolean)?P*1.3:0),Qn("shade").emissive.copy(D).multiplyScalar(f.lights.living?P:0);for(const S of Object.keys(Me))Qn("glow-"+S).emissive.copy(D).multiplyScalar(f.lights[S]?1.5*P:0),Qn("shade-"+S).emissive.copy(D).multiplyScalar(f.lights[S]?P:0);r.color.set(p),r.intensity=x,r.position.set(-9,f.time===2?6:u?8:16,f.time===2?5:-2),n.environmentIntensity=f.time===3?.08:u?.199:.35,n.background=u?new Gt(w):null,n.fog=u?new Ul(w,.0063):null,c(u,f.time),h.visible=!u;const b=[512,1024,2048,4096][g];r.shadow.mapSize.width!==b&&(r.shadow.mapSize.set(b,b),r.shadow.map?.dispose(),r.shadow.map=null)}return{set:d,sun:r}}function _v(n){const t=new ni(1,1,{type:Bi,depthTexture:new Fl(1,1)}),e={tex:{value:t.texture},depth:{value:t.depthTexture},size:{value:new ct},proj:{value:new C},amount:{value:1}},i=new Pn({uniforms:e,transparent:!0,blending:ti,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;
 uniform sampler2D tex,depth;
 uniform vec2 size;
 uniform vec3 proj;
 uniform float amount;
 float z(vec2 uv){float d=texture2D(depth,uv).x;return proj.z>0.?proj.x*proj.y/(proj.y-d*(proj.y-proj.x)):mix(proj.x,proj.y,d);}
 void main(){
 vec4 rgba=texture2D(tex,v);
 if(rgba.a<.005){gl_FragColor=vec4(0.);return;}
 float center=z(v);
 float radius=abs(proj.z)*(proj.z>0.?1./center:1.);
 float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283;
 float occlusion=0.;
 for(int i=0;i<12;i++){
 angle+=2.4;
 float f=(float(i)+.65)/12.;
 vec2 offset=vec2(cos(angle),sin(angle))*max(1.3,f*f*radius)/size;
 float a=center-z(v+offset),b=center-z(v-offset);
 float bias=.004+.014*f;
 float t=smoothstep(bias,bias+.032,a)*(1.-smoothstep(.16,.74,abs(a)));
 float u=smoothstep(bias,bias+.032,b)*(1.-smoothstep(.16,.74,abs(b)));
 occlusion+=(t+u)*smoothstep(.002,.04,a+b);
 }
 if(proj.z>0.)occlusion*=1.-smoothstep(7.,13.,center);
 gl_FragColor=vec4(rgba.rgb/max(.001,rgba.a)*exp(-amount*occlusion*.082),rgba.a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=gl_FragColor.a;
 }`}),s=new Ee(new fn(2,2),i);s.frustumCulled=!1;const r=new Eo(-1,1,1,-1,0,1),o=new Nl;return o.add(s),(a,l,c)=>{if(c<1||!n.extensions.has("EXT_color_buffer_float")){n.render(a,l);return}const h=n.getDrawingBufferSize(e.size.value),d=c>1?Math.min(4,n.capabilities.maxSamples):0;d!==t.samples&&(t.dispose(),t.samples=d),t.setSize(h.x,h.y),e.proj.value.set(l.near,l.far,h.y*l.projectionMatrix.elements[5]*(l.isPerspectiveCamera?.128:-.128)),n.setRenderTarget(t),n.render(a,l),n.setRenderTarget(null),n.render(o,r)}}const oo=Object.keys(Me),Ma=n=>Object.fromEntries(oo.map(t=>[t,n(t)]));function ku(){return{version:1,revision:3,schemes:Ma(()=>1),banks:pr.map((n,t)=>({items:t?po(t):[],rooms:Ma(()=>({})),actions:{}})),open:{lounge:!0,study:!0,master:!0,wash:!0},time:0,temp:3e3,heating:21,intercom:!1,brightness:74,lights:Ma(n=>!["terrace","utility","store"].includes(n))}}const Je=(n,t)=>n.banks[n.schemes[t]],Ii=n=>n.banks.flatMap((t,e)=>t.items.filter(i=>n.schemes[i.id==="dryer"?"utility":i.r]===e&&n.schemes[i.r]!==0)),cs=(n,t)=>Je(n,t).rooms[t];function zh(n,t,e){const i=t==="plan"?"guest":"living",s=Je(n,i),r=o=>s.items.find(a=>a.id===o);if(t==="plan"){const o=e===2,a=e===1;Object.assign(r("guestBed")||{},{x:o?.882:.985,z:o?6.115:a?4.857:4.812,a:o?180:0,w:a?1.54:1.39,d:a?2.095:1.995,type:a?"king":"double"}),Object.assign(r("wardrobe")||{},{x:o?1.119:.89,z:o?4.101:6.821,a:o?0:180}),Object.assign(r("studyArt")||{},{x:o?.881:.985,z:o?7.119:3.81,a:o?180:0}),Object.assign(r("work")||{},{z:o?5.728:5.79}),Object.assign(r("chair2")||{},{z:o?5.697:5.76})}else if(t==="dine"){const o=r("dining");if(!o)return;for(let a=0;a<4;a++){const l=(o.a+a*90)*Math.PI/180,c=e?.863:.634;Object.assign(r("seat"+a)||{},{x:o.x+Math.sin(l)*c,z:o.z-Math.cos(l)*c,a:o.a+a*90})}}else if(t==="tv"){const o=e?"oled":"tv",{w:a,h:l,d:c}=Ue[o];Object.assign(r("tv")||{},{type:o,w:a,h:l,d:c})}else if(t==="dryer"){const o=Je(n,"utility");if(n.schemes.utility!==n.schemes.store||!n.schemes.utility)return;Object.assign(o.items.find(a=>a.id==="dryer")||{},e?{r:"store",x:5.166,z:8.528,a:90}:{r:"utility",x:5.238,z:6.492,a:180}),Object.assign(o.items.find(a=>a.id==="vac")||{},{hidden:!!e}),o.rooms.utility.dryer=e;return}s.rooms[i][t]=e}function gl(n){const t=(i,s,r)=>Number.isFinite(i)&&i>=s&&i<=r;if(n.version!==1||!Array.isArray(n.banks)||n.banks.length!==4||![0,1,2,3].includes(n.time)||!t(n.temp,2200,6500)||!t(n.brightness,0,160))throw Error("format");const e=i=>/^#[0-9a-f]{6}$/i.test(i);for(const i of oo)if(![0,1,2,3].includes(n.schemes[i])||typeof n.lights[i]!="boolean")throw Error(i);if(n.heating===void 0&&(n.heating=21),n.intercom===void 0&&(n.intercom=!1),!t(n.heating,12,28)||!Number.isInteger(n.heating*2)||typeof n.intercom!="boolean")throw Error("devices");if(!n.open)throw Error("doors");return n.banks.forEach((i,s)=>{if(!i.actions||!Array.isArray(i.items)||i.items.length>180||!s&&i.items.length)throw Error("items");for(const o of oo){if(!i.rooms[o]||typeof i.rooms[o]!="object")throw Error(o);delete i.rooms[o].wall,delete i.rooms[o].floor}if(!n.revision&&s){const o=po(s);for(const a of i.items){const l=o.find(c=>c.id===a.id);if(l){if(a.id==="wardrobe"&&a.w===.79&&a.d===.55&&a.h===1.76){const c=i.rooms.guest.plan===2;Object.assign(a,{w:l.w,d:l.d,h:l.h}),a.x===(c?1.119:.995)&&a.z===(c?4.074:6.835)&&Object.assign(a,{x:c?1.119:l.x,z:c?4.101:l.z})}a.id==="lamp"&&a.x===2.999&&a.z===2.96&&Object.assign(a,{x:l.x,z:l.z}),a.id==="studyDrape"&&a.x===.101&&a.d===.14&&Object.assign(a,{x:l.x,d:l.d}),a.y===.906&&{rice:.765,fryer:1.029,kettle:2.662,micro:2.046}[a.id]===a.z&&a.x==={rice:6.27,fryer:6.27,kettle:5.94,micro:6.32}[a.id]&&Object.assign(a,{x:l.x,z:l.z,y:l.y})}}}if((n.revision||1)<3&&s){const o=po(s);for(const l of i.items)l.id==="balconyDrape"&&l.z===1.631&&l.w===1.75&&Object.assign(l,{z:2.125,w:2.81}),l.id==="rice"&&l.x===6.31&&l.z===.432&&l.a===90&&(l.a=0);const a=o.find(l=>l.id==="roundMirror");a&&!i.items.some(l=>l.id===a.id)&&i.items.length<180&&i.items.push(a)}const r=new Set;for(const o of i.items){if(!Object.hasOwn(Ue,o.type)||!oo.includes(o.r)||!/^[a-zA-Z0-9_-]{1,60}$/.test(o.id)||r.has(o.id)||![o.w,o.h,o.d].every(a=>t(a,.001,15))||![o.x,o.y,o.z,o.a].every(a=>t(a,-3600,3600))||o.color&&!e(o.color)||o.finish&&!["wood","fabric","velvet","nickel","stone","white"].includes(o.finish))throw Error("object");r.add(o.id)}}),n.revision=3,n}function vv(){const n="hearth-v1",t=[],e=[];let i;try{i=gl(JSON.parse(localStorage.getItem(n)))}catch{i=ku()}const s={state:i,undo:t,redo:e,save(){try{localStorage.setItem(n,JSON.stringify(s.state)),s.failed=!1}catch{s.failed=!0}},begin(){t.push(JSON.stringify(s.state)),t.length>40&&t.shift(),e.length=0},step(r){const o=r?t:e;o.length&&((r?e:t).push(JSON.stringify(s.state)),s.state=JSON.parse(o.pop()),s.save())}};return s}function _l(n){const t=Math.cos(xn(n.a||0)),e=Math.sin(xn(n.a||0));return[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,s])=>[n.x+(i*t*n.w-s*e*n.d)/2,n.z+(i*e*n.w+s*t*n.d)/2])}function Hu(n,t,e){const i=xn(e.a||0),s=Math.sin(i),r=Math.cos(i);return[(n-e.x)*r+(t-e.z)*s,(t-e.z)*r-(n-e.x)*s]}function mo(n,t,e){const[i,s]=Hu(n,t,e);return Math.hypot(Math.max(0,Math.abs(i)-e.w/2),Math.max(0,Math.abs(s)-e.d/2))}function kh(n,t){const[e,i]=Hu(n.x,n.z,t),s=xn((n.a||0)-(t.a||0)),r=Math.abs(Math.sin(s)),o=Math.abs(Math.cos(s));return Math.max(Math.abs(e)-(t.w+n.w*o+n.d*r)/2,Math.abs(i)-(t.d+n.w*r+n.d*o)/2)}const oc=(n,t,e=.002)=>kh(n,t)<-e&&kh(t,n)<-e;function hs(n,t){return oc(n,t,0)?0:Math.min(..._l(n).map(e=>mo(...e,t)),..._l(t).map(e=>mo(...e,n)))}const Vu=[...ii,...Vi.filter(n=>!n.y),..._r.map(n=>mi(n)),...W_],ac=n=>n.hidden||n.type==="rug"||n.type==="drape"||n.y>1.88;function Hh(n){return[...Vu,...n.filter(t=>!ac(t))]}function hi(n,t,e,i=.17){if(!fi(n,t)&&!_i.some(s=>s.id!=="entry"&&mo(n,t,mi(s))<.141))return!1;for(const s of e)if(mo(n,t,s)<i)return!1;return!0}function xv(n,t){for(let e=0;e<=36;e++)if(oc(mi(n,e/36),t))return!0;return!1}const Vh=(n,t)=>(n.y||0)+(n.h||3)>(t.y||0)+.008&&(t.y||0)+(t.h||3)>(n.y||0)+.008&&oc(n,t,.004),Gu=(n,t)=>n.type==="seat"&&t.type==="dining"||t.type==="seat"&&n.type==="dining";function go(n){const t=n.filter(s=>!ac(s)),e={},i=[..._i,...t.filter(s=>s.type==="wardrobe").flatMap(vl),...vl(ii.find(s=>s.id==="built"))];for(const s of t){const r=Vu.find(a=>Vh(s,a))||t.find(a=>a!==s&&!Gu(s,a)&&Vh(s,a)),o=i.find(a=>a.id!==s.id&&xv(a,s));(r||o||!fi(s.x,s.z))&&(e[s.id]=r?.id||o?.id||"wall")}return e}function Wu(n,t){const e=t.filter(s=>n!==s&&!ac(s)&&!Gu(n,s)),i=s=>s.reduce((r,o)=>{const a=hs(n,o);return a<r.d?{d:a,x:o}:r},{d:1/0});return[i(Vi.filter(s=>!s.y)),i([...ii,...e])]}function Xu(n){const t=_l(n),e=Math.max(...t.map(o=>Math.abs(o[0]-n.x))),i=Math.max(...t.map(o=>Math.abs(o[1]-n.z)));let s=1/0,r={};for(const o of Vi.filter(a=>!a.y)){const a=o.v,l=n.x-o.x,c=n.z-o.z;if(Math.abs(a?c:l)>(a?o.d:o.w)/2+(a?i:e))continue;const h=a?l:c,d=Math.sign(h)*((a?e:i)+(a?o.w:o.d)/2+.017)-h;Math.abs(d)<s&&(s=Math.abs(d),r=a?{x:n.x+d}:{z:n.z+d})}return r}function vl(n){const t=xn(n.a||0),e=[-1,1,1],i=n.w/e.length;return e.map((s,r)=>{const o=-n.w/2+(r+.5)*i+s*(i/2-.012);return{id:n.id,x:n.x+o*Math.cos(t)-n.d/2*Math.sin(t),z:n.z+o*Math.sin(t)+n.d/2*Math.cos(t),length:i-.014,base:(n.a||0)+(s>0?180:0),delta:-s*86}})}function yv(n,t,e){const i=new E_({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.toneMapping=Zh,i.shadowMap.enabled=!0,i.shadowMap.type=$h,i.shadowMap.autoUpdate=!1;const s=new Nl,r=kt(s),o=Y_(r),a=C_(r,o.high),l=[],c=Q_(r,l),h=gv(s,i),d=_v(i),f=new fr(new fn(1.859,.873),{textureWidth:1024,textureHeight:512,color:14999255,clipBias:.001});f.position.set(5.333,1.683,10.045),f.rotation.y=-Math.PI/2,s.add(f);const u=new fr(new Mo(.39,80),{textureWidth:768,textureHeight:768,color:15724526,clipBias:.002});s.add(u);const g=new Eo(-8,8,6,-6,.05,125),_=new nn(70,1,.024,225);_.rotation.order="YXZ";const p=new D_(g,n);p.maxPolarAngle=1.53,p.minPolarAngle=.035,p.minZoom=.34,p.maxZoom=16,p.screenSpacePanning=!0,p.zoomToCursor=!0;const m=new k0,v=new sn(new C(0,1,0),0),y=new Map,x=kt(s),w=new Set;let T,D=!0,P=!0,b=2,S=[],I=[],F=performance.now(),X=new ct,k=!1,W=null,$=!1,ft=0,K=0;const pt=(U=!1)=>{D=!0,P||=U};p.addEventListener("change",()=>pt(!0)),ul.onLoad=()=>pt(!0),ul.onProgress=()=>pt();const Et=()=>k?_:g;for(const U of o.openings)U.g.userData.open=U.o.id;for(const U of l)U.g.userData.open=U.key;function Ct(){b=t.quality<0?window.innerWidth<700?1:2:t.quality}const B=()=>k&&t.compare;function yt(){x.visible=!B();const U=fs[t.room];if(t.mode==="room"&&U){const dt=U.cx,ot=U.cz,lt=U.w/2+.113,zt=U.d/2+.113;i.clippingPlanes=[new sn(new C(1,0,0),lt-dt),new sn(new C(-1,0,0),lt+dt),new sn(new C(0,0,1),zt-ot),new sn(new C(0,0,-1),zt+ot)]}else i.clippingPlanes=[];const O=g.position.clone().sub(p.target).normalize(),rt=t.mode==="home";f.visible=k&&b>0&&_.position.z>7.55&&_.position.x>3.31;const G=y.get("roundMirror")?.g;u.visible=!B()&&!!G&&k&&b>0&&_.position.z<3.8,u.visible&&(G.updateMatrixWorld(),u.position.set(0,.4,.012).applyMatrix4(G.matrixWorld),u.rotation.copy(G.rotation),u.scale.copy(G.scale)),o.landing.visible=k,o.tops.visible=k||!!t.ceiling,c.over.visible=k||!!t.ceiling,o.trim.visible=k||t.walls;const q=dt=>!k&&t.cut&&(rt?dt.v?dt.x<5.39||O.x>0:dt.z>.21||O.z<0:dt.v?(dt.x-p.target.x)*O.x>.1:(dt.z-p.target.z)*O.z>.1);for(const dt of Ii(T)){const ot=y.get(dt.id);if(!ot)continue;const lt=["art","drape","hook","roundMirror"].includes(dt.type),zt=Math.abs(Math.sin(xn(dt.a)))>.5;ot.g.visible=dt.type==="pendant"?k||!!t.ceiling:!lt||k||t.walls&&!q({v:zt,x:dt.x,z:dt.z}),B()&&(ot.g.visible=!1),!k&&!rt&&dt.r!==(t.room==="kitchen"?"living":t.room)&&(ot.g.visible=!1)}for(const{g:dt,w:ot}of o.high){const lt=q(ot)&&ot.finish!=="sinkReturn";dt.visible=k||t.walls&&(!lt||!ot.y),dt.scale.y=lt?Math.min(1,.346/ot.h):1}a.cut();for(const{o:dt,g:ot}of o.openings)ot.visible=k||t.walls&&(!dt.y||!q(dt))}function bt(U,O){let rt=!1;for(const G of U){const q=G.t??G.end,dt=G.end-q;G.t=Math.abs(dt)<.002?G.end:q+dt*(1-Math.exp(-O*13)),G.t!==q&&(rt=!0);const ot=G.t;if(G.pivot&&(G.pivot.rotation.y=-xn(G.o.delta)*ot),G.sashes)for(const lt of G.sashes)G.o.id==="juliet"?lt.rotation.y=ot*1.31:lt.rotation.x=ot*-.19;if(G.angle&&(G.g.rotation.y=G.angle*ot),G.pleat){const lt=G.key==="balconyDrape",zt=ot,N=(lt?.128:.195)*(1-zt)+1.006*zt;G.g.scale.x=N,lt&&G.side<0&&(G.g.position.x=G.span*(.5-N))}G.lift&&(G.g.position.y=G.lift+ot*.42),G.slideX&&(G.g.position.x=ot*G.slideX),G.tilt&&(G.g.rotation.x=ot*G.tilt),G.slide&&(G.g.position.z=ot*G.slide),G.screen&&(G.g.visible=ot>.5)}return rt}function Dt(){x.clear();for(const U of Ii(T)){if(U.hidden||U.y>.1||["drape","rug"].includes(U.type)||t.mode==="room"&&U.r!==(t.room==="kitchen"?"living":t.room))continue;const O=new Ee(j,Nt);O.scale.set(U.w*1.49,U.d*1.49,1),O.position.set(U.x,.019,U.z),O.rotation.order="YXZ",O.rotation.set(-Math.PI/2,-xn(U.a),0),O.userData.id=U.id,x.add(O)}}const j=new fn,tt=document.createElement("canvas");tt.width=tt.height=128;const Tt=tt.getContext("2d");Tt.filter="blur(10px)",Tt.fillStyle="#211510",Tt.fillRect(20,20,88,88);const Nt=new xo({map:new yo(tt),transparent:!0,opacity:.385,depthWrite:!1}),Lt=kt(s),te=new Hf(new Mn(1,1,1)),ce=[9594683,13650987].map(U=>new gu({color:U,depthTest:!1,transparent:!0}));function L(){Lt.clear();for(const U of Ii(T)){if(U.hidden||k||!t.errors[U.id]&&t.selected!==U.id)continue;const O=new kf(te,ce[+!!t.errors[U.id]]);O.position.set(U.x,U.y+U.h/2,U.z),O.rotation.y=-xn(U.a),O.scale.set(U.w+.025,U.h+.01,U.d+.025),O.renderOrder=10,Lt.add(O)}pt()}function ht(U,O=!1){T=U,a.sync(U);const rt=Ii(U).filter(q=>!q.hidden),G=new Set(rt.map(q=>q.id));for(const[q,dt]of y)G.has(q)||(Lh(dt.g),y.delete(q));I=[...l];for(const q of rt){const dt=[q.type,U.schemes[q.r],q.color,q.finish].join("_");let ot=y.get(q.id);(!ot||ot.key!==dt)&&(ot&&Lh(ot.g),ot=hv(r,q,U.schemes[q.r]),ot.key=dt,y.set(q.id,ot)),uv(ot.g,q);for(const lt of ot.actions)lt.end=q.id==="balconyDrape"&&U.open.balcony?0:+!!Je(U,q.r).actions[q.id],I.push(lt)}for(const q of l)q.end=+!!U.open[q.key];for(const q of o.openings)q.end=+!!U.open[q.o.id],I.push(q);S=Hh(rt),O||h.set(U,k,b,B()),Dt(),L(),pt(!0)}function it(){const U=n.clientWidth||1,O=n.clientHeight||1;i.setPixelRatio(Math.min(devicePixelRatio,[.81,1.15,1.65,2][b])),i.setSize(U,O,!1),st(U/O),pt(!0)}function st(U){g.left=-U*5,g.right=U*5,g.top=5,g.bottom=-5,g.updateProjectionMatrix(),_.aspect=U,_.fov=t.fov,_.updateProjectionMatrix()}function nt(){const U=t.mode==="home",O=fs[t.room]||Me.living,rt=n.clientWidth>n.clientHeight;p.target.set(...U?[2.56,.53,5.735]:[O.cx,.79,O.cz]);const G=U?rt?[-12,18,4.15]:[1.7,19,10]:t.room==="kitchen"?[-10,7,-2.1]:t.room==="main"?[-6,11,-9]:t.room==="utility"?[0,5,-12]:t.room==="store"?[-12,8,0]:[6,13,10];g.position.copy(p.target).add(new C(...G)),g.lookAt(p.target),p.update();const q=g.right/5,dt=U?Object.values(Me).flatMap(gt=>gt.poly):[[O.cx-O.w/2,O.cz-O.d/2],[O.cx+O.w/2,O.cz-O.d/2],[O.cx+O.w/2,O.cz+O.d/2],[O.cx-O.w/2,O.cz+O.d/2]];g.updateMatrixWorld();const ot=new vi;for(const[gt,St]of dt)for(const It of[-.12,U?1.52:2.05])ot.expandByPoint(new C(gt,It,St).applyMatrix4(g.matrixWorldInverse));const lt=ot.getCenter(new C),zt=ot.getSize(new C),N=new C(lt.x,lt.y,0).applyQuaternion(g.quaternion);p.target.add(N),g.position.add(N),g.zoom=Math.min(10*q/zt.x,10/zt.y)*(U?rt?.905:.864:.818),g.updateProjectionMatrix(),p.update(),pt(!0)}function xt(){const U=B()?Hh([]):S.slice();for(const O of o.openings)O.pivot&&U.push(mi(O.o,O.t??O.end)),O.o.id==="juliet"&&O.t&&U.push(mi({...O.o,length:.7925,delta:-75},O.t));for(const O of I)if(O.angle&&O.t&&(!B()||O.key==="built")){O.g.updateWorldMatrix(!0,!0);const rt=O.g.getWorldPosition(new C),G=O.width??.745,q=new C(-Math.sign(O.angle)*G/2,0,0).applyMatrix4(O.g.matrixWorld);U.push({x:q.x,z:q.z,w:2*Math.hypot(q.z-rt.z,q.x-rt.x),d:.03,a:Math.atan2(q.z-rt.z,q.x-rt.x)*180/Math.PI})}return U}function mt(U){bt(I,2);const O=fs[U]||fs.hall,rt=xt();let[G,q]=O.eye;if(!hi(G,q,rt)){let dt=1/0;for(let ot=-1.65;ot<=1.65;ot+=.065)for(let lt=-1.65;lt<=1.65;lt+=.065){const zt=ot*ot+lt*lt;zt>=dt||fi(O.eye[0]+ot,O.eye[1]+lt)!==(["utility","store"].includes(U)?"hall":U==="kitchen"?"living":U)||hi(O.eye[0]+ot,O.eye[1]+lt,rt)&&(dt=zt,G=O.eye[0]+ot,q=O.eye[1]+lt)}}_.position.set(G,t.eye,q),_.lookAt(O.aim[0],U==="utility"||U==="store"?1.14:1.03,O.aim[1]),pt(!0)}function Mt(){k=t.mode==="walk",p.enabled=!k&&!t.measure,!k&&document.pointerLockElement&&document.exitPointerLock(),Ct(),it(),ht(T),k?mt(t.room):nt()}function $t(U,O){_.rotation.y-=U*.0033,_.rotation.x=ar.clamp(_.rotation.x-O*.0033,-1.48,1.48),pt()}function jt(U,O=0){const rt=n.getBoundingClientRect();return m.setFromCamera(new ct((U.clientX-rt.left)/rt.width*2-1,1-(U.clientY-rt.top)/rt.height*2),Et()),v.constant=-O,m.ray.intersectPlane(v,new C)}function A(U){const O=jt(U),rt=m.intersectObject(r);for(const G of rt){let q=G.object,dt;for(;q&&q.visible;)(q.userData.id||q.userData.open)&&(dt=q.userData),q=q.parent;if(!q){if(dt)return{...dt,p:O,hit:G.point};if(k||G.object.parent===o.base)break}}return{p:O}}n.addEventListener("pointerdown",U=>{if(U.button!==0)return;const O=A(U),rt=!k&&!t.measure&&O.id&&t.selected===O.id;(rt||t.measure)&&(p.enabled=!1),W={...O,x:U.clientX,y:U.clientY,moving:rt},n.setPointerCapture(U.pointerId)},!0),n.addEventListener("pointermove",U=>{if(k&&(W||document.pointerLockElement===n)&&$t(U.movementX,U.movementY),!!W&&(Math.hypot(U.clientX-W.x,U.clientY-W.y)>4&&(W.moved=!0),W.moving&&W.moved)){const O=jt(U);e.drag(W.id,O.x-W.p.x,O.z-W.p.z,!W.started,!1),W.started=!0,W.p=O}}),n.addEventListener("pointerup",U=>{if(!W)return;const O=W;W=null,p.enabled=!k&&!t.measure,O.started?e.drag(O.id,0,0,!1,!0):!O.moved&&U.button===0&&(t.measure&&O.p?e.point(O.p.x,O.p.z):O.open&&O.open!=="fixed"?e.toggle(O.open):O.id?e.select(O.id):!k&&O.p&&e.room(fi(O.p.x,O.p.z)))}),n.addEventListener("pointercancel",()=>{W=null,p.enabled=!k&&!t.measure}),window.addEventListener("keydown",U=>{/INPUT|SELECT|TEXTAREA/.test(U.target.tagName)||w.add(U.code)}),window.addEventListener("keyup",U=>w.delete(U.code)),window.addEventListener("blur",()=>w.clear());function M(){yt(),P&&(i.shadowMap.needsUpdate=!0),i.toneMappingExposure=k?.94:1.16,d(s,Et(),b),P=!1,D=!1}function V(U){const O=Math.min(.08,(U-F)/1e3);if(F=U,t.mode!=="plan"&&!$){if(bt(I,O)){if(k){const rt=_.position,G=xt();if(!hi(rt.x,rt.z,G))t:for(let q=.02;q<1.24;q+=.02)for(let dt=0;dt<24;dt++){const ot=rt.x+q*Math.cos(dt*Math.PI/12),lt=rt.z+q*Math.sin(dt*Math.PI/12);if(fi(ot,lt)===fi(rt.x,rt.z)&&hi(ot,lt,G)){rt.x=ot,rt.z=lt;break t}}}pt(!0)}if(k){const rt=new ct(+w.has("KeyD")-w.has("KeyA")+t.stick[0],+w.has("KeyS")-w.has("KeyW")+t.stick[1]);if(rt.length()>1&&rt.normalize(),X.lerp(rt,1-Math.exp(-12*O)),X.length()>.008){const G=X.clone().rotateAround(new ct,-_.rotation.y).multiplyScalar(O*1.52),q=xt(),dt=_.position;for(let ot=0;ot<5;ot++)hi(dt.x+G.x/5,dt.z,q)&&(dt.x+=G.x/5),hi(dt.x,dt.z+G.y/5,q)&&(dt.z+=G.y/5);pt()}}D&&(M(),ft++,O>.046?K++:K=Math.max(0,K-1),t.quality<0&&K>22&&b&&(b--,K=0,it(),h.set(T,k,b,B())))}requestAnimationFrame(V)}async function J(U){$=!0;const O=U*9/16,rt=b,G=g.zoom,q=Lt.visible;Lt.visible=!1;try{return k||(g.zoom*=Math.min(1,U/O/(g.right/5))*.92),b=3,i.setPixelRatio(1),i.setSize(U,O,!1),st(U/O),h.set(T,k,b,B()),k||(s.background=new Gt(15921386)),P=!0,M(),await new Promise(dt=>n.toBlob(dt,"image/png"))}finally{b=rt,Lt.visible=q,g.zoom=G,it(),h.set(T,k,b,B()),$=!1}}async function ut(){const{GLTFExporter:U}=await od(async()=>{const{GLTFExporter:rt}=await import("./GLTFExporter-CqHLtYw7.js");return{GLTFExporter:rt}},[],import.meta.url),O=k;$=!0,k=!0,yt();try{return new Blob([await new U().parseAsync(r,{binary:!0,maxTextureSize:1024})],{type:"model/gltf-binary"})}finally{k=O,$=!1,yt(),pt(!0)}}function Q(){Ct(),it(),_.position.y=t.eye,h.set(T,k,b,B()),p.enabled=!k&&!t.measure,pt(!0)}function Ot(U,O){const rt=new C(U,.061,O).project(Et());return[(rt.x+1)*n.clientWidth/2,(1-rt.y)*n.clientHeight/2]}return n.addEventListener("webglcontextrestored",()=>location.reload()),new ResizeObserver(()=>{it(),k||nt()}).observe(n),Ct(),it(),requestAnimationFrame(V),{clearPosition(){return hi(_.position.x,_.position.z,xt())?!0:(mt(t.room),!1)},focusControls(){const U=xt(),O=_.aspect<.8?.83:.54;for(const rt of[0,-.18,.18,-.36,.36]){const G=3.36+rt,q=3.67-O;if(hi(G,q,U))return _.position.set(G,1.11,q),_.lookAt(3.36,.865,3.65),pt(!0),!0}return!1},actionStatus:()=>({furnished:[...y.values()].filter(U=>U.g.visible).length,heights:o.openings.filter(U=>!U.o.y).map(U=>[U.o.id,U.g.scale.y,U.o.h]),floors:Object.values(o.floors).map(U=>U.material.uuid),paint:Object.values(o.paints).map(U=>U.color.getHexString()),open:o.openings.map(U=>[U.o.id,U.end,U.t]),moving:I.filter(U=>U.key).map(U=>[U.key,U.end,U.t])}),sync:ht,select:L,mode:Mt,fit:nt,photoPNG:J,glb:ut,jump:mt,configure:Q,project:Ot,eye:_,ortho:g,orbit:p,zoom(U){g.zoom=ar.clamp(g.zoom*U,.34,16),g.updateProjectionMatrix(),pt()},stats:()=>({frames:ft,quality:b,...i.info.memory,calls:i.info.render.calls})}}const wt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Mv=["svg",wt,[["rect",{width:"9",height:"6",x:"6",y:"14",rx:"2"}],["rect",{width:"16",height:"6",x:"6",y:"4",rx:"2"}],["path",{d:"M2 2v20"}]]];const Sv=["svg",wt,[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]]];const bv=["svg",wt,[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]]];const Ev=["svg",wt,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];const wv=["svg",wt,[["path",{d:"M10 4 8 6"}],["path",{d:"M17 19v2"}],["path",{d:"M2 12h20"}],["path",{d:"M7 19v2"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"}]]];const Tv=["svg",wt,[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]]];const Av=["svg",wt,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];const Rv=["svg",wt,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];const Cv=["svg",wt,[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]]];const Pv=["svg",wt,[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]]];const Dv=["svg",wt,[["path",{d:"M20 6 9 17l-5-5"}]]];const Lv=["svg",wt,[["path",{d:"m6 9 6 6 6-6"}]]];const Iv=["svg",wt,[["path",{d:"m15 18-6-6 6-6"}]]];const Uv=["svg",wt,[["path",{d:"m9 18 6-6-6-6"}]]];const Nv=["svg",wt,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];const Ov=["svg",wt,[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]]];const Fv=["svg",wt,[["path",{d:"M2 12h20"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"m4 8 16-4"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"}]]];const Bv=["svg",wt,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];const zv=["svg",wt,[["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}],["path",{d:"M14 12v.01"}]]];const kv=["svg",wt,[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14"}],["path",{d:"M2 20h3"}],["path",{d:"M13 20h9"}],["path",{d:"M10 12v.01"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"}]]];const Hv=["svg",wt,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];const Vv=["svg",wt,[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]]];const Gv=["svg",wt,[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]];const Wv=["svg",wt,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];const Xv=["svg",wt,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];const jv=["svg",wt,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];const qv=["svg",wt,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];const Yv=["svg",wt,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];const $v=["svg",wt,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]];const Zv=["svg",wt,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];const Kv=["svg",wt,[["path",{d:"m14 5-3 3 2 7 8-8-7-2Z"}],["path",{d:"m14 5-3 3-3-3 3-3 3 3Z"}],["path",{d:"M9.5 6.5 4 12l3 6"}],["path",{d:"M3 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H3Z"}]]];const Jv=["svg",wt,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];const Qv=["svg",wt,[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]]];const tx=["svg",wt,[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]]];const ex=["svg",wt,[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]]];const nx=["svg",wt,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];const ix=["svg",wt,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];const sx=["svg",wt,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];const rx=["svg",wt,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];const ox=["svg",wt,[["path",{d:"M5 12h14"}]]];const ax=["svg",wt,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];const lx=["svg",wt,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]]];const cx=["svg",wt,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];const hx=["svg",wt,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];const ux=["svg",wt,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];const dx=["svg",wt,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];const fx=["svg",wt,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];const px=["svg",wt,[["path",{d:"m14.622 17.897-10.68-2.913"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"}]]];const mx=["svg",wt,[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"}]]];const gx=["svg",wt,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m16 15-3-3 3-3"}]]];const _x=["svg",wt,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m14 9 3 3-3 3"}]]];const vx=["svg",wt,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]]];const xx=["svg",wt,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]]];const yx=["svg",wt,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];const Mx=["svg",wt,[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]]];const Gh=["svg",wt,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const Sx=["svg",wt,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];const bx=["svg",wt,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];const Ex=["svg",wt,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];const wx=["svg",wt,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];const Tx=["svg",wt,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];const Ax=["svg",wt,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];const Rx=["svg",wt,[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}],["path",{d:"M3 6h18"}],["path",{d:"M16 10a4 4 0 0 1-8 0"}]]];const Cx=["svg",wt,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];const Px=["svg",wt,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];const Dx=["svg",wt,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]]];const Lx=["svg",wt,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];const Ix=["svg",wt,[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]]];const Ux=["svg",wt,[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]]];const Nx=["svg",wt,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];const Ox=["svg",wt,[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]]];const Fx=["svg",wt,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];const Bx=["svg",wt,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];const zx=["svg",wt,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];const kx=["svg",wt,[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]]];const Hx=["svg",wt,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]],Wh={House:Zv,Layers:Jv,Box:Rv,Armchair:bv,BedDouble:Tv,BookOpen:Av,DoorOpen:kv,DoorClosed:zv,Bath:wv,WashingMachine:kx,Trees:Ox,LayoutGrid:Qv,CookingPot:Fv,Move3d:ux,Footprints:Yv,Scan:Tx,Undo2:Bx,Redo2:Mx,Camera:Cv,Download:Hv,ChevronDown:Lv,ChevronRight:Uv,ChevronLeft:Iv,PanelLeftClose:gx,PanelRightClose:vx,PanelRightOpen:xx,Plus:yx,Minus:ox,Maximize2:ix,Minimize2:rx,Ruler:bx,Sun:Lx,Moon:lx,Cloud:Ov,Sunset:Ix,Settings2:Ax,Check:Dv,X:Hx,Eye:Xv,EyeOff:Wv,Copy:Bv,RotateCw:Sx,Trash2:Nx,RotateCcw:Gh,RotateCcw2:Gh,SunMedium:Dx,LampDesk:Kv,ShoppingBag:Rx,ExternalLink:Gv,Save:Ex,FileJson:jv,Upload:zx,Mouse:hx,Move:dx,Orbit:fx,SlidersHorizontal:Cx,Palette:mx,Focus:qv,Lightbulb:tx,ScanLine:wx,PanelLeftOpen:_x,SquareDashed:Px,TriangleAlert:Fx,Globe:$v,Map:nx,Menu:sx,Ellipsis:Vv,ArrowLeft:Ev,Archive:Sv,CheckCheck:Pv,Paintbrush:px,SwitchCamera:Ux,Lock:ex,MousePointer2:cx,Monitor:ax,CircleHelp:Nv,AlignStartVertical:Mv},ju=([n,t={},e=[]])=>"<"+n+" "+Object.entries(t).map(([i,s])=>i+'="'+s+'"').join(" ")+">"+e.map(ju).join("")+"</"+n+">",Zn=(n,t=18)=>n?ju(["svg",{...Wh[n][1],width:t,height:t,"stroke-width":1.75,"aria-hidden":!0},Wh[n][2]]):"",Sa={all:"LayoutGrid",living:"Armchair",kitchen:"CookingPot",main:"BedDouble",guest:"BookOpen",hall:"DoorOpen",bath:"Bath",utility:"WashingMachine",store:"Archive",terrace:"Trees"},Ne=n=>document.querySelector(n),qu=n=>n==="kitchen"?"living":n,Xh={styles:"设计方案|Design",items:"家具|Furniture",lights:"灯光|Lighting",open:"门窗与设备|Openings & controls",options:"显示设置|Display",files:"文件与版本|Files & versions",photo:"摄影|Photography",properties:"家具属性|Properties",measure:"测量与校核|Measure",add:"添加家具|Add furniture",help:"操作说明|Controls"},Jr={drape:"闭合窗帘|Draw curtains",tv:"打开屏幕|Screen on",oled:"打开屏幕|Screen on",desk:"站立办公|Standing height",wardrobe:"打开柜门|Open doors",side:"拉开抽屉|Pull drawer",console:"滑开柜门|Slide door",hallunit:"拉开抽屉|Pull drawer",shoe:"翻开鞋柜|Tilt shoe bin"};function Vx(n,t,e){const i=n.state,s=Ii(i),r=qu(t.room),o=t.room==="all",a=o?"living":r,l=i.schemes[a];cs(i,a);const c=o&&Object.values(i.schemes).some(B=>B!==l),h=s.find(B=>B.id===t.selected);fs[t.room];const d=B=>e(fs[B]?.name||"全屋|All rooms"),f=(B,yt,bt="",Dt="",j="",tt="")=>`<button data-do="${B}" class="${Dt}" title="${e(j||bt)}" aria-label="${e(j||bt)}" ${tt}>${Zn(yt)}${bt?"<span>"+e(bt)+"</span>":""}</button>`,u=(B,yt,bt,Dt="",j="")=>f(B,yt,"","icon "+Dt,bt,j),g=(B,yt,bt)=>f(B,yt,bt,"row"),_=(B,yt,bt="")=>"<section><h3>"+e(B)+bt+"</h3>"+yt+"</section>",p=(B,yt,bt)=>`<button class="switch ${bt?"on":""}" role="switch" aria-checked="${!!bt}" data-do="${B}"><span>${e(yt)}</span><i></i></button>`,m=(B,yt,bt)=>'<div class="choices">'+yt.map((Dt,j)=>f(B+":"+j,"",Dt,+bt===j?"active":"")).join("")+"</div>",v=(B,yt,bt,Dt,j,tt)=>`<label class="slide">${e(yt)}<strong>${bt}${tt}</strong><input type="range" data-field="${B}" min="${Dt}" max="${j}" value="${bt}"></label>`,y=(B,yt,bt)=>`<select data-field="${B}">${Object.entries(yt).map(([Dt,j])=>`<option value="${Dt}" ${Dt===bt?"selected":""}>${e(j)}</option>`).join("")}</select>`,x=(B,yt,bt)=>'<div class="swatches">'+bt.map(Dt=>`<button style="background:${Dt}" title="${Dt}" data-do="${B}:${Dt}" class="${yt===Dt?"active":""}">${yt===Dt?Zn("Check",15):""}</button>`).join("")+`<label title="${e("自定义|Custom")}" class="color">${Zn("Plus",15)}<input data-field="${B}" type="color" value="${yt||"#b7ab9e"}"></label></div>`,w=o?"all":t.room,T=Ne("header"),D=Ne("#app");D.className=[t.left?"":"no-left",t.right?"":"no-right",t.immersive?"immersive":"",t.mode,t.measure?"measuring":""].join(" "),document.documentElement.lang=t.en?"en":"zh-CN",T.innerHTML=`<div class="brand"><svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 14 18 4l15 10v17H22V18l-4-3-4 3v13H3Z"/><path d="M8.5 31V16.7L18 10l9.5 6.7V31"/></svg><strong>${e("栖居|Hearth")}</strong><em></em>${f("panel:files","","家|Home","project").replace("</button>",Zn("ChevronDown",14)+"</button>")}</div>
 <div class="modes">${[["home","Box","全屋鸟瞰|Overview"],["room","Scan","房间|Room"],["plan","Map","平面图|Plan"],["walk","Footprints","漫游|Walk"]].map(([B,yt,bt])=>f("mode:"+B,yt,bt,t.mode===B?"active":"","",t.fallback&&B!=="plan"?"disabled":"")).join("")}</div>
 <div class="actions">${u("undo","Undo2","撤销|Undo","undo",n.undo.length?"":"disabled")}${u("redo","Redo2","重做|Redo","undo",n.redo.length?"":"disabled")}<em></em>${f("lang","",t.en?"中":"EN","icon lang","切换语言|Language")}${u("panel:photo","Camera","摄影|Photography")}${f("panel:files","Download","导出|Export","primary export")}</div>`,Ne("#nav").innerHTML=`<div class="navcard card"><div class="title">${e("空间导航|Spaces")}${u("left","PanelLeftClose","收起|Collapse")}</div>
 <div class="navlist">${Object.entries(Sa).map(([B,yt])=>f("room:"+B,yt,d(B),w===B?"selected":"")).join("")}</div></div>
 ${u("left","PanelLeftOpen","空间导航|Spaces","card openleft")}${f("left",Sa[w],d(w),"card mobileRooms")}`;const P=y("room",Object.fromEntries(Object.keys(Sa).map(B=>[B,d(B)])),w),b=o?e("全屋|All rooms"):d(w);function S(){if(!l&&!o)return"";let B="";(o||a==="living")&&i.schemes.living&&(B+=_("客餐厅布局|Living & dining",p("variant:dine","拉出餐椅|Pull out chairs",cs(i,"living").dine)+m("tv",["75″ Mini LED","77″ OLED"],cs(i,"living").tv||0)));const yt=s.find(tt=>tt.id==="guestBed"&&!tt.hidden),bt=s.find(tt=>tt.id==="chair2"&&!tt.hidden),Dt=s.find(tt=>tt.id==="wardrobe"&&!tt.hidden),j=yt&&bt&&Dt?'<p class="'+(hs(yt,bt)<.6?"warn":"")+'">'+e("床边至椅|Bed to chair")+" "+ye(hs(yt,bt))+" mm · "+e("床尾至柜|Bed to wardrobe")+" "+ye(hs(yt,Dt))+" mm</p>":"";return(o||a==="guest")&&i.schemes.guest&&(B+=_("次卧布局|Guest layouts",m("plan",["A · 1.35 m","A · 1.50 m","B · 1.35 m"],cs(i,"guest").plan||0)+"<p>"+e("A 衣柜入凹位，B 床头入凹位。|A recesses the wardrobe. B recesses the bed.")+"</p>"+j+(Dt?p("action:wardrobe","打开三扇柜门|Open three doors",Je(i,"guest").actions.wardrobe):"")+(yt&&Dt&&hs(yt,Dt)<.85?'<p class="warn">'+e("柜门打开约占 500 mm，床尾无法同时通行。|An open door takes about 500 mm. Close it to pass the bed.")+"</p>":""))),(o||a==="main")&&i.schemes.main&&(B+=_("主卧|Main bedroom",p("action:desk","站立办公|Standing height",Je(i,"main").actions.desk)+p("toggle:built","嵌入衣柜|Fitted wardrobe",i.open.built))),(o||a==="hall")&&(B+=p("hide:hallunit","走廊收纳|Hall cabinet",s.some(tt=>tt.id==="hallunit"&&!tt.hidden))),(o||["utility","store"].includes(a))&&(B+=_("烘干机位置|Dryer location",m("dryer",["洗衣房|Laundry","储藏室|Store"],cs(i,"utility").dryer||0)+"<p>"+e("机深 545 mm。并排双机需站在门外操作。移至储藏室会占用大件预留区。请复核管线、散热和检修条件。|545 mm deep. Side-by-side operation is from the hall. The store option uses the bulky-item bay. Check pipes, ventilation and servicing.")+"</p>")),B}function I(){const B=pr.map((yt,bt)=>`<button class="mood ${!c&&l===bt?"chosen":""}" data-do="style:${bt}"><div><img src="${window.HEARTH_MAPS?.["./mood"+bt+".jpg"]||"./mood"+bt+".jpg"}" alt="">${!c&&l===bt?"<i>"+Zn("Check",13)+"</i>":""}</div><span>${e(yt.name)}</span></button>`).join("");return _("装修方案|Interior style",'<div class="moods">'+B+"</div>",`<small>${b}</small>`)+'<div class="floor">'+Zn("Layers",17)+e("交付硬装已锁定|Fixed finishes locked")+"</div><p>"+e("方案只改变家具和软装。木地板、卧室地毯、墙面与厨卫保持交付原貌。|Styles only change furniture and decor. Floors, walls, kitchen and bathroom retain their original finishes.")+"</p>"+_("显示选项|Visibility",p("switch:cut","自动剖切|Auto cutaway",t.cut)+p("switch:walls","显示墙体|Walls",t.walls)+p("switch:ceiling","显示天花板|Ceilings",t.ceiling),u("panel:options","Settings2","设置|Settings"))+S()}function F(){if(!h)return"";const B=sc(h,i.schemes[h.r]),yt=h.id==="balconyDrape"&&i.open.balcony?!1:Je(i,h.r).actions[h.id],bt=Wu(h,s.filter(j=>!j.hidden)),Dt=(j,tt)=>'<div class="numbers">'+j.map((Tt,Nt)=>`<label>${e(tt[Nt])}<input type="number" data-field="obj:${Tt}" value="${Tt==="a"?Math.round(h.a):ye(h[Tt])}"></label>`).join("")+"</div>";return`<div class="product"><strong>${e(B.name)}</strong><p>${B.model?B.brand+" · "+B.model:e("型号未核实|Model unverified")}</p>
 <div>${B.price?"£"+B.price:e("价格未核实|Price unverified")}<a href="${B.url}" target="_blank" rel="noopener noreferrer">${e(B.model?"英国参考|UK reference":"查找同类|Search UK")}${Zn("ExternalLink",13)}</a></div>
 <p>${e(B.label||"设计示意 · 未锁定单品|Design study · no exact item")}</p>
 <p>${e(Ou(h,B)?"自定义规格，链接仅供对照。|Customised. Listing for comparison only.":"按参考图拟合，光照会影响色感。|Reconstructed finish under simulated light.")}${e(Fu(h))}</p></div>
 ${t.errors[h.id]?'<p class="alert">'+e("占地或门扇冲突|Collision or swing conflict")+" · "+e([..._i,...ii].find(j=>j.id===t.errors[h.id])?.name||Ue[s.find(j=>j.id===t.errors[h.id])?.type]?.name||"墙体 / 边界|Wall / edge")+"</p>":""}
 ${Jr[h.type]?p("action:"+h.id,Jr[h.type],yt):""}
 <div class="rowbtn">${u("hide:"+h.id,h.hidden?"EyeOff":"Eye","显示 / 隐藏|Visibility")}${u("copy","Copy","复制|Duplicate")}${u("rotate","RotateCw","旋转 90°|Rotate 90°")}${u("snap","AlignStartVertical","吸附最近墙面|Snap to wall")}${u("default","RotateCcw","恢复默认|Reset item")}${u("delete","Trash2","删除|Delete")}</div>
 ${_("外廓尺寸 · mm|Dimensions · mm",Dt(["w","h","d"],["宽|Width","高|Height","深|Depth"]))}
 ${_("位置 · mm|Position · mm",Dt(["x","z","y"],["X","Z","离地|Lift"])+Dt(["a"],["旋转 °|Angle °"]))}
 ${_("材质与颜色|Finish",y("finish",{"":"原配|Original",wood:"木饰面|Wood",fabric:"棉麻|Linen",velvet:"绒布|Velvet",nickel:"金属|Metal",stone:"石材|Stone",white:"哑光漆|Paint"},h.finish||"")+x("color",h.color||ml(B,i.schemes[h.r]),[ml(B,i.schemes[h.r])||"#f0e3cb","#c8a27a","#aa7156","#8a947a","#655848","#3c4344"])+(h.color||h.finish?g("original","RotateCcw","恢复原始饰面|Restore finish"):""))}
 ${_("最近净距 · mm|Clearance · mm","<p>"+e("墙面|Wall")+" "+ye(bt[0].d)+"　"+e("邻近物|Object")+" "+(isFinite(bt[1].d)?ye(bt[1].d):"—")+"</p>")}
 <p>${e("选中后拖动家具。平面图内可直接拖动。|Drag selected furniture or move directly in Plan.")}</p>`}const X=s.filter(B=>o||B.r===a);function k(){return`<div class="filter">${P}${u("panel:add","Plus","添加家具|Add item","primary")}</div>`+S()+_("家具列表|Furniture",X.map(B=>`<div class="frow">${f("item:"+B.id,t.errors[B.id]?"TriangleAlert":"",Ue[B.type].name,"item "+(t.errors[B.id]?"warn":""))}${u("hide:"+B.id,B.hidden?"EyeOff":"Eye","显示 / 隐藏|Visibility")}</div>`).join("")||"<p>"+e("请选择带家具的方案。|Choose a furnished style.")+"</p>","<small>"+X.length+"</small>")}const W=()=>_("墙面设备 · 模拟|Wall controls · Simulation",(t.fallback?"":g("controls","Focus","近看客厅控制区|View living room controls"))+p("toggle:intercom","楼宇对讲屏|Entry monitor",i.intercom)+'<div class="choices">'+f("toggle:cooler","Minus","","","调低温度|Cooler")+'<span style="align-self:center;white-space:nowrap">'+e("暖气设定|Heating")+" "+i.heating.toFixed(1)+" °C</span>"+f("toggle:warmer","Plus","","","调高温度|Warmer")+"</div>");function $(){return _("模拟自然光|Simulated daylight",'<div class="weather">'+["Sun","Cloud","Sunset","Moon"].map((B,yt)=>f("time:"+yt,B,["晴天|Sun","阴天|Cloud","黄昏|Dusk","夜间|Night"][yt],i.time===yt?"active":"")).join("")+"</div><p>"+e("未确认地理朝向，光照仅供预览。|Orientation unknown. Illustrative light only.")+"</p>")+_("室内照明|Interior lights",p("lights:all","全屋灯光|All lights",Object.values(i.lights).every(Boolean))+v("temp","色温|Temperature",i.temp,2200,6500," K")+v("brightness","亮度|Brightness",i.brightness,0,160,"%"))+_("分区开关|Room lights",Object.keys(Me).map(B=>p("lights:"+B,d(B),i.lights[B])).join(""))}function ft(){switch(t.tab){case"items":return k();case"styles":return I();case"lights":return $()+W();case"properties":return F();case"add":return P+Object.keys(Ue).map(B=>g("add:"+B,"Plus",Ue[B].name)).join("");case"open":return W()+_("门扇|Doors",_i.map(B=>p("toggle:"+B.id,B.name,i.open[B.id])).join(""))+_("窗与柜门|Windows & wardrobe",_r.filter(B=>B.id!=="fixed").map(B=>p("toggle:"+B.id,B.name,i.open[B.id])).join("")+p("toggle:built","嵌入衣柜|Fitted wardrobe",i.open.built))+_("家具|Furniture",s.filter(B=>Jr[B.type]&&!B.hidden).map(B=>p("action:"+B.id,d(B.r)+" · "+e(B.id==="balconyDrape"?"阳台窗帘|Balcony curtains":B.id==="loungeDrape"?"侧窗窗帘|Side curtains":Jr[B.type]),B.id==="balconyDrape"&&i.open.balcony?!1:Je(i,B.r).actions[B.id])).join(""));case"options":return _("画质|Quality",y("quality",{"-1":"自动|Auto",0:"低|Low",1:"中|Medium",2:"高|High",3:"超高|Ultra"},String(t.quality))+p("switch:labels","平面标注|Plan labels",t.labels)+p("switch:snap","拖动时吸附墙面|Snap on drag",t.snap)+p("switch:cut","自动剖切|Cutaway",t.cut)+p("switch:walls","墙体|Walls",t.walls)+p("switch:ceiling","天花板|Ceiling",t.ceiling))+_("漫游|Walking",v("eye","视高|Eye height",ye(t.eye),1100,1950," mm")+v("fov","视野|Field of view",t.fov,45,100,"°"))+g("panel:help","CircleHelp","操作说明|Controls")+g("lang","Globe","English|简体中文");case"files":return _("本地版本|Local versions",g("save","Save","另存当前布局|Save version")+t.versions.map((B,yt)=>g("load:"+yt,"RotateCcw",B.date)).join("")+g("reset","RotateCcw","重置当前空间|Reset current space"))+_("导入与导出|Files",g("json","FileJson","导出配置 JSON|Export JSON")+g("import","Upload","导入配置 JSON|Import JSON")+g("csv","ShoppingBag","采购清单 CSV|Shopping list CSV")+g("glb","Box","导出模型 GLB|Export GLB")+g("panel:photo","Camera","效果图 PNG|Images PNG"))+_("参考小计|Reference subtotal","<strong>£"+s.filter(B=>!B.hidden).reduce((B,yt)=>B+(Ue[yt.type].price||0),0)+"</strong><p>"+e("仅计入有参考价格的可见家具，不含配送、安装和未核价项。|Priced visible items only. Excludes installation and delivery.")+"</p>");case"photo":return _("16 ∶ 9　PNG","<p>"+e("按当前视角渲染，输出不含界面。|Render this view without the interface.")+"</p>"+[1920,2560,3840].map((B,yt)=>g("png:"+B,"Camera",["1080p","2K","4K"][yt]+" · "+B+" × "+B*9/16)).join(""))+g("panel:lights","SunMedium","设置光线|Lighting");case"measure":return _("地面两点测距|Floor distance",'<strong class="result">'+(t.points.length===2?ye(Math.hypot(t.points[0][0]-t.points[1][0],t.points[0][1]-t.points[1][1]))+" mm":e(t.points.length?"选择终点|Pick end":"选择起点|Pick start"))+"</strong>"+g("clear","RotateCcw","重新测量|Clear")+g("measure","X","结束测量|Finish"))+_("空间校核|Clearances",K())+_("净尺寸 · mm|Spans · mm",Object.values(Me).map(B=>"<p>"+e(B.name)+"　"+ye(B.w)+" × "+(B.id==="main"?4400:ye(B.d))+" × "+ye(B.height)+"</p>").join("")+"<p>"+e("以上采用最大跨距，主卧不含衣柜凹位。局部尺寸含拟合值。|Maximum spans. Main bedroom excludes wardrobe recess. Includes estimates.")+"</p>");case"help":return"<p>"+e("左键拖动旋转，右键平移，滚轮缩放。点击地面进入房间，选中家具后再次拖动可移动。|Drag to orbit, right-drag to pan and scroll to zoom. Click a floor to enter. Drag a selected item to move.")+"</p><p>"+e("漫游时使用 WASD 或摇杆。拖动看向四周，点击门扇开关。按 Esc 退出鼠标锁定。|Walk with WASD or joystick. Drag to look and click doors. Esc releases the pointer.")+"</p><p>"+e("切换风格会保存每个房间的独立设计。所有版本仅存储在当前浏览器。|Each room keeps edits per style in this browser.")+"</p>"}}function K(){const B=bt=>s.find(Dt=>Dt.id===bt&&!Dt.hidden);return Object.keys(t.errors).map(bt=>g("item:"+bt,"TriangleAlert",Ue[B(bt).type].name)).join("")+[["sofa","seat3"],["seat1","hob"],["guestBed","wardrobe"],["guestBed","chair2"],["console","coffee"],["bed","desk"]].map(([bt,Dt])=>{const j=B(bt),tt=B(Dt)||ii.find(Nt=>Nt.id===Dt);if(!j||!tt)return"";const Tt=ye(hs(j,tt));return'<p class="'+(Tt<600?"warn":"")+'">'+e(Ue[j.type].name)+" ↔ "+e(tt.name||Ue[tt.type].name)+"　"+Tt+" mm</p>"}).join("")+"<p>"+e("橙色表示局部净距小于 600 mm，须结合实际通行路线判断。|Amber marks gaps under 600 mm. Check the intended route.")+"</p>"}const pt=["styles","items","lights"].includes(t.tab);Ne("aside").innerHTML=`<div class="panel card"><div class="panelTop">${pt?["styles","items","lights"].map(B=>f("panel:"+B,"",Xh[B],t.tab===B?"here":"")).join(""):u("panel:"+(h||t.tab==="add"?"items":"styles"),"ArrowLeft","返回|Back")+"<b>"+e(Xh[t.tab])+"</b>"}${u("right","PanelRightClose","收起|Collapse")}</div><div class="scroll">${ft()||""}</div></div>${u("right","PanelRightOpen","展开|Expand","card openright")}`;const Et=(t.mode==="walk"?f("compare",t.compare?"Eye":"EyeOff",t.compare?"恢复布置|Restore":"交付对照|As built",t.compare?"active":"")+u("lock","MousePointer2","鼠标自由观察|Lock pointer")+u("panel:open","DoorOpen","门窗与设备|Openings & controls"):u("zoomout","Minus","缩小|Zoom out")+u("fit","Focus","重置视角|Fit view")+u("zoomin","Plus","放大|Zoom in")+"<em></em>"+u("measure","Ruler","测量|Measure",t.measure?"active":"")+u("panel:open","DoorOpen","门窗与设备|Openings & controls"))+u("panel:lights",["Sun","Cloud","Sunset","Moon"][i.time],"模拟光照|Light")+u("panel:options","Settings2","设置|Settings")+"<em></em>"+u("full",t.immersive?"Minimize2":"Maximize2","全屏|Fullscreen"),Ct=Object.keys(t.errors).length;Ne("#tools").innerHTML=`<div class="dock card">${Et}</div><div class="status">${Zn(n.failed?"TriangleAlert":"CheckCheck",16)}${e(n.failed?"保存失败|Save failed":"已自动保存|Autosaved")}</div>
 <div class="hint">${t.fallback?e("3D 不可用 · 平面模式|3D unavailable · Plan only"):t.measure?e("点击地面选择两点|Pick two points"):t.mode==="walk"?e("WASD 移动　·　拖动观察　·　点击开门|WASD to move · Drag to look · Click doors"):t.mode==="plan"?e("拖动家具　·　滚轮缩放|Drag items · Scroll to zoom"):Zn("Mouse",14)+e("拖动旋转　·　右键平移　·　滚轮缩放|Drag to orbit · Right-drag to pan · Scroll to zoom")}</div>
 ${u("panel:help","CircleHelp","帮助|Help","help")}${Ct?f("check","TriangleAlert",Ct+e(" 处冲突| conflicts"),"conflicts"):""}
 <div class="mobilenav card">${u("panel:styles","Palette","方案|Styles")}${u("panel:items","Armchair","家具|Furniture")}${u("panel:files","Download","文件|Files")}</div>`}const ui=(n,t,e,i=.17)=>`<text x="${n}" y="${t}" font-size="${i}">${e}</text>`;function Ws(n,t,e=.012){return`<rect class="${t}" x="${-n.w/2}" y="${-n.d/2}" width="${n.w}" height="${n.d}" rx="${e}" transform="translate(${n.x} ${n.z}) rotate(${n.a||0})"/>`}function Gx(n,t){if(!n.length)return"";const[[e,i],[s,r]=n[0]]=n;return`<g class="measure"><path d="M${e} ${i}L${s} ${r}"/><circle cx="${e}" cy="${i}" r=".049"/><circle cx="${s}" cy="${r}" r=".049"/>${n.length>1?ui((e+s)/2,(i+r)/2-.12,ye(Math.hypot(s-e,r-i))+" mm"):""}</g>`}function lc(n,t,e,i){const s=Ii(t).filter(u=>!u.hidden&&(u.y<1.99||e.selected===u.id)).sort((u,g)=>u.y-g.y||u.h-g.h),r=Object.values(Me).map(u=>`<polygon data-room="${u.id}" points="${u.poly.join(" ")}" fill="${u.id==="terrace"?"#dddeda":"#fffdf9"}"/>`).join(""),o=Object.values(Me).map(u=>{const[g,_]={store:[5.16,8.39],hall:[4.9,4.87],utility:[5.65,6.4],main:[1.69,9.93],guest:[1.415,5.162],living:[2.278,1.667]}[u.id]||[u.cx,u.cz];return ui(g,_,i(u.name),u.id==="store"?.142:.194)+ui(g,_+.203,ye(u.w)+" × "+(u.id==="main"?4400:ye(u.d)),.133)}).join(""),l=[..._i,...[...s.filter(u=>u.type==="wardrobe"),ii.find(u=>u.id==="built")].flatMap(vl)].map(u=>{const g=mi(u,1),_=mi(u),p=v=>[2*v.x-u.x,2*v.z-u.z].join(" "),m=u.id==="wardrobe"?Je(t,"guest").actions.wardrobe:t.open[u.id];return`<g data-door="${u.id}"><path d="M${u.x} ${u.z}L${p(_)} A${u.length} ${u.length} 0 0 ${u.delta>0?1:0} ${p(g)}Z" class="arc"/>${Ws(m?g:_,"leaf")}</g>`}).join(""),c=s.map(u=>{const g=e.selected===u.id,_=e.errors[u.id]?"bad":g?"chosen":u.type==="rug"?"carp":"loose",p=["dining","coffee","plant","lamp"].includes(u.type)?Math.min(u.w,u.d)/2:.053;return`<g data-item="${u.id}"><title>${i(Ue[u.type].name)} · ${ye(u.w)} × ${ye(u.d)} mm</title>${Ws(u,_,p)}</g>`}).join(""),h=s.find(u=>u.id===e.selected);let d="";if(h){const[u,g]=Wu(h,s);d=ui(h.x,h.z-.098,ye(h.w)+" × "+ye(h.d),.15)+ui(h.x,h.z+.115,i("距墙|Wall")+" "+ye(u.d)+" · "+i("净距|Gap")+" "+ye(g.d),.14)}const f=e.viewBox||[-2.36,-.66,9.58,13.1];n.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f.join(" ")}"><g>${r}${Vi.filter(u=>!u.y).map(u=>Ws(u,"masonry",0)).join("")}${_r.map(u=>Ws({...mi(u),d:.135},"window")).join("")}${ii.map(u=>`<g>${Ws(u,"fixed")}<title>${i(u.name)}</title></g>`).join("")}${l}${c}${e.labels&&!h?o:""}${d}${Gx(e.points)}
 <path class="dim" d="M0 -.28v-.14m0 .07h6.595m0 -.07v.14M-.31 7.25h-.16m.08 0v4.4m-.08 0h.16"/>
 ${ui(3.3,-.46,"6 595 mm",.154)}${ui(-.798,9.51,"4 400",.157)}${ui(2.45,12.19,i("尺寸含拟合值 · 单位 mm|Includes estimates · mm"),.154)}</g></svg>`}function Wx(n,t,e){let i;const s=r=>new DOMPoint(r.clientX,r.clientY).matrixTransform(n.firstChild.getScreenCTM().inverse());n.onpointerdown=r=>{const o=s(r);n.setPointerCapture(r.pointerId),i={item:r.target.closest("[data-item]")?.dataset.item,door:r.target.closest("[data-door]")?.dataset.door,room:r.target.dataset.room,p:o,start:o}},n.onpointermove=r=>{if(!i||t.measure)return;const o=s(r),a=i;if(!(!a.started&&Math.hypot(a.start.x-o.x,a.start.y-o.y)<.044)){if(a.item)e.drag(a.item,o.x-a.p.x,o.y-a.p.y,!a.started,!1),a.p=o;else{const l=t.viewBox||[-2.36,-.66,9.58,13.1];t.viewBox=[l[0]+a.p.x-o.x,l[1]+a.p.y-o.y,l[2],l[3]],n.firstChild.setAttribute("viewBox",t.viewBox.join(" "))}a.started=!0}},n.onpointerup=r=>{if(!i)return;const o=i;if(i=null,o.started){o.item&&e.drag(o.item,0,0,!1,!0);return}t.measure?e.point(o.p.x,o.p.y):o.item?e.select(o.item):o.door?e.toggle(o.door):e.select(null)},n.onwheel=r=>{r.preventDefault(),e.zoom(r.deltaY>0?.9:1.11)},n.onpointercancel=()=>{i=null}}const kn=vv(),ge=()=>kn.state,Rs=()=>Ii(ge()),Tn=n=>Rs().find(t=>t.id===n);let Yu=[];try{Yu=JSON.parse(localStorage.getItem("hearth-versions"))||[]}catch{}const Cs=()=>matchMedia("(max-width:980px)").matches,et={mode:"home",room:"all",stick:[0,0],right:!Cs(),left:!Cs(),tab:"styles",fov:72,eye:1.56,walls:!0,ceiling:!1,cut:!0,labels:!0,quality:3,points:[],versions:Yu,en:localStorage.getItem("hearth-lang")==="en"},un=n=>String(n).split("|")[et.en?1:0]||String(n).split("|")[0];let ke,jh;function Le(n){Ne("#notice").textContent=un(n),Ne("#notice").classList.add("show"),clearTimeout(jh),jh=setTimeout(()=>Ne("#notice").classList.remove("show"),3400)}function Ie(n=!1,t=!0){const e=Ne(".scroll")?.scrollTop||0;et.errors=go(Rs()),et.tab==="properties"&&!Tn(et.selected)&&(et.tab="items"),Vx(kn,et,un),t&&(Ne(".scroll").scrollTop=e),et.mode==="plan"&&lc(Ne("#plan"),ge(),et,un),ke&&(ke.sync(ge()),n&&ke.mode()),jx()}function Ce(n,t=!1){kn.begin(),n(),kn.save(),Ie(t)}function ao(n){const t=et.tab===n;et.right=!0,et.tab=n,et.measure=n==="measure",et.measure||(et.points=[]),n!=="properties"&&(et.selected=null),Cs()&&(et.left=!1),Ie(!1,t),ke?.configure()}function Zs(n,t){if(et.fallback&&(n="plan"),et.compare=!1,et.mode=n,et.selected=null,et.measure=!1,et.points=[],et.viewBox=null,et.room=t||(["plan","home"].includes(n)?"all":et.room==="all"?n==="walk"?"hall":"living":et.room),n==="walk"&&(et.room==="terrace"&&(ge().open.balcony=!0,Je(ge(),"living").actions.balconyDrape=!1),et.room==="store"&&(ge().open.wash=!1),et.room==="utility"&&(ge().open.entry=!1),et.room==="bath"&&(ge().open.storeR=!1,ge().open.wash=!0),et.right=!1,["utility","store"].includes(et.room))){const e=et.room==="store"?"store":"laundry";ge().open[e+"L"]=ge().open[e+"R"]=!0}Cs()&&(et.left=!1,et.right=!1),et.tab=n==="walk"?"open":"styles",Ie(!0,!1)}function cc(n){n&&Tn(n)?(et.selected=n,ao("properties")):(et.selected=null,et.tab="styles",Ie())}function $u(n){if(n.startsWith("light-"))return gr("lights:"+n.slice(6));if(n==="intercom")return Ce(()=>ge().intercom=!ge().intercom),Le(ge().intercom?"对讲屏预览 · 未联网|Intercom preview · Offline":"对讲屏待机|Intercom on standby");if(["warmer","cooler"].includes(n))return Ce(()=>ge().heating=Math.min(28,Math.max(12,ge().heating+(n==="warmer"?.5:-.5)))),Le("模拟设定 "+ge().heating.toFixed(1)+" °C|Simulated setpoint "+ge().heating.toFixed(1)+" °C");if(n==="wardrobe")return gr("action:wardrobe");const t=ge().open,e={wash:"storeR",storeR:"wash",entry:"laundryR",laundryR:"entry",master:"built",built:"master"}[n];if(e&&!t[n]&&t[e]){Ce(()=>t[e]=!1),Le("两扇门的开启范围重叠。已收起相邻门，请再次点按。|Door swings overlap. Adjacent door closed. Tap again.");return}Ce(()=>{n==="balcony"&&(Je(ge(),"living").actions.balconyDrape=!1),t[n]=!t[n]})}function Xx(n,t,e,i,s){const r=Tn(n);if(r){if(i&&(kn.begin(),et.selected=n),r.x=Math.max(-2,Math.min(6.75,r.x+t)),r.z=Math.max(0,Math.min(11.77,r.z+e)),s){if(et.snap){const o=Xu(r);Math.abs((o.x??r.x)-r.x)+Math.abs((o.z??r.z)-r.z)<.085&&Object.assign(r,o)}r.x=ye(r.x)/1e3,r.z=ye(r.z)/1e3,kn.save(),cc(n);return}et.errors=go(Rs()),et.mode==="plan"?lc(Ne("#plan"),ge(),et,un):ke.sync(ge(),!0)}}function jx(){const n=Ne("#ruler");if(!et.measure||!et.points.length||!ke||et.mode==="plan"){n.innerHTML="";return}const t=et.points.map(o=>ke.project(...o)),[[e,i],[s,r]=t[0]]=t;n.innerHTML=`<path d="M${e} ${i} L${s} ${r}"/>${t.map(([o,a])=>`<circle cx="${o}" cy="${a}" r="5"/>`).join("")}`}function qx(n,t){et.points.length>=2&&(et.points=[]),et.points.push([n,t]),Ie()}function xl(n){if(et.mode!=="plan")return ke?.zoom(n);const[t,e,i,s]=et.viewBox||[-2.36,-.66,9.58,13.1];i/n<1||i/n>30||(et.viewBox=[t+(i-i/n)/2,e+(s-s/n)/2,i/n,s/n],lc(Ne("#plan"),ge(),et,un))}const Zu={drag:Xx,toggle:$u,point:qx,select:cc,zoom:xl,room:n=>{n&&Zs("room",n)}},hc=()=>et.room==="all"?"living":qu(et.room),Yx=()=>et.room==="all"?Object.keys(Me):[hc()];function qh(n,t=!1){const e=t?Tn(et.selected).r:hc(),i=ge(),s=Je(i,e);if(!i.schemes[e])return Le("请先选择装修方案|Select a furnished style first");const r="i"+crypto.randomUUID(),o=Me[e],a=t?{...Tn(et.selected),id:r}:ic(r,n,e,o.cx,o.cz),[l,c]=[a.x,a.z];t:for(let h=0;h<=5;h+=.16)for(let d=0;d<16;d++)if(a.x=l+h*Math.cos(d*.393),a.z=c+h*Math.sin(d*.393),!(a.x<o.x||a.x>o.x+o.w||a.z<o.z||a.z>o.z+o.d)&&!go([...Rs(),a])[r])break t;go([...Rs(),a])[r]&&(a.x=l,a.z=c,Le("未找到无冲突位置，请手动调整|Adjust the highlighted placement")),Ce(()=>{s.items.push(a),et.selected=r,et.tab="properties"})}function yl(n,t){if(!n)throw Error("empty");const e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="Hearth-"+t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}function $x(){const n=[["房间|Room","物品|Item","品牌|Brand","参考型号|Reference","宽 mm|W mm","深 mm|D mm","高 mm|H mm","GBP","参考网址|Source","商品饰面|Listed finish","规格说明|Notes"].map(un)];let t=0;for(const e of Rs().filter(i=>!i.hidden)){const i=sc(e,ge().schemes[e.r]);t+=i.price||0,n.push([un(Me[e.r].name),un(i.name),i.brand,i.model,ye(e.w),ye(e.d),ye(e.h),i.price??un("未核价|Unverified"),i.url,un(i.label||"设计示意|Design study"),[Ou(e,i)?un("自定义|Customised"):"",e.color,e.finish,un(Fu(e))].filter(Boolean).join(" ")])}n.push([un("已核价项小计|Priced subtotal"),"","","","","","",t]),yl(new Blob(["\uFEFF"+n.map(e=>e.map(i=>'"'+String(i).replaceAll('"','""')+'"').join(",")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),"UK.csv")}async function gr(n){const[t,e]=n.split(":"),i=ge(),s=Tn(et.selected);switch(t){case"room":return Zs(e==="all"?"home":et.mode==="walk"?"walk":"room",e);case"compare":if(et.mode!=="walk")return;et.compare=!et.compare,Ie(),!et.compare&&!ke.clearPosition()&&Le("当前位置有家具，已返回房间入口|Furniture occupies this spot. View reset.");return;case"controls":Zs("walk","living"),ke?.focusControls()?Le("点按开关、对讲屏或温控器 ± 体验模拟操作|Tap a switch, intercom or thermostat ± to preview"):Le("设备前方空间受限|Controls obstructed");return;case"mode":return Zs(e);case"panel":return ao(e);case"right":case"left":return et[t]=!et[t],Cs()&&(et[t==="left"?"right":"left"]=!1),et.right||(et.measure=!1,et.points=[],ke?.configure()),Ie();case"lang":return et.en=!et.en,localStorage.setItem("hearth-lang",et.en?"en":"zh"),Ie();case"undo":case"redo":return kn.step(t==="undo"),Ie();case"style":return et.compare=!1,Ce(()=>{for(const r of Yx())i.schemes[r]=+e});case"switch":return et.mode==="walk"&&e!=="labels"?Le("漫游中保留完整墙顶|Walls and ceiling stay on in Walk"):(et[e]=!et[e],Ie());case"variant":case"plan":case"tv":case"dryer":{const r=t==="variant"?e:t;return r==="dryer"&&i.schemes.utility!==i.schemes.store?Le("请先统一洗衣房和储藏室方案|Match laundry and store styles first"):Ce(()=>zh(i,r,t==="variant"?!cs(i,"living")[e]:+e))}case"action":{if(e==="balconyDrape"&&i.open.balcony)return Le("请先关闭阳台门|Close the balcony door first");const r=Tn(e);if(!r)return Le("请先恢复该家具|Restore item first");const o=Je(i,r.r).actions;return Ce(()=>o[e]=!o[e])}case"time":return Ce(()=>i.time=+e);case"lights":return Ce(()=>{if(e==="all"){const r=!Object.values(i.lights).every(Boolean);for(const o in Me)i.lights[o]=r}else i.lights[e]=!i.lights[e]});case"toggle":return $u(e);case"add":return qh(e);case"copy":return qh(s.type,!0);case"color":return Ku("color",e);case"original":return Ce(()=>{delete s.color,delete s.finish});case"rotate":return Ce(()=>s.a=(s.a+90)%360);case"snap":return Ce(()=>Object.assign(s,Xu(s)));case"hide":return Tn(e)?Ce(()=>Tn(e).hidden=!Tn(e).hidden):void 0;case"item":return cc(e);case"delete":return Ce(()=>{const r=i.banks.find(o=>o.items.includes(s));r.items=r.items.filter(o=>o!==s),et.selected=null,et.tab="items"});case"default":{const r=po(i.schemes[s.r]).find(o=>o.id===s.id);return Ce(()=>Object.assign(s,r||ic(s.id,s.type,s.r,Me[s.r].cx,Me[s.r].cz),{color:void 0,finish:void 0,hidden:!1}))}case"reset":return Ce(()=>{const r=ku();if(et.room==="all")kn.state=r;else{const o=hc(),a=Je(i,o),l=Je({...r,schemes:i.schemes},o);["utility","store"].includes(o)&&i.schemes.utility===i.schemes.store&&zh(i,"dryer",0);const c=a.items.filter(h=>h.r===o);for(const h of c)delete a.actions[h.id];a.items=[...a.items.filter(h=>h.r!==o),...l.items.filter(h=>h.r===o)],a.rooms[o]=l.rooms[o]}});case"zoomin":return xl(1.18);case"zoomout":return xl(1/1.18);case"fit":return et.viewBox=null,ke?.fit(),Ie();case"measure":case"check":return et.measure&&t==="measure"?(et.points=[],ao("styles")):(et.mode==="walk"&&Zs("plan"),ao("measure"));case"clear":return et.points=[],Ie();case"lock":return Ne("#view").requestPointerLock();case"full":et.immersive=!et.immersive,Ie(),et.immersive?await document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&await document.exitFullscreen();return;case"json":return yl(new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),"design.json");case"csv":return $x();case"glb":case"png":return ke?t==="png"&&et.mode==="plan"?Le("请先进入三维视图|Select a 3D view first"):(Le("正在生成文件…|Rendering…"),yl(t==="glb"?await ke.glb():await ke.photoPNG(+e),t==="glb"?"residence.glb":et.room+"-"+e+".png"),Le("已生成|Export ready")):Le("需要 WebGL|Requires WebGL");case"import":{const r=document.createElement("input");r.type="file",r.accept=".json",r.onchange=async()=>{try{const o=r.files[0];if(o.size>2e6)throw Error("size");const a=gl(JSON.parse(await o.text()));Ce(()=>kn.state=a,!0),Le("布局已恢复|Design restored")}catch{Le("无法导入，请检查配置文件|Invalid configuration")}},r.click();return}case"save":{const o=[{date:new Date().toLocaleString("en-GB"),state:structuredClone(i)},...et.versions];return localStorage.setItem("hearth-versions",JSON.stringify(o)),et.versions=o,Ie()}case"load":return Ce(()=>kn.state=gl(structuredClone(et.versions[+e].state)),!0)}}function Ku(n,t){const e=Tn(et.selected),i=ge();if(n==="room")return et.compare=!1,et.room=t,["room","home"].includes(et.mode)&&(et.mode=t==="all"?"home":"room"),et.mode==="walk"&&t==="all"&&(et.mode="home"),Ie(!0);if(["quality","fov","eye"].includes(n))return et[n]=n==="eye"?t/1e3:+t,ke?.configure(),Ie();n==="wall"||n==="floor"||Ce(()=>{if(["color","finish"].includes(n))e[n]=t;else if(n.startsWith("obj:")){const s=n.slice(4);t!==""&&Number.isFinite(+t)&&(e[s]=s==="a"?+t%360:Math.min(15,Math.max("wdh".includes(s)?.005:s==="y"?0:-3,+t/1e3)))}else i[n]=+t})}document.addEventListener("click",n=>{const t=n.target.closest("[data-do]");t&&gr(t.dataset.do).catch(e=>{console.error(e),Le("操作未完成，请检查浏览器支持和存储空间|Action failed. Check storage and browser support.")})});document.addEventListener("change",n=>{n.target.dataset.field&&Ku(n.target.dataset.field,n.target.value)});document.addEventListener("input",n=>{n.target.type==="range"&&(n.target.previousElementSibling.textContent=n.target.value+({eye:" mm",fov:"°",temp:" K",brightness:"%"}[n.target.dataset.field]||""))});document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||(et.immersive=!1,Ie())});document.addEventListener("keydown",n=>{["INPUT","SELECT"].includes(n.target.tagName)||((n.metaKey||n.ctrlKey)&&n.code==="KeyZ"&&(n.preventDefault(),gr(n.shiftKey?"redo":"undo")),n.key==="Escape"&&(et.immersive=!1,et.measure=!1,et.points=[],et.selected=null,et.right=!Cs()&&et.mode!=="walk",et.tab="styles",Ie(),ke?.configure()),n.key==="Delete"&&et.selected&&gr("delete"))});const Hn=Ne("#joy");Hn.onpointerdown=n=>{Hn.setPointerCapture(n.pointerId),Hn.onpointermove(n)};Hn.onpointermove=n=>{if(!Hn.hasPointerCapture(n.pointerId))return;const t=Hn.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(32,Math.hypot(e,i));et.stick=[e/s,i/s],Hn.firstChild.style.transform="translate("+32*e/s+"px,"+32*i/s+"px)"};Hn.onpointerup=Hn.onpointercancel=()=>{et.stick=[0,0],Hn.firstChild.style.transform=""};Wx(Ne("#plan"),et,Zu);try{ke=yv(Ne("#view"),et,Zu)}catch(n){console.error(n),et.fallback=!0,et.mode="plan"}Ne("#loader").remove();Ie(!0);export{yn as B,Gt as C,Ke as D,df as I,On as L,oe as M,di as N,de as P,Oi as Q,Ml as R,Ll as S,C as V,t2 as a,ar as b,An as c,Zx as d,Nl as e,$e as f,dn as g,Nd as h,yr as i,Do as j,Li as k,Di as l,er as m,Ua as n,Kx as o};
